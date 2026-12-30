// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('strengthening module is linked after diffusion with its stylesheet', async () => {
  const html = await read('../index.html');
  const ui = await read('../strengthening-lab-ui.js');
  assert.match(html, /href="strengthening-lab\.css"/);
  assert.match(html, /src="strengthening-lab-ui\.js"/);
  assert.ok(html.indexOf('diffusion-lab-ui.js') < html.indexOf('strengthening-lab-ui.js'));
  assert.match(ui, /insertAdjacentHTML\('afterend',\s*panel\)/);
  assert.match(ui, /from '\.\/strengthening\.js'/);
  assert.doesNotMatch(ui, /https?:\/\/(?:cdn|unpkg|jsdelivr)/i);
});

test('strengthening controls expose all four mechanisms and their physical inputs', async () => {
  const ui = await read('../strengthening-lab-ui.js');
  for (const id of ['strengthening-base','strengthening-grain','strengthening-ky','strengthening-rho','strengthening-shear','strengthening-burgers','strengthening-alpha','strengthening-solute','strengthening-solution-k','strengthening-particle','strengthening-spacing','strengthening-use-grain','strengthening-use-dislocations','strengthening-use-solution','strengthening-use-precipitation','strengthening-total','strengthening-grain-chart','strengthening-quiz-options']) {
    assert.ok(ui.includes(`id="${id}"`), `missing strengthening control ${id}`);
  }
  for (const method of ['calculateStrengthening','buildGrainSizeCurve']) assert.ok(ui.includes(method));
  for (const token of ['Hall–Petch','Taylor','Orowan','solid-solution']) assert.ok(ui.includes(token));
});

test('strengthening interface and guide contain Spanish, English and French', async () => {
  const ui = await read('../strengthening-lab-ui.js');
  const guide = await read('../docs/strengthening-guide.md');
  for (const lang of ['es','en','fr']) assert.match(ui, new RegExp(`\\n  ${lang}: \\{`));
  for (const heading of ['## Español','## English','## Français']) assert.ok(guide.includes(heading));
  for (const phrase of ['Hall–Petch','strain hardening','écrouissage','solution solide','solid-solution','Orowan','non-shearable','non cisaillables']) {
    assert.ok(`${ui}\n${guide}`.toLowerCase().includes(phrase.toLowerCase()), `missing trilingual concept: ${phrase}`);
  }
});

test('strengthening interface renders the reference result and reacts to inputs and language', async () => {
  const previousDocument = globalThis.document;
  const nodes = new Map();
  class FakeNode {
    constructor(id) { this.id=id; this.value=''; this.innerHTML=''; this.textContent=''; this.checked=false; this.disabled=false; this.dataset={}; this.listeners={}; this.attributes={}; this.style={}; }
    addEventListener(type, callback) { (this.listeners[type]??=[]).push(callback); }
    setAttribute(name, value) { this.attributes[name]=value; }
    querySelectorAll() { return []; }
    insertAdjacentHTML(_position, html) {
      for (const match of html.matchAll(/\bid="([^"]+)"/g)) getNode(match[1]);
      const defaults = {
        'strengthening-base':'70','strengthening-grain':'15','strengthening-ky':'0.18','strengthening-rho':'14',
        'strengthening-shear':'26','strengthening-burgers':'0.256','strengthening-alpha':'0.25','strengthening-solute':'2',
        'strengthening-solution-k':'18','strengthening-particle':'25','strengthening-spacing':'200'
      };
      for (const [id,value] of Object.entries(defaults)) getNode(id).value=value;
      for (const id of ['strengthening-use-grain','strengthening-use-dislocations','strengthening-use-solution','strengthening-use-precipitation']) getNode(id).checked=true;
    }
  }
  function getNode(id) { if (!nodes.has(id)) nodes.set(id,new FakeNode(id)); return nodes.get(id); }
  getNode('diffusion-panel');
  getNode('language').value='es';
  globalThis.document={ getElementById:id=>nodes.get(id)??null };
  try {
    await import(`../strengthening-lab-ui.js?render=${Date.now()}`);
    assert.match(getNode('strengthening-total').textContent,/MPa/);
    assert.equal(getNode('strengthening-status').dataset.state,'valid');
    assert.match(getNode('strengthening-grain-chart').innerHTML,/<svg\b/);
    assert.match(getNode('strengthening-rho-output').textContent,/10\^14/);
    const coarse = Number(getNode('strengthening-total').textContent.replace(/[^0-9,.]/g,'').replace(',','.'));
    getNode('strengthening-grain').value='5';
    getNode('strengthening-grain').listeners.input[0]();
    const fine = Number(getNode('strengthening-total').textContent.replace(/[^0-9,.]/g,'').replace(',','.'));
    assert.ok(fine>coarse);
    getNode('language').value='en';
    getNode('language').listeners.change[0]();
    assert.equal(getNode('strengthening-title').textContent,'Hardening and strengthening mechanisms');
    getNode('language').value='fr';
    getNode('language').listeners.change[0]();
    assert.equal(getNode('strengthening-title').textContent,'Durcissement et mécanismes de renforcement');
    getNode('strengthening-base').value='-1';
    getNode('strengthening-base').listeners.input[0]();
    assert.equal(getNode('strengthening-status').dataset.state,'error');
    assert.match(getNode('strengthening-status').textContent,/positifs/i);
  } finally {
    if (previousDocument===undefined) delete globalThis.document;
    else globalThis.document=previousDocument;
  }
});

test('strengthening styles are responsive, keyboard accessible and respect reduced motion', async () => {
  const css = await read('../strengthening-lab.css');
  assert.match(css, /@media\(max-width:850px\)/);
  assert.match(css, /@media\(max-width:560px\)/);
  assert.match(css, /focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});
