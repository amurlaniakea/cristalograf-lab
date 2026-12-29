// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read=path=>readFile(new URL(path,import.meta.url),'utf8');

test('binary phase interface loads after the pure-iron module without external dependencies',async()=>{
  const html=await read('../index.html');
  const phase=html.indexOf('src="phase-equilibria-ui.js"');
  const binary=html.indexOf('src="binary-phase-ui.js"');
  assert.ok(phase>=0 && binary>phase);
  assert.match(html,/id="phase-equilibria-panel"|phase-equilibria-ui\.js/);
  assert.doesNotMatch(html,/<script[^>]+src="https?:/i);
});

test('binary phase panel contains every control and every literal DOM lookup resolves',async()=>{
  const html=await read('../index.html');
  const ui=await read('../binary-phase-ui.js');
  const panel=ui.match(/const panel = `([\s\S]*?)`;/)?.[1];
  assert.ok(panel,'dynamic panel markup is present');
  const declared=new Set([...panel.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]));
  const pageIds=new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]));
  const referenced=[...ui.matchAll(/\$\('([^']+)'\)/g)].map(match=>match[1]);
  for(const id of referenced){
    if(id==='language'||id==='phase-equilibria-panel') assert.ok(pageIds.has(id),`missing page id: ${id}`);
    else assert.ok(declared.has(id),`missing binary panel id: ${id}`);
  }
  for(const id of ['binary-tm-a','binary-tm-b','binary-h-a','binary-h-b','binary-temperature','binary-composition','binary-chart','binary-quiz-options']) assert.ok(declared.has(id));
});

test('binary phase teaching interface has ES, EN and FR content and responsive styles',async()=>{
  const ui=await read('../binary-phase-ui.js');
  for(const language of ['es: {','en: {','fr: {']) assert.ok(ui.includes(language));
  for(const phrase of ['Regla de la palanca','Lever rule','Règle du levier','not an experimental diagram','pas d’un diagramme expérimental']) assert.ok(ui.includes(phrase));
  assert.match(ui,/@media\(max-width:720px\)/);
  assert.match(ui,/tie-line|línea de enlace|ligne de liaison/i);
});
