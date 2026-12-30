/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */

const positive = (value, label) => {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${label} must be finite and positive`);
  }
  return value;
};

/** Mode-I stress intensity for a sharp crack in a simplified LEFM geometry. */
export function modeIStressIntensityFactor(stressMPa, crackLengthM, geometryFactor = 1) {
  positive(stressMPa, 'Applied stress');
  positive(crackLengthM, 'Crack length');
  positive(geometryFactor, 'Geometry factor');
  return geometryFactor * stressMPa * Math.sqrt(Math.PI * crackLengthM);
}

/**
 * Critical crack length from Kmax = KIC for a constant geometry factor.
 * KIC must be a valid plane-strain toughness value for the material/specimen.
 */
export function criticalCrackLengthMm(KIC_MPaSqrtM, maximumStressMPa, geometryFactor = 1) {
  positive(KIC_MPaSqrtM, 'Fracture toughness KIC');
  positive(maximumStressMPa, 'Maximum stress');
  positive(geometryFactor, 'Geometry factor');
  const crackLengthM = (KIC_MPaSqrtM / (geometryFactor * maximumStressMPa)) ** 2 / Math.PI;
  return crackLengthM * 1000;
}

/** Paris-law rate; C units must match the chosen ΔK units and crack-growth units. */
export function parisCrackGrowthRate(coefficient, deltaK_MPaSqrtM, exponent) {
  positive(coefficient, 'Paris coefficient C');
  positive(deltaK_MPaSqrtM, 'Stress-intensity range ΔK');
  if (!Number.isFinite(exponent) || exponent <= 0 || exponent > 10) {
    throw new RangeError('Paris exponent m must be in (0, 10]');
  }
  return coefficient * deltaK_MPaSqrtM ** exponent;
}

/**
 * Midpoint integration of dN = da / (C (ΔK)^m) for constant-amplitude loading.
 * Crack lengths are entered in mm; internally da is integrated in metres.
 * Returned rates are metres/cycle when C uses m/cycle/(MPa√m)^m.
 */
export function simulateParisGrowth({
  initialCrackMm,
  finalCrackMm,
  stressRangeMPa,
  geometryFactor = 1,
  coefficient,
  exponent,
  steps = 240
}) {
  positive(initialCrackMm, 'Initial crack length');
  positive(finalCrackMm, 'Final crack length');
  positive(stressRangeMPa, 'Stress range Δσ');
  positive(geometryFactor, 'Geometry factor');
  positive(coefficient, 'Paris coefficient C');
  if (!(finalCrackMm > initialCrackMm)) {
    throw new RangeError('Final crack length must exceed initial crack length');
  }
  if (!Number.isFinite(exponent) || exponent <= 0 || exponent > 10) {
    throw new RangeError('Paris exponent m must be in (0, 10]');
  }
  if (!Number.isInteger(steps) || steps < 20 || steps > 2000) {
    throw new RangeError('Integration steps must be an integer from 20 to 2000');
  }

  const a0 = initialCrackMm / 1000;
  const af = finalCrackMm / 1000;
  const deltaA = (af - a0) / steps;
  const deltaKAt = crackLengthM => geometryFactor * stressRangeMPa * Math.sqrt(Math.PI * crackLengthM);
  const rateAt = crackLengthM => parisCrackGrowthRate(coefficient, deltaKAt(crackLengthM), exponent);
  let cycles = 0;
  const points = [{
    crackLengthMm: initialCrackMm,
    cycles: 0,
    deltaK: deltaKAt(a0),
    rateMPerCycle: rateAt(a0)
  }];

  for (let index = 0; index < steps; index += 1) {
    const midpoint = a0 + (index + 0.5) * deltaA;
    const incrementCycles = deltaA / rateAt(midpoint);
    if (!Number.isFinite(incrementCycles) || incrementCycles <= 0) {
      throw new RangeError('Paris-law integration produced a non-finite cycle increment');
    }
    cycles += incrementCycles;
    const crackLengthM = a0 + (index + 1) * deltaA;
    points.push({
      crackLengthMm: index === steps - 1 ? finalCrackMm : crackLengthM * 1000,
      cycles,
      deltaK: deltaKAt(crackLengthM),
      rateMPerCycle: rateAt(crackLengthM)
    });
  }

  return {
    points,
    totalCycles: cycles,
    initialDeltaK: points[0].deltaK,
    finalDeltaK: points.at(-1).deltaK,
    initialRateMPerCycle: points[0].rateMPerCycle,
    finalRateMPerCycle: points.at(-1).rateMPerCycle,
    initialCrackMm,
    finalCrackMm,
    steps
  };
}

/** Logistic teaching curve; midpoint is the energy midpoint, not a standard DBTT. */
export function charpyTransitionEnergy({
  temperatureC,
  midpointC = 0,
  lowerShelfJ = 20,
  upperShelfJ = 120,
  transitionWidthC = 18
}) {
  if (!Number.isFinite(temperatureC) || !Number.isFinite(midpointC)) {
    throw new RangeError('Temperature values must be finite');
  }
  if (!Number.isFinite(lowerShelfJ) || lowerShelfJ < 0) {
    throw new RangeError('Lower-shelf energy must be finite and non-negative');
  }
  positive(upperShelfJ - lowerShelfJ, 'Upper minus lower shelf energy');
  positive(transitionWidthC, 'Transition width');
  const fraction = 1 / (1 + Math.exp(-(temperatureC - midpointC) / transitionWidthC));
  return lowerShelfJ + (upperShelfJ - lowerShelfJ) * fraction;
}

export function buildCharpyTransitionCurve({
  midpointC = 0,
  lowerShelfJ = 20,
  upperShelfJ = 120,
  transitionWidthC = 18,
  minimumTemperatureC = -100,
  maximumTemperatureC = 150,
  points = 101
} = {}) {
  if (!Number.isFinite(minimumTemperatureC) || !Number.isFinite(maximumTemperatureC)
      || maximumTemperatureC <= minimumTemperatureC) {
    throw new RangeError('Temperature range must be finite and increasing');
  }
  if (!Number.isInteger(points) || points < 20 || points > 1000) {
    throw new RangeError('Curve points must be an integer from 20 to 1000');
  }
  return Array.from({ length: points }, (_, index) => {
    const temperatureC = minimumTemperatureC
      + (maximumTemperatureC - minimumTemperatureC) * index / (points - 1);
    return {
      temperatureC,
      energyJ: charpyTransitionEnergy({
        temperatureC, midpointC, lowerShelfJ, upperShelfJ, transitionWidthC
      })
    };
  });
}
