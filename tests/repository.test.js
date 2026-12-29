// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read=path=>readFile(new URL(path,import.meta.url),'utf8');
test('code files carry the expected SPDX identifier and attribution',async()=>{
  for(const path of ['../app.js','../learning-content.js','../lattice-core.js','../lattice_core.py','../test_lattice.py']){
    const source=await read(path);
    assert.match(source,/SPDX-License-Identifier: AGPL-3\.0-or-later/);
    assert.match(source,/Pedro Sordo Martínez/);
  }
});
test('the interface exposes all three required languages',async()=>{
  const html=await read('../index.html');
  const app=await read('../app.js');
  for(const lang of ['es','fr','en']) assert.match(html,new RegExp(`<option value="${lang}"`));
  for(const lang of ['es:','en:','fr:']) assert.ok(app.includes(lang));
});
test('Pages workflow uses the supported artifact/deploy actions',async()=>{
  const yaml=await read('../.github/workflows/pages.yml');
  for(const action of ['actions/checkout@v4','actions/configure-pages@v5','actions/upload-pages-artifact@v3','actions/deploy-pages@v4']) assert.ok(yaml.includes(action));
  assert.match(yaml,/path: "."/);
});
test('static app does not load external runtime dependencies',async()=>{
  const html=await read('../index.html');
  assert.doesNotMatch(html,/<script[^>]+src="https?:/i);
  assert.doesNotMatch(html,/<link[^>]+href="https?:/i);
});
test('license and citation metadata exist',async()=>{
  const license=await read('../LICENSE');
  const citation=await read('../CITATION.cff');
  assert.match(license,/GNU AFFERO GENERAL PUBLIC LICENSE/);
  assert.match(citation,/family-names: \"Sordo Martínez\"/);
  assert.match(citation,/given-names: \"Pedro\"/);
});
