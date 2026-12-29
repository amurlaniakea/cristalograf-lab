// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GAS_CONSTANT, partitionRatio, tieLineAtTemperature, leverRule,
  equilibriumAt, buildPhaseDiagram, validateBinaryParameters
} from '../binary-phase.js';

const reference = { meltingA:900, meltingB:1500, fusionA:10, fusionB:15 };
const close = (actual, expected, tolerance=1e-8) => assert.ok(Math.abs(actual-expected)<=tolerance, `${actual} != ${expected}`);

test('partition ratio is unity at each pure-component melting point', () => {
  close(partitionRatio(900,900,10),1);
  close(partitionRatio(1500,1500,15),1);
  assert.ok(GAS_CONSTANT>8.3 && GAS_CONSTANT<8.4);
});

test('ideal binary tie-line satisfies both component partition relations', () => {
  const tie=tieLineAtTemperature(1100,reference);
  assert.ok(tie);
  close(tie.xLiquid/tie.xSolid,tie.partitionA);
  close((1-tie.xLiquid)/(1-tie.xSolid),tie.partitionB);
  close(tie.xSolid,0.56294455,1e-7);
  close(tie.xLiquid,0.71777460,1e-7);
});

test('lever rule conserves the overall composition and phase fractions', () => {
  const tie=tieLineAtTemperature(1100,reference);
  const fractions=leverRule(0.64,tie.xLiquid,tie.xSolid);
  close(fractions.liquid+fractions.solid,1);
  close(fractions.liquid*tie.xLiquid+fractions.solid*tie.xSolid,0.64);
  close(fractions.liquid,0.49767763,1e-7);
});

test('equilibrium identifies two phases and returns lever-rule fractions inside the lens', () => {
  const result=equilibriumAt(1100,0.64,reference);
  assert.equal(result.phase,'two-phase');
  close(result.fractions.liquid+result.fractions.solid,1);
});

test('all-solid and all-liquid limits are recovered outside the melting interval', () => {
  assert.equal(equilibriumAt(700,0.5,reference).phase,'solid');
  assert.equal(equilibriumAt(1700,0.5,reference).phase,'liquid');
});

test('single-phase fields are selected on either side of the tie-line', () => {
  assert.equal(equilibriumAt(1100,0.2,reference).phase,'solid');
  assert.equal(equilibriumAt(1100,0.9,reference).phase,'liquid');
});

test('reversing the component melting order preserves tie-line and mass balance', () => {
  const reversed={meltingA:1500,meltingB:900,fusionA:15,fusionB:10};
  const tie=tieLineAtTemperature(1100,reversed);
  assert.ok(tie);
  const x0=(tie.xLiquid+tie.xSolid)/2;
  const result=equilibriumAt(1100,x0,reversed);
  assert.equal(result.phase,'two-phase');
  close(result.fractions.liquid*tie.xLiquid+result.fractions.solid*tie.xSolid,x0);
});

test('pure-component melting endpoint reports coexistence without invented fractions', () => {
  const result=equilibriumAt(900,1,reference);
  assert.equal(result.phase,'coexistence');
  assert.equal(result.fractions,null);
});

test('equal pure melting points produce no artificial two-phase lens', () => {
  const equal={meltingA:1200,meltingB:1200,fusionA:12,fusionB:12};
  assert.deepEqual(buildPhaseDiagram(equal).points,[]);
  assert.equal(equilibriumAt(900,0.4,equal).phase,'solid');
  assert.equal(equilibriumAt(1500,0.4,equal).phase,'liquid');
});

test('calculated diagram boundaries stay within mole-fraction bounds and increase in temperature', () => {
  const diagram=buildPhaseDiagram(reference,120);
  assert.ok(diagram.points.length>20);
  for(let i=0;i<diagram.points.length;i++){
    const point=diagram.points[i];
    assert.ok(point.xSolid>=0 && point.xSolid<=1);
    assert.ok(point.xLiquid>=0 && point.xLiquid<=1);
    if(i) assert.ok(point.temperature>diagram.points[i-1].temperature);
  }
});

test('invalid compositions, temperatures and thermodynamic parameters are rejected', () => {
  assert.throws(()=>equilibriumAt(1100,1.1,reference),RangeError);
  assert.throws(()=>equilibriumAt(0,0.5,reference),RangeError);
  assert.throws(()=>validateBinaryParameters({...reference,fusionA:0}),RangeError);
  assert.throws(()=>buildPhaseDiagram(reference,1),RangeError);
  assert.throws(()=>leverRule(0.5,0.5,0.5),RangeError);
});
