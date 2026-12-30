// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=path=>readFile(new URL(path,import.meta.url),'utf8');

test('diffusion module loads after fracture without external dependencies',async()=>{
  const html=await read('../index.html');
  const ui=await read('../diffusion-lab-ui.js');
  assert.match(html,/diffusion-lab\.css/);
  assert.match(html,/diffusion-lab-ui\.js/);
  assert.match(ui,/insertAdjacentHTML\('afterend',\s*panel\)/);
  assert.match(ui,/from '\.\/diffusion\.js'/);
  assert.doesNotMatch(ui,/https?:\/\/(?:cdn|unpkg|jsdelivr)/i);
});

test('diffusion controls expose Fick I, Arrhenius and Fick II',async()=>{
  const ui=await read('../diffusion-lab-ui.js');
  for(const id of ['diffusion-flux-d','diffusion-left','diffusion-right','diffusion-thickness','diffusion-d0','diffusion-activation','diffusion-temperature','diffusion-use-arrhenius','diffusion-profile-d','diffusion-time','diffusion-initial','diffusion-surface','diffusion-target','diffusion-max-depth','diffusion-profile-chart','diffusion-target-depth','diffusion-characteristic','diffusion-mechanism-eyebrow','diffusion-arrhenius-status','diffusion-quiz-title']) {
    assert.ok(ui.includes(`id="${id}"`),`missing diffusion panel id ${id}`);
  }
  for(const method of ['fickFirstLawFlux','arrheniusDiffusivity','carburizingDepthMm','buildDiffusionProfile']) assert.ok(ui.includes(method),`missing diffusion calculation ${method}`);
  assert.match(ui,/D = D₀ exp/);
  assert.match(ui,/NPTEL/);
});

test('diffusion UI and guide provide Spanish, English and French explanations',async()=>{
  const ui=await read('../diffusion-lab-ui.js');
  const guide=await read('../docs/diffusion-guide.md');
  for(const language of ['es','en','fr']) assert.match(ui,new RegExp(`\\n  ${language}: \\{`));
  for(const heading of ['## Español','## English','## Français']) assert.ok(guide.includes(heading));
  for(const phrase of ['primera ley de Fick','Fick’s first law','première loi de Fick','dependencia térmica','temperature dependence','dépendance thermique','semiinfinito','semi-infinite','semi-infini']) {
    assert.ok(`${ui}\n${guide}`.toLowerCase().includes(phrase.toLowerCase()),`missing trilingual concept: ${phrase}`);
  }
});

test('diffusion UI renders flux, Arrhenius output and concentration profile',async()=>{
  const previousDocument=globalThis.document;
  const nodes=new Map();
  class FakeNode {
    constructor(id){this.id=id;this.value='';this.innerHTML='';this.textContent='';this.dataset={};this.listeners={};this.attributes={};}
    addEventListener(type,callback){(this.listeners[type]??=[]).push(callback);}
    setAttribute(name,value){this.attributes[name]=value;}
    insertAdjacentHTML(_position,html){
      for(const match of html.matchAll(/\bid="([^"]+)"/g))getNode(match[1]);
      const defaults={
        'diffusion-flux-d':'1e-10','diffusion-left':'1000','diffusion-right':'100','diffusion-thickness':'2',
        'diffusion-d0':'7e-5','diffusion-activation':'157','diffusion-temperature':'927',
        'diffusion-profile-d':'1.028143e-11','diffusion-time':'10','diffusion-initial':'0.2',
        'diffusion-surface':'1.2','diffusion-target':'0.6','diffusion-max-depth':'2'
      };
      for(const [id,value] of Object.entries(defaults))getNode(id).value=value;
    }
  }
  function getNode(id){if(!nodes.has(id))nodes.set(id,new FakeNode(id));return nodes.get(id);}
  getNode('fracture-panel');getNode('language').value='es';
  globalThis.document={getElementById:id=>nodes.get(id)??null};
  try {
    await import(`../diffusion-lab-ui.js?diffusion-render=${Date.now()}`);
    assert.match(getNode('diffusion-panel').id,/diffusion-panel/);
    assert.match(getNode('diffusion-flux').textContent,/4,500e-5/i);
    assert.match(getNode('diffusion-calculated-d').textContent,/1,028e-11/i);
    assert.match(getNode('diffusion-profile-chart').innerHTML,/<svg\b/);
    assert.match(getNode('diffusion-profile-chart').innerHTML,/diffusion-profile-line/);
    assert.match(getNode('diffusion-profile-chart').innerHTML,/diffusion-target-label/);
    assert.equal(getNode('diffusion-profile-chart').attributes['aria-label'],'Perfil de concentración calculado');
    assert.ok(Number(getNode('diffusion-target-depth').textContent.replace(',','.'))>0);
    assert.equal(getNode('diffusion-profile-status').dataset.state,'valid');
    const oldDepth=Number(getNode('diffusion-target-depth').textContent.replace(',','.'));
    getNode('diffusion-time').value='40';
    getNode('diffusion-time').listeners.input[0]();
    assert.ok(Number(getNode('diffusion-target-depth').textContent.replace(',','.'))>oldDepth);
    getNode('diffusion-temperature').value='1000';
    getNode('diffusion-temperature').listeners.input[0]();
    const hotterD=Number(getNode('diffusion-calculated-d').textContent.replace(',','.'));
    assert.ok(hotterD>1e-11);
    getNode('diffusion-use-arrhenius').listeners.click[0]();
    assert.match(getNode('diffusion-profile-d').value,/e-/);
    assert.equal(getNode('diffusion-profile-status').dataset.state,'valid');
    getNode('diffusion-temperature').value='-273';
    getNode('diffusion-temperature').listeners.input[0]();
    assert.equal(getNode('diffusion-arrhenius-status').dataset.state,'error');
    getNode('diffusion-target').value='1.3';
    getNode('diffusion-target').listeners.input[0]();
    assert.equal(getNode('diffusion-profile-status').dataset.state,'error');
    getNode('language').value='en';
    getNode('language').listeners.change[0]();
    assert.equal(getNode('diffusion-title').textContent,'Diffusion in solids and Fick’s laws');
    assert.match(getNode('diffusion-profile-status').textContent,/target must lie/i);
    assert.match(getNode('diffusion-arrhenius-status').textContent,/physically admissible/i);
    getNode('language').value='fr';
    getNode('language').listeners.change[0]();
    assert.equal(getNode('diffusion-title').textContent,'Diffusion dans les solides et lois de Fick');
    assert.match(getNode('diffusion-limits').textContent,/semi-infini/);
    assert.equal(getNode('diffusion-mechanism-eyebrow').textContent,'MÉCANISMES ATOMIQUES');
    assert.match(getNode('diffusion-arrhenius-status').textContent,/physiquement admissibles/i);
  } finally {
    if(previousDocument===undefined)delete globalThis.document;
    else globalThis.document=previousDocument;
  }
});

test('diffusion stylesheet is responsive and keyboard accessible',async()=>{
  const css=await read('../diffusion-lab.css');
  assert.match(css,/@media\(max-width:900px\)/);
  assert.match(css,/focus-visible/);
  assert.match(css,/prefers-reduced-motion/);
});
