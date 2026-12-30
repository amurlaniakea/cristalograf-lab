// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCharpyTransitionCurve,
  charpyTransitionEnergy,
  criticalCrackLengthMm,
  modeIStressIntensityFactor,
  parisCrackGrowthRate,
  simulateParisGrowth
} from '../fracture.js';

const closeTo = (actual, expected, tolerance = 1e-10) => {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} not within ${tolerance} of ${expected}`);
};

test('Mode-I stress intensity uses the simplified geometry-factor relation', () => {
  closeTo(modeIStressIntensityFactor(100, 0.001, 1.12), 1.12 * 100 * Math.sqrt(Math.PI * 0.001));
  assert.throws(() => modeIStressIntensityFactor(0, 0.001), /positive/);
  assert.throws(() => modeIStressIntensityFactor(100, -0.001), /positive/);
});

test('critical crack length is consistent with Kmax equal to KIC', () => {
  const sizeMm = criticalCrackLengthMm(50, 150, 1.12);
  const reconstructed = modeIStressIntensityFactor(150, sizeMm / 1000, 1.12);
  closeTo(reconstructed, 50, 1e-10);
  assert.ok(criticalCrackLengthMm(50, 300, 1.12) < sizeMm);
  assert.throws(() => criticalCrackLengthMm(50, 0, 1.12), /positive/);
});

test('Paris crack-growth rate follows the power law', () => {
  closeTo(parisCrackGrowthRate(1e-11, 20, 3), 8e-8, 1e-20);
  assert.ok(parisCrackGrowthRate(1e-11, 30, 3) > parisCrackGrowthRate(1e-11, 20, 3));
  assert.throws(() => parisCrackGrowthRate(0, 20, 3), /positive/);
  assert.throws(() => parisCrackGrowthRate(1e-11, 20, 0), /exponent/);
});

test('Paris integration returns increasing crack length and cumulative cycles', () => {
  const result = simulateParisGrowth({
    initialCrackMm:0.5, finalCrackMm:5, stressRangeMPa:100,
    geometryFactor:1.12, coefficient:1e-11, exponent:3, steps:240
  });
  assert.equal(result.points.length, 241);
  assert.equal(result.points[0].crackLengthMm, 0.5);
  assert.equal(result.points.at(-1).crackLengthMm, 5);
  assert.equal(result.points[0].cycles, 0);
  assert.ok(result.totalCycles > 0);
  for (let index = 1; index < result.points.length; index += 1) {
    assert.ok(result.points[index].crackLengthMm > result.points[index - 1].crackLengthMm);
    assert.ok(result.points[index].cycles > result.points[index - 1].cycles);
  }
  assert.ok(result.finalDeltaK > result.initialDeltaK);
  assert.ok(result.finalRateMPerCycle > result.initialRateMPerCycle);
});

test('Paris cycle estimate decreases when stress range increases', () => {
  const options = {initialCrackMm:0.5,finalCrackMm:5,geometryFactor:1.12,coefficient:1e-11,exponent:3,steps:160};
  const low = simulateParisGrowth({...options,stressRangeMPa:80});
  const high = simulateParisGrowth({...options,stressRangeMPa:120});
  assert.ok(high.totalCycles < low.totalCycles);
});

test('Paris integration validates crack dimensions, exponents and numerical resolution', () => {
  const valid = {initialCrackMm:0.5,finalCrackMm:1,stressRangeMPa:100,coefficient:1e-11,exponent:3};
  assert.throws(() => simulateParisGrowth({...valid,finalCrackMm:0.5}), /exceed/);
  assert.throws(() => simulateParisGrowth({...valid,initialCrackMm:0}), /positive/);
  assert.throws(() => simulateParisGrowth({...valid,exponent:11}), /exponent/);
  assert.throws(() => simulateParisGrowth({...valid,steps:10}), /steps/);
});

test('Charpy teaching curve is monotonic and T50 is the selected shelf midpoint', () => {
  closeTo(charpyTransitionEnergy({temperatureC:0,midpointC:0,lowerShelfJ:20,upperShelfJ:120}), 70);
  const cold = charpyTransitionEnergy({temperatureC:-100,midpointC:0,lowerShelfJ:20,upperShelfJ:120});
  const hot = charpyTransitionEnergy({temperatureC:100,midpointC:0,lowerShelfJ:20,upperShelfJ:120});
  assert.ok(cold < 21);
  assert.ok(hot > 119);
  assert.ok(hot > cold);
});

test('Charpy curve builder returns ordered points and validates input', () => {
  const curve = buildCharpyTransitionCurve({midpointC:10,points:81});
  assert.equal(curve.length, 81);
  assert.equal(curve[0].temperatureC, -100);
  assert.equal(curve.at(-1).temperatureC, 150);
  for (let index = 1; index < curve.length; index += 1) {
    assert.ok(curve[index].temperatureC > curve[index - 1].temperatureC);
    assert.ok(curve[index].energyJ > curve[index - 1].energyJ);
  }
  assert.throws(() => buildCharpyTransitionCurve({minimumTemperatureC:50,maximumTemperatureC:0}), /increasing/);
  assert.throws(() => charpyTransitionEnergy({temperatureC:0,lowerShelfJ:120,upperShelfJ:20}), /positive/);
});
