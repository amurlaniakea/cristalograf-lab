/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */

const GAS_CONSTANT = 8.31446261815324;

function finite(value, label) {
  if (!Number.isFinite(value)) throw new RangeError(`${label} must be finite`);
  return value;
}

function positive(value, label) {
  finite(value, label);
  if (value <= 0) throw new RangeError(`${label} must be positive`);
  return value;
}

function concentration(value, label) {
  finite(value, label);
  if (value < 0) throw new RangeError(`${label} must not be negative`);
  return value;
}

/** Arrhenius diffusivity, using Q in kJ/mol and temperature in °C. */
export function arrheniusDiffusivity({ preExponentialM2S, activationEnergyKJMol, temperatureC }) {
  positive(preExponentialM2S, 'Pre-exponential factor');
  finite(activationEnergyKJMol, 'Activation energy');
  if (activationEnergyKJMol < 0) throw new RangeError('Activation energy must not be negative');
  finite(temperatureC, 'Temperature');
  const temperatureK = temperatureC + 273.15;
  positive(temperatureK, 'Absolute temperature');
  const exponent = -(activationEnergyKJMol * 1000) / (GAS_CONSTANT * temperatureK);
  const diffusivityM2S = preExponentialM2S * Math.exp(exponent);
  positive(diffusivityM2S, 'Calculated diffusivity');
  return { diffusivityM2S, temperatureK, exponent };
}

/** Signed +x molar flux through a plane slab at steady state. */
export function fickFirstLawFlux({ diffusivityM2S, leftConcentrationMolM3, rightConcentrationMolM3, thicknessM }) {
  positive(diffusivityM2S, 'Diffusivity');
  concentration(leftConcentrationMolM3, 'Left concentration');
  concentration(rightConcentrationMolM3, 'Right concentration');
  positive(thicknessM, 'Slab thickness');
  const concentrationGradientMolM4 = (rightConcentrationMolM3 - leftConcentrationMolM3) / thicknessM;
  const rawFlux = -diffusivityM2S * concentrationGradientMolM4;
  const fluxMolM2S = rawFlux === 0 ? 0 : rawFlux;
  return {
    fluxMolM2S,
    concentrationGradientMolM4,
    direction: fluxMolM2S > 0 ? '+x' : fluxMolM2S < 0 ? '−x' : 'none'
  };
}

/** Numerical complementary error function for z >= 0 (Numerical Recipes approximation). */
export function complementaryErrorFunction(z) {
  finite(z, 'Argument');
  if (z < 0) throw new RangeError('Argument must not be negative');
  const t = 1 / (1 + 0.5 * z);
  const polynomial = 1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (
    0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))
  ))));
  const result = t * Math.exp(-z * z - 1.26551223 + t * polynomial);
  return Math.max(0, Math.min(1, result));
}

/** Fick's second-law solution for a semi-infinite solid and constant surface concentration. */
export function fickSecondLawConcentration({ initialConcentration, surfaceConcentration, diffusivityM2S, timeS, depthM }) {
  concentration(initialConcentration, 'Initial concentration');
  concentration(surfaceConcentration, 'Surface concentration');
  positive(diffusivityM2S, 'Diffusivity');
  positive(timeS, 'Time');
  finite(depthM, 'Depth');
  if (depthM < 0) throw new RangeError('Depth must not be negative');
  if (initialConcentration === surfaceConcentration) return initialConcentration;
  const argument = depthM / (2 * Math.sqrt(diffusivityM2S * timeS));
  return initialConcentration + (surfaceConcentration - initialConcentration) * complementaryErrorFunction(argument);
}

/** Characteristic length sqrt(Dt), in millimetres. */
export function characteristicDiffusionDistanceMm(diffusivityM2S, timeS) {
  positive(diffusivityM2S, 'Diffusivity');
  positive(timeS, 'Time');
  return Math.sqrt(diffusivityM2S * timeS) * 1000;
}

/** Depth at which a target concentration is reached for surface enrichment (Cs > C0). */
export function carburizingDepthMm({ initialConcentration, surfaceConcentration, targetConcentration, diffusivityM2S, timeS }) {
  concentration(initialConcentration, 'Initial concentration');
  concentration(surfaceConcentration, 'Surface concentration');
  concentration(targetConcentration, 'Target concentration');
  positive(diffusivityM2S, 'Diffusivity');
  positive(timeS, 'Time');
  if (!(surfaceConcentration > initialConcentration)) throw new RangeError('Surface concentration must exceed initial concentration');
  if (!(targetConcentration > initialConcentration && targetConcentration < surfaceConcentration)) {
    throw new RangeError('Target concentration must lie strictly between the initial and surface concentrations');
  }
  const ratio = (targetConcentration - initialConcentration) / (surfaceConcentration - initialConcentration);
  let low = 0, high = 1;
  while (complementaryErrorFunction(high) > ratio && high < 32) high *= 2;
  for (let iteration = 0; iteration < 90; iteration += 1) {
    const middle = (low + high) / 2;
    if (complementaryErrorFunction(middle) > ratio) low = middle;
    else high = middle;
  }
  const z = (low + high) / 2;
  return 2 * z * Math.sqrt(diffusivityM2S * timeS) * 1000;
}

/** Samples a 1D semi-infinite concentration profile for an illustrative case-hardening exercise. */
export function buildDiffusionProfile({ initialConcentration, surfaceConcentration, diffusivityM2S, timeS, maxDepthMm, points = 101 }) {
  positive(maxDepthMm, 'Maximum depth');
  if (!Number.isInteger(points) || points < 2 || points > 401) throw new RangeError('Point count must be an integer from 2 to 401');
  const profile = Array.from({ length: points }, (_, index) => {
    const depthMm = maxDepthMm * index / (points - 1);
    return {
      depthMm,
      concentration: fickSecondLawConcentration({
        initialConcentration, surfaceConcentration, diffusivityM2S, timeS, depthM: depthMm / 1000
      })
    };
  });
  return profile;
}
