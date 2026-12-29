// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TTT_CURVES, CCT_CURVES, KM_ALPHA_DEFAULT, timeAtTemperature,
  evaluateIsothermalHold, evaluateContinuousCooling,
  martensiteFractionOfRemainingAustenite, martensiteTemperatureForFraction,
  temperingInterpretation
} from '../heat-treatment.js';

test('TTT and CCT diagrams expose separate, ordered schematic envelopes',()=>{
  for(const diagram of [TTT_CURVES,CCT_CURVES]) for(const product of ['pearlite','bainite']) {
    const start=diagram[product].start,finish=diagram[product].finish;
    assert.ok(start.length>=5&&finish.length>=5);
    assert.deepEqual(start.map(p=>p.temperature),finish.map(p=>p.temperature));
    for(let i=0;i<start.length;i++) {
      assert.ok(start[i].seconds>0&&finish[i].seconds>start[i].seconds);
      if(i) assert.ok(start[i].temperature>start[i-1].temperature);
    }
  }
  assert.notDeepEqual(TTT_CURVES.pearlite.start,CCT_CURVES.pearlite.start);
});

test('time interpolation is logarithmic between tabulated temperatures',()=>{
  const points=[{temperature:300,seconds:1},{temperature:400,seconds:100}];
  assert.equal(timeAtTemperature(points,350),10);
  assert.equal(timeAtTemperature(points,250),null);
});

test('TTT hold distinguishes before-start, ongoing and completed transformations',()=>{
  const early=evaluateIsothermalHold(600,0.1);
  const middle=evaluateIsothermalHold(600,3);
  const late=evaluateIsothermalHold(600,100);
  assert.equal(early.transformations[0].status,'before');
  assert.equal(middle.transformations[0].status,'ongoing');
  assert.equal(late.transformations[0].status,'complete');
  assert.equal(early.mode,'TTT');
});

test('TTT hold outside the schematic product windows does not invent a product',()=>{
  const result=evaluateIsothermalHold(750,100);
  assert.equal(result.status,'outside-model-window');
  assert.deepEqual(result.transformations,[]);
});

test('Koistinen–Marburger starts at zero at Ms and is monotonic below Ms',()=>{
  const atMs=martensiteFractionOfRemainingAustenite(220,220,KM_ALPHA_DEFAULT);
  const lower=martensiteFractionOfRemainingAustenite(100,220,KM_ALPHA_DEFAULT);
  const colder=martensiteFractionOfRemainingAustenite(20,220,KM_ALPHA_DEFAULT);
  assert.equal(atMs.martensite,0);
  assert.ok(lower.martensite>0&&colder.martensite>lower.martensite);
  for(const result of [atMs,lower,colder]) assert.ok(Math.abs(result.martensite+result.retainedAustenite-1)<1e-12);
});

test('M50 and M90 landmarks invert the Koistinen–Marburger relation',()=>{
  const m50=martensiteTemperatureForFraction(220,.5,KM_ALPHA_DEFAULT);
  const m90=martensiteTemperatureForFraction(220,.9,KM_ALPHA_DEFAULT);
  assert.ok(m90<m50&&m50<220);
  assert.ok(Math.abs(martensiteFractionOfRemainingAustenite(m50).martensite-.5)<1e-12);
  assert.ok(Math.abs(martensiteFractionOfRemainingAustenite(m90).martensite-.9)<1e-12);
});

test('CCT cooling-path classification distinguishes slow and fast cooling',()=>{
  const slow=evaluateContinuousCooling({coolingRateCPerSec:.1});
  const fast=evaluateContinuousCooling({coolingRateCPerSec:100});
  assert.equal(slow.transformations.find(p=>p.product==='pearlite').status,'complete');
  assert.equal(fast.transformations.find(p=>p.product==='pearlite').status,'bypassed');
  // Koistinen–Marburger is conditional on austenite remaining at Ms; it does not
  // by itself account for how much austenite diffusional products consumed earlier.
  assert.equal(fast.martensite.martensite,slow.martensite.martensite);
  assert.match(fast.note,/remaining at Ms/);
});

test('CCT martensite estimate applies only to austenite remaining at Ms',()=>{
  const result=evaluateContinuousCooling({coolingRateCPerSec:80,finalTempC:25,msC:250});
  assert.ok(result.martensite.martensite>0);
  assert.ok(result.martensite.retainedAustenite>0);
  assert.equal(Object.hasOwn(result,'phaseFractions'),false);
});

test('tempering interpretation is qualitative and changes across broad regimes',()=>{
  const low=temperingInterpretation(150,1);
  const medium=temperingInterpretation(400,2);
  const high=temperingInterpretation(600,4);
  assert.equal(low.stage,'low');
  assert.equal(medium.stage,'carbide-evolution');
  assert.equal(high.stage,'high');
  assert.match(high.caveat,/qualitative/);
});

test('invalid TTT, CCT, martensite and tempering inputs are rejected',()=>{
  assert.throws(()=>evaluateIsothermalHold(900,1),RangeError);
  assert.throws(()=>evaluateIsothermalHold(600,0),RangeError);
  assert.throws(()=>evaluateContinuousCooling({coolingRateCPerSec:0}),RangeError);
  assert.throws(()=>evaluateContinuousCooling({coolingRateCPerSec:10,austenitizingTempC:700,finalTempC:750}),RangeError);
  assert.throws(()=>martensiteFractionOfRemainingAustenite(20,220,0),RangeError);
  assert.throws(()=>temperingInterpretation(750,1),RangeError);
});
