/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
import {
  TTT_CURVES, CCT_CURVES, evaluateIsothermalHold, evaluateContinuousCooling,
  martensiteFractionOfRemainingAustenite, martensiteTemperatureForFraction,
  temperingInterpretation, KM_ALPHA_DEFAULT, DEFAULT_MS_C
} from './heat-treatment.js';

const COPY = {
  es: {
    eyebrow:'CINÉTICA · MÓDULO 09', title:'Transformaciones y tratamientos térmicos del acero',
    intro:'Compara transformaciones isotérmicas (TTT) y enfriamiento continuo (CCT), sigue la formación de martensita y explora cualitativamente el revenido.',
    mode:'Tipo de diagrama', ttt:'TTT · mantenimiento isotérmico', cct:'CCT · enfriamiento continuo',
    temp:'Temperatura de mantenimiento', hold:'Tiempo de mantenimiento', rate:'Velocidad media de enfriamiento',
    austenitize:'Temperatura de austenización', finalTemp:'Temperatura final', ms:'Ms · inicio de martensita', alpha:'Parámetro α de Koistinen–Marburger (°C⁻¹)',
    chartTitle:'Diagrama esquemático temperatura–tiempo', xAxis:'Tiempo (s) · escala logarítmica', yAxis:'Temperatura (°C)',
    pearlStart:'Perlita · inicio', pearlFinish:'Perlita · fin', bainiteStart:'Bainita · inicio', bainiteFinish:'Bainita · fin', msLine:'Ms · inicio martensítico', m50:'M 50 %', m90:'M 90 %',
    isothermalPath:'Mantenimiento isotérmico', coolingPath:'Trayectoria de enfriamiento',
    resultTitle:'Lectura del tratamiento', resultBefore:'Antes del inicio', resultOngoing:'Transformación en curso', resultComplete:'Transformación completada', resultBypassed:'Envolvente no cruzada',
    noWindow:'A esta temperatura no hay una curva de inicio/fin definida en el esquema TTT.',
    tttHint:'En TTT se austeniza, se enfría rápidamente hasta una temperatura fija y se mantiene. El eje temporal es logarítmico.',
    cctHint:'En CCT se sigue una trayectoria de enfriamiento continuo. La velocidad indicada es una media constante para este ejercicio; un temple real no suele enfriar a velocidad constante.',
    pearlite:'Perlita', bainite:'Bainita', noTransform:'No se detecta inicio difusional en las envolventes mostradas.',
    martensiteTitle:'Transformación martensítica · Koistinen–Marburger', martensite:'Martensita de la austenita que llega a Ms', retained:'Austenita retenida de esa misma fracción',
    kmEquation:'fM = 1 − exp[−α(Ms − T)] · solo para T ≤ Ms', kmNote:'La fracción se refiere a la austenita restante al cruzar Ms; no es la fracción del volumen total si ya se formaron otros productos.',
    temperTitle:'Revenido de la martensita', temperTemp:'Temperatura de revenido', temperTime:'Tiempo de revenido', temperStage:'Régimen cualitativo', temperLow:'Baja temperatura', temperTransition:'Carburos de transición', temperCarbide:'Evolución de carburos y recuperación', temperHigh:'Revenido a temperatura alta',
    temperNote:'El revenido permite redistribuir carbono, precipitar carburos y recuperar parte de la estructura. La respuesta depende de composición, tiempo y temperatura; aquí no se calcula dureza.',
    quizEyebrow:'PRÁCTICA GUIADA', quizTitle:'Comprueba tu comprensión', q1:'¿Qué distingue un diagrama TTT de uno CCT?', q1a:['TTT: mantenimiento isotérmico; CCT: enfriamiento continuo','TTT: solo martensita; CCT: solo perlita','Son el mismo experimento'], q1correct:0,
    q2:'¿Qué indica Ms?', q2a:['El final de la fusión','El inicio de la transformación martensítica','La temperatura de revenido'], q2correct:1,
    q3:'¿A qué se refiere la fracción de Koistinen–Marburger mostrada?', q3a:['A toda la pieza, sin importar transformaciones previas','A la austenita que permanece al alcanzar Ms','A la fracción de perlita'], q3correct:1,
    q4:'¿Por qué no se debe usar este esquema para elegir un tratamiento industrial?', q4a:['Porque no incluye una composición ni datos dilatométricos de un acero real','Porque TTT y CCT no se usan en metalurgia','Porque la temperatura no influye'], q4correct:0,
    check:'Comprobar', next:'Siguiente pregunta', correct:'Correcto. ', incorrect:'No exactamente. ',
    explanation:['TTT describe una transformación tras un salto a temperatura constante; CCT registra trayectorias de enfriamiento continuo.','Ms es la temperatura de inicio de la transformación martensítica al enfriar; depende de la composición y del estado previo.','La ecuación estima la fracción de la austenita que llega a Ms, no corrige por sí sola la perlita o bainita ya formadas.','Los diagramas reales dependen de composición, austenización, tamaño de grano y trayectoria térmica; este es un esquema docente.'],
    limitsTitle:'Alcance y límites científicos', limits:'Las envolventes TTT y CCT dibujadas son esquemáticas y no corresponden a un grado de acero ni a datos dilatométricos experimentales. El módulo clasifica de forma cualitativa el cruce de curvas; no calcula fracciones de ferrita, perlita o bainita, dureza, tensiones, distorsión ni templabilidad. Ms y α son parámetros editables; Koistinen–Marburger es una aproximación empírica para la austenita restante. El revenido se describe cualitativamente: no se predicen carburos, dureza ni tenacidad.',
    guide:'Guía científica TTT/CCT y tratamientos térmicos', sources:'Fuentes', reset:'Restablecer ejemplo', error:'Revisa los valores: deben estar dentro de los intervalos permitidos.',
    unitRate:'°C/s', unitTime:'s', unitHours:'h', phaseProducts:'Productos indicados por el esquema', noProduct:'Ningún producto difusional indicado',
    resultNote:'Las envolventes indican inicio/fin, no un porcentaje transformado. La regla de la palanca no es aplicable a estas curvas cinéticas.'
  },
  en: {
    eyebrow:'KINETICS · MODULE 09', title:'Steel transformations and heat treatment',
    intro:'Compare isothermal transformation (TTT) and continuous cooling (CCT), follow martensite formation and explore tempering qualitatively.',
    mode:'Diagram type', ttt:'TTT · isothermal hold', cct:'CCT · continuous cooling',
    temp:'Hold temperature', hold:'Holding time', rate:'Average cooling rate',
    austenitize:'Austenitizing temperature', finalTemp:'Final temperature', ms:'Ms · martensite start', alpha:'Koistinen–Marburger α parameter (°C⁻¹)',
    chartTitle:'Schematic temperature–time diagram', xAxis:'Time (s) · logarithmic scale', yAxis:'Temperature (°C)',
    pearlStart:'Pearlite · start', pearlFinish:'Pearlite · finish', bainiteStart:'Bainite · start', bainiteFinish:'Bainite · finish', msLine:'Ms · martensite start', m50:'M 50%', m90:'M 90%',
    isothermalPath:'Isothermal hold', coolingPath:'Cooling path',
    resultTitle:'Treatment reading', resultBefore:'Before start', resultOngoing:'Transformation in progress', resultComplete:'Transformation complete', resultBypassed:'Envelope not crossed',
    noWindow:'No start/finish curve is defined at this temperature in the schematic TTT diagram.',
    tttHint:'For TTT, austenitize, quench rapidly to a fixed temperature and hold. The time axis is logarithmic.',
    cctHint:'For CCT, follow a continuous cooling path. The displayed rate is a constant average for this exercise; a real quench rarely cools at a constant rate.',
    pearlite:'Pearlite', bainite:'Bainite', noTransform:'No diffusional start is detected in the displayed envelopes.',
    martensiteTitle:'Martensitic transformation · Koistinen–Marburger', martensite:'Martensite from austenite reaching Ms', retained:'Retained austenite from that same fraction',
    kmEquation:'fM = 1 − exp[−α(Ms − T)] · only for T ≤ Ms', kmNote:'The fraction refers to austenite remaining as it crosses Ms; it is not the fraction of the whole specimen if other products have already formed.',
    temperTitle:'Tempering martensite', temperTemp:'Tempering temperature', temperTime:'Tempering time', temperStage:'Qualitative regime', temperLow:'Low-temperature tempering', temperTransition:'Transition carbides', temperCarbide:'Carbide evolution and recovery', temperHigh:'Higher-temperature tempering',
    temperNote:'Tempering redistributes carbon, precipitates carbides and recovers part of the structure. Response depends on composition, time and temperature; hardness is not calculated here.',
    quizEyebrow:'GUIDED PRACTICE', quizTitle:'Check your understanding', q1:'What distinguishes a TTT diagram from a CCT diagram?', q1a:['TTT: isothermal hold; CCT: continuous cooling','TTT: martensite only; CCT: pearlite only','They are the same experiment'], q1correct:0,
    q2:'What does Ms indicate?', q2a:['End of melting','Start of martensitic transformation','Tempering temperature'], q2correct:1,
    q3:'What does the displayed Koistinen–Marburger fraction refer to?', q3a:['The entire specimen, regardless of earlier transformations','Austenite remaining when Ms is reached','Pearlite fraction'], q3correct:1,
    q4:'Why should this schematic not be used to select an industrial heat treatment?', q4a:['It has no specific steel grade or experimental dilatometry data','TTT and CCT are not used in metallurgy','Temperature has no influence'], q4correct:0,
    check:'Check answer', next:'Next question', correct:'Correct. ', incorrect:'Not quite. ',
    explanation:['TTT describes transformation after a jump to constant temperature; CCT follows continuous-cooling paths.','Ms is the start temperature of martensitic transformation during cooling; it depends on composition and prior state.','The equation estimates the fraction of austenite reaching Ms, and does not by itself correct for pearlite or bainite already formed.','Real diagrams depend on composition, austenitization, prior-austenite grain size and thermal path; this is a teaching schematic.'],
    limitsTitle:'Scientific scope and limitations', limits:'The TTT and CCT envelopes are schematic and do not represent a steel grade or experimental dilatometry. The module qualitatively classifies curve crossings; it does not calculate ferrite, pearlite or bainite fractions, hardness, stresses, distortion or hardenability. Ms and α are editable parameters; Koistinen–Marburger is an empirical approximation for remaining austenite. Tempering is described qualitatively: carbides, hardness and toughness are not predicted.',
    guide:'TTT/CCT and heat-treatment scientific guide', sources:'Sources', reset:'Reset example', error:'Check the values: they must remain within the supported ranges.',
    unitRate:'°C/s', unitTime:'s', unitHours:'h', phaseProducts:'Products indicated by the schematic', noProduct:'No diffusional product indicated',
    resultNote:'The envelopes indicate start/finish, not a transformed percentage. The lever rule does not apply to these kinetic curves.'
  },
  fr: {
    eyebrow:'CINÉTIQUE · MODULE 09', title:'Transformations et traitements thermiques des aciers',
    intro:'Comparez les transformations isothermes (TTT) et le refroidissement continu (CCT), suivez la formation de martensite et explorez qualitativement le revenu.',
    mode:'Type de diagramme', ttt:'TTT · maintien isotherme', cct:'CCT · refroidissement continu',
    temp:'Température de maintien', hold:'Durée du maintien', rate:'Vitesse moyenne de refroidissement',
    austenitize:'Température d’austénitisation', finalTemp:'Température finale', ms:'Ms · début de martensite', alpha:'Paramètre α de Koistinen–Marburger (°C⁻¹)',
    chartTitle:'Diagramme température–temps schématique', xAxis:'Temps (s) · échelle logarithmique', yAxis:'Température (°C)',
    pearlStart:'Perlite · début', pearlFinish:'Perlite · fin', bainiteStart:'Bainite · début', bainiteFinish:'Bainite · fin', msLine:'Ms · début martensitique', m50:'M 50 %', m90:'M 90 %',
    isothermalPath:'Maintien isotherme', coolingPath:'Trajectoire de refroidissement',
    resultTitle:'Lecture du traitement', resultBefore:'Avant le début', resultOngoing:'Transformation en cours', resultComplete:'Transformation terminée', resultBypassed:'Enveloppe non franchie',
    noWindow:'Aucune courbe de début/fin n’est définie à cette température dans le diagramme TTT schématique.',
    tttHint:'En TTT, on austénitise, on refroidit rapidement jusqu’à une température fixe et on maintient. L’axe du temps est logarithmique.',
    cctHint:'En CCT, on suit une trajectoire de refroidissement continu. La vitesse affichée est une moyenne constante pour cet exercice ; une trempe réelle n’est généralement pas constante.',
    pearlite:'Perlite', bainite:'Bainite', noTransform:'Aucun début de transformation diffusive n’est détecté dans les enveloppes affichées.',
    martensiteTitle:'Transformation martensitique · Koistinen–Marburger', martensite:'Martensite issue de l’austénite atteignant Ms', retained:'Austénite retenue de cette même fraction',
    kmEquation:'fM = 1 − exp[−α(Ms − T)] · seulement si T ≤ Ms', kmNote:'La fraction concerne l’austénite restante au passage de Ms ; ce n’est pas la fraction de tout l’échantillon si d’autres produits se sont déjà formés.',
    temperTitle:'Revenu de la martensite', temperTemp:'Température de revenu', temperTime:'Durée du revenu', temperStage:'Régime qualitatif', temperLow:'Revenu à basse température', temperTransition:'Carbures de transition', temperCarbide:'Évolution des carbures et restauration', temperHigh:'Revenu à température élevée',
    temperNote:'Le revenu redistribue le carbone, précipite des carbures et restaure une partie de la structure. La réponse dépend de la composition, du temps et de la température ; la dureté n’est pas calculée.',
    quizEyebrow:'EXERCICE GUIDÉ', quizTitle:'Vérifiez votre compréhension', q1:'Quelle différence distingue un diagramme TTT d’un diagramme CCT ?', q1a:['TTT : maintien isotherme ; CCT : refroidissement continu','TTT : martensite seulement ; CCT : perlite seulement','C’est la même expérience'], q1correct:0,
    q2:'Que désigne Ms ?', q2a:['Fin de fusion','Début de la transformation martensitique','Température de revenu'], q2correct:1,
    q3:'À quoi se rapporte la fraction de Koistinen–Marburger affichée ?', q3a:['À toute la pièce, quelles que soient les transformations précédentes','À l’austénite restante à l’arrivée à Ms','À la fraction de perlite'], q3correct:1,
    q4:'Pourquoi ne faut-il pas utiliser ce schéma pour choisir un traitement industriel ?', q4a:['Il ne correspond pas à une nuance d’acier ni à des données dilatométriques expérimentales','Les diagrammes TTT et CCT ne sont pas utilisés en métallurgie','La température n’a aucune influence'], q4correct:0,
    check:'Vérifier', next:'Question suivante', correct:'Correct. ', incorrect:'Pas tout à fait. ',
    explanation:['TTT décrit une transformation après un saut à température constante ; CCT suit un refroidissement continu.','Ms est le début de la transformation martensitique au refroidissement ; il dépend de la composition et de l’état initial.','L’équation estime la fraction de l’austénite qui atteint Ms ; elle ne corrige pas à elle seule la perlite ou la bainite déjà formées.','Les diagrammes réels dépendent de la composition, de l’austénitisation, de la taille des grains et du parcours thermique ; ceci est un schéma pédagogique.'],
    limitsTitle:'Portée et limites scientifiques', limits:'Les enveloppes TTT et CCT sont schématiques et ne correspondent ni à une nuance d’acier ni à des données dilatométriques expérimentales. Le module classe qualitativement les intersections ; il ne calcule pas les fractions de ferrite, perlite ou bainite, la dureté, les contraintes, la déformation ou la trempabilité. Ms et α sont des paramètres modifiables ; Koistinen–Marburger est une approximation empirique pour l’austénite restante. Le revenu est décrit qualitativement : les carbures, la dureté et la ténacité ne sont pas prédits.',
    guide:'Guide scientifique TTT/CCT et traitements thermiques', sources:'Sources', reset:'Rétablir l’exemple', error:'Vérifiez les valeurs : elles doivent rester dans les intervalles autorisés.',
    unitRate:'°C/s', unitTime:'s', unitHours:'h', phaseProducts:'Produits indiqués par le schéma', noProduct:'Aucun produit diffusif indiqué',
    resultNote:'Les enveloppes indiquent le début/la fin, et non un pourcentage transformé. La règle du levier ne s’applique pas à ces courbes cinétiques.'
  }
};

const QUESTIONS = [
  {key:'q1', answer:0}, {key:'q2', answer:1}, {key:'q3', answer:1}, {key:'q4', answer:0}
];
const panel = `
<section id="heat-treatment-panel" class="panel heat-panel" aria-live="polite">
  <div class="panel-heading compact"><div><span class="eyebrow" id="heat-eyebrow"></span><h2 id="heat-title"></h2></div><span class="learning-code">TTT / CCT</span></div>
  <p id="heat-intro" class="learning-intro"></p>
  <div class="heat-controls">
    <label class="heat-field"><span id="heat-mode-label"></span><select id="heat-mode" class="full-select"><option value="ttt">TTT</option><option value="cct">CCT</option></select></label>
    <label class="heat-field" id="heat-ttt-temp-wrap"><span id="heat-temp-label"></span><input id="heat-temperature" type="range" min="250" max="720" step="5" value="600"><output id="heat-temperature-value">600 °C</output></label>
    <label class="heat-field" id="heat-ttt-time-wrap"><span id="heat-hold-label"></span><input id="heat-hold" type="range" min="-2" max="4" step="0.01" value="1"><output id="heat-hold-value">10 s</output></label>
    <label class="heat-field" id="heat-cct-rate-wrap" hidden><span id="heat-rate-label"></span><input id="heat-rate" type="range" min="0.1" max="100" step="0.1" value="10"><output id="heat-rate-value">10 °C/s</output></label>
    <label class="heat-field" id="heat-cct-austenitize-wrap" hidden><span id="heat-austenitize-label"></span><input id="heat-austenitize" type="number" min="600" max="1100" step="5" value="850"></label>
    <label class="heat-field" id="heat-cct-final-wrap" hidden><span id="heat-final-label"></span><input id="heat-final" type="number" min="-50" max="500" step="5" value="25"></label>
    <label class="heat-field"><span id="heat-ms-label"></span><input id="heat-ms" type="number" min="-100" max="800" step="5" value="220"></label>
    <label class="heat-field"><span id="heat-alpha-label"></span><input id="heat-alpha" type="number" min="0.0001" max="0.1" step="0.0005" value="0.011"></label>
  </div>
  <p id="heat-mode-hint" class="heat-hint"></p>
  <div class="heat-chart-head"><strong id="heat-chart-title"></strong><span id="heat-chart-mode">TTT</span></div>
  <div id="heat-chart" class="heat-chart" role="img" aria-label="Schematic steel transformation diagram"></div>
  <div class="heat-legend"><span><i class="heat-key pearlite"></i><span id="heat-pearlite-legend"></span></span><span><i class="heat-key bainite"></i><span id="heat-bainite-legend"></span></span><span><i class="heat-key martensite"></i><span id="heat-ms-legend"></span></span></div>
  <div class="heat-results">
    <div><span id="heat-result-title"></span><p id="heat-result" role="status" aria-live="polite"></p></div>
    <div><span id="heat-products-title"></span><p id="heat-products"></p></div>
  </div>
  <div class="heat-martensite"><div><strong id="heat-martensite-title"></strong><p id="heat-km-equation"></p><p id="heat-km-note"></p></div><div class="heat-fractions"><div><span id="heat-martensite-label"></span><b id="heat-martensite-value">—</b></div><div><span id="heat-retained-label"></span><b id="heat-retained-value">—</b></div></div></div>
  <section class="heat-tempering"><div class="heat-subhead"><span class="eyebrow">TEMPERING</span><h3 id="heat-temper-title"></h3></div><div class="heat-temper-controls"><label class="heat-field"><span id="heat-temper-temp-label"></span><input id="heat-temper-temp" type="range" min="80" max="700" step="5" value="350"><output id="heat-temper-temp-value">350 °C</output></label><label class="heat-field"><span id="heat-temper-time-label"></span><input id="heat-temper-time" type="range" min="0.05" max="24" step="0.05" value="1"><output id="heat-temper-time-value">1 h</output></label></div><strong id="heat-temper-stage" class="heat-stage"></strong><p id="heat-temper-note"></p></section>
  <section class="heat-quiz"><div><span class="eyebrow" id="heat-quiz-eyebrow"></span><h3 id="heat-quiz-title"></h3></div><p id="heat-quiz-question" class="practice-question"></p><div id="heat-quiz-options" class="practice-choices" role="group"></div><div class="practice-actions"><button id="heat-quiz-check" type="button" class="small-button"></button><button id="heat-quiz-next" type="button" class="small-button" disabled></button></div><p id="heat-quiz-feedback" class="practice-feedback" role="status" aria-live="polite"></p></section>
  <div class="heat-limits"><strong id="heat-limits-title"></strong><p id="heat-limits"></p><p id="heat-result-note"></p></div>
  <div class="heat-sources"><a id="heat-guide" href="docs/heat-treatment-guide.md"></a><a href="https://doi.org/10.1016/0001-6160(59)90170-1" target="_blank" rel="noreferrer">Koistinen–Marburger · DOI</a><a href="https://www.phase-trans.msm.cam.ac.uk/2018/Bainite_3.pdf" target="_blank" rel="noreferrer">Cambridge · Bainite in Steels</a></div>
</section>`;

const anchor = document.getElementById('binary-phase-panel');
if (anchor && !document.getElementById('heat-treatment-panel')) anchor.insertAdjacentHTML('afterend', panel);

const $ = id => document.getElementById(id);
if ($('heat-treatment-panel')) {
  let language = $('language')?.value || 'es';
  let quizIndex = 0;
  let quizSelected = null;
  let quizAnswered = false;
  const text = (id, value) => { const node=$(id); if(node) node.textContent=value; };
  const copy = () => COPY[language] || COPY.es;
  const fmt = (value, digits=1) => Number.isFinite(value) ? value.toFixed(digits) : '—';
  const logTime = sliderValue => 10 ** Number(sliderValue);
  const logX = (seconds,left,width) => left + (Math.log10(seconds) + 2) / 7 * width;
  const yTemp = (temperature,top,height) => top + (800 - temperature) / 700 * height;

  function renderChart(mode, params) {
    const width=760,height=430,left=72,right=24,top=24,bottom=62,plotW=width-left-right,plotH=height-top-bottom;
    const x=seconds=>logX(Math.max(0.01,Math.min(1e5,seconds)),left,plotW);
    const y=temperature=>yTemp(temperature,top,plotH);
    const xTicks=[0.01,0.1,1,10,100,1000,10000];
    const yTicks=[100,200,300,400,500,600,700,800];
    const gridX=xTicks.map(value=>`<line class="heat-grid" x1="${x(value)}" y1="${top}" x2="${x(value)}" y2="${top+plotH}"/><text class="heat-axis-label" x="${x(value)}" y="${height-36}" text-anchor="middle">${value>=1?value:`${value}`}</text>`).join('');
    const gridY=yTicks.map(value=>`<line class="heat-grid" x1="${left}" y1="${y(value)}" x2="${left+plotW}" y2="${y(value)}"/><text class="heat-axis-label" x="${left-10}" y="${y(value)+4}" text-anchor="end">${value}</text>`).join('');
    const data=mode==='ttt'?TTT_CURVES:CCT_CURVES;
    const path=points=>points.map((point,index)=>`${index?'L':'M'}${x(point.seconds).toFixed(2)},${y(point.temperature).toFixed(2)}`).join(' ');
    let overlays='';
    for (const product of ['pearlite','bainite']) {
      overlays+=`<path class="heat-curve ${product} start" d="${path(data[product].start)}"/><path class="heat-curve ${product} finish" d="${path(data[product].finish)}"/>`;
    }
    const ms=Number(params.msC);
    const m50=martensiteTemperatureForFraction(ms,0.5,Number(params.alpha));
    const m90=martensiteTemperatureForFraction(ms,0.9,Number(params.alpha));
    overlays+=`<line class="heat-ms-line" x1="${left}" y1="${y(ms)}" x2="${left+plotW}" y2="${y(ms)}"/><text class="heat-ms-label" x="${left+plotW-5}" y="${y(ms)-7}" text-anchor="end">Ms ${fmt(ms,0)}°C</text>`;
    if(m50>=100&&m50<=800) overlays+=`<line class="heat-m-line" x1="${left}" y1="${y(m50)}" x2="${left+plotW}" y2="${y(m50)}"/><text class="heat-axis-label" x="${left+plotW-5}" y="${y(m50)-5}" text-anchor="end">M 50%</text>`;
    if(m90>=100&&m90<=800) overlays+=`<line class="heat-m-line" x1="${left}" y1="${y(m90)}" x2="${left+plotW}" y2="${y(m90)}"/><text class="heat-axis-label" x="${left+plotW-5}" y="${y(m90)-5}" text-anchor="end">M 90%</text>`;
    if(mode==='ttt') {
      const temp=Number(params.temperatureC),seconds=Number(params.holdSeconds);
      overlays+=`<line class="heat-isotherm" x1="${left}" y1="${y(temp)}" x2="${left+plotW}" y2="${y(temp)}"/><line class="heat-hold-marker" x1="${x(seconds)}" y1="${top}" x2="${x(seconds)}" y2="${top+plotH}"/><circle cx="${x(seconds)}" cy="${y(temp)}" r="5" class="heat-marker"/>`;
    } else {
      const start=Number(params.austenitizingTempC),end=Number(params.finalTempC),rate=Number(params.coolingRateCPerSec),points=[];
      for(let temp=start;temp>=end;temp-=Math.max(2,(start-end)/100)) {
        const seconds=Math.max(0.01,(start-temp)/rate);
        points.push({temperature:temp,seconds});
      }
      if(points.length<2) points.push({temperature:end,seconds:Math.max(.01,(start-end)/rate)});
      overlays+=`<path class="heat-cooling-path" d="${path(points)}"/>`;
    }
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${copy().chartTitle}">${gridX}${gridY}<line class="heat-axis" x1="${left}" y1="${top+plotH}" x2="${left+plotW}" y2="${top+plotH}"/><line class="heat-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top+plotH}"/>${overlays}<text class="heat-axis-label" x="${left+plotW/2}" y="${height-8}" text-anchor="middle">${copy().xAxis}</text><text class="heat-axis-label" transform="translate(17 ${top+plotH/2}) rotate(-90)" text-anchor="middle">${copy().yAxis}</text></svg>`;
  }

  function render() {
    const t=copy(),mode=$('heat-mode').value;
    $('heat-ttt-temp-wrap').hidden=mode!=='ttt';$('heat-ttt-time-wrap').hidden=mode!=='ttt';
    ['heat-cct-rate-wrap','heat-cct-austenitize-wrap','heat-cct-final-wrap'].forEach(id=>$(id).hidden=mode!=='cct');
    text('heat-temperature-value',`${$('heat-temperature').value} °C`);
    const holdSeconds=logTime($('heat-hold').value);
    text('heat-hold-value',`${fmt(holdSeconds,holdSeconds<1?2:holdSeconds<10?1:0)} s`);
    text('heat-rate-value',`${fmt(Number($('heat-rate').value),1)} °C/s`);
    text('heat-chart-mode',mode.toUpperCase());
    text('heat-mode-hint',mode==='ttt'?t.tttHint:t.cctHint);
    const params={temperatureC:Number($('heat-temperature').value),holdSeconds,coolingRateCPerSec:Number($('heat-rate').value),austenitizingTempC:Number($('heat-austenitize').value),finalTempC:Number($('heat-final').value),msC:Number($('heat-ms').value),alpha:Number($('heat-alpha').value)};
    try {
      const result=mode==='ttt'?evaluateIsothermalHold(params.temperatureC,params.holdSeconds):evaluateContinuousCooling(params);
      text('heat-error','');
      $('heat-chart').innerHTML=renderChart(mode,params);
      let summary='';
      if(mode==='ttt') {
        if(!result.transformations.length) summary=t.noWindow;
        else summary=result.transformations.map(item=>`${t[item.product]}: ${t[`result${item.status[0].toUpperCase()+item.status.slice(1)}`]}`).join(' · ');
      } else {
        summary=result.transformations.filter(item=>item.status!=='bypassed').map(item=>`${t[item.product]}: ${t[`result${item.status[0].toUpperCase()+item.status.slice(1)}`]}`);
        if(!summary.length) summary.push(t.noTransform);
        summary=summary.join(' · ');
      }
      text('heat-result',summary);
      text('heat-products',mode==='ttt'?t.isothermalPath:t.coolingPath);
      const martensite=mode==='cct'?result.martensite:martensiteFractionOfRemainingAustenite(params.temperatureC,params.msC,params.alpha);
      text('heat-martensite-value',`${fmt(martensite.martensite*100,1)} %`);
      text('heat-retained-value',`${fmt(martensite.retainedAustenite*100,1)} %`);
      $('heat-result').classList.remove('heat-error-text');
    } catch (error) {
      $('heat-chart').innerHTML='';text('heat-result',t.error);$('heat-result').classList.add('heat-error-text');
      text('heat-martensite-value','—');text('heat-retained-value','—');text('heat-products','—');
    }
    renderTempering();
  }

  function renderTempering() {
    const t=copy(),temperature=Number($('heat-temper-temp').value),hours=Number($('heat-temper-time').value);
    text('heat-temper-temp-value',`${temperature} °C`);text('heat-temper-time-value',`${fmt(hours,2)} h`);
    try {
      const result=temperingInterpretation(temperature,hours);
      const labels={low:t.temperLow,'transition-carbides':t.temperTransition,'carbide-evolution':t.temperCarbide,high:t.temperHigh};
      text('heat-temper-stage',labels[result.stage]);text('heat-temper-note',`${result.description} ${t.temperNote}`);
    } catch { text('heat-temper-stage',t.error);text('heat-temper-note',''); }
  }

  function renderQuiz() {
    const t=copy(),question=QUESTIONS[quizIndex];
    text('heat-quiz-question',t[question.key]);
    $('heat-quiz-options').innerHTML=t[`${question.key}a`].map((choice,index)=>`<button type="button" data-heat-answer="${index}" aria-pressed="${quizSelected===index}" ${quizAnswered?'disabled':''}>${choice}</button>`).join('');
    text('heat-quiz-feedback',quizAnswered?`${quizSelected===question.answer?t.correct:t.incorrect}${t.explanation[quizIndex]}`:'');
    $('heat-quiz-options').querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
      if(quizAnswered)return;
      quizSelected=Number(button.dataset.heatAnswer);
      $('heat-quiz-options').querySelectorAll('button').forEach((item,index)=>item.setAttribute('aria-pressed',String(index===quizSelected)));
      $('heat-quiz-check').disabled=false;
    }));
    $('heat-quiz-check').disabled=quizSelected===null||quizAnswered;
    $('heat-quiz-next').disabled=!quizAnswered;
  }

  function setLanguage() {
    language=COPY[$('language')?.value]?$('language').value:'es';
    const t=copy();
    const labels={
      'heat-eyebrow':'eyebrow','heat-title':'title','heat-intro':'intro','heat-mode-label':'mode','heat-temp-label':'temp','heat-hold-label':'hold','heat-rate-label':'rate','heat-austenitize-label':'austenitize','heat-final-label':'finalTemp','heat-ms-label':'ms','heat-alpha-label':'alpha','heat-chart-title':'chartTitle','heat-pearlite-legend':'pearlStart','heat-bainite-legend':'bainiteStart','heat-ms-legend':'msLine','heat-result-title':'resultTitle','heat-martensite-title':'martensiteTitle','heat-martensite-label':'martensite','heat-retained-label':'retained','heat-km-equation':'kmEquation','heat-km-note':'kmNote','heat-temper-title':'temperTitle','heat-temper-temp-label':'temperTemp','heat-temper-time-label':'temperTime','heat-quiz-eyebrow':'quizEyebrow','heat-quiz-title':'quizTitle','heat-quiz-check':'check','heat-quiz-next':'next','heat-limits-title':'limitsTitle','heat-limits':'limits','heat-result-note':'resultNote','heat-guide':'guide'
    };
    for(const [id,key] of Object.entries(labels)) text(id,t[key]);
    $('heat-mode').innerHTML=`<option value="ttt">${t.ttt}</option><option value="cct">${t.cct}</option>`;
    $('heat-mode').value=$('heat-mode').dataset.mode||'ttt';
    text('heat-products-title',t.phaseProducts);text('heat-chart-mode',$('heat-mode').value.toUpperCase());
    render();renderQuiz();
  }

  ['heat-mode','heat-temperature','heat-hold','heat-rate','heat-austenitize','heat-final','heat-ms','heat-alpha'].forEach(id=>$(id).addEventListener('input',()=>{if(id==='heat-mode')$('heat-mode').dataset.mode=$('heat-mode').value;render();}));
  ['heat-temper-temp','heat-temper-time'].forEach(id=>$(id).addEventListener('input',renderTempering));
  $('heat-quiz-check').addEventListener('click',()=>{if(quizSelected===null||quizAnswered)return;quizAnswered=true;renderQuiz();});
  $('heat-quiz-next').addEventListener('click',()=>{quizIndex=(quizIndex+1)%QUESTIONS.length;quizSelected=null;quizAnswered=false;renderQuiz();});
  $('language')?.addEventListener('change',setLanguage);
  setLanguage();
}
