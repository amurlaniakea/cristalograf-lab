// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
import { buildPhaseDiagram, equilibriumAt } from './binary-phase.js';

const COPY = {
  es: {
    eyebrow:'ALEACIONES · MÓDULO 08', title:'Diagrama binario ideal A–B', intro:'Explora el equilibrio entre una solución sólida α y una solución líquida L completamente miscibles. Ajusta las propiedades de los componentes, la composición global y la temperatura.',
    controls:'Parámetros del sistema', componentA:'Componente A', componentB:'Componente B', tmA:'Fusión pura A · Tₘ (K)', tmB:'Fusión pura B · Tₘ (K)', hfA:'Entalpía de fusión A · ΔH (kJ/mol)', hfB:'Entalpía de fusión B · ΔH (kJ/mol)',
    composition:'Composición global · x₀(A)', temperature:'Temperatura de equilibrio · T (K)', chartTitle:'Diagrama de equilibrio calculado', xAxis:'Composición molar de A · xA', yAxis:'Temperatura · K', solidus:'Solidus · xA(α)', liquidus:'Liquidus · xA(L)',
    phase:'Estado de equilibrio', solid:'Sólido α', liquid:'Líquido L', twoPhase:'α + L · dos fases', coexistence:'Coexistencia en frontera', xL:'Composición del líquido · xA(L)', xS:'Composición del sólido · xA(α)', fL:'Fracción molar líquida', fS:'Fracción molar sólida', noTie:'No hay una línea de enlace no degenerada para estos parámetros.',
    leverTitle:'Regla de la palanca', leverText:'Las fracciones se calculan sobre base molar y las composiciones son fracciones molares de A.', modelTitle:'Hipótesis del modelo', modelText:'Soluciones ideales tanto en α como en L; ΔCp de fusión despreciada; una sola solución sólida y un solo líquido. Es un sistema isomorfo ideal ilustrativo, no un diagrama experimental.',
    quizEyebrow:'PRÁCTICA · COMPROBACIÓN', quizTitle:'Interpreta el equilibrio', quizNext:'Otra pregunta', quizCheck:'Selecciona una respuesta', correct:'¡Correcto! ', incorrect:'Todavía no. ', q1:'¿Qué representa una línea de enlace (tie-line) en una región α + L?', q1a:['Una línea a composición constante','Una línea horizontal a temperatura constante que une las composiciones de ambas fases','La trayectoria de enfriamiento'], q1e:'La línea horizontal corta solidus y liquidus; sus extremos dan las composiciones de las fases en equilibrio.', q2:'¿Qué dato se necesita para aplicar la regla de la palanca?', q2a:['Solo la temperatura','Las composiciones de las fases en los extremos de la línea de enlace y la composición global','La densidad de cada componente'], q2e:'La regla de la palanca es un balance de composición entre x₀, xA(α) y xA(L).', q3:'¿Qué significa asumir soluciones ideales?', q3a:['Que el exceso de energía de mezcla se toma como cero','Que no existen átomos','Que sólido y líquido tienen siempre la misma composición'], q3e:'La actividad se aproxima por la fracción molar; no se incluye un término de Gibbs de exceso.', q4:'¿Qué queda fuera de este modelo?', q4a:['La regla de la palanca','La coexistencia sólido-líquido','Eutécticos, intermetálicos y soluciones no ideales'], q4e:'El módulo solo representa una solución sólida y una líquida ideales con miscibilidad completa.',
    invalid:'Revisa los valores: Tm y ΔH deben ser positivos y la composición debe estar entre 0 y 100 %.', degenerate:'Los dos componentes tienen el mismo comportamiento de fusión en este modelo; no aparece una región bifásica resoluble.',
    solidRegion:'α sólida', liquidRegion:'L líquida', twoRegion:'α + L', pureBoundary:'En la fusión de un componente puro, las fracciones no quedan determinadas por una línea de enlace de longitud cero.',
    refs:'Referencias y guía científica', guide:'Abrir guía de diagramas binarios ↗', reset:'Restablecer ejemplo'
  },
  en: {
    eyebrow:'ALLOYS · MODULE 08', title:'Ideal binary A–B phase diagram', intro:'Explore equilibrium between a fully miscible solid solution α and liquid solution L. Adjust component properties, overall composition and temperature.',
    controls:'System parameters', componentA:'Component A', componentB:'Component B', tmA:'Pure melting A · Tₘ (K)', tmB:'Pure melting B · Tₘ (K)', hfA:'Fusion enthalpy A · ΔH (kJ/mol)', hfB:'Fusion enthalpy B · ΔH (kJ/mol)',
    composition:'Overall composition · x₀(A)', temperature:'Equilibrium temperature · T (K)', chartTitle:'Calculated equilibrium diagram', xAxis:'Mole fraction of A · xA', yAxis:'Temperature · K', solidus:'Solidus · xA(α)', liquidus:'Liquidus · xA(L)',
    phase:'Equilibrium state', solid:'Solid α', liquid:'Liquid L', twoPhase:'α + L · two phases', coexistence:'Boundary coexistence', xL:'Liquid composition · xA(L)', xS:'Solid composition · xA(α)', fL:'Liquid mole fraction', fS:'Solid mole fraction', noTie:'No non-degenerate tie-line exists for these parameters.',
    leverTitle:'Lever rule', leverText:'Phase fractions are on a mole basis; compositions are mole fractions of A.', modelTitle:'Model assumptions', modelText:'Ideal solutions in both α and L; fusion ΔCp neglected; one solid solution and one liquid. This is an illustrative ideal isomorphous system, not an experimental diagram.',
    quizEyebrow:'PRACTICE · SELF-CHECK', quizTitle:'Interpret the equilibrium', quizNext:'Next question', quizCheck:'Choose an answer', correct:'Correct! ', incorrect:'Not quite. ', q1:'What does a tie-line represent in an α + L region?', q1a:['A line at constant composition','A horizontal line at constant temperature joining the compositions of both phases','The cooling path'], q1e:'The horizontal tie-line intersects solidus and liquidus; its endpoints give the equilibrium phase compositions.', q2:'What is needed to apply the lever rule?', q2a:['Temperature only','The phase compositions at both tie-line ends and the overall composition','The density of each component'], q2e:'The lever rule is a composition balance between x₀, xA(α) and xA(L).', q3:'What does assuming ideal solutions mean?', q3a:['The excess Gibbs energy of mixing is set to zero','There are no atoms','Solid and liquid always have the same composition'], q3e:'Activities are approximated by mole fractions; no excess Gibbs-energy term is included.', q4:'What is outside this model?', q4a:['The lever rule','Solid-liquid coexistence','Eutectics, intermetallics and non-ideal solutions'], q4e:'The module represents only one fully miscible ideal solid solution and one ideal liquid.',
    invalid:'Check the values: Tm and ΔH must be positive and composition must be between 0 and 100%.', degenerate:'The two components have identical melting behaviour in this model; no resolvable two-phase field appears.',
    solidRegion:'Solid α', liquidRegion:'Liquid L', twoRegion:'α + L', pureBoundary:'At a pure-component melting point, fractions are not determined by a zero-length tie-line.',
    refs:'References and scientific guide', guide:'Open binary phase-diagram guide ↗', reset:'Reset example'
  },
  fr: {
    eyebrow:'ALLIAGES · MODULE 08', title:'Diagramme binaire idéal A–B', intro:'Explorez l’équilibre entre une solution solide α et une solution liquide L totalement miscibles. Modifiez les propriétés des composants, la composition globale et la température.',
    controls:'Paramètres du système', componentA:'Composant A', componentB:'Composant B', tmA:'Fusion pure A · Tₘ (K)', tmB:'Fusion pure B · Tₘ (K)', hfA:'Enthalpie de fusion A · ΔH (kJ/mol)', hfB:'Enthalpie de fusion B · ΔH (kJ/mol)',
    composition:'Composition globale · x₀(A)', temperature:'Température d’équilibre · T (K)', chartTitle:'Diagramme d’équilibre calculé', xAxis:'Fraction molaire de A · xA', yAxis:'Température · K', solidus:'Solidus · xA(α)', liquidus:'Liquidus · xA(L)',
    phase:'État d’équilibre', solid:'Solide α', liquid:'Liquide L', twoPhase:'α + L · deux phases', coexistence:'Coexistence sur frontière', xL:'Composition du liquide · xA(L)', xS:'Composition du solide · xA(α)', fL:'Fraction molaire liquide', fS:'Fraction molaire solide', noTie:'Aucune ligne de liaison non dégénérée n’existe pour ces paramètres.',
    leverTitle:'Règle du levier', leverText:'Les fractions sont calculées sur une base molaire et les compositions sont des fractions molaires de A.', modelTitle:'Hypothèses du modèle', modelText:'Solutions idéales dans α et L ; ΔCp de fusion négligée ; une seule solution solide et un seul liquide. Il s’agit d’un système isomorphe idéal illustratif, pas d’un diagramme expérimental.',
    quizEyebrow:'EXERCICE · AUTOÉVALUATION', quizTitle:'Interpréter l’équilibre', quizNext:'Question suivante', quizCheck:'Choisissez une réponse', correct:'Correct ! ', incorrect:'Pas tout à fait. ', q1:'Que représente une ligne de liaison dans une région α + L ?', q1a:['Une ligne à composition constante','Une ligne horizontale à température constante reliant les compositions des deux phases','La trajectoire de refroidissement'], q1e:'La ligne horizontale coupe le solidus et le liquidus ; ses extrémités donnent les compositions des phases à l’équilibre.', q2:'Quelles données faut-il pour appliquer la règle du levier ?', q2a:['Seulement la température','Les compositions aux deux extrémités de la ligne de liaison et la composition globale','La densité de chaque composant'], q2e:'La règle du levier exprime un bilan entre x₀, xA(α) et xA(L).', q3:'Que signifie supposer des solutions idéales ?', q3a:['L’énergie libre de mélange en excès est nulle','Il n’y a pas d’atomes','Solide et liquide ont toujours la même composition'], q3e:'Les activités sont approchées par les fractions molaires ; aucun terme d’excès n’est inclus.', q4:'Qu’est-ce qui est exclu de ce modèle ?', q4a:['La règle du levier','La coexistence solide-liquide','Les eutectiques, intermétalliques et solutions non idéales'], q4e:'Le module représente seulement une solution solide idéale et un liquide idéal totalement miscibles.',
    invalid:'Vérifiez les valeurs : Tm et ΔH doivent être positives et la composition doit être comprise entre 0 et 100 %.', degenerate:'Les deux composants ont le même comportement de fusion dans ce modèle ; aucun domaine biphasé résoluble n’apparaît.',
    solidRegion:'Solide α', liquidRegion:'Liquide L', twoRegion:'α + L', pureBoundary:'Au point de fusion d’un composant pur, les fractions ne sont pas déterminées par une ligne de liaison de longueur nulle.',
    refs:'Références et guide scientifique', guide:'Ouvrir le guide des diagrammes binaires ↗', reset:'Réinitialiser l’exemple'
  }
};

const QUESTIONS = [
  { key:'q1', answer:1 }, { key:'q2', answer:1 }, { key:'q3', answer:0 }, { key:'q4', answer:2 }
];
const panel = `
<section id="binary-phase-panel" class="panel binary-phase-panel" aria-live="polite">
  <div class="panel-heading compact"><div><span class="eyebrow" id="binary-eyebrow"></span><h2 id="binary-title"></h2></div><span class="learning-code">A–B</span></div>
  <p id="binary-intro" class="learning-intro"></p>
  <div class="binary-controls">
    <div class="binary-control-group"><strong id="binary-controls-title"></strong>
      <label><span id="binary-a-label"></span><input id="binary-tm-a" type="number" min="100" max="5000" step="1" value="900"></label>
      <label><span id="binary-ha-label"></span><input id="binary-h-a" type="number" min="0.1" max="500" step="0.1" value="10"></label>
      <label><span id="binary-b-label"></span><input id="binary-tm-b" type="number" min="100" max="5000" step="1" value="1500"></label>
      <label><span id="binary-hb-label"></span><input id="binary-h-b" type="number" min="0.1" max="500" step="0.1" value="15"></label>
    </div>
    <div class="binary-control-group binary-range-group">
      <label><span id="binary-composition-label"></span><output id="binary-composition-value">64 % A</output><input id="binary-composition" type="range" min="0" max="100" step="1" value="64"></label>
      <label><span id="binary-temperature-label"></span><output id="binary-temperature-value">1100 K</output><input id="binary-temperature" type="range" min="100" max="5000" step="1" value="1100"></label>
      <div class="binary-formula">Gφ = xA GφA + xB GφB + RT Σ xi ln(xi)</div>
      <button id="binary-reset" class="small-button" type="button"></button>
    </div>
  </div>
  <p id="binary-error" class="binary-error" role="alert" hidden></p>
  <div class="binary-chart-heading"><strong id="binary-chart-title"></strong><span id="binary-state" class="binary-state"></span></div>
  <div id="binary-chart" class="binary-chart" role="img" aria-label="Binary phase diagram"></div>
  <div class="binary-readouts">
    <div><span id="binary-x-liquid-label"></span><strong id="binary-x-liquid">—</strong></div>
    <div><span id="binary-x-solid-label"></span><strong id="binary-x-solid">—</strong></div>
    <div><span id="binary-f-liquid-label"></span><strong id="binary-f-liquid">—</strong></div>
    <div><span id="binary-f-solid-label"></span><strong id="binary-f-solid">—</strong></div>
  </div>
  <div class="binary-fraction-block"><strong id="binary-lever-title"></strong><p id="binary-lever-text"></p><div class="binary-fraction-bar" role="img" aria-label="Phase fractions"><span id="binary-solid-bar"></span><span id="binary-liquid-bar"></span></div><div class="binary-fraction-legend"><span id="binary-solid-legend"></span><span id="binary-liquid-legend"></span></div></div>
  <div class="binary-model-note"><strong id="binary-model-title"></strong><p id="binary-model-text"></p><p id="binary-special-note"></p><a href="docs/binary-phase-guide.md" id="binary-guide-link"></a></div>
  <div class="binary-quiz"><div><span class="eyebrow" id="binary-quiz-eyebrow"></span><h3 id="binary-quiz-title"></h3></div><p id="binary-quiz-question"></p><div id="binary-quiz-options" class="binary-quiz-options" role="group"></div><p id="binary-quiz-feedback" role="status" aria-live="polite"></p><button id="binary-quiz-next" class="small-button" type="button"></button></div>
</section>`;

const style = document.createElement('style');
style.textContent = `
.binary-phase-panel{display:grid;gap:15px}.binary-controls{display:grid;grid-template-columns:1fr 1fr;gap:12px}.binary-control-group{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:13px;border:1px solid var(--stroke);border-radius:11px;background:var(--panel2)}.binary-control-group>strong{grid-column:1/-1;color:var(--text);font-size:.92rem}.binary-control-group label{display:grid;gap:6px;color:var(--muted);font-size:.78rem}.binary-control-group input[type=number]{width:100%;min-width:0;background:var(--bg2);color:var(--text);border:1px solid var(--stroke2);border-radius:8px;padding:9px;font:inherit}.binary-range-group label{grid-column:1/-1}.binary-control-group output{color:var(--cyan);font-weight:700;font-variant-numeric:tabular-nums}.binary-control-group input[type=range]{width:100%;accent-color:var(--cyan)}.binary-formula{grid-column:1/-1;padding:10px;border:1px solid var(--stroke);border-radius:8px;color:var(--cyan);font-size:.9rem;overflow-wrap:anywhere}.binary-chart-heading{display:flex;justify-content:space-between;align-items:center;gap:10px}.binary-chart-heading strong{font-size:.95rem}.binary-state{padding:5px 9px;border-radius:20px;background:var(--panel2);border:1px solid var(--stroke);font-size:.78rem;color:var(--cyan)}.binary-chart{background:var(--bg2);border:1px solid var(--stroke);border-radius:12px;padding:7px;min-width:0;overflow:hidden}.binary-chart svg{display:block;width:100%;height:auto;min-height:250px}.binary-axis{stroke:var(--muted);stroke-width:1}.binary-grid{stroke:var(--stroke);stroke-width:1;stroke-dasharray:3 4}.binary-axis-label{fill:var(--muted);font-size:11px}.binary-region-label{fill:var(--text);font-size:12px;font-weight:700}.binary-solidus{fill:none;stroke:#63cdd7;stroke-width:2.7}.binary-liquidus{fill:none;stroke:#f2b66f;stroke-width:2.7}.binary-two-phase-fill{fill:#63cdd7;opacity:.13}.binary-tie{stroke:#f3e29a;stroke-width:2;stroke-dasharray:5 4}.binary-current{stroke:#f08d9b;stroke-width:1.6;stroke-dasharray:4 4}.binary-readouts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.binary-readouts>div{display:grid;gap:5px;padding:11px;border:1px solid var(--stroke);border-radius:9px;background:var(--panel2);min-width:0}.binary-readouts span{font-size:.72rem;color:var(--muted)}.binary-readouts strong{font-size:1rem;color:var(--cyan);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.binary-fraction-block,.binary-model-note,.binary-quiz{padding:13px;border:1px solid var(--stroke);border-radius:10px;background:var(--panel2)}.binary-fraction-block>strong,.binary-model-note>strong{font-size:.91rem}.binary-fraction-block p,.binary-model-note p{font-size:.82rem;color:var(--muted);line-height:1.5;margin:6px 0}.binary-fraction-bar{display:flex;height:17px;border-radius:20px;overflow:hidden;background:var(--bg);margin:11px 0 7px}.binary-fraction-bar span{display:block;height:100%;transition:width .15s ease}.binary-fraction-bar #binary-solid-bar{background:#63cdd7}.binary-fraction-bar #binary-liquid-bar{background:#f2b66f}.binary-fraction-legend{display:flex;justify-content:space-between;gap:9px;font-size:.75rem;color:var(--muted)}.binary-model-note a{color:var(--cyan);font-size:.83rem}.binary-quiz{display:grid;gap:9px}.binary-quiz h3{margin:4px 0;font-size:1.03rem}.binary-quiz-options{display:grid;gap:7px}.binary-quiz-options button{text-align:left;padding:10px 12px;border:1px solid var(--stroke);border-radius:8px;background:var(--bg2);color:var(--text);font:inherit;cursor:pointer}.binary-quiz-options button:hover,.binary-quiz-options button:focus-visible{border-color:var(--cyan);outline:2px solid transparent}.binary-quiz-options button[aria-pressed=true]{border-color:var(--cyan);background:var(--panel)}.binary-quiz-options button:disabled{opacity:.82;cursor:default}.binary-quiz p{font-size:.84rem;color:var(--muted);line-height:1.45;margin:0}.binary-error{color:var(--danger);font-size:.84rem}.binary-error[hidden]{display:none}@media(max-width:720px){.binary-controls{grid-template-columns:1fr}.binary-readouts{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.binary-phase-panel{padding:16px}.binary-control-group{grid-template-columns:1fr 1fr}.binary-chart svg{min-height:220px}.binary-chart-heading{align-items:flex-start;flex-direction:column}.binary-fraction-legend{font-size:.7rem}}
`;
document.head.append(style);
const anchor = document.getElementById('phase-equilibria-panel');
if (anchor && !document.getElementById('binary-phase-panel')) anchor.insertAdjacentHTML('afterend', panel);

const $ = id => document.getElementById(id);
const panelExists = Boolean($('binary-phase-panel'));
if (panelExists) {
  let language = $('language')?.value || 'es';
  let quizIndex = 0;
  let quizAnswered = false;
  let quizSelected = null;
  let quizCorrect = false;
  const defaults = { meltingA:900, meltingB:1500, fusionA:10, fusionB:15 };
  const copy = () => COPY[language] || COPY.es;
  const text = (id, value) => { const node=$(id); if(node) node.textContent=value; };
  const params = () => ({meltingA:Number($('binary-tm-a').value),meltingB:Number($('binary-tm-b').value),fusionA:Number($('binary-h-a').value),fusionB:Number($('binary-h-b').value)});
  const fmt = (v, d=3) => Number.isFinite(v) ? v.toFixed(d) : '—';
  const mapX = (x,left,width) => left + x*width;
  const mapY = (t,min,max,top,height) => top + (max-t)/(max-min)*height;

  function renderChart(p, diagram, result, x0, temperature) {
    const width=760,height=390,left=66,right=24,top=22,bottom=58,plotW=width-left-right,plotH=height-top-bottom;
    const baseMin=diagram.temperatureMin,baseMax=diagram.temperatureMax;
    const margin=Math.max(20,(baseMax-baseMin)*0.04);
    const tMin=Math.min(baseMin,temperature-margin),tMax=Math.max(baseMax,temperature+margin);
    const x=val=>mapX(val,left,plotW), y=val=>mapY(val,tMin,tMax,top,plotH);
    const ticksX=[0,.25,.5,.75,1].map(v=>`<line class="binary-grid" x1="${x(v)}" y1="${top}" x2="${x(v)}" y2="${top+plotH}"/><text class="binary-axis-label" x="${x(v)}" y="${height-34}" text-anchor="middle">${Math.round(v*100)}</text>`).join('');
    const ticksY=[0,.25,.5,.75,1].map(v=>{const t=tMin+(tMax-tMin)*v;return `<line class="binary-grid" x1="${left}" y1="${y(t)}" x2="${left+plotW}" y2="${y(t)}"/><text class="binary-axis-label" x="${left-9}" y="${y(t)+4}" text-anchor="end">${Math.round(t)}</text>`;}).join('');
    const linePath=(selector)=>diagram.points.map((point,index)=>`${index?'L':'M'}${x(point[selector]).toFixed(2)},${y(point.temperature).toFixed(2)}`).join(' ');
    let body='';
    if(diagram.points.length>1){
      const solid=diagram.points.map(pt=>`${x(pt.xSolid).toFixed(2)},${y(pt.temperature).toFixed(2)}`);
      const liquid=[...diagram.points].reverse().map(pt=>`${x(pt.xLiquid).toFixed(2)},${y(pt.temperature).toFixed(2)}`);
      body+=`<polygon class="binary-two-phase-fill" points="${solid.concat(liquid).join(' ')}"/>`;
      body+=`<path class="binary-solidus" d="${linePath('xSolid')}"/><path class="binary-liquidus" d="${linePath('xLiquid')}"/>`;
      body+=`<text class="binary-region-label" x="${x(.5)}" y="${y(tMin+(tMax-tMin)*.08)}" text-anchor="middle">${copy().solidRegion}</text>`;
      body+=`<text class="binary-region-label" x="${x(.5)}" y="${y(tMin+(tMax-tMin)*.55)}" text-anchor="middle">${copy().twoRegion}</text>`;
      body+=`<text class="binary-region-label" x="${x(.5)}" y="${y(tMax-(tMax-tMin)*.06)}" text-anchor="middle">${copy().liquidRegion}</text>`;
      if(result.tieLine && result.phase==='two-phase'){
        body+=`<line class="binary-tie" x1="${x(result.tieLine.xLiquid)}" y1="${y(temperature)}" x2="${x(result.tieLine.xSolid)}" y2="${y(temperature)}"/>`;
      }
    } else {
      body+=`<text class="binary-axis-label" x="${left+plotW/2}" y="${top+plotH/2}" text-anchor="middle">${copy().degenerate}</text>`;
    }
    body+=`<line class="binary-current" x1="${x(x0)}" y1="${top}" x2="${x(x0)}" y2="${top+plotH}"/><circle cx="${x(x0)}" cy="${y(temperature)}" r="5" fill="#f08d9b" stroke="var(--bg2)" stroke-width="2"/>`;
    $('binary-chart').innerHTML=`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${copy().chartTitle}">${ticksX}${ticksY}<line class="binary-axis" x1="${left}" y1="${top+plotH}" x2="${left+plotW}" y2="${top+plotH}"/><line class="binary-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top+plotH}"/>${body}<text class="binary-axis-label" x="${left+plotW/2}" y="${height-8}" text-anchor="middle">${copy().xAxis}</text><text class="binary-axis-label" transform="translate(17 ${top+plotH/2}) rotate(-90)" text-anchor="middle">${copy().yAxis}</text></svg>`;
  }

  function render() {
    const t=copy();
    try {
      const p=params();
      const x0=Number($('binary-composition').value)/100;
      const temperature=Number($('binary-temperature').value);
      const diagram=buildPhaseDiagram(p);
      const result=equilibriumAt(temperature,x0,p);
      $('binary-error').hidden=true;
      text('binary-composition-value',`${Math.round(x0*100)} % A`);
      text('binary-temperature-value',`${Math.round(temperature)} K`);
      const phaseLabel={solid:t.solid,liquid:t.liquid,'two-phase':t.twoPhase,coexistence:t.coexistence}[result.phase];
      text('binary-state',phaseLabel);
      text('binary-x-liquid',result.tieLine?`${fmt(result.tieLine.xLiquid*100,2)} % A`:'—');
      text('binary-x-solid',result.tieLine?`${fmt(result.tieLine.xSolid*100,2)} % A`:'—');
      text('binary-f-liquid',result.fractions?`${fmt(result.fractions.liquid*100,1)} %`:'—');
      text('binary-f-solid',result.fractions?`${fmt(result.fractions.solid*100,1)} %`:'—');
      const fL=result.fractions?.liquid ?? 0;
      const fS=result.fractions?.solid ?? 0;
      $('binary-liquid-bar').style.width=`${fL*100}%`;
      $('binary-solid-bar').style.width=`${fS*100}%`;
      text('binary-solid-legend',`${t.solid} · ${result.fractions?`${fmt(fS*100,1)} %`:'—'}`);
      text('binary-liquid-legend',`${t.liquid} · ${result.fractions?`${fmt(fL*100,1)} %`:'—'}`);
      if(result.phase==='coexistence') text('binary-special-note',t.pureBoundary); else text('binary-special-note',diagram.points.length? t.leverText : t.degenerate);
      renderChart(p,diagram,result,x0,temperature);
    } catch (error) {
      $('binary-error').hidden=false;
      text('binary-error',t.invalid);
      text('binary-state','—');
      ['binary-x-liquid','binary-x-solid','binary-f-liquid','binary-f-solid'].forEach(id=>text(id,'—'));
      $('binary-chart').innerHTML='';
    }
  }

  function renderQuiz() {
    const t=copy(), question=QUESTIONS[quizIndex], choices=t[`${question.key}a`];
    text('binary-quiz-question',t[question.key]);
    text('binary-quiz-feedback',quizAnswered?`${quizCorrect?t.correct:t.incorrect}${t[`${question.key}e`]}`:'');
    $('binary-quiz-options').innerHTML=choices.map((choice,index)=>`<button type="button" data-binary-answer="${index}" aria-pressed="${quizSelected===index}" ${quizAnswered?'disabled':''}>${choice}</button>`).join('');
    $('binary-quiz-options').querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
      if(quizAnswered)return;
      quizAnswered=true;
      const selected=Number(button.dataset.binaryAnswer);
      quizSelected=selected;
      const correct=selected===question.answer;
      quizCorrect=correct;
      $('binary-quiz-options').querySelectorAll('button').forEach((item,index)=>{item.disabled=true;item.setAttribute('aria-pressed',String(index===selected));});
      text('binary-quiz-feedback',`${correct?t.correct:t.incorrect}${t[`${question.key}e`]}`);
      if(!correct) $('binary-quiz-feedback').textContent=`${t.incorrect}${t[`${question.key}e`]}`;
    }));
  }

  function setLanguage() {
    language=COPY[$('language')?.value]?$('language').value:'es';
    const t=copy();
    const ids={
      'binary-eyebrow':'eyebrow','binary-title':'title','binary-intro':'intro','binary-controls-title':'controls','binary-a-label':'tmA','binary-ha-label':'hfA','binary-b-label':'tmB','binary-hb-label':'hfB','binary-composition-label':'composition','binary-temperature-label':'temperature','binary-chart-title':'chartTitle','binary-x-liquid-label':'xL','binary-x-solid-label':'xS','binary-f-liquid-label':'fL','binary-f-solid-label':'fS','binary-lever-title':'leverTitle','binary-lever-text':'leverText','binary-model-title':'modelTitle','binary-model-text':'modelText','binary-quiz-eyebrow':'quizEyebrow','binary-quiz-title':'quizTitle','binary-quiz-next':'quizNext','binary-guide-link':'guide','binary-reset':'reset'
    };
    for(const [id,key] of Object.entries(ids)) text(id,t[key]);
    render();
    renderQuiz();
  }

  $('binary-composition').addEventListener('input',render);
  $('binary-temperature').addEventListener('input',render);
  ['binary-tm-a','binary-tm-b','binary-h-a','binary-h-b'].forEach(id=>$(id).addEventListener('change',render));
  $('binary-reset').addEventListener('click',()=>{
    $('binary-tm-a').value=defaults.meltingA;$('binary-tm-b').value=defaults.meltingB;$('binary-h-a').value=defaults.fusionA;$('binary-h-b').value=defaults.fusionB;$('binary-composition').value=64;$('binary-temperature').value=1100;render();
  });
  $('binary-quiz-next').addEventListener('click',()=>{quizIndex=(quizIndex+1)%QUESTIONS.length;quizAnswered=false;quizSelected=null;quizCorrect=false;renderQuiz();});
  $('language')?.addEventListener('change',setLanguage);
  setLanguage();
}
