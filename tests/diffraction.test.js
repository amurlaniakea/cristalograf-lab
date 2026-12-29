// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {MATERIALS} from '../materials.js';
import {CU_KA1_ANGSTROM,braggTwoTheta,interplanarSpacing,structureFactorSquared,simulatePowderPattern,powderProfileAt} from '../diffraction.js';
import {readFile} from 'node:fs/promises';

const close=(actual,expected,tolerance=1e-3)=>assert.ok(Math.abs(actual-expected)<=tolerance,`${actual} differs from ${expected}`);

test('Bragg law returns the Cu 111 reference angle for Cu Kα1',()=>{
  const d=interplanarSpacing(MATERIALS.copper,1,1,1);
  close(d,2.0871,1e-3);
  close(braggTwoTheta(d,CU_KA1_ANGSTROM),43.3181,0.002);
});

test('cubic and hexagonal interplanar spacings use the correct metric',()=>{
  close(interplanarSpacing(MATERIALS.copper,2,0,0),MATERIALS.copper.parameters.a/2);
  const mg=MATERIALS.magnesium;
  close(interplanarSpacing(mg,0,0,2),mg.parameters.c/2);
  close(interplanarSpacing(mg,1,0,0),mg.parameters.a*Math.sqrt(3)/2);
  close(interplanarSpacing(mg,-1,1,0),mg.parameters.a*Math.sqrt(3)/2);
});

test('first-order Bragg condition rejects a wavelength longer than 2d',()=>{
  assert.equal(braggTwoTheta(0.5,1.1),null);
  assert.equal(braggTwoTheta(1,2),180);
});

test('FCC and BCC systematic absences emerge from conventional-cell structure factors',()=>{
  assert.ok(structureFactorSquared(MATERIALS.copper,1,1,1)>1);
  assert.ok(structureFactorSquared(MATERIALS.copper,1,0,0)<1e-8);
  assert.ok(structureFactorSquared(MATERIALS.copper,1,1,0)<1e-8);
  assert.ok(structureFactorSquared(MATERIALS.alphaIron,1,1,0)>1);
  assert.ok(structureFactorSquared(MATERIALS.alphaIron,1,0,0)<1e-8);
});

test('diamond-cubic basis adds extinctions beyond FCC centring',()=>{
  assert.ok(structureFactorSquared(MATERIALS.silicon,1,1,1)>1);
  assert.ok(structureFactorSquared(MATERIALS.silicon,2,0,0)<1e-8);
  assert.ok(structureFactorSquared(MATERIALS.silicon,2,2,0)>1);
});

test('NaCl mixed ionic basis affects the structure factor',()=>{
  const naCl=MATERIALS.sodiumChloride;
  assert.ok(structureFactorSquared(naCl,1,1,1)>0);
  assert.ok(structureFactorSquared(naCl,2,0,0)>structureFactorSquared(naCl,1,1,1));
  assert.ok(structureFactorSquared(naCl,1,0,0)<1e-8);
});

test('Mg hP two-site basis produces the expected 001 absence and 002 reflection',()=>{
  assert.ok(structureFactorSquared(MATERIALS.magnesium,0,0,1)<1e-8);
  assert.ok(structureFactorSquared(MATERIALS.magnesium,0,0,2)>1);
});

test('powder patterns are ordered, normalized and include multiplicity',()=>{
  for(const id of Object.keys(MATERIALS)){
    const pattern=simulatePowderPattern(id,{twoThetaMin:10,twoThetaMax:100});
    assert.ok(pattern.peaks.length>0,`${id} should produce reflections`);
    assert.deepEqual(pattern.peaks.map(peak=>peak.twoTheta),[...pattern.peaks.map(peak=>peak.twoTheta)].sort((a,b)=>a-b));
    close(Math.max(...pattern.peaks.map(peak=>peak.relativeIntensity)),100,1e-10);
    assert.ok(pattern.peaks.every(peak=>peak.multiplicity>=2));
  }
});

test('copper, iron and magnesium patterns have diagnostic first reflections',()=>{
  const copper=simulatePowderPattern('copper').peaks[0];
  const iron=simulatePowderPattern('alphaIron').peaks[0];
  const magnesium=simulatePowderPattern('magnesium').peaks[0];
  assert.deepEqual([copper.h,copper.k,copper.l],[1,1,1]);close(copper.twoTheta,43.32,.02);
  assert.deepEqual([iron.h,iron.k,iron.l],[1,1,0]);close(iron.twoTheta,44.67,.02);
  assert.deepEqual([magnesium.h,magnesium.k,magnesium.l],[1,0,0]);close(magnesium.twoTheta,32.18,.02);
});

test('powder profile is symmetric around the reflection and peaks at its centre',()=>{
  const pattern=simulatePowderPattern('copper');
  const peak=pattern.peaks[0],fwhm=.2;
  close(powderProfileAt(peak.twoTheta-.1,pattern.peaks,fwhm),powderProfileAt(peak.twoTheta+.1,pattern.peaks,fwhm),1e-5);
  assert.ok(powderProfileAt(peak.twoTheta,pattern.peaks,fwhm)>powderProfileAt(peak.twoTheta+.3,pattern.peaks,fwhm));
});

test('invalid Miller indices, wavelengths, ranges and widths are rejected',()=>{
  assert.throws(()=>interplanarSpacing(MATERIALS.copper,0,0,0),RangeError);
  assert.throws(()=>interplanarSpacing(MATERIALS.copper,1.2,0,0),RangeError);
  assert.throws(()=>braggTwoTheta(1,0),RangeError);
  assert.throws(()=>simulatePowderPattern('copper',{wavelength:0}),RangeError);
  assert.throws(()=>simulatePowderPattern('copper',{twoThetaMin:80,twoThetaMax:20}),RangeError);
  assert.throws(()=>simulatePowderPattern('unknown'),RangeError);
  assert.throws(()=>powderProfileAt(30,[],0),RangeError);
});

test('XRD interface and guide expose the three languages and model limits',async()=>{
  const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
  const ui=await readFile(new URL('../diffraction-ui.js',import.meta.url),'utf8');
  const guide=await readFile(new URL('../docs/xrd-guide.md',import.meta.url),'utf8');
  for(const id of ['diffraction-panel','xrd-chart','xrd-material','xrd-quiz-new','xrd-quiz-check']) assert.match(html,new RegExp(`id="${id}"`));
  for(const lang of ['es:','en:','fr:']) assert.ok(ui.includes(lang));
  for(const phrase of ['Lorentz','Debye–Waller','Rietveld','1.540598']) assert.ok(guide.includes(phrase));
  assert.ok(guide.includes('10.1107/S1600576723002121'));
});
