/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  arrheniusDiffusivity,
  buildDiffusionProfile,
  carburizingDepthMm,
  characteristicDiffusionDistanceMm,
  complementaryErrorFunction,
  fickFirstLawFlux,
  fickSecondLawConcentration
} from '../diffusion.js';

const close = (actual, expected, tolerance = 1e-8) => assert.ok(Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)), `${actual} != ${expected}`);

test('Fick first law returns the signed steady-state flux through a slab', () => {
  const result = fickFirstLawFlux({ diffusivityM2S: 1e-10, leftConcentrationMolM3: 1000, rightConcentrationMolM3: 100, thicknessM: 0.01 });
  close(result.fluxMolM2S, 9e-6, 1e-12);
  close(result.concentrationGradientMolM4, -90000, 1e-12);
  assert.equal(result.direction, '+x');
});

test('Fick first law reverses direction and reports zero when concentrations match', () => {
  const reversed = fickFirstLawFlux({ diffusivityM2S: 1e-10, leftConcentrationMolM3: 100, rightConcentrationMolM3: 1000, thicknessM: 0.01 });
  const zero = fickFirstLawFlux({ diffusivityM2S: 1e-10, leftConcentrationMolM3: 100, rightConcentrationMolM3: 100, thicknessM: 0.01 });
  assert.equal(reversed.direction, '−x');
  assert.equal(zero.direction, 'none');
  assert.equal(zero.fluxMolM2S, 0);
});

test('Arrhenius diffusivity reproduces the NPTEL carburizing example parameters', () => {
  const result = arrheniusDiffusivity({ preExponentialM2S: 0.7e-4, activationEnergyKJMol: 157, temperatureC: 927 });
  close(result.temperatureK, 1200.15, 1e-12);
  close(result.diffusivityM2S, 1.028143e-11, 2e-6);
  assert.ok(result.exponent < 0);
});

test('Arrhenius diffusivity increases with temperature for positive activation energy', () => {
  const cold = arrheniusDiffusivity({ preExponentialM2S: 1e-5, activationEnergyKJMol: 100, temperatureC: 700 });
  const hot = arrheniusDiffusivity({ preExponentialM2S: 1e-5, activationEnergyKJMol: 100, temperatureC: 900 });
  assert.ok(hot.diffusivityM2S > cold.diffusivityM2S);
});

test('complementary error function is bounded and returns reference landmarks', () => {
  close(complementaryErrorFunction(0), 1, 1e-7);
  close(complementaryErrorFunction(0.5), 0.4795001, 2e-7);
  assert.ok(complementaryErrorFunction(5) < 2e-12);
});

test('Fick second-law profile starts at the surface value and approaches the initial bulk value', () => {
  const args = { initialConcentration: 0.2, surfaceConcentration: 1.2, diffusivityM2S: 1e-11, timeS: 36000 };
  close(fickSecondLawConcentration({ ...args, depthM: 0 }), 1.2, 1e-8);
  assert.ok(fickSecondLawConcentration({ ...args, depthM: 0.0002 }) > fickSecondLawConcentration({ ...args, depthM: 0.001 }));
  close(fickSecondLawConcentration({ ...args, depthM: 0.1 }), 0.2, 1e-8);
});

test('the concentration at a fixed depth increases with diffusion time during enrichment', () => {
  const concentrationAt = timeS => fickSecondLawConcentration({ initialConcentration: 0.2, surfaceConcentration: 1.2, diffusivityM2S: 1e-11, timeS, depthM: 0.0005 });
  assert.ok(concentrationAt(72000) > concentrationAt(36000));
});

test('carburizing target depth reproduces the selected concentration and scales with square root of time', () => {
  const input = { initialConcentration: 0.2, surfaceConcentration: 1.2, targetConcentration: 0.6, diffusivityM2S: 1e-11, timeS: 36000 };
  const depth = carburizingDepthMm(input);
  close(fickSecondLawConcentration({ ...input, depthM: depth / 1000 }), input.targetConcentration, 1e-7);
  const doubledTimeDepth = carburizingDepthMm({ ...input, timeS: 2 * input.timeS });
  close(doubledTimeDepth / depth, Math.sqrt(2), 1e-8);
});

test('characteristic diffusion length is sqrt(Dt) in millimetres', () => {
  close(characteristicDiffusionDistanceMm(1e-11, 36000), 0.6, 1e-12);
});

test('profile builder returns ordered points and preserves both endpoints', () => {
  const profile = buildDiffusionProfile({ initialConcentration: 0.2, surfaceConcentration: 1.2, diffusivityM2S: 1e-11, timeS: 36000, maxDepthMm: 2, points: 21 });
  assert.equal(profile.length, 21);
  assert.equal(profile[0].depthMm, 0);
  assert.equal(profile.at(-1).depthMm, 2);
  assert.ok(profile.every((point, index) => index === 0 || point.depthMm > profile[index - 1].depthMm));
  assert.ok(profile.every((point, index) => index === 0 || point.concentration <= profile[index - 1].concentration));
});

test('diffusion calculations reject invalid dimensions, temperatures, concentrations and sample counts', () => {
  assert.throws(() => fickFirstLawFlux({ diffusivityM2S: 0, leftConcentrationMolM3: 1, rightConcentrationMolM3: 0, thicknessM: 1 }), RangeError);
  assert.throws(() => fickFirstLawFlux({ diffusivityM2S: 1, leftConcentrationMolM3: -1, rightConcentrationMolM3: 0, thicknessM: 1 }), RangeError);
  assert.throws(() => arrheniusDiffusivity({ preExponentialM2S: 1e-5, activationEnergyKJMol: 10, temperatureC: -300 }), RangeError);
  assert.throws(() => arrheniusDiffusivity({ preExponentialM2S: 1e-5, activationEnergyKJMol: -1, temperatureC: 500 }), RangeError);
  assert.throws(() => fickSecondLawConcentration({ initialConcentration: 0.2, surfaceConcentration: 1.2, diffusivityM2S: 1e-11, timeS: 0, depthM: 0 }), RangeError);
  assert.throws(() => carburizingDepthMm({ initialConcentration: 0.2, surfaceConcentration: 1.2, targetConcentration: 0.2, diffusivityM2S: 1e-11, timeS: 10 }), RangeError);
  assert.throws(() => buildDiffusionProfile({ initialConcentration: 0.2, surfaceConcentration: 1.2, diffusivityM2S: 1e-11, timeS: 10, maxDepthMm: 2, points: 1 }), RangeError);
});
