// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {BRAVAIS,centeringPositions,defaultParameters,calculateMetrics,calculateHcpMetrics,latticeVectors,millerPlane,atomPositions} from '../lattice-core.js';

test('contains exactly the 14 valid Bravais types',()=>{
  assert.equal(Object.keys(BRAVAIS).length,14);
  assert.deepEqual(new Set(Object.keys(BRAVAIS)),new Set(['aP','mP','mC','oP','oC','oI','oF','tP','tI','hP','hR','cP','cI','cF']));
});
test('conventional-cell lattice point counts are correct',()=>{
  assert.equal(centeringPositions('cP').length,1);
  assert.equal(centeringPositions('cI').length,2);
  assert.equal(centeringPositions('cF').length,4);
  assert.equal(centeringPositions('hR').length,3);
});
test('canonical cubic hard-sphere APF values are recovered',()=>{
  assert.ok(Math.abs(calculateMetrics('cP',defaultParameters('cP')).apf-Math.PI/6)<1e-9);
  assert.ok(Math.abs(calculateMetrics('cI',defaultParameters('cI')).apf-Math.sqrt(3)*Math.PI/8)<1e-9);
  assert.ok(Math.abs(calculateMetrics('cF',defaultParameters('cF')).apf-Math.PI/(3*Math.sqrt(2)))<1e-9);
});
test('ideal HCP is a two-site basis on hP and has close packing',()=>{
  const metrics=calculateHcpMetrics(defaultParameters('hP'));
  assert.equal(metrics.points,2);
  assert.equal(metrics.coordination,12);
  assert.ok(Math.abs(metrics.apf-Math.PI/(3*Math.sqrt(2)))<1e-6);
});
test('canonical cubic coordination numbers are 6, 8 and 12',()=>{
  assert.deepEqual(['cP','cI','cF'].map(code=>calculateMetrics(code,defaultParameters(code)).coordination),[6,8,12]);
});
test('orthogonal systems produce mutually orthogonal basis vectors',()=>{
  for(const code of ['cP','tP','oP']){
    const v=latticeVectors(defaultParameters(code));
    const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
    assert.ok(Math.abs(dot(v[0],v[1]))<1e-9);
    assert.ok(Math.abs(dot(v[0],v[2]))<1e-9);
    assert.ok(Math.abs(dot(v[1],v[2]))<1e-9);
  }
});
test('Miller plane intersections remain on requested plane',()=>{
  for(const [h,k,l] of [[1,1,1],[1,1,0],[-1,1,1],[0,0,1]]){
    const plane=millerPlane(h,k,l);
    assert.ok(plane.vertices.length>=3);
    for(const [x,y,z] of plane.vertices) assert.ok(Math.abs(h*x+k*y+l*z-plane.constant)<1e-7);
  }
});
test('supercell atom site count scales with volume',()=>{
  assert.equal(atomPositions('cI',2).length,16);
  assert.equal(atomPositions('cF',3).length,108);
});
test('rejects invalid lattice and Miller inputs',()=>{
  assert.throws(()=>centeringPositions('not-a-lattice'),RangeError);
  assert.throws(()=>millerPlane(0,0,0),RangeError);
  assert.throws(()=>latticeVectors({a:1,b:1,c:1,alpha:90,beta:90,gamma:180}),RangeError);
});
