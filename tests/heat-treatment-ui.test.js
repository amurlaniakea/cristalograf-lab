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
  const imports=ui.match(/import\s*\{([\s\S]*?)\}\s*from '\.\/heat-treatment\.js'/);
  assert.ok(imports,'heat-treatment functions must be imported from the core module');
  assert.ok(imports[1].split(',').map(name=>name.trim()).includes('martensiteFractionOfRemainingAustenite'), 'TTT rendering must import the martensite estimator used by its render path');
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


test('TTT and CCT modes render their SVG diagrams in the interface',async()=>{
  const previousDocument=globalThis.document;
  const nodes=new Map();
  class FakeNode {
    constructor(id){
      this.id=id;this.value='';this.innerHTML='';this.textContent='';this.hidden=false;this.disabled=false;
      this.dataset={};this.listeners={};this.classList={add(){},remove(){}};
    }
    addEventListener(type,callback){(this.listeners[type]??=[]).push(callback);}
    querySelectorAll(){return [];}
    insertAdjacentHTML(_position,html){
      for(const match of html.matchAll(/\bid="([^"]+)"/g)) getNode(match[1]);
      const defaults={
        'heat-mode':'ttt','heat-temperature':'600','heat-hold':'1','heat-rate':'10',
        'heat-austenitize':'850','heat-final':'25','heat-ms':'220','heat-alpha':'0.011',
        'heat-temper-temp':'350','heat-temper-time':'1'
      };
      for(const [id,value] of Object.entries(defaults)) getNode(id).value=value;
    }
  }
  function getNode(id){if(!nodes.has(id))nodes.set(id,new FakeNode(id));return nodes.get(id);}
  getNode('binary-phase-panel');getNode('language').value='es';
  globalThis.document={getElementById:id=>nodes.get(id)??null};
  try {
    await import(`../heat-treatment-ui.js?ttt-render-regression=${Date.now()}`);
    const chart=getNode('heat-chart');
    assert.match(chart.innerHTML,/<svg\b/);
    assert.match(chart.innerHTML,/heat-curve pearlite start/);
    assert.match(chart.innerHTML,/heat-curve bainite start/);
    assert.match(chart.innerHTML,/heat-isotherm/);
    assert.match(chart.innerHTML,/heat-hold-marker/);
    assert.notEqual(getNode('heat-result').textContent,'Revisa los valores: deben estar dentro de los intervalos permitidos.');

    const mode=getNode('heat-mode');
    mode.value='cct';mode.dataset.mode='cct';
    mode.listeners.input[0]();
    assert.match(chart.innerHTML,/<svg\b/);
    assert.match(chart.innerHTML,/heat-cooling-path/);
  } finally {
    if(previousDocument===undefined)delete globalThis.document;
    else globalThis.document=previousDocument;
  }
});
