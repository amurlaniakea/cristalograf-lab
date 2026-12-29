// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MECHANICAL_PROFILES, OFFSET_STRAIN, engineeringStress, engineeringStrain,
  specimenMeasurement, calculateMechanicalProperties
} from '../mechanical-properties.js';

test('engineering stress and strain use original specimen dimensions',()=>{
  assert.equal(engineeringStress(2000,50),40);
  assert.equal(engineeringStrain(.5,50),.01);
  const point=specimenMeasurement({forceN:2000,originalAreaMm2:50,extensionMm:.01,originalGaugeLengthMm:50});
  assert.equal(point.stressMPa,40);
  assert.equal(point.strain,.0002);
});

test('all illustrative profiles return ordered engineering stress-strain curves',()=>{
  for(const id of Object.keys(MECHANICAL_PROFILES)){
    const result=calculateMechanicalProperties(id);
    assert.equal(result.curve.length,241);
    assert.deepEqual(result.curve[0],{strain:0,stressMPa:0});
    assert.equal(result.curve.at(-1).strain,result.fractureStrain);
    for(let i=1;i<result.curve.length;i++) assert.ok(result.curve[i].strain>result.curve[i-1].strain);
    assert.ok(result.toughnessMJm3>0);
  }
});

test('ductile archetypes expose modulus, proof strength, UTS, resilience and ductility',()=>{
  for(const id of ['copper','steel','aluminium']){
    const result=calculateMechanicalProperties(id);
    assert.equal(result.profile.kind,'ductile');
    assert.ok(result.offsetYieldStrengthMPa>0);
    assert.ok(result.offsetYieldStrain>OFFSET_STRAIN);
    const lineStress=result.youngModulusGPa*1000*(result.offsetYieldStrain-OFFSET_STRAIN);
    assert.ok(Math.abs(lineStress-result.offsetYieldStrengthMPa)<1.5);
    assert.ok(result.utsMPa>result.yieldStrengthMPa);
    assert.ok(result.resilienceMJm3>0);
    assert.ok(result.ductilityPercent>0);
  }
});

test('brittle archetype fractures without assigning a metal-style proof strength',()=>{
  const result=calculateMechanicalProperties('ceramic');
  assert.equal(result.profile.kind,'brittle');
  assert.equal(result.yieldStrengthMPa,null);
  assert.equal(result.offsetYieldStrengthMPa,null);
  assert.equal(result.resilienceMJm3,null);
  assert.equal(result.utsMPa,300);
  assert.equal(result.fractureStrain,.001);
  assert.ok(result.curve.every(point=>Math.abs(point.stressMPa-result.youngModulusGPa*1000*point.strain)<1e-9));
});

test('resilience and toughness use area per unit volume with MPa = MJ/m3',()=>{
  const result=calculateMechanicalProperties('steel');
  const expected=result.yieldStrengthMPa**2/(2*result.youngModulusGPa*1000);
  assert.ok(Math.abs(result.resilienceMJm3-expected)<1e-12);
  assert.ok(result.toughnessMJm3>result.resilienceMJm3);
});

test('specimen measurement rejects impossible force, extension and dimensions',()=>{
  assert.throws(()=>engineeringStress(-1,50),RangeError);
  assert.throws(()=>engineeringStress(1,0),RangeError);
  assert.throws(()=>engineeringStrain(-.1,50),RangeError);
  assert.throws(()=>engineeringStrain(.1,0),RangeError);
  assert.throws(()=>specimenMeasurement({forceN:1,originalAreaMm2:50,extensionMm:0,originalGaugeLengthMm:0}),RangeError);
});

test('profile and sampling validation rejects unknown or inconsistent inputs',()=>{
  assert.throws(()=>calculateMechanicalProperties('unknown'),RangeError);
  assert.throws(()=>calculateMechanicalProperties('steel',{samples:10}),RangeError);
  assert.throws(()=>calculateMechanicalProperties('steel',{samples:3000}),RangeError);
  assert.throws(()=>calculateMechanicalProperties({...MECHANICAL_PROFILES.steel,fractureStrain:.01}),RangeError);
});

test('the four profile archetypes are explicit and use no external test data',()=>{
  assert.deepEqual(Object.keys(MECHANICAL_PROFILES),['copper','steel','aluminium','ceramic']);
  for(const profile of Object.values(MECHANICAL_PROFILES)){
    assert.ok(profile.name.length>4);
    assert.ok(profile.E_GPa>0&&profile.UTS_MPa>0);
  }
});
