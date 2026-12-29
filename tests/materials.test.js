// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {MATERIALS,MATERIAL_COPY,PRACTICE} from '../materials.js';
import {crystalPositions,crystalMetrics} from '../lattice-core.js';

test('material catalogue contains five documented reference structures',()=>{
  assert.deepEqual(Object.keys(MATERIALS),['copper','alphaIron','magnesium','silicon','sodiumChloride']);
  for(const [id,material] of Object.entries(MATERIALS)){
    assert.ok(material.source.startsWith('https://'),`${id} source`);
    assert.match(material.spaceGroup,/^[A-Z][A-Za-z0-9\-\/]+$/);
    assert.ok(material.spaceGroupNumber>1&&material.spaceGroupNumber<=230);
    assert.ok(crystalPositions(material.bravais,1,material.basis).length>0);
    const expanded=crystalPositions(material.bravais,2,material.basis);
    assert.equal(new Set(expanded.map(site=>site.f.map(value=>value.toFixed(7)).join(','))).size,expanded.length,`${id} supercell sites must be unique`);
    assert.ok(crystalMetrics(material.bravais,material.parameters,material.basis).points>0);
  }
});
test('material cards and guided practice are complete in Spanish, English and French',()=>{
  for(const language of ['es','en','fr']){
    assert.deepEqual(Object.keys(MATERIAL_COPY[language].items).sort(),Object.keys(MATERIALS).sort());
    assert.equal(PRACTICE[language].questions.length,4);
    for(const material of Object.values(MATERIAL_COPY[language].items)) assert.ok(material.basis);
    for(const material of Object.values(MATERIALS)) assert.ok(material.conditions[language]);
    for(const question of PRACTICE[language].questions){
      assert.ok(question.prompt);
      assert.equal(question.choices.length,3);
      assert.ok(question.answer>=0&&question.answer<question.choices.length);
      assert.ok(question.explanation);
    }
  }
});
test('magnesium preset uses the reported hP Wyckoff 2c basis',()=>{
  assert.deepEqual(MATERIALS.magnesium.basis.map(site=>site.position),[[1/3,2/3,1/4],[2/3,1/3,3/4]]);
});

test('mixed-species NaCl does not report a single-radius hard-sphere APF',()=>{
  const material=MATERIALS.sodiumChloride;
  assert.equal(crystalMetrics(material.bravais,material.parameters,material.basis).apf,null);
});
