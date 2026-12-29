// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=path=>readFile(new URL(path,import.meta.url),'utf8');

test('mechanical-properties panel loads after heat treatment without external dependencies',async()=>{
  const html=await read('../index.html');
  const ui=await read('../mechanical-properties-ui.js');
  assert.match(html,/mechanical-properties\.css/);
  assert.match(html,/mechanical-properties-ui\.js/);
  assert.match(ui,/getElementById\('heat-treatment-panel'\)/);
  assert.match(ui,/from '\.\/mechanical-properties\.js'/);
  assert.doesNotMatch(ui,/https?:\/\/(?:cdn|unpkg|jsdelivr)/i);
});

test('mechanical panel includes test geometry, tensile metrics, hardness note and practice',async()=>{
  const ui=await read('../mechanical-properties-ui.js');
  for(const id of ['mechanical-profile','mechanical-force','mechanical-area','mechanical-length','mechanical-extension','mechanical-chart','mechanical-current-stress','mechanical-current-strain','mechanical-young','mechanical-yield','mechanical-uts','mechanical-resilience','mechanical-toughness','mechanical-ductility','mechanical-hardness-text','mechanical-quiz-options','mechanical-limits']) assert.ok(ui.includes(`id="${id}"`),`missing panel id ${id}`);
  for(const method of ['calculateMechanicalProperties','specimenMeasurement']) assert.ok(ui.includes(method));
  assert.match(ui,/ASTM E8\/E8M-25/);
  assert.match(ui,/ASTM E140/);
});

test('mechanical properties UI and scientific scope are translated into ES, EN and FR',async()=>{
  const ui=await read('../mechanical-properties-ui.js');
  const guide=await read('../docs/mechanical-properties-guide.md');
  for(const lang of ['es','en','fr']) assert.match(ui,new RegExp(`\\n  ${lang}: \\{`));
  for(const phrase of ['módulo de Young','Young’s modulus','module de Young','conversión universal','universal conversion','conversion universelle']) assert.ok(`${ui}\n${guide}`.toLowerCase().includes(phrase.toLowerCase()),`missing translation: ${phrase}`);
  for(const heading of ['## Español','## English','## Français']) assert.ok(guide.includes(heading));
});

test('mechanical guide documents engineering measures, resilience, toughness and limits',async()=>{
  const guide=await read('../docs/mechanical-properties-guide.md');
  for(const token of ['\\sigma_{\\mathrm{eng}}','\\varepsilon_{\\mathrm{eng}}','U_r','U_t','ASTM E8/E8M','ASTM E140','arquetipos','archetypes','archétypes']) assert.ok(guide.includes(token),`missing scientific documentation: ${token}`);
});

test('tensile SVG rendering produces curve, offset line and measured point',async()=>{
  const previousDocument=globalThis.document;
  const nodes=new Map();
  class FakeNode {
    constructor(id){this.id=id;this.value='';this.innerHTML='';this.textContent='';this.hidden=false;this.disabled=false;this.dataset={};this.listeners={};this.children=[];}
    addEventListener(type,callback){(this.listeners[type]??=[]).push(callback);}
    querySelectorAll(){return [];}
    setAttribute(){}
    insertAdjacentHTML(_position,html){
      for(const match of html.matchAll(/\bid="([^"]+)"/g))getNode(match[1]);
      const defaults={'mechanical-profile':'copper','mechanical-force':'2000','mechanical-area':'50','mechanical-length':'50','mechanical-extension':'0.01'};
      for(const [id,value] of Object.entries(defaults))getNode(id).value=value;
    }
  }
  function getNode(id){if(!nodes.has(id))nodes.set(id,new FakeNode(id));return nodes.get(id);}
  getNode('heat-treatment-panel');getNode('language').value='es';
  globalThis.document={getElementById:id=>nodes.get(id)??null};
  try{
    await import(`../mechanical-properties-ui.js?mechanical-render=${Date.now()}`);
    const chart=getNode('mechanical-chart');
    assert.match(chart.innerHTML,/<svg\b/);
    assert.match(chart.innerHTML,/mechanical-stress-curve/);
    assert.match(chart.innerHTML,/mechanical-offset-line/);
    assert.match(chart.innerHTML,/mechanical-measured-dot/);
    assert.equal(getNode('mechanical-current-stress').textContent,'40.0 MPa');
    assert.ok(getNode('mechanical-quiz-options').innerHTML.includes('data-mechanical-answer'));
    getNode('mechanical-profile').value='ceramic';
    getNode('mechanical-profile').listeners.change[0]();
    assert.equal(getNode('mechanical-yield').textContent,'No se define un límite de fluencia metálico');
    assert.doesNotMatch(chart.innerHTML,/mechanical-offset-line/);
    getNode('language').value='en';
    getNode('language').listeners.change[0]();
    assert.equal(getNode('mechanical-title').textContent,'Mechanical properties and tensile testing');
  }finally{
    if(previousDocument===undefined)delete globalThis.document;else globalThis.document=previousDocument;
  }
});

test('mechanical stylesheet is responsive and keeps controls visible on narrow screens',async()=>{
  const css=await read('../mechanical-properties.css');
  assert.match(css,/@media\(max-width:620px\)/);
  assert.match(css,/@media\(max-width:390px\)/);
  assert.match(css,/focus-visible/);
});
