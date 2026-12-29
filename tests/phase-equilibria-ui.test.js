// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('phase-equilibrium UI is loaded after the main application without dependencies', async () => {
  const html = await read('../index.html');
  const ui = await read('../phase-equilibria-ui.js');
  assert.match(html, /<script type="module" src="phase-equilibria-ui\.js"><\/script>/);
  assert.match(ui, /id="phase-equilibria-panel"/);
  assert.match(ui, /id="phase-temperature"/);
  assert.match(ui, /id="phase-gibbs-chart"/);
  assert.match(ui, /id="phase-dh"/);
  assert.match(ui, /id="phase-answer"/);
  assert.match(ui, /es:\s*\{/);
  assert.match(ui, /en:\s*\{/);
  assert.match(ui, /fr:\s*\{/);
});
