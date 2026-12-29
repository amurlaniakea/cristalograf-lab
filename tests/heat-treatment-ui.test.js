// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=path=>readFile(new URL(path,import.meta.url),'utf8');

test('heat-treatment UI loads after binary phases without external dependencies',async()=>{
  const html=await read('../index.html');
  const ui=await read('../heat-treatment-ui.js');
  assert.match(html,/heat-treatment\.css/);
  assert.match(html,/heat-treatment-ui\.js/);
  assert.match(ui,/insertAdjacentHTML\('afterend', panel\)/);
  assert.match(ui,/from '\.\/heat-treatment\.js'/);
  assert.doesNotMatch(ui,/https?:\/\/(?:cdn|unpkg|jsdelivr)/i);
});

test('heat-treatment controls, live results and practice are present',async()=>{
  const ui=await read('../heat-treatment-ui.js');
  for(const id of ['heat-mode','heat-temperature','heat-hold','heat-rate','heat-austenitize','heat-final','heat-ms','heat-alpha','heat-chart','heat-result','heat-martensite-value','heat-retained-value','heat-temper-temp','heat-temper-time','heat-quiz-options','heat-limits']) assert.ok(ui.includes(`id="${id}"`),`missing panel id ${id}`);
  for(const id of ['evaluateIsothermalHold','evaluateContinuousCooling','martensiteFractionOfRemainingAustenite','temperingInterpretation']) assert.ok(ui.includes(id));
});

test('TTT/CCT interface and quiz contain ES, EN and FR translations',async()=>{
  const ui=await read('../heat-treatment-ui.js');
  for(const language of ['es','en','fr']) assert.match(ui,new RegExp(`\\n  ${language}: \\{`));
  for(const concept of ['isothermal hold','continuous cooling','maintien isotherme','refroidissement continu','mantenimiento isotérmico','enfriamiento continuo']) assert.ok(ui.toLowerCase().includes(concept.toLowerCase()));
  assert.match(ui,/Koistinen–Marburger/);
});

test('responsive stylesheet and scientific guide document the model boundaries',async()=>{
  const css=await read('../heat-treatment.css');
  const guide=await read('../docs/heat-treatment-guide.md');
  assert.match(css,/@media\(max-width:620px\)/);
  for(const language of ['Español','English','Français']) assert.ok(guide.includes(`## ${language}`));
  assert.match(guide,/do not represent a steel composition, grade or published dilatometry dataset/i);
  assert.match(guide,/10\.1016\/0001-6160\(59\)90170-1/);
});
