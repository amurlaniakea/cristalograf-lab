// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=path=>readFile(new URL(path,import.meta.url),'utf8');

test('fracture module loads after mechanical properties without external dependencies', async () => {
  const html=await read('../index.html');
  const ui=await read('../fracture-lab-ui.js');
  assert.match(html,/fracture-lab\.css/);
  assert.match(html,/fracture-lab-ui\.js/);
  assert.match(ui,/insertAdjacentHTML\('afterend',panel\)/);
  assert.match(ui,/from '\.\/fracture\.js'/);
  assert.doesNotMatch(ui,/https?:\/\/(?:cdn|unpkg|jsdelivr)/i);
});

test('fractography, fatigue and Charpy controls are present', async () => {
  const ui=await read('../fracture-lab-ui.js');
  for(const id of [
    'fracture-mode','fracture-micrograph','fracture-mode-description','fracture-a0','fracture-af',
    'fracture-delta-sigma','fracture-sigma-max','fracture-y','fracture-kic','fracture-c','fracture-m',
    'fracture-paris-n','fracture-dk-start','fracture-dk-end','fracture-rate-start','fracture-kmax',
    'fracture-critical','fracture-paris-chart','fracture-paris-status','fracture-temp','fracture-midpoint',
    'fracture-lower','fracture-upper','fracture-energy','fracture-charpy-chart','fracture-t50-note','fracture-limits'
  ]) assert.ok(ui.includes(`id="${id}"`),`missing fracture panel id ${id}`);
  for(const method of ['modeIStressIntensityFactor','criticalCrackLengthMm','simulateParisGrowth','charpyTransitionEnergy','buildCharpyTransitionCurve']) assert.ok(ui.includes(method));
  assert.match(ui,/Kmax/);
  assert.match(ui,/Charpy does not provide KIC/);
});

test('fracture UI and scientific guide provide ES, EN and FR content', async () => {
  const ui=await read('../fracture-lab-ui.js');
  const guide=await read('../docs/fracture-guide.md');
  for(const language of ['es','en','fr']) assert.match(ui,new RegExp(`\\n  ${language}: \\{`));
  for(const heading of ['## Español','## English','## Français']) assert.ok(guide.includes(heading));
  for(const phrase of ['hoyuelos','dimples','cupules','ley de Paris','Paris law','loi de Paris','Charpy no proporciona','Charpy does not directly provide','Charpy ne fournit pas']) {
    assert.ok(`${ui}\n${guide}`.toLowerCase().includes(phrase.toLowerCase()),`missing trilingual concept: ${phrase}`);
  }
});

test('fracture UI renders vector morphology, Paris growth and Charpy chart', async () => {
  const previousDocument=globalThis.document;
  const nodes=new Map();
  class FakeNode {
    constructor(id){this.id=id;this.value='';this.innerHTML='';this.textContent='';this.dataset={};this.listeners={};this.attributes={};}
    addEventListener(type,callback){(this.listeners[type]??=[]).push(callback);}
    setAttribute(name,value){this.attributes[name]=value;}
    insertAdjacentHTML(_position,html){
      for(const match of html.matchAll(/\bid="([^"]+)"/g))getNode(match[1]);
      const defaults={
        'fracture-a0':'0.5','fracture-af':'5','fracture-delta-sigma':'100','fracture-sigma-max':'150',
        'fracture-y':'1.12','fracture-kic':'50','fracture-c':'1','fracture-m':'3',
        'fracture-temp':'20','fracture-midpoint':'0','fracture-lower':'20','fracture-upper':'120'
      };
      for(const [id,value] of Object.entries(defaults))getNode(id).value=value;
    }
  }
  function getNode(id){if(!nodes.has(id))nodes.set(id,new FakeNode(id));return nodes.get(id);}
  getNode('mechanical-panel');getNode('language').value='es';
  globalThis.document={getElementById:id=>nodes.get(id)??null};
  try {
    await import(`../fracture-lab-ui.js?fracture-render=${Date.now()}`);
    assert.match(getNode('fracture-micrograph').innerHTML,/<svg\b/);
    assert.match(getNode('fracture-micrograph').innerHTML,/fracture-dimples/);
    assert.match(getNode('fracture-paris-chart').innerHTML,/fracture-paris-line/);
    assert.match(getNode('fracture-charpy-chart').innerHTML,/fracture-charpy-line/);
    assert.match(getNode('fracture-paris-n').textContent,/ciclos/);
    assert.match(getNode('fracture-energy').textContent,/J/);
    assert.equal(getNode('fracture-paris-status').dataset.state,'valid');
    getNode('fracture-mode').value='cleavage';
    getNode('fracture-mode').listeners.change[0]();
    assert.match(getNode('fracture-micrograph').innerHTML,/fracture-facets/);
    getNode('language').value='en';
    getNode('language').listeners.change[0]();
    assert.equal(getNode('fracture-title').textContent,'Fractography, fatigue and fracture mechanics');
    assert.equal(getNode('fracture-fatigue-eyebrow').textContent,'CRACK PROPAGATION');
    assert.match(getNode('fracture-micrograph').innerHTML,/aria-label=\"Abstract vector diagram/);
    assert.match(getNode('fracture-paris-n').textContent,/cycles$/);
    assert.match(getNode('fracture-rate-start').textContent,/μm\/cycle$/);
    getNode('fracture-af').value='50';
    getNode('fracture-af').listeners.input[0]();
    assert.equal(getNode('fracture-paris-status').dataset.state,'warning');
    getNode('language').value='fr';
    getNode('language').listeners.change[0]();
    assert.equal(getNode('fracture-charpy-eyebrow').textContent,'ESSAI DE CHOC');
    assert.match(getNode('fracture-paris-n').textContent,/cycles$/);
    assert.match(getNode('fracture-rate-start').textContent,/μm\/cycle$/);
  } finally {
    if(previousDocument===undefined)delete globalThis.document;
    else globalThis.document=previousDocument;
  }
});

test('README architecture documents the fracture module in Spanish, English and French', async () => {
  const readme=await read('../README.md');
  const spanish=readme.split('## Español')[1].split('## English')[0];
  const english=readme.split('## English')[1].split('## Français')[0];
  const french=readme.split('## Français')[1];
  for(const name of ['fracture.js','fracture-lab-ui.js','fracture-lab.css','docs/fracture-guide.md']) {
    assert.ok(readme.includes(name),`README architecture is missing ${name}`);
  }
  assert.match(spanish,/### Arquitectura[\s\S]*?fracture-lab\.css/);
  assert.match(english,/### Architecture[\s\S]*?fracture-guide\.md/);
  assert.match(french,/### Architecture[\s\S]*?fracture-guide\.md/);
  const frenchLimits=readme.split('### Limites du modèle')[1]?.split('### Lancement et tests')[0] ?? '';
  assert.equal((frenchLimits.match(/Le module de rupture utilise/g) ?? []).length,1);
});

test('fracture stylesheet is responsive and keyboard accessible', async () => {
  const css=await read('../fracture-lab.css');
  assert.match(css,/@media\(max-width:620px\)/);
  assert.match(css,/@media\(max-width:390px\)/);
  assert.match(css,/focus-visible/);
});
