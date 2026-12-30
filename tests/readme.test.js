// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('README uses GitHub-supported delimiters for display and inline mathematics', async () => {
  const readme = await read('../README.md');
  assert.doesNotMatch(readme, /\\\[|\\\]|\\\(|\\\)/);
  assert.match(readme, /\$\$[\s\S]+?\$\$/);
  assert.match(readme, /\$hx\+ky\+lz=C\$/);
  assert.match(readme, /\$r=d_\{\\mathrm\{nn\}\}\/2\$/);
  assert.doesNotMatch(readme, /\\operatorname/);
  assert.equal((readme.match(/\\mathrm\{erfc\}/g) || []).length, 3);
  assert.doesNotMatch(readme, /(?:┌─\[|└─╼|gh run list|curl -sI|HTTP\/2 200|Cambiado a nueva rama|Enumerando objetos)/i);
});

test('README documents all published modules and the new thermodynamics module in three languages', async () => {
  const readme = await read('../README.md');
  for (const phrase of ['Equilibrio y transformaciones de fase','Phase equilibrium and transformations','Équilibre et transformations de phase']) {
    assert.ok(readme.includes(phrase), `Missing README phrase: ${phrase}`);
  }
  assert.match(readme, /phase-equilibria\.js/);
  assert.match(readme, /phase-equilibria-ui\.js/);
  assert.match(readme, /diffraction\.js/);
  assert.match(readme, /docs\/phase-equilibria-guide\.md/);
});

test('phase guide explains pure-iron reference conditions and the schematic Gibbs model', async () => {
  const guide = await read('../docs/phase-equilibria-guide.md');
  for (const language of ['## Español','## English','## Français']) assert.ok(guide.includes(language));
  assert.match(guide, /1185 K/);
  assert.match(guide, /1667 K/);
  assert.match(guide, /1043 K/);
  assert.match(guide, /not .*CALPHAD assessment/i);
  assert.match(guide, /10\.1063\/1\.555761/);
});


test('README documents the binary ideal-solution module and its explicit model boundaries', async () => {
  const readme = await read('../README.md');
  for (const phrase of ['Diagramas binarios A–B','Binary A–B phase diagrams','Diagrammes binaires A–B']) assert.ok(readme.includes(phrase), `Missing README phrase: ${phrase}`);
  for (const path of ['binary-phase.js','binary-phase-ui.js','docs/binary-phase-guide.md']) assert.ok(readme.includes(path));
  assert.match(readme, /ideal isomorphous system/i);
  assert.match(readme, /système isomorphe idéal/i);
  assert.match(readme, /sistema isomorfo ideal/i);
});

test('binary phase guide derives tie-line and lever-rule equations in all three languages', async () => {
  const guide = await read('../docs/binary-phase-guide.md');
  for (const language of ['## Español','## English','## Français']) assert.ok(guide.includes(language));
  assert.match(guide, /x_A\^\\alpha=\\frac\{1-K_B\}\{K_A-K_B\}/);
  assert.match(guide, /f_L=\\frac\{x_0-x_A\^\\alpha\}\{x_A\^L-x_A\^\\alpha\}/);
  assert.match(guide, /10\.1007\/s11837-997-0024-5/);
  assert.match(guide, /10\.3390\/met14111266/);
});


test('README documents TTT/CCT, martensite and tempering in ES, EN and FR', async () => {
  const readme = await read('../README.md');
  for (const phrase of ['Cinética y tratamientos térmicos','Steel kinetics and heat treatment','Cinétique et traitements thermiques']) assert.ok(readme.includes(phrase));
  assert.ok(readme.includes(String.raw`f_M=1-\exp[-\alpha(M_s-T)]`));
  for (const file of ['heat-treatment.js','heat-treatment-ui.js','heat-treatment.css','docs/heat-treatment-guide.md']) assert.ok(readme.includes(file));
});

test('TTT/CCT guide documents empirical martensite scope and no grade-specific data claim', async () => {
  const guide = await read('../docs/heat-treatment-guide.md');
  for (const language of ['## Español','## English','## Français']) assert.ok(guide.includes(language));
  assert.match(guide, /10\.1016\/0001-6160\(59\)90170-1/);
  assert.match(guide, /10\.31399\/asm\.tb\.phtbp\.t59310163/);
  assert.match(guide, /do not represent a steel composition, grade or published dilatometry dataset/i);
});

test('README reference numbering is continuous and model limits are synchronized in ES, EN and FR', async () => {
  const readme = await read('../README.md');
  const start = readme.indexOf('### Referencias científicas y fuentes');
  const end = readme.indexOf('### GitHub Pages', start);
  const section = readme.slice(start, end);
  const numbers = [...section.matchAll(/^(\d+)\. /gm)].map(match => Number(match[1]));
  assert.deepEqual(numbers, Array.from({length: numbers.length}, (_, index) => index + 1));
  for (const phrase of ['TTT/CCT envelopes are schematic','Les enveloppes TTT/CCT sont schématiques']) assert.ok(readme.includes(phrase));
});


test('README documents the mechanical-properties module in all three languages', async () => {
  const readme = await read('../README.md');
  for (const phrase of ['Propiedades mecánicas y tracción','Mechanical properties and tensile testing','Propriétés mécaniques et traction']) assert.ok(readme.includes(phrase), `Missing README phrase: ${phrase}`);
  for (const file of ['mechanical-properties.js','mechanical-properties-ui.js','mechanical-properties.css','docs/mechanical-properties-guide.md']) assert.ok(readme.includes(file));
  assert.match(readme, /ASTM E8\/E8M-25/);
  assert.match(readme, /ASTM E140/);
});

test('README documents the diffusion module in ES, EN and FR with scientific limits', async () => {
  const readme = await read('../README.md');
  for (const phrase of ['Difusión en sólidos','Diffusion in solids','Diffusion dans les solides']) assert.ok(readme.includes(phrase), `Missing README phrase: ${phrase}`);
  for (const file of ['diffusion.js','diffusion-lab-ui.js','diffusion-lab.css','docs/diffusion-guide.md']) assert.ok(readme.includes(file));
  assert.match(readme, /Fick’s first law/);
  assert.match(readme, /première loi de Fick/);
  assert.match(readme, /NPTEL/);
});


test('README documents the strengthening module and its model boundaries in three languages', async () => {
  const readme = await read('../README.md');
  for (const phrase of ['Endurecimiento y mecanismos de refuerzo','Strengthening mechanisms','Durcissement et mécanismes de renforcement']) assert.ok(readme.includes(phrase), `Missing README phrase: ${phrase}`);
  for (const file of ['strengthening.js','strengthening-lab-ui.js','strengthening-lab.css','docs/strengthening-guide.md']) assert.ok(readme.includes(file));
  for (const formula of ['\\Delta\\sigma_\\rho','\\Delta\\sigma_{ss}','\\Delta\\sigma_{Or}']) assert.ok(readme.includes(formula), `Missing strengthening expression: ${formula}`);
  assert.match(readme, /inverse Hall–Petch/);
});

test('README diffusion equations use supported macros and separate display blocks in all languages', async () => {
  const readme = await read('../README.md');
  const guide = await read('../docs/diffusion-guide.md');
  assert.doesNotMatch(`${readme}\n${guide}`, /\\operatorname/);
  assert.equal((readme.match(/\\mathrm\{erfc\}/g) || []).length, 3);
  assert.equal((guide.match(/\\mathrm\{erfc\}/g) || []).length, 3);
  assert.equal((readme.match(/J=-D\\frac\{\\partial C\}\{\\partial x\}/g) || []).length, 3);
  assert.equal((readme.match(/D=D_0\\exp\\left/g) || []).length, 3);
});

test('diffusion guide documents Fick laws, Arrhenius and semi-infinite carburizing assumptions', async () => {
  const guide = await read('../docs/diffusion-guide.md');
  for (const language of ['## Español','## English','## Français']) assert.ok(guide.includes(language));
  for (const phrase of ['J_A=-D_A', String.raw`\partial C`, 'erfc', 'D_0', '157$ kJ/mol', '10.1093/oso/9780198851875.003.0007', 'Kirkendall']) assert.ok(guide.includes(phrase), `Missing diffusion-guide detail: ${phrase}`);
  assert.match(guide, /semi-infinite solid/i);
  assert.match(guide, /not universal constants or a characterization of a commercial steel grade/i);
});
