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

test('crystal basis expands Bravais positions into real conventional-cell atom counts',async()=>{
  const {crystalPositions}=await import('../lattice-core.js');
  const fccBasis=[{position:[0,0,0],element:'X',color:'#ffffff'}];
  const diamondBasis=[...fccBasis,{position:[.25,.25,.25],element:'X',color:'#ffffff'}];
  assert.equal(crystalPositions('cF',1,fccBasis).length,4);
  assert.equal(crystalPositions('cF',1,diamondBasis).length,8);
  const supercell=crystalPositions('cF',2,diamondBasis);
  assert.equal(supercell.length,64);
  assert.equal(new Set(supercell.map(site=>site.f.map(value=>value.toFixed(7)).join(','))).size,64);
});
test('basis expansion retains distinct species in rock-salt geometry',async()=>{
  const {crystalPositions}=await import('../lattice-core.js');
  const basis=[{position:[0,0,0],element:'Na'},{position:[.5,.5,.5],element:'Cl'}];
  const atoms=crystalPositions('cF',1,basis);
  assert.equal(atoms.length,8);
  assert.equal(atoms.filter(atom=>atom.element==='Na').length,4);
  assert.equal(atoms.filter(atom=>atom.element==='Cl').length,4);
  assert.equal(crystalPositions('cF',2,basis).length,64);
});
test('crystal metrics recover coordination shells for representative prototypes',async()=>{
  const {crystalMetrics}=await import('../lattice-core.js');
  const {MATERIALS}=await import('../materials.js');
  const expected={copper:[4,12,2.556,.74048],alphaIron:[2,8,2.482,.68017],magnesium:[2,12,3.197,.73624],silicon:[8,4,2.352,.34009],sodiumChloride:[8,6,2.820,null]};
  for(const [id,[atoms,coordination,nearest,apf]] of Object.entries(expected)){
    const material=MATERIALS[id],metrics=crystalMetrics(material.bravais,material.parameters,material.basis);
    assert.equal(metrics.points,atoms,`${id} atoms/ions per conventional cell`);
    assert.equal(metrics.coordination,coordination,id);
    assert.ok(Math.abs(metrics.nearest-nearest)<.002,id);
    if(apf===null)assert.equal(metrics.apf,null,id);
    else assert.ok(Math.abs(metrics.apf-apf)<.0001,id);
  }
  assert.equal(crystalMetrics('cF',MATERIALS.sodiumChloride.parameters,MATERIALS.sodiumChloride.basis).apf,null);
});
test('crystal basis validation rejects malformed fractional positions',async()=>{
  const {crystalPositions}=await import('../lattice-core.js');
  assert.throws(()=>crystalPositions('cF',1,[{position:[1,0,0],element:'X'}]),RangeError);
  assert.throws(()=>crystalPositions('cF',1,[]),TypeError);
  assert.throws(()=>crystalPositions('cF',1,[{position:[0,0,0],element:'X',radiusScale:0}]),RangeError);
  assert.throws(()=>crystalPositions('cF',1,[{position:[0,0,0],element:'Na'},{position:[1/2,1/2,0],element:'Cl'}]),RangeError);
});
