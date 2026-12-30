// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read=path=>readFile(new URL(path,import.meta.url),'utf8');
test('code files carry the expected SPDX identifier and attribution',async()=>{
  for(const path of ['../app.js','../learning-content.js','../materials.js','../deformation.js','../diffraction.js','../diffraction-ui.js','../binary-phase.js','../binary-phase-ui.js','../heat-treatment.js','../heat-treatment-ui.js','../heat-treatment.css','../mechanical-properties.js','../mechanical-properties-ui.js','../mechanical-properties.css','../fracture.js','../fracture-lab-ui.js','../fracture-lab.css','../diffusion.js','../diffusion-lab-ui.js','../diffusion-lab.css','../strengthening.js','../strengthening-lab-ui.js','../strengthening-lab.css','../lattice-core.js','../lattice_core.py','../test_lattice.py']){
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
test('all teaching panels reference their local styles and the strengthening panel loads last',async()=>{
  const html=await read('../index.html');
  for(const name of ['heat-treatment.css','mechanical-properties.css','fracture-lab.css','diffusion-lab.css','strengthening-lab.css']) assert.match(html,new RegExp(`href="${name.replaceAll('.','\\.')}"`));
  for(const name of ['heat-treatment-ui.js','mechanical-properties-ui.js','fracture-lab-ui.js','diffusion-lab-ui.js','strengthening-lab-ui.js']) assert.match(html,new RegExp(`src="${name.replaceAll('.','\\.')}"`));
  assert.ok(html.indexOf('diffusion-lab-ui.js')<html.indexOf('strengthening-lab-ui.js'));
});

test('license and citation metadata exist',async()=>{
  const license=await read('../LICENSE');
  const citation=await read('../CITATION.cff');
  assert.match(license,/GNU AFFERO GENERAL PUBLIC LICENSE/);
  assert.match(citation,/family-names: \"Sordo Martínez\"/);
  assert.match(citation,/given-names: \"Pedro\"/);
});

test('material presets, multilingual practice and camera controls are integrated',async()=>{
  const html=await read('../index.html');
  const app=await read('../app.js');
  const docs=await read('../docs/material-examples.md');
  assert.match(html,/id=\"material-select\"/);
  assert.match(html,/id=\"practice-check\"/);
  assert.match(html,/data-camera=\"left\"/);
  assert.match(html,/id=\"metric-note\"/);
  for(const label of ['rotateLeft:', 'rotateRight:', 'tiltUp:', 'tiltDown:']) assert.equal((app.match(new RegExp(label,'g'))||[]).length,3);
  for(const id of ['Cu','α-Fe','Mg','Si','NaCl']) assert.ok(docs.includes(id));
  assert.match(docs,/10\.17188\/1204433/);
});

test('all literal DOM lookups resolve to unique HTML ids',async()=>{
  const html=await read('../index.html');
  const app=await read('../app.js');
  const xrd=await read('../diffraction-ui.js');
  const heat=await read('../heat-treatment-ui.js');
  const mechanical=await read('../mechanical-properties-ui.js');
  const fracture=await read('../fracture-lab-ui.js');
  const diffusion=await read('../diffusion-lab-ui.js');
  const strengthening=await read('../strengthening-lab-ui.js');
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);
  const dynamicIds=[...heat.matchAll(/id="([^"]+)"/g),...mechanical.matchAll(/id="([^"]+)"/g),...fracture.matchAll(/id="([^"]+)"/g),...diffusion.matchAll(/id="([^"]+)"/g),...strengthening.matchAll(/id="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(ids).size,ids.length,'HTML ids must be unique');
  const references=[...app.matchAll(/\$\('([^']+)'\)/g),...xrd.matchAll(/\$\('([^']+)'\)/g),...heat.matchAll(/\$\('([^']+)'\)/g),...mechanical.matchAll(/\$\('([^']+)'\)/g),...fracture.matchAll(/\$\('([^']+)'\)/g),...diffusion.matchAll(/\$\('([^']+)'\)/g),...strengthening.matchAll(/\$\('([^']+)'\)/g)].map(match=>match[1]);
  for(const id of references) assert.ok(ids.includes(id)||dynamicIds.includes(id),`missing HTML/dynamic panel id: ${id}`);
  for(const key of ['a','b','c','alpha','beta','gamma']){
    assert.ok(ids.includes(`param-${key}`));
    assert.ok(ids.includes(`value-${key}`));
  }
});
