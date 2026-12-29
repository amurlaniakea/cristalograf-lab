// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {LEARNING,millerIntercept,millerTeaching} from '../learning-content.js';

const latticeCodes=['aP','mP','mC','oP','oC','oI','oF','tP','tI','hP','hR','cP','cI','cF'];

test('learning guide documents all fourteen Bravais lattices in ES, EN and FR',()=>{
  for(const language of ['es','en','fr']){
    assert.deepEqual(Object.keys(LEARNING[language].lattices).sort(),[...latticeCodes].sort());
    for(const code of latticeCodes){
      const lesson=LEARNING[language].lattices[code];
      for(const field of ['title','symmetry','points','observation','example','source','url']) assert.ok(lesson[field],`${language}/${code}/${field}`);
    }
  }
});

test('Miller intercepts handle zero and negative indices',()=>{
  assert.equal(millerIntercept(0,'b','en'),'∞ · parallel to axis b');
  assert.equal(millerIntercept(-2,'c','es'),'−c/2');
  assert.equal(millerIntercept(1,'a','fr'),'a');
});

test('Miller teaching returns equation, intercepts and reciprocal-space explanation',()=>{
  const guide=millerTeaching(1,-1,2,'en');
  assert.equal(guide.valid,true);
  assert.equal(guide.equation,'x − y + 2z = C');
  assert.equal(guide.intercepts,'a  ·  −b  ·  c/2');
  assert.match(guide.normal,/reciprocal basis/);
});

test('zero Miller triplet and non-integer indices are rejected pedagogically',()=>{
  assert.equal(millerTeaching(0,0,0,'es').valid,false);
  assert.equal(millerTeaching(2,0,-1,'en').equation,'2x − z = C');
  assert.equal(millerTeaching(1.5,0,1,'fr').valid,false);
});
