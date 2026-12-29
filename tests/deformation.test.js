// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {DEFORMATION_COPY,DEFORMATION_PROFILES,DISLOCATION_GEOMETRY,classifyDislocation,deformationProfile,dislocationGeometry} from '../deformation.js';

test('edge, screw and mixed dislocations are classified by b-line angle',()=>{
  assert.equal(dislocationGeometry('edge').kind,'edge');
  assert.equal(dislocationGeometry('edge').angleDegrees,90);
  assert.equal(dislocationGeometry('screw').kind,'screw');
  assert.equal(dislocationGeometry('screw').angleDegrees,0);
  assert.equal(dislocationGeometry('mixed').kind,'mixed');
  assert.ok(Math.abs(dislocationGeometry('mixed').angleDegrees-45)<1e-10);
});

test('dislocation classification is scale invariant and treats line sense as unoriented',()=>{
  assert.equal(classifyDislocation([2,0,0],[0,0,-7]).kind,'edge');
  assert.equal(classifyDislocation([3,0,0],[-5,0,0]).kind,'screw');
  assert.equal(classifyDislocation([1,0,0],[1,0,1]).kind,'mixed');
});

test('invalid dislocation vectors are rejected',()=>{
  assert.throws(()=>classifyDislocation([0,0,0],[1,0,0]),/non-zero/);
  assert.throws(()=>classifyDislocation([1,0],[0,1,0]),/finite 3D vector/);
  assert.throws(()=>dislocationGeometry('climb'),/Unknown dislocation/);
});

test('reference profiles distinguish FCC, BCC, HCP, covalent and ionic materials',()=>{
  assert.equal(DEFORMATION_PROFILES.copper.primarySystems,12);
  assert.equal(DEFORMATION_PROFILES.copper.plane,'{111}');
  assert.equal(DEFORMATION_PROFILES.alphaIron.direction,'⟨111⟩');
  assert.equal(DEFORMATION_PROFILES.magnesium.independentSystems,2);
  assert.equal(DEFORMATION_PROFILES.silicon.primarySystems,null);
  assert.equal(DEFORMATION_PROFILES.sodiumChloride.primarySystems,null);
  for(const profile of Object.values(DEFORMATION_PROFILES)) assert.ok(profile.source.startsWith('https://'));
});

test('Bravais fallback selects illustrative FCC, BCC and HCP examples',()=>{
  assert.equal(deformationProfile(null,'cF').id,'copper');
  assert.equal(deformationProfile(null,'cI').id,'alphaIron');
  assert.equal(deformationProfile(null,'hP').id,'magnesium');
  assert.equal(deformationProfile(null,'aP').profile,null);
});

test('deformation explanations and comparisons are present in ES, EN and FR',()=>{
  for(const language of ['es','en','fr']){
    const copy=DEFORMATION_COPY[language];
    for(const mode of ['edge','screw','mixed']) assert.ok(copy.modes[mode].explain);
    for(const material of ['copper','alphaIron','magnesium','silicon','sodiumChloride','generic']) assert.ok(copy.profiles[material].note);
    assert.ok(copy.caveat&&copy.compareCopperText&&copy.compareSiliconText);
  }
});
