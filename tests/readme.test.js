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
