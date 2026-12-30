/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */

export const STRENGTHENING_DEFAULTS = Object.freeze({
  baseYieldStrengthMPa: 70,
  grainSizeMicrometres: 15,
  hallPetchCoefficientMPaSqrtM: 0.18,
  dislocationDensityM2: 1e14,
  shearModulusGPa: 26,
  burgersVectorNm: 0.256,
  taylorFactor: 3.06,
  dislocationInteractionFactor: 0.25,
  soluteConcentrationWtPercent: 2,
  solidSolutionCoefficientMPaPerSqrtWtPercent: 18,
  precipitateDiameterNm: 25,
  precipitateSpacingNm: 200,
  poissonRatio: 0.30,
  include: Object.freeze({ grainSize: true, dislocations: true, solidSolution: true, precipitation: true })
});

const isFiniteNumber = value => typeof value === 'number' && Number.isFinite(value);
const positive = (value, name) => {
  if (!isFiniteNumber(value) || value <= 0) throw new RangeError(`${name} must be a finite positive number`);
};
const nonNegative = (value, name) => {
  if (!isFiniteNumber(value) || value < 0) throw new RangeError(`${name} must be a finite non-negative number`);
};

/**
 * First-order comparison of four strengthening contributions.
 * Units: MPa, µm, GPa, nm, wt-% and m^-2 as named in the input keys.
 * The result is a teaching estimate, not a composition-specific material model.
 */
export function calculateStrengthening(parameters = {}) {
  if (!parameters || typeof parameters !== 'object' || Array.isArray(parameters)) {
    throw new TypeError('parameters must be an object');
  }
  const input = {
    ...STRENGTHENING_DEFAULTS,
    ...parameters,
    include: { ...STRENGTHENING_DEFAULTS.include, ...(parameters.include ?? {}) }
  };

  positive(input.baseYieldStrengthMPa, 'baseYieldStrengthMPa');
  positive(input.grainSizeMicrometres, 'grainSizeMicrometres');
  nonNegative(input.hallPetchCoefficientMPaSqrtM, 'hallPetchCoefficientMPaSqrtM');
  nonNegative(input.dislocationDensityM2, 'dislocationDensityM2');
  positive(input.shearModulusGPa, 'shearModulusGPa');
  positive(input.burgersVectorNm, 'burgersVectorNm');
  positive(input.taylorFactor, 'taylorFactor');
  nonNegative(input.dislocationInteractionFactor, 'dislocationInteractionFactor');
  nonNegative(input.soluteConcentrationWtPercent, 'soluteConcentrationWtPercent');
  nonNegative(input.solidSolutionCoefficientMPaPerSqrtWtPercent, 'solidSolutionCoefficientMPaPerSqrtWtPercent');
  positive(input.precipitateDiameterNm, 'precipitateDiameterNm');
  positive(input.precipitateSpacingNm, 'precipitateSpacingNm');
  if (input.precipitateDiameterNm <= input.burgersVectorNm) {
    throw new RangeError('precipitateDiameterNm must be larger than burgersVectorNm');
  }
  if (!isFiniteNumber(input.poissonRatio) || input.poissonRatio < 0 || input.poissonRatio >= 0.5) {
    throw new RangeError('poissonRatio must be in [0, 0.5)');
  }
  for (const key of ['grainSize', 'dislocations', 'solidSolution', 'precipitation']) {
    if (typeof input.include[key] !== 'boolean') throw new TypeError(`include.${key} must be boolean`);
  }

  const shearModulusPa = input.shearModulusGPa * 1e9;
  const burgersVectorM = input.burgersVectorNm * 1e-9;
  const grainSizeM = input.grainSizeMicrometres * 1e-6;
  const precipitateDiameterM = input.precipitateDiameterNm * 1e-9;
  const precipitateSpacingM = input.precipitateSpacingNm * 1e-9;

  const rawContributions = {
    grainSize: input.hallPetchCoefficientMPaSqrtM / Math.sqrt(grainSizeM),
    dislocations: input.taylorFactor * input.dislocationInteractionFactor * shearModulusPa * burgersVectorM * Math.sqrt(input.dislocationDensityM2) / 1e6,
    solidSolution: input.solidSolutionCoefficientMPaPerSqrtWtPercent * Math.sqrt(input.soluteConcentrationWtPercent),
    precipitation: input.taylorFactor * shearModulusPa * burgersVectorM /
      (2 * Math.PI * Math.sqrt(1 - input.poissonRatio) * precipitateSpacingM) *
      Math.log(precipitateDiameterM / burgersVectorM) / 1e6
  };

  const contributions = Object.fromEntries(Object.entries(rawContributions).map(([key, value]) => [
    key,
    input.include[key] ? value : 0
  ]));
  const totalMPa = input.baseYieldStrengthMPa + Object.values(contributions).reduce((sum, value) => sum + value, 0);
  if (!Number.isFinite(totalMPa)) throw new RangeError('calculated strength is not finite');

  return {
    baseYieldStrengthMPa: input.baseYieldStrengthMPa,
    rawContributionsMPa: rawContributions,
    contributionsMPa: contributions,
    include: input.include,
    totalMPa,
    grainSizeMicrometres: input.grainSizeMicrometres
  };
}

/** Log-spaced grain-size sweep for the Hall–Petch teaching plot. */
export function buildGrainSizeCurve(parameters = {}, { minMicrometres = 0.5, maxMicrometres = 200, count = 48 } = {}) {
  positive(minMicrometres, 'minMicrometres');
  positive(maxMicrometres, 'maxMicrometres');
  if (maxMicrometres <= minMicrometres) throw new RangeError('maxMicrometres must exceed minMicrometres');
  if (!Number.isInteger(count) || count < 2 || count > 1000) throw new RangeError('count must be an integer from 2 to 1000');
  const logMin = Math.log(minMicrometres);
  const logRange = Math.log(maxMicrometres) - logMin;
  return Array.from({ length: count }, (_, index) => {
    const grainSizeMicrometres = Math.exp(logMin + logRange * index / (count - 1));
    const result = calculateStrengthening({ ...parameters, grainSizeMicrometres });
    return { grainSizeMicrometres, yieldStrengthMPa: result.totalMPa };
  });
}
