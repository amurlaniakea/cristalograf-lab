/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */

export const OFFSET_STRAIN = 0.002;

// Teaching archetypes only. These values are deliberately not assigned to a
// commercial grade or presented as certified design/test data.
export const MECHANICAL_PROFILES = Object.freeze({
  copper: Object.freeze({
    id: 'copper', kind: 'ductile', name: 'Ductile copper-like metal',
    E_GPa: 117, yieldMPa: 70, UTS_MPa: 220,
    strainAtUTS: 0.22, fractureStrain: 0.42,
    fractureStressRatio: 0.66, hardeningExponent: 1.35
  }),
  steel: Object.freeze({
    id: 'steel', kind: 'ductile', name: 'Structural-steel-like metal',
    E_GPa: 200, yieldMPa: 250, UTS_MPa: 420,
    strainAtUTS: 0.12, fractureStrain: 0.25,
    fractureStressRatio: 0.72, hardeningExponent: 1.28
  }),
  aluminium: Object.freeze({
    id: 'aluminium', kind: 'ductile', name: 'Aluminium-alloy-like metal',
    E_GPa: 69, yieldMPa: 275, UTS_MPa: 310,
    strainAtUTS: 0.08, fractureStrain: 0.14,
    fractureStressRatio: 0.78, hardeningExponent: 1.18
  }),
  ceramic: Object.freeze({
    id: 'ceramic', kind: 'brittle', name: 'Brittle ceramic-like solid',
    E_GPa: 300, yieldMPa: null, UTS_MPa: 300,
    strainAtUTS: 0.001, fractureStrain: 0.001,
    fractureStressRatio: 1, hardeningExponent: null
  })
});

const positive = (value, label) => {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${label} must be finite and positive`);
  return value;
};

export function engineeringStress(forceN, originalAreaMm2) {
  if (!Number.isFinite(forceN) || forceN < 0) throw new RangeError('Force must be finite and non-negative');
  positive(originalAreaMm2, 'Original area');
  return forceN / originalAreaMm2; // N/mm² = MPa
}

export function engineeringStrain(extensionMm, originalGaugeLengthMm) {
  if (!Number.isFinite(extensionMm) || extensionMm < 0) throw new RangeError('Extension must be finite and non-negative');
  positive(originalGaugeLengthMm, 'Original gauge length');
  return extensionMm / originalGaugeLengthMm;
}

export function specimenMeasurement({ forceN, originalAreaMm2, extensionMm, originalGaugeLengthMm }) {
  return {
    stressMPa: engineeringStress(forceN, originalAreaMm2),
    strain: engineeringStrain(extensionMm, originalGaugeLengthMm),
    forceN, originalAreaMm2, extensionMm, originalGaugeLengthMm
  };
}

function validateProfile(profile) {
  if (!profile || !['ductile', 'brittle'].includes(profile.kind)) throw new TypeError('Unknown mechanical profile');
  positive(profile.E_GPa, 'Young modulus');
  positive(profile.UTS_MPa, 'Ultimate tensile strength');
  positive(profile.fractureStrain, 'Fracture strain');
  if (profile.kind === 'ductile') {
    positive(profile.yieldMPa, 'Yield strength');
    positive(profile.strainAtUTS, 'Uniform strain');
    positive(profile.fractureStressRatio, 'Fracture stress ratio');
    positive(profile.hardeningExponent, 'Hardening exponent');
    if (!(profile.yieldMPa < profile.UTS_MPa && profile.strainAtUTS < profile.fractureStrain && profile.fractureStrain < 1)) {
      throw new RangeError('Ductile profile parameters are inconsistent');
    }
    if (!(profile.fractureStressRatio > 0 && profile.fractureStressRatio <= 1)) throw new RangeError('Fracture stress ratio must be in (0, 1]');
  } else if (profile.strainAtUTS !== profile.fractureStrain) {
    throw new RangeError('Brittle archetype must reach its peak at fracture');
  }
  return profile;
}

function resolveProfile(profileOrId) {
  const profile = typeof profileOrId === 'string' ? MECHANICAL_PROFILES[profileOrId] : profileOrId;
  if (!profile) throw new RangeError(`Unknown profile: ${profileOrId}`);
  return validateProfile(profile);
}

function interpolateOffsetYield(curve, elasticModulusMPa) {
  let previous = null;
  for (const point of curve) {
    const offsetLine = elasticModulusMPa * (point.strain - OFFSET_STRAIN);
    const difference = point.stressMPa - offsetLine;
    if (previous && previous.difference >= 0 && difference <= 0) {
      const fraction = previous.difference / (previous.difference - difference);
      return {
        strain: previous.point.strain + fraction * (point.strain - previous.point.strain),
        stressMPa: previous.point.stressMPa + fraction * (point.stressMPa - previous.point.stressMPa)
      };
    }
    previous = { point, difference };
  }
  return null;
}

function integrateCurve(curve) {
  let area = 0;
  for (let index = 1; index < curve.length; index += 1) {
    const left = curve[index - 1], right = curve[index];
    area += (right.strain - left.strain) * (left.stressMPa + right.stressMPa) / 2;
  }
  return area; // MPa = MJ m^-3
}

export function calculateMechanicalProperties(profileOrId, options = {}) {
  const profile = resolveProfile(profileOrId);
  const samples = options.samples ?? 240;
  if (!Number.isInteger(samples) || samples < 40 || samples > 2000) throw new RangeError('Samples must be an integer from 40 to 2000');

  const modulusMPa = profile.E_GPa * 1000;
  const curve = [];
  if (profile.kind === 'brittle') {
    for (let index = 0; index <= samples; index += 1) {
      const strain = profile.fractureStrain * index / samples;
      curve.push({ strain, stressMPa: modulusMPa * strain });
    }
  } else {
    const yieldStrain = profile.yieldMPa / modulusMPa;
    const elasticSamples = Math.max(2, Math.round(samples * 0.08));
    const plasticSamples = Math.max(10, Math.round(samples * 0.52));
    const neckingSamples = samples - elasticSamples - plasticSamples;
    if (neckingSamples < 2) throw new RangeError('Samples must leave at least two points for necking');
    for (let index = 0; index <= elasticSamples; index += 1) {
      const strain = yieldStrain * index / elasticSamples;
      curve.push({ strain, stressMPa: modulusMPa * strain });
    }
    for (let index = 1; index <= plasticSamples; index += 1) {
      const fraction = index / plasticSamples;
      const strain = yieldStrain + fraction * (profile.strainAtUTS - yieldStrain);
      const stressMPa = profile.yieldMPa + (profile.UTS_MPa - profile.yieldMPa) * Math.pow(fraction, profile.hardeningExponent);
      curve.push({ strain, stressMPa });
    }
    const uniformEnd = curve[curve.length - 1];
    for (let index = 1; index <= neckingSamples; index += 1) {
      const fraction = index / neckingSamples;
      curve.push({
        strain: profile.strainAtUTS + fraction * (profile.fractureStrain - profile.strainAtUTS),
        stressMPa: profile.UTS_MPa * (1 - (1 - profile.fractureStressRatio) * fraction)
      });
    }
    // Keep an explicit point at the uniform-strain maximum after sampling.
    if (curve[elasticSamples + plasticSamples] !== uniformEnd) throw new Error('Curve construction invariant failed');
  }

  const offsetYield = profile.kind === 'ductile' ? interpolateOffsetYield(curve, modulusMPa) : null;
  const yieldStrain = profile.kind === 'ductile' ? profile.yieldMPa / modulusMPa : null;
  const resilience = profile.kind === 'ductile' ? profile.yieldMPa ** 2 / (2 * modulusMPa) : null;
  const toughness = integrateCurve(curve);

  return {
    profile: { ...profile }, curve,
    youngModulusGPa: profile.E_GPa,
    yieldStrengthMPa: profile.yieldMPa,
    offsetYieldStrengthMPa: offsetYield?.stressMPa ?? null,
    offsetYieldStrain: offsetYield?.strain ?? null,
    utsMPa: profile.UTS_MPa,
    strainAtUTS: profile.strainAtUTS,
    fractureStrain: profile.fractureStrain,
    ductilityPercent: profile.fractureStrain * 100,
    resilienceMJm3: resilience,
    toughnessMJm3: toughness,
    elasticYieldStrain: yieldStrain,
    offsetMethod: OFFSET_STRAIN
  };
}
