// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
/**
 * Ideal, isomorphous binary solid/liquid equilibrium model.
 * Compositions are mole fractions of component A. Both phases are assumed
 * to be ideal substitutional solutions; heat-capacity differences are ignored.
 */
export const GAS_CONSTANT = 8.31446261815324; // J mol-1 K-1
const EPS = 1e-10;

function finitePositive(value, label) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${label} must be finite and positive`);
}

export function validateBinaryParameters(parameters) {
  const required = ['meltingA', 'meltingB', 'fusionA', 'fusionB'];
  for (const key of required) finitePositive(parameters?.[key], key);
  if (parameters.meltingA < 100 || parameters.meltingA > 5000 || parameters.meltingB < 100 || parameters.meltingB > 5000) {
    throw new RangeError('Pure-component melting temperatures must be between 100 and 5000 K');
  }
  if (parameters.fusionA < 0.1 || parameters.fusionA > 500) throw new RangeError('Fusion enthalpy A must be between 0.1 and 500 kJ/mol');
  if (parameters.fusionB < 0.1 || parameters.fusionB > 500) throw new RangeError('Fusion enthalpy B must be between 0.1 and 500 kJ/mol');
  return true;
}

function checkedTemperature(temperature) {
  finitePositive(temperature, 'temperature');
  if (temperature < 1 || temperature > 10000) throw new RangeError('Temperature must be between 1 and 10000 K');
}

function clamp01(value) { return Math.min(1, Math.max(0, value)); }

/** Ratio K_i = x_i(liquid) / x_i(solid) from ideal-solution chemical-potential equality. */
export function partitionRatio(temperature, meltingTemperature, fusionEnthalpyKJ) {
  checkedTemperature(temperature);
  finitePositive(meltingTemperature, 'meltingTemperature');
  finitePositive(fusionEnthalpyKJ, 'fusionEnthalpyKJ');
  const exponent = (fusionEnthalpyKJ * 1000 / GAS_CONSTANT) * (1 / meltingTemperature - 1 / temperature);
  if (!Number.isFinite(exponent) || Math.abs(exponent) > 700) throw new RangeError('Parameters produce an overflowing partition ratio');
  return Math.exp(exponent);
}

/**
 * Return the equilibrium tie-line endpoints at a temperature, or null when
 * no non-degenerate two-phase tie-line exists in the composition interval.
 */
export function tieLineAtTemperature(temperature, parameters) {
  validateBinaryParameters(parameters);
  checkedTemperature(temperature);
  const kA = partitionRatio(temperature, parameters.meltingA, parameters.fusionA);
  const kB = partitionRatio(temperature, parameters.meltingB, parameters.fusionB);
  const denominator = kA - kB;
  if (Math.abs(denominator) < EPS) return null;

  // xA(liquid)=kA*xA(solid); xB(liquid)=kB*xB(solid), xA+xB=1.
  const xSolid = (1 - kB) / denominator;
  const xLiquid = kA * xSolid;
  if (![xSolid, xLiquid].every(Number.isFinite)) return null;
  if (xSolid < -EPS || xSolid > 1 + EPS || xLiquid < -EPS || xLiquid > 1 + EPS) return null;
  return {
    temperature,
    xSolid: clamp01(xSolid),
    xLiquid: clamp01(xLiquid),
    partitionA: kA,
    partitionB: kB
  };
}

/** Apply the lever rule to a valid tie-line. Fractions are mole fractions of phases. */
export function leverRule(overallComposition, xLiquid, xSolid) {
  for (const [value, label] of [[overallComposition, 'overallComposition'], [xLiquid, 'xLiquid'], [xSolid, 'xSolid']]) {
    if (!Number.isFinite(value) || value < 0 || value > 1) throw new RangeError(`${label} must be in [0, 1]`);
  }
  const span = xLiquid - xSolid;
  if (Math.abs(span) < EPS) throw new RangeError('Tie-line endpoints coincide; the lever rule is indeterminate');
  const low = Math.min(xLiquid, xSolid) - EPS;
  const high = Math.max(xLiquid, xSolid) + EPS;
  if (overallComposition < low || overallComposition > high) throw new RangeError('Overall composition lies outside the tie-line endpoints');
  const liquid = clamp01((overallComposition - xSolid) / span);
  const solid = 1 - liquid;
  return { liquid, solid };
}

function homogeneousFusionDeltaG(temperature, overallComposition, parameters) {
  const deltaA = parameters.fusionA * 1000 * (1 - temperature / parameters.meltingA);
  const deltaB = parameters.fusionB * 1000 * (1 - temperature / parameters.meltingB);
  return overallComposition * deltaA + (1 - overallComposition) * deltaB;
}

/** Equilibrium state at fixed T and overall xA, within the stated ideal model. */
export function equilibriumAt(temperature, overallComposition, parameters) {
  validateBinaryParameters(parameters);
  checkedTemperature(temperature);
  if (!Number.isFinite(overallComposition) || overallComposition < 0 || overallComposition > 1) {
    throw new RangeError('Overall composition must be a mole fraction in [0, 1]');
  }

  const tieLine = tieLineAtTemperature(temperature, parameters);
  if (tieLine) {
    const { xLiquid, xSolid } = tieLine;
    if (Math.abs(xLiquid - xSolid) < EPS) {
      if (Math.abs(overallComposition - xLiquid) < 1e-8) {
        return { phase: 'coexistence', fractions: null, tieLine, deltaGFusion: 0 };
      }
    } else {
      const lower = Math.min(xLiquid, xSolid);
      const upper = Math.max(xLiquid, xSolid);
      if (overallComposition >= lower - EPS && overallComposition <= upper + EPS) {
        return {
          phase: 'two-phase',
          fractions: leverRule(overallComposition, xLiquid, xSolid),
          tieLine,
          deltaGFusion: homogeneousFusionDeltaG(temperature, overallComposition, parameters)
        };
      }
    }
  }

  const deltaGFusion = homogeneousFusionDeltaG(temperature, overallComposition, parameters);
  if (Math.abs(deltaGFusion) < 1e-7) {
    return { phase: 'coexistence', fractions: null, tieLine, deltaGFusion };
  }
  return {
    phase: deltaGFusion > 0 ? 'solid' : 'liquid',
    fractions: deltaGFusion > 0 ? { liquid: 0, solid: 1 } : { liquid: 1, solid: 0 },
    tieLine,
    deltaGFusion
  };
}

/** Temperature-parametrised solidus/liquidus boundary points for plotting. */
export function buildPhaseDiagram(parameters, samples = 180) {
  validateBinaryParameters(parameters);
  if (!Number.isInteger(samples) || samples < 2 || samples > 2000) throw new RangeError('samples must be an integer from 2 to 2000');
  const low = Math.min(parameters.meltingA, parameters.meltingB);
  const high = Math.max(parameters.meltingA, parameters.meltingB);
  if (high - low < 1e-7) return { points: [], temperatureMin: low - 100, temperatureMax: high + 100 };
  const points = [];
  for (let index = 0; index <= samples; index += 1) {
    const temperature = low + (high - low) * index / samples;
    const tieLine = tieLineAtTemperature(temperature, parameters);
    if (tieLine) points.push(tieLine);
  }
  return {
    points,
    temperatureMin: Math.max(1, low - (high - low) * 0.18),
    temperatureMax: high + (high - low) * 0.18
  };
}
