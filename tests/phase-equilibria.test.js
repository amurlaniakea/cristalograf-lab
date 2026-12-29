// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  IRON_TRANSITIONS,
  celsiusFromKelvin,
  ironPhaseAtTemperature,
  schematicIronGibbs,
  clapeyronSlopeGPaPerK,
  clapeyronTemperatureShiftK
} from '../phase-equilibria.js';

test('pure iron reference sequence is BCC → FCC → BCC → liquid near 1 bar', () => {
  assert.equal(ironPhaseAtTemperature(900).id, 'alpha');
  assert.equal(ironPhaseAtTemperature(1400).id, 'gamma');
  assert.equal(ironPhaseAtTemperature(1700).id, 'delta');
  assert.equal(ironPhaseAtTemperature(1850).id, 'liquid');
});

test('Curie point changes magnetic order without changing alpha-iron structure', () => {
  const below = ironPhaseAtTemperature(IRON_TRANSITIONS.curieK - 1);
  const above = ironPhaseAtTemperature(IRON_TRANSITIONS.curieK + 1);
  assert.equal(below.id, 'alpha');
  assert.equal(above.id, 'alpha');
  assert.equal(below.structure, 'bcc');
  assert.equal(above.structure, 'bcc');
  assert.equal(below.magnetic, 'ferromagnetic');
  assert.equal(above.magnetic, 'paramagnetic');
});

test('canonical reference boundaries switch structure at their upper side', () => {
  assert.equal(ironPhaseAtTemperature(1184.9).id, 'alpha');
  assert.equal(ironPhaseAtTemperature(1185).id, 'gamma');
  assert.equal(ironPhaseAtTemperature(1666.9).id, 'gamma');
  assert.equal(ironPhaseAtTemperature(1667).id, 'delta');
  assert.equal(ironPhaseAtTemperature(1811).id, 'liquid');
});

test('schematic Gibbs curves select the expected stable phase in each interval', () => {
  for (const [temperature, expected] of [[700,'alpha'],[1400,'gamma'],[1700,'delta'],[1850,'liquid']]) {
    const stable = schematicIronGibbs(temperature).filter(phase => phase.stable).map(phase => phase.id);
    assert.deepEqual(stable, [expected]);
  }
});

test('schematic Gibbs curves mark both sides stable at coexistence crossings', () => {
  assert.deepEqual(schematicIronGibbs(1185).filter(p => p.stable).map(p => p.id), ['alpha','gamma']);
  assert.deepEqual(schematicIronGibbs(1667).filter(p => p.stable).map(p => p.id), ['gamma','delta']);
  assert.deepEqual(schematicIronGibbs(1811).filter(p => p.stable).map(p => p.id), ['delta','liquid']);
});

test('Clapeyron slope uses kJ/mol, K and cm3/mol to return GPa/K', () => {
  assert.equal(clapeyronSlopeGPaPerK({deltaHkJPerMol:6,temperatureK:1200,deltaVcm3PerMol:0.5}), 0.01);
  assert.equal(clapeyronSlopeGPaPerK({deltaHkJPerMol:6,temperatureK:1200,deltaVcm3PerMol:-0.5}), -0.01);
  assert.equal(clapeyronTemperatureShiftK({deltaP_GPa:0.1,deltaHkJPerMol:6,temperatureK:1200,deltaVcm3PerMol:0.5}), 10);
});

test('temperature conversion is consistent with the iron reference points', () => {
  assert.ok(Math.abs(celsiusFromKelvin(IRON_TRANSITIONS.alphaGammaK) - 911.85) < 1e-9);
});

test('invalid temperatures and zero molar-volume changes are rejected', () => {
  assert.throws(() => ironPhaseAtTemperature(-1), RangeError);
  assert.throws(() => schematicIronGibbs(Number.NaN), TypeError);
  assert.throws(() => clapeyronSlopeGPaPerK({deltaHkJPerMol:1,temperatureK:0,deltaVcm3PerMol:1}), RangeError);
  assert.throws(() => clapeyronSlopeGPaPerK({deltaHkJPerMol:1,temperatureK:300,deltaVcm3PerMol:0}), RangeError);
  assert.throws(() => clapeyronTemperatureShiftK({deltaP_GPa:1,deltaHkJPerMol:1,temperatureK:300,deltaVcm3PerMol:0}), RangeError);
  assert.throws(() => clapeyronTemperatureShiftK({deltaP_GPa:1,deltaHkJPerMol:0,temperatureK:300,deltaVcm3PerMol:1}), RangeError);
});
