/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
import {
  IRON_TRANSITIONS,
  celsiusFromKelvin,
  ironPhaseAtTemperature,
  schematicIronGibbs,
  clapeyronSlopeGPaPerK,
  clapeyronTemperatureShiftK
} from './phase-equilibria.js';

const COPY = {
  es: {
    eyebrow:'TERMODINÁMICA · MÓDULO 07', title:'Equilibrio y transformaciones de fase',
    intro:'Explora la secuencia alotrópica del hierro puro cerca de 1 bar, compara energías de Gibbs esquemáticas y prueba la relación de Clapeyron.',
    temperature:'Temperatura', selected:'Estado a la temperatura seleccionada', structure:'Estructura', magnetism:'Orden magnético',
    phaseBand:'Hierro puro · regiones de referencia a presión ambiente', curie:'Punto de Curie: cambio magnético, no cambio de red',
    gibbsTitle:'Energía libre de Gibbs relativa · esquema didáctico', gibbsNote:'Unidades relativas arbitrarias; las curvas no son datos CALPHAD ni valores experimentales.',
    alpha:'α-Fe · ferrita', gamma:'γ-Fe · austenita', delta:'δ-Fe', liquid:'Líquido',
    bcc:'Cúbica centrada en el cuerpo (BCC)', fcc:'Cúbica centrada en las caras (FCC)',
    ferromagnetic:'Ferromagnético', paramagnetic:'Paramagnético', notApplicable:'No aplicable',
    boundaries:'Hitos de referencia (aprox. 1 bar)', curieLabel:'Curie', alphaGamma:'α → γ', gammaDelta:'γ → δ', melting:'Fusión',
    curieNote:'A unos 1043 K (770 °C), el hierro α pierde el orden ferromagnético de largo alcance, pero conserva la estructura BCC. No se debe dibujar como una transformación cristalográfica α→β independiente.',
    clapTitle:'Presión y relación de Clapeyron', clapIntro:'Calculadora genérica de una frontera de coexistencia. Introduce ΔH y ΔV con el mismo sentido de transición; no está calibrada para fronteras reales del hierro.',
    enthalpy:'ΔH de transición (kJ/mol)', referenceT:'Temperatura de referencia (K)', volume:'ΔV molar (cm³/mol)', pressure:'Cambio de presión ΔP (GPa)',
    slope:'Pendiente dP/dT', shift:'Desplazamiento local estimado ΔT', formula:'dP/dT = ΔS/ΔV = ΔH/(T·ΔV)',
    quizEyebrow:'PRÁCTICA GUIADA', quizTitle:'Comprueba tu comprensión', quizIntro:'Elige una respuesta y comprueba la explicación.',
    q1:'¿Qué ocurre en el punto de Curie del hierro α?', q1a:['La red BCC pasa a FCC','Cambia el orden magnético, pero la red sigue siendo BCC','El hierro se funde'], q1correct:1,
    q2:'¿Qué estructura tiene el hierro γ (austenita) en el intervalo de referencia?', q2a:['BCC','FCC','HCP'], q2correct:1,
    q3:'A temperatura y presión fijadas, ¿qué fase es estable en equilibrio?', q3a:['La de mayor G','La de menor G','Todas las fases con igual volumen'], q3correct:1,
    q4:'¿Qué representa la calculadora de Clapeyron de este módulo?', q4a:['Una frontera real ajustada para Fe','Una relación genérica con ΔH y ΔV introducidos por el usuario','Una simulación CALPHAD'], q4correct:1,
    check:'Comprobar', next:'Siguiente pregunta', correct:'Correcto. ', incorrect:'No exactamente. ',
    explanation:['El punto de Curie es una transición magnética; no cambia el grupo espacial BCC.','En el intervalo γ, el hierro adopta una estructura FCC.','A T y P constantes, el equilibrio estable minimiza la energía libre de Gibbs.','La pendiente es genérica y depende de los valores introducidos; no es una frontera medida para hierro.'],
    limitsTitle:'Alcance y límites científicos', limits:'El esquema de hierro representa hierro puro cerca de 1 bar con temperaturas canónicas aproximadas. No es un diagrama Fe–C ni cubre aleaciones, cinética, histéresis o metastabilidad. Las curvas G son esquemáticas y adimensionales, no funciones termodinámicas ajustadas. La relación de Clapeyron solo ilustra una frontera genérica con datos introducidos por el usuario.',
    source:'Guía científica de equilibrio de fases', xAxis:'Temperatura (K)', gAxis:'G relativa (u.a.)',
    noSlope:'No definida: ΔV no puede ser cero.', resultLabel:'Para estos datos de entrada',
    transitionSummary:'Las temperaturas son valores de referencia; las condiciones, pureza e historia térmica pueden desplazar las observaciones experimentales.'
  },
  en: {
    eyebrow:'THERMODYNAMICS · MODULE 07', title:'Phase equilibrium and transformations',
    intro:'Explore the allotrope sequence of pure iron near 1 bar, compare schematic Gibbs energies and use the Clapeyron relation.',
    temperature:'Temperature', selected:'State at selected temperature', structure:'Structure', magnetism:'Magnetic order',
    phaseBand:'Pure iron · reference regions near ambient pressure', curie:'Curie point: magnetic change, not a lattice change',
    gibbsTitle:'Relative Gibbs free energy · teaching schematic', gibbsNote:'Arbitrary relative units; curves are not CALPHAD data or experimental values.',
    alpha:'α-Fe · ferrite', gamma:'γ-Fe · austenite', delta:'δ-Fe', liquid:'Liquid',
    bcc:'Body-centred cubic (BCC)', fcc:'Face-centred cubic (FCC)',
    ferromagnetic:'Ferromagnetic', paramagnetic:'Paramagnetic', notApplicable:'Not applicable',
    boundaries:'Reference landmarks (about 1 bar)', curieLabel:'Curie', alphaGamma:'α → γ', gammaDelta:'γ → δ', melting:'Melting',
    curieNote:'Near 1043 K (770 °C), α-iron loses long-range ferromagnetic order but retains its BCC structure. Do not depict this as a separate crystallographic α→β transformation.',
    clapTitle:'Pressure and the Clapeyron relation', clapIntro:'A generic coexistence-boundary calculator. Use ΔH and ΔV with the same phase-transition direction; it is not calibrated to real iron boundaries.',
    enthalpy:'Transition ΔH (kJ/mol)', referenceT:'Reference temperature (K)', volume:'Molar ΔV (cm³/mol)', pressure:'Pressure change ΔP (GPa)',
    slope:'Slope dP/dT', shift:'Local estimated shift ΔT', formula:'dP/dT = ΔS/ΔV = ΔH/(T·ΔV)',
    quizEyebrow:'GUIDED PRACTICE', quizTitle:'Check your understanding', quizIntro:'Choose an answer and check the explanation.',
    q1:'What happens at the Curie point of α-iron?', q1a:['The BCC lattice becomes FCC','Magnetic order changes, but the lattice remains BCC','Iron melts'], q1correct:1,
    q2:'Which structure does γ-iron (austenite) have in the reference interval?', q2a:['BCC','FCC','HCP'], q2correct:1,
    q3:'At fixed temperature and pressure, which phase is stable at equilibrium?', q3a:['The one with the highest G','The one with the lowest G','All phases with equal volume'], q3correct:1,
    q4:'What does this module’s Clapeyron calculator represent?', q4a:['A fitted real iron boundary','A generic relation using user-entered ΔH and ΔV','A CALPHAD simulation'], q4correct:1,
    check:'Check answer', next:'Next question', correct:'Correct. ', incorrect:'Not quite. ',
    explanation:['The Curie point is a magnetic transition; the BCC space group does not change.','In the γ interval, iron adopts an FCC structure.','At fixed T and P, equilibrium stability corresponds to the minimum Gibbs free energy.','The slope is generic and depends on user inputs; it is not a measured iron boundary.'],
    limitsTitle:'Scientific scope and limitations', limits:'The iron sketch represents pure iron near 1 bar using approximate canonical temperatures. It is not an Fe–C diagram and does not model alloys, kinetics, hysteresis or metastability. The G curves are schematic and dimensionless, not fitted thermodynamic functions. The Clapeyron relation illustrates a generic boundary using user-entered data only.',
    source:'Scientific phase-equilibrium guide', xAxis:'Temperature (K)', gAxis:'Relative G (a.u.)',
    noSlope:'Undefined: ΔV cannot be zero.', resultLabel:'For these input values',
    transitionSummary:'Temperatures are reference values; conditions, purity and thermal history can shift experimental observations.'
  },
  fr: {
    eyebrow:'THERMODYNAMIQUE · MODULE 07', title:'Équilibre et transformations de phase',
    intro:'Explorez la séquence allotropique du fer pur près de 1 bar, comparez les énergies de Gibbs schématiques et utilisez la relation de Clapeyron.',
    temperature:'Température', selected:'État à la température choisie', structure:'Structure', magnetism:'Ordre magnétique',
    phaseBand:'Fer pur · domaines de référence à pression ambiante', curie:'Point de Curie : changement magnétique, pas de réseau',
    gibbsTitle:'Énergie libre de Gibbs relative · schéma pédagogique', gibbsNote:'Unités relatives arbitraires ; les courbes ne sont ni des données CALPHAD ni des valeurs expérimentales.',
    alpha:'α-Fe · ferrite', gamma:'γ-Fe · austénite', delta:'δ-Fe', liquid:'Liquide',
    bcc:'Cubique centré (BCC)', fcc:'Cubique à faces centrées (FCC)',
    ferromagnetic:'Ferromagnétique', paramagnetic:'Paramagnétique', notApplicable:'Sans objet',
    boundaries:'Repères de référence (environ 1 bar)', curieLabel:'Curie', alphaGamma:'α → γ', gammaDelta:'γ → δ', melting:'Fusion',
    curieNote:'Vers 1043 K (770 °C), le fer α perd l’ordre ferromagnétique à longue portée, mais conserve sa structure BCC. Il ne faut pas représenter ce phénomène comme une transformation cristallographique α→β distincte.',
    clapTitle:'Pression et relation de Clapeyron', clapIntro:'Calculateur générique d’une frontière de coexistence. Utilisez ΔH et ΔV dans le même sens de transition ; il n’est pas ajusté aux frontières réelles du fer.',
    enthalpy:'ΔH de transition (kJ/mol)', referenceT:'Température de référence (K)', volume:'ΔV molaire (cm³/mol)', pressure:'Variation de pression ΔP (GPa)',
    slope:'Pente dP/dT', shift:'Décalage local estimé ΔT', formula:'dP/dT = ΔS/ΔV = ΔH/(T·ΔV)',
    quizEyebrow:'EXERCICE GUIDÉ', quizTitle:'Vérifiez votre compréhension', quizIntro:'Choisissez une réponse et vérifiez l’explication.',
    q1:'Que se passe-t-il au point de Curie du fer α ?', q1a:['Le réseau BCC devient FCC','L’ordre magnétique change, mais le réseau reste BCC','Le fer fond'], q1correct:1,
    q2:'Quelle structure possède le fer γ (austénite) dans l’intervalle de référence ?', q2a:['BCC','FCC','HCP'], q2correct:1,
    q3:'À température et pression fixées, quelle phase est stable à l’équilibre ?', q3a:['Celle de G le plus élevé','Celle de G le plus faible','Toutes les phases de volume égal'], q3correct:1,
    q4:'Que représente le calculateur de Clapeyron de ce module ?', q4a:['Une frontière réelle ajustée pour le fer','Une relation générique avec ΔH et ΔV saisis par l’utilisateur','Une simulation CALPHAD'], q4correct:1,
    check:'Vérifier', next:'Question suivante', correct:'Correct. ', incorrect:'Pas tout à fait. ',
    explanation:['Le point de Curie est une transition magnétique ; le groupe spatial BCC ne change pas.','Dans l’intervalle γ, le fer adopte une structure FCC.','À T et P fixées, la stabilité à l’équilibre correspond au minimum de l’énergie libre de Gibbs.','La pente est générique et dépend des valeurs saisies ; ce n’est pas une frontière mesurée du fer.'],
    limitsTitle:'Portée et limites scientifiques', limits:'Le schéma du fer représente le fer pur près de 1 bar avec des températures canoniques approximatives. Ce n’est pas un diagramme Fe–C et il ne modélise ni alliages, ni cinétique, ni hystérésis, ni métastabilité. Les courbes G sont schématiques et sans dimension, et non des fonctions thermodynamiques ajustées. La relation de Clapeyron illustre uniquement une frontière générique à partir des données saisies.',
    source:'Guide scientifique sur l’équilibre des phases', xAxis:'Température (K)', gAxis:'G relative (u.a.)',
    noSlope:'Non définie : ΔV ne peut pas être nul.', resultLabel:'Pour ces valeurs saisies',
    transitionSummary:'Les températures sont des valeurs de référence ; les conditions, la pureté et l’histoire thermique peuvent décaler les observations expérimentales.'
  }
};

const panel = `
<section id="phase-equilibria-panel" class="panel phase-panel" aria-live="polite">
  <div class="panel-heading compact"><div><span class="eyebrow" data-phase-copy="eyebrow"></span><h2 data-phase-copy="title"></h2></div><span class="learning-code">G(T,P)</span></div>
  <p class="learning-intro" data-phase-copy="intro"></p>
  <div class="phase-temperature-row">
    <label for="phase-temperature" data-phase-copy="temperature"></label>
    <input id="phase-temperature" type="range" min="300" max="1950" step="1" value="1200">
    <output id="phase-temperature-output">1200 K · 926.9 °C</output>
  </div>
  <div class="phase-band-block"><strong data-phase-copy="phaseBand"></strong><div id="phase-band-chart" class="phase-svg"></div></div>
  <div class="phase-readout">
    <div><span data-phase-copy="selected"></span><strong id="phase-current-name">γ-Fe · austenita</strong></div>
    <div><span data-phase-copy="structure"></span><strong id="phase-current-structure">FCC</strong></div>
    <div><span data-phase-copy="magnetism"></span><strong id="phase-current-magnetism">Paramagnético</strong></div>
  </div>
  <p class="phase-note" data-phase-copy="curieNote"></p>
  <div class="phase-gibbs-block"><div class="phase-block-heading"><strong data-phase-copy="gibbsTitle"></strong><span data-phase-copy="gibbsNote"></span></div><div id="phase-gibbs-chart" class="phase-svg"></div><div class="phase-legend" id="phase-gibbs-legend"></div></div>
  <div class="phase-boundaries"><strong data-phase-copy="boundaries"></strong><div id="phase-boundary-values"></div><p data-phase-copy="transitionSummary"></p></div>
  <div class="phase-clapeyron">
    <div><span class="eyebrow">P–T</span><h3 data-phase-copy="clapTitle"></h3><p data-phase-copy="clapIntro"></p><div class="phase-formula" data-phase-copy="formula"></div></div>
    <div class="phase-clapeyron-inputs">
      <label><span data-phase-copy="enthalpy"></span><input id="phase-dh" type="number" step="0.1" value="6"></label>
      <label><span data-phase-copy="referenceT"></span><input id="phase-t0" type="number" min="1" step="1" value="1200"></label>
      <label><span data-phase-copy="volume"></span><input id="phase-dv" type="number" step="0.1" value="0.5"></label>
      <label><span data-phase-copy="pressure"></span><input id="phase-dp" type="number" step="0.01" value="0.1"></label>
    </div>
    <div class="phase-results"><div><span data-phase-copy="slope"></span><strong id="phase-slope-output">0.0100 GPa/K</strong></div><div><span data-phase-copy="shift"></span><strong id="phase-shift-output">+10.0 K</strong></div></div>
    <p id="phase-clapeyron-error" class="phase-error" role="alert" hidden></p>
  </div>
  <div class="phase-practice">
    <div><span class="eyebrow" data-phase-copy="quizEyebrow"></span><h3 data-phase-copy="quizTitle"></h3><p data-phase-copy="quizIntro"></p></div>
    <label class="phase-quiz-label"><span id="phase-question-text"></span><select id="phase-answer" class="full-select"></select></label>
    <div class="practice-actions"><button type="button" class="small-button" id="phase-check" data-phase-copy="check"></button><button type="button" class="small-button" id="phase-next" data-phase-copy="next" disabled></button></div>
    <p id="phase-feedback" class="practice-feedback" role="status" aria-live="polite"></p>
  </div>
  <div class="phase-limits"><strong data-phase-copy="limitsTitle"></strong><p data-phase-copy="limits"></p><a href="docs/phase-equilibria-guide.md" data-phase-copy="source"></a></div>
</section>`;

const style = document.createElement('style');
style.textContent = `
.phase-panel{display:grid;gap:14px}.phase-temperature-row{display:grid;grid-template-columns:150px 1fr auto;align-items:center;gap:12px;padding:12px;border:1px solid var(--stroke);border-radius:12px;background:var(--panel2)}.phase-temperature-row input{width:100%;accent-color:var(--cyan)}.phase-temperature-row output{font-weight:750;color:var(--cyan);font-variant-numeric:tabular-nums}.phase-band-block,.phase-gibbs-block,.phase-boundaries,.phase-clapeyron,.phase-practice,.phase-limits{padding:14px;border:1px solid var(--stroke);border-radius:13px;background:var(--panel2);display:grid;gap:10px}.phase-svg svg{width:100%;height:auto;display:block;overflow:visible}.phase-readout{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.phase-readout>div,.phase-results>div{display:grid;gap:5px;padding:12px;border:1px solid var(--stroke);border-radius:10px}.phase-readout span,.phase-results span{font-size:.77rem;color:var(--muted)}.phase-readout strong,.phase-results strong{font-size:1rem;color:var(--text)}.phase-note{padding:12px 14px;border-left:3px solid var(--amber);background:var(--panel2);color:var(--muted);border-radius:0 10px 10px 0;margin:0}.phase-block-heading{display:grid;gap:5px}.phase-block-heading span,.phase-boundaries p,.phase-clapeyron p,.phase-limits p{font-size:.84rem;line-height:1.55;color:var(--muted);margin:0}.phase-legend{display:flex;flex-wrap:wrap;gap:10px;font-size:.78rem;color:var(--muted)}.phase-legend span{display:inline-flex;align-items:center;gap:6px}.phase-legend i{width:9px;height:9px;border-radius:50%;display:inline-block}.phase-boundaries #phase-boundary-values{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.phase-boundaries #phase-boundary-values div{padding:9px;border:1px solid var(--stroke);border-radius:9px;display:grid;gap:4px}.phase-boundaries #phase-boundary-values span{font-size:.72rem;color:var(--muted)}.phase-boundaries #phase-boundary-values strong{font-size:.88rem}.phase-clapeyron{grid-template-columns:1fr 1.25fr;align-items:start}.phase-clapeyron h3,.phase-practice h3{margin:4px 0}.phase-formula{font-family:ui-monospace,monospace;font-size:.9rem;color:var(--cyan);padding:10px;border:1px solid var(--stroke);border-radius:9px;display:inline-block;margin-top:8px}.phase-clapeyron-inputs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.phase-clapeyron-inputs label,.phase-quiz-label{display:grid;gap:5px;font-size:.78rem;color:var(--muted)}.phase-clapeyron-inputs input{width:100%;min-width:0;background:var(--bg2);color:var(--text);border:1px solid var(--stroke2);border-radius:8px;padding:9px;font:inherit}.phase-results{grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.phase-results strong{color:var(--cyan);font-variant-numeric:tabular-nums}.phase-error{grid-column:1/-1;color:var(--danger)!important}.phase-practice{grid-template-columns:1fr 1fr;align-items:end}.phase-quiz-label{grid-column:2;grid-row:1}.phase-practice .practice-actions,.phase-practice .practice-feedback{grid-column:1/-1}.phase-practice .practice-feedback{min-height:1.4em}.phase-limits a{color:var(--cyan);font-size:.85rem}.phase-limits strong{font-size:.9rem}.phase-boundary-marker{stroke:var(--muted);stroke-dasharray:3 3;stroke-width:1}.phase-selected-marker{stroke:var(--cyan);stroke-width:2}.phase-axis{fill:var(--muted);font-size:10px}.phase-gridline{stroke:var(--stroke);stroke-width:1}.phase-curve{fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.phase-current-dot{stroke:var(--panel2);stroke-width:2}.phase-band-label{fill:#fff;font-size:11px;font-weight:700;text-anchor:middle}.phase-curie-label{fill:var(--amber);font-size:10px}.phase-error[hidden]{display:none}@media(max-width:720px){.phase-temperature-row{grid-template-columns:1fr}.phase-readout{grid-template-columns:1fr}.phase-boundaries #phase-boundary-values{grid-template-columns:repeat(2,minmax(0,1fr))}.phase-clapeyron,.phase-practice{grid-template-columns:1fr}.phase-quiz-label{grid-column:1;grid-row:auto}.phase-clapeyron-inputs{grid-template-columns:1fr 1fr}}
`;
document.head.append(style);
const anchor = document.getElementById('diffraction-panel');
if (anchor && !document.getElementById('phase-equilibria-panel')) anchor.insertAdjacentHTML('afterend', panel);

const $ = id => document.getElementById(id);
let language = $('language')?.value || 'es';
let questionIndex = 0;
let answered = false;
const phaseKeys = ['alpha','gamma','delta','liquid'];
const colors = { alpha:'#62d5df', gamma:'#a79aff', delta:'#f3be75', liquid:'#f08d9b' };

function copy() { return COPY[language] || COPY.es; }
function setCopy() {
  const text = copy();
  document.querySelectorAll('[data-phase-copy]').forEach(node => {
    const key = node.dataset.phaseCopy;
    if (text[key] !== undefined && typeof text[key] === 'string') node.textContent = text[key];
  });
  renderQuiz();
  renderAll();
}
function xMap(t, min=300, max=1950, left=34, width=660) { return left + ((t-min)/(max-min))*width; }
function phaseName(id) { return copy()[id]; }
function renderIronBand(selectedK) {
  const y=25, h=34, min=300, max=1950;
  const segments=[['alpha',300,1185],['gamma',1185,1667],['delta',1667,1811],['liquid',1811,1950]];
  const rects=segments.map(([id,a,b])=>`<rect x="${xMap(a,min,max)}" y="${y}" width="${xMap(b,min,max)-xMap(a,min,max)}" height="${h}" fill="${colors[id]}" opacity=".8"/><text class="phase-band-label" x="${(xMap(a,min,max)+xMap(b,min,max))/2}" y="${y+21}">${({alpha:'α BCC',gamma:'γ FCC',delta:'δ BCC',liquid:'L'})[id]}</text>`).join('');
  const ticks=[1043,1185,1667,1811].map((t,i)=>`<line class="phase-boundary-marker" x1="${xMap(t,min,max)}" y1="16" x2="${xMap(t,min,max)}" y2="66"/><text class="phase-axis" x="${xMap(t,min,max)}" y="82" text-anchor="middle">${t}</text>`).join('');
  const marker=`<line class="phase-selected-marker" x1="${xMap(selectedK,min,max)}" y1="8" x2="${xMap(selectedK,min,max)}" y2="66"/>`;
  $('phase-band-chart').innerHTML=`<svg viewBox="0 0 720 94" role="img" aria-label="Iron phase sequence versus temperature">${rects}${ticks}${marker}<text class="phase-curie-label" x="${xMap(1043,min,max)}" y="11" text-anchor="middle">${copy().curieLabel}</text><text class="phase-axis" x="34" y="93">${copy().xAxis}</text></svg>`;
}
function renderGibbs(selectedK) {
  const t=copy(), width=720, height=230, left=46, right=16, top=12, bottom=28;
  const minT=300,maxT=1950,minG=-850,maxG=1350;
  const px=temp=>left+(temp-minT)/(maxT-minT)*(width-left-right);
  const py=value=>top+(maxG-value)/(maxG-minG)*(height-top-bottom);
  const phases=['alpha','gamma','delta','liquid'];
  const paths=phases.map(id=>{
    const points=[];
    for(let i=0;i<=100;i++){
      const temp=minT+(maxT-minT)*i/100;
      const g=schematicIronGibbs(temp).find(v=>v.id===id).value;
      points.push(`${i?'L':'M'}${px(temp).toFixed(2)},${py(g).toFixed(2)}`);
    }
    return `<path class="phase-curve" d="${points.join(' ')}" stroke="${colors[id]}"/>`;
  }).join('');
  const values=schematicIronGibbs(selectedK);
  const dots=values.map(v=>`<circle class="phase-current-dot" cx="${px(selectedK)}" cy="${py(v.value)}" r="${v.stable?5:3}" fill="${colors[v.id]}"/>`).join('');
  const yGrid=[-500,0,500,1000].map(v=>`<line class="phase-gridline" x1="${left}" x2="${width-right}" y1="${py(v)}" y2="${py(v)}"/><text class="phase-axis" x="${left-7}" y="${py(v)+3}" text-anchor="end">${v}</text>`).join('');
  const xGrid=[500,1000,1500,1900].map(v=>`<text class="phase-axis" x="${px(v)}" y="${height-7}" text-anchor="middle">${v}</text>`).join('');
  $('phase-gibbs-chart').innerHTML=`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Schematic relative Gibbs free energy curves">${yGrid}${paths}<line class="phase-selected-marker" x1="${px(selectedK)}" x2="${px(selectedK)}" y1="${top}" y2="${height-bottom}"/>${dots}${xGrid}<text class="phase-axis" x="8" y="12">G</text></svg>`;
  $('phase-gibbs-legend').innerHTML=phases.map(id=>`<span><i style="background:${colors[id]}"></i>${t[id]}</span>`).join('');
}
function renderBoundaries() {
  const t=copy(), points=[['curieLabel',IRON_TRANSITIONS.curieK],['alphaGamma',IRON_TRANSITIONS.alphaGammaK],['gammaDelta',IRON_TRANSITIONS.gammaDeltaK],['melting',IRON_TRANSITIONS.meltingK]];
  $('phase-boundary-values').innerHTML=points.map(([label,value])=>`<div><span>${t[label]}</span><strong>${value} K<br>${celsiusFromKelvin(value).toFixed(1)} °C</strong></div>`).join('');
}
function renderTemperature() {
  const temp=Number($('phase-temperature').value), phase=ironPhaseAtTemperature(temp), t=copy();
  $('phase-temperature-output').textContent=`${temp} K · ${celsiusFromKelvin(temp).toFixed(1)} °C`;
  $('phase-current-name').textContent=t[phase.id];
  $('phase-current-structure').textContent=phase.structure==='bcc'?t.bcc:phase.structure==='fcc'?t.fcc:t.liquid;
  $('phase-current-magnetism').textContent=t[phase.magnetic==='not-applicable'?'notApplicable':phase.magnetic];
  renderIronBand(temp); renderGibbs(temp);
}
function renderClapeyron() {
  const error=$('phase-clapeyron-error');
  try {
    const values={deltaHkJPerMol:Number($('phase-dh').value),temperatureK:Number($('phase-t0').value),deltaVcm3PerMol:Number($('phase-dv').value)};
    const pressure=Number($('phase-dp').value);
    const slope=clapeyronSlopeGPaPerK(values);
    const shift=clapeyronTemperatureShiftK({...values,deltaP_GPa:pressure});
    $('phase-slope-output').textContent=`${slope.toFixed(5)} GPa/K`;
    $('phase-shift-output').textContent=`${shift>=0?'+':''}${shift.toFixed(2)} K`;
    error.hidden=true;
  } catch (problem) {
    error.textContent=problem instanceof Error?problem.message:copy().noSlope;
    error.hidden=false;
    $('phase-slope-output').textContent='—';
    $('phase-shift-output').textContent='—';
  }
}
function renderQuiz() {
  const t=copy(), q=questionIndex%4, options=t[`q${q+1}a`];
  $('phase-question-text').textContent=t[`q${q+1}`];
  $('phase-answer').innerHTML=options.map((option,i)=>`<option value="${i}">${option}</option>`).join('');
  $('phase-feedback').textContent='';
  $('phase-check').disabled=false; $('phase-next').disabled=true; answered=false;
}
function checkQuiz() {
  if(answered)return;
  const t=copy(), q=questionIndex%4, correct=Number($('phase-answer').value)===t[`q${q+1}correct`];
  $('phase-feedback').textContent=(correct?t.correct:t.incorrect)+t.explanation[q];
  $('phase-check').disabled=true; $('phase-next').disabled=false; answered=true;
}
function renderAll() { renderTemperature(); renderBoundaries(); renderClapeyron(); }

$('phase-temperature')?.addEventListener('input',renderTemperature);
['phase-dh','phase-t0','phase-dv','phase-dp'].forEach(id=>$(id)?.addEventListener('input',renderClapeyron));
$('phase-check')?.addEventListener('click',checkQuiz);
$('phase-next')?.addEventListener('click',()=>{questionIndex=(questionIndex+1)%4;renderQuiz();});
$('language')?.addEventListener('change',event=>{language=COPY[event.target.value]?event.target.value:'es';setCopy();});
setCopy();
