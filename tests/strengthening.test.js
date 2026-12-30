// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import { STRENGTHENING_DEFAULTS, calculateStrengthening, buildGrainSizeCurve } from '../strengthening.js';

test('reference inputs produce four positive illustrative strengthening contributions', () => {
  const result = calculateStrengthening();
  for (const key of ['grainSize', 'dislocations', 'solidSolution', 'precipitation']) {
    assert.ok(result.contributionsMPa[key] > 0, `${key} should be positive`);
  }
  assert.ok(result.totalMPa > result.baseYieldStrengthMPa);
  assert.equal(result.grainSizeMicrometres, STRENGTHENING_DEFAULTS.grainSizeMicrometres);
});

test('Hall–Petch contribution doubles when grain size is reduced fourfold', () => {
  const coarse = calculateStrengthening({ grainSizeMicrometres: 20 });
  const fine = calculateStrengthening({ grainSizeMicrometres: 5 });
  assert.ok(Math.abs(fine.contributionsMPa.grainSize / coarse.contributionsMPa.grainSize - 2) < 1e-12);
});

test('Taylor strengthening follows the square root of dislocation density', () => {
  const low = calculateStrengthening({ dislocationDensityM2: 1e13 });
  const high = calculateStrengthening({ dislocationDensityM2: 4e13 });
  assert.ok(Math.abs(high.contributionsMPa.dislocations / low.contributionsMPa.dislocations - 2) < 1e-12);
});

test('empirical solid-solution contribution follows the square root of concentration', () => {
  const low = calculateStrengthening({ soluteConcentrationWtPercent: 1 });
  const high = calculateStrengthening({ soluteConcentrationWtPercent: 4 });
  assert.ok(Math.abs(high.contributionsMPa.solidSolution / low.contributionsMPa.solidSolution - 2) < 1e-12);
});

test('Orowan estimate scales inversely with obstacle spacing', () => {
  const close = calculateStrengthening({ precipitateSpacingNm: 100 });
  const wide = calculateStrengthening({ precipitateSpacingNm: 200 });
  assert.ok(Math.abs(close.contributionsMPa.precipitation / wide.contributionsMPa.precipitation - 2) < 1e-12);
});

test('mechanism switches remove only their own contributions', () => {
  const result = calculateStrengthening({ include: { grainSize: false, dislocations: true, solidSolution: false, precipitation: true } });
  assert.equal(result.contributionsMPa.grainSize, 0);
  assert.equal(result.contributionsMPa.solidSolution, 0);
  assert.ok(result.contributionsMPa.dislocations > 0);
  assert.ok(result.contributionsMPa.precipitation > 0);
});

test('grain-size sweep is ordered, logarithmic and validates its interval', () => {
  const points = buildGrainSizeCurve({}, { minMicrometres: 1, maxMicrometres: 100, count: 5 });
  assert.equal(points.length, 5);
  assert.ok(points[0].grainSizeMicrometres < points[1].grainSizeMicrometres);
  assert.ok(points[0].yieldStrengthMPa > points.at(-1).yieldStrengthMPa);
  assert.ok(Math.abs(points[1].grainSizeMicrometres / points[0].grainSizeMicrometres - 100 ** 0.25) < 1e-10);
  assert.throws(() => buildGrainSizeCurve({}, { minMicrometres: 10, maxMicrometres: 1 }), /exceed/i);
  assert.throws(() => buildGrainSizeCurve({}, { count: 1 }), /integer/i);
});

test('invalid physical inputs and switch values are rejected', () => {
  assert.throws(() => calculateStrengthening({ grainSizeMicrometres: 0 }), /positive/i);
  assert.throws(() => calculateStrengthening({ dislocationDensityM2: -1 }), /non-negative/i);
  assert.throws(() => calculateStrengthening({ poissonRatio: 0.5 }), /poissonRatio/i);
  assert.throws(() => calculateStrengthening({ precipitateDiameterNm: 0.1 }), /larger than/i);
  assert.throws(() => calculateStrengthening({ include: { grainSize: 1 } }), /boolean/i);
  assert.throws(() => calculateStrengthening(null), /object/i);
});
