/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
import { MECHANICAL_PROFILES, calculateMechanicalProperties, specimenMeasurement } from './mechanical-properties.js';

const COPY = {
  es: {
    eyebrow:'ENSAYOS MECÁNICOS · MÓDULO 11', title:'Propiedades mecánicas y ensayo de tracción',
    intro:'Explora cómo responde un material a una carga uniaxial. La curva es un arquetipo didáctico editable, no un certificado ni una ficha de una aleación comercial.',
    profile:'Perfil ilustrativo', copper:'Metal dúctil tipo cobre', steel:'Metal tipo acero estructural', aluminium:'Metal tipo aleación de aluminio', ceramic:'Sólido cerámico frágil',
    specimen:'Probeta y lectura de ensayo', force:'Fuerza aplicada', area:'Área inicial A₀', length:'Longitud calibrada L₀', extension:'Alargamiento ΔL',
    stress:'Tensión ingenieril σ = F/A₀', strain:'Deformación ingenieril ε = ΔL/L₀', current:'Punto de ensayo',
    chartTitle:'Curva tensión–deformación ingenieril', xAxis:'Deformación ingenieril · %', yAxis:'Tensión ingenieril · MPa',
    curve:'Curva ilustrativa', offset:'Límite convencional al 0,2 %', point:'Punto medido', yield:'Límite convencional al 0,2 %', noYield:'No se define un límite de fluencia metálico',
    young:'Módulo de Young', uts:'Resistencia máxima a tracción', resilience:'Resiliencia estimada', toughness:'Tenacidad hasta fractura', ductility:'Alargamiento a rotura',
    yieldKnee:'Inicio plástico del arquetipo', fracture:'Fractura del arquetipo', metrics:'Propiedades derivadas del perfil',
    energyTitle:'Energía por unidad de volumen', energyNote:'Resiliencia: área triangular elástica idealizada hasta el inicio plástico. Tenacidad: integral de la curva ingenieril esquemática hasta fractura; ambas en MJ/m³.',
    hardnessTitle:'Ensayos de dureza · lectura complementaria', hardnessText:'Brinell (HBW), Vickers (HV) y Rockwell (HR) miden la respuesta a una indentación mediante procedimientos distintos. No se calcula una conversión universal: las tablas dependen del material, la microestructura y el tratamiento.',
    quizEyebrow:'PRÁCTICA GUIADA', quizTitle:'Interpreta la curva', check:'Comprobar', next:'Siguiente pregunta', correct:'Correcto. ', incorrect:'No exactamente. ',
    questions:[
      {q:'¿Qué representa la pendiente inicial de la curva?',a:['Módulo de Young','Tenacidad','Alargamiento a rotura'],ok:0,e:'En el régimen elástico lineal, la pendiente σ/ε es el módulo de Young.'},
      {q:'¿Qué área representa la tenacidad?',a:['Solo la región elástica','El área bajo la curva hasta fractura','La altura del pico de tensión'],ok:1,e:'La tenacidad por unidad de volumen se relaciona con la energía absorbida hasta fractura.'},
      {q:'¿Qué compara el método del 0,2 %?',a:['Una recta paralela a la zona elástica, desplazada 0,002 en deformación','La tensión con la dureza Vickers','La longitud final con el diámetro'],ok:0,e:'El límite convencional se obtiene mediante la intersección con la recta paralela desplazada un 0,2 %.'},
      {q:'¿Por qué no debe convertirse HV a HRC con una fórmula universal?',a:['Porque las escalas miden exactamente lo mismo','Porque la conversión depende del material y su estado','Porque la dureza no se puede medir'],ok:1,e:'ASTM E140 advierte que las conversiones son aproximadas y específicas de los materiales contemplados.'}
    ],
    limitsTitle:'Alcance y límites científicos', limits:'Los perfiles de cobre, acero, aluminio y cerámica son arquetipos esquemáticos, no datos certificados de grados comerciales. La curva usa una construcción fenomenológica por tramos: tramo elástico lineal, endurecimiento, descenso ingenieril tras el máximo y fractura. El marcador de fuerza/alargamiento se calcula con F/A₀ y ΔL/L₀, pero no modifica la curva del perfil. El área de la curva es una estimación didáctica; no se modelan anisotropía, velocidad de deformación, temperatura, triaxialidad, estricción local ni mecánica de fractura. La dureza se explica, pero no se predice ni se convierte entre escalas.',
    guide:'Guía científica de propiedades mecánicas', sources:'Normas y fuentes', reset:'Restablecer ejemplo', invalid:'Revisa los valores: fuerza y alargamiento no pueden ser negativos; área y longitud deben ser positivas.',
    brittleNote:'Material frágil: la curva idealizada permanece elástica hasta fractura; no se asigna un límite de fluencia del tipo usado para metales.',
    ductileNote:'Arquetipo dúctil: el tramo inicial es elástico, después aparece deformación plástica y el máximo de tensión ingenieril precede al descenso por estricción.'
  },
  en: {
    eyebrow:'MECHANICAL TESTING · MODULE 11', title:'Mechanical properties and tensile testing',
    intro:'Explore how a material responds to a uniaxial load. The curve is an editable teaching archetype, not a certificate or a commercial-alloy datasheet.',
    profile:'Illustrative profile', copper:'Ductile copper-like metal', steel:'Structural-steel-like metal', aluminium:'Aluminium-alloy-like metal', ceramic:'Brittle ceramic-like solid',
    specimen:'Specimen and test readout', force:'Applied force', area:'Original area A₀', length:'Gauge length L₀', extension:'Extension ΔL',
    stress:'Engineering stress σ = F/A₀', strain:'Engineering strain ε = ΔL/L₀', current:'Measured point',
    chartTitle:'Engineering stress–strain curve', xAxis:'Engineering strain · %', yAxis:'Engineering stress · MPa',
    curve:'Illustrative curve', offset:'0.2% proof offset', point:'Measured point', yield:'0.2% proof strength', noYield:'No metallic yield point is assigned',
    young:'Young’s modulus', uts:'Ultimate tensile strength', resilience:'Estimated resilience', toughness:'Toughness to fracture', ductility:'Elongation at fracture',
    yieldKnee:'Archetype plastic onset', fracture:'Archetype fracture', metrics:'Profile-derived properties',
    energyTitle:'Energy per unit volume', energyNote:'Resilience: idealized triangular elastic area up to plastic onset. Toughness: integral of the schematic engineering curve to fracture; both are in MJ/m³.',
    hardnessTitle:'Hardness tests · complementary reading', hardnessText:'Brinell (HBW), Vickers (HV) and Rockwell (HR) measure indentation response using different procedures. No universal conversion is calculated: tables depend on material, microstructure and heat treatment.',
    quizEyebrow:'GUIDED PRACTICE', quizTitle:'Read the curve', check:'Check answer', next:'Next question', correct:'Correct. ', incorrect:'Not quite. ',
    questions:[
      {q:'What does the initial slope of the curve represent?',a:['Young’s modulus','Toughness','Elongation at fracture'],ok:0,e:'In the linear elastic regime, the σ/ε slope is Young’s modulus.'},
      {q:'Which area represents toughness?',a:['Only the elastic region','The area under the curve to fracture','The height of the stress peak'],ok:1,e:'Toughness per unit volume is related to energy absorbed up to fracture.'},
      {q:'What does the 0.2% offset method compare?',a:['A line parallel to the elastic region, shifted by 0.002 strain','Stress against Vickers hardness','Final length against diameter'],ok:0,e:'Proof strength is found at the intersection with the parallel line offset by 0.2% strain.'},
      {q:'Why is there no universal HV-to-HRC conversion formula?',a:['Because both scales measure exactly the same thing','Because conversion depends on material and condition','Because hardness cannot be measured'],ok:1,e:'ASTM E140 warns that conversions are approximate and specific to the materials covered.'}
    ],
    limitsTitle:'Scientific scope and limitations', limits:'Copper-like, steel-like, aluminium-like and ceramic-like profiles are schematic archetypes, not certified data for commercial grades. The curve uses a piecewise phenomenological construction: linear elasticity, strain hardening, engineering-stress drop after the maximum and fracture. The force/extension marker is calculated from F/A₀ and ΔL/L₀, but does not modify the profile curve. Curve area is a teaching estimate; anisotropy, strain rate, temperature, stress triaxiality, local necking and fracture mechanics are not modelled. Hardness is explained but neither predicted nor converted between scales.',
    guide:'Mechanical-properties scientific guide', sources:'Standards and sources', reset:'Reset example', invalid:'Check the values: force and extension cannot be negative; area and gauge length must be positive.',
    brittleNote:'Brittle material: the idealized curve remains elastic until fracture; no metal-style yield strength is assigned.',
    ductileNote:'Ductile archetype: the initial part is elastic, followed by plastic deformation; the engineering-stress maximum precedes the drop associated with necking.'
  },
  fr: {
    eyebrow:'ESSAIS MÉCANIQUES · MODULE 11', title:'Propriétés mécaniques et essai de traction',
    intro:'Explorez la réponse d’un matériau à une charge uniaxiale. La courbe est un archétype pédagogique modifiable, et non un certificat ni une fiche d’alliage commercial.',
    profile:'Profil illustratif', copper:'Métal ductile de type cuivre', steel:'Métal de type acier de construction', aluminium:'Métal de type alliage d’aluminium', ceramic:'Solide céramique fragile',
    specimen:'Éprouvette et lecture de l’essai', force:'Force appliquée', area:'Section initiale A₀', length:'Longueur utile L₀', extension:'Allongement ΔL',
    stress:'Contrainte conventionnelle σ = F/A₀', strain:'Déformation conventionnelle ε = ΔL/L₀', current:'Point mesuré',
    chartTitle:'Courbe contrainte–déformation conventionnelle', xAxis:'Déformation conventionnelle · %', yAxis:'Contrainte conventionnelle · MPa',
    curve:'Courbe illustrative', offset:'Décalage conventionnel de 0,2 %', point:'Point mesuré', yield:'Limite conventionnelle à 0,2 %', noYield:'Pas de limite d’écoulement métallique définie',
    young:'Module de Young', uts:'Résistance maximale à la traction', resilience:'Résilience estimée', toughness:'Ténacité jusqu’à rupture', ductility:'Allongement à la rupture',
    yieldKnee:'Début plastique de l’archétype', fracture:'Rupture de l’archétype', metrics:'Propriétés déduites du profil',
    energyTitle:'Énergie par unité de volume', energyNote:'Résilience : aire triangulaire élastique idéalisée jusqu’au début plastique. Ténacité : intégrale de la courbe conventionnelle schématique jusqu’à rupture ; les deux en MJ/m³.',
    hardnessTitle:'Essais de dureté · complément', hardnessText:'Brinell (HBW), Vickers (HV) et Rockwell (HR) mesurent la réponse à une indentation selon des procédures différentes. Aucune conversion universelle n’est calculée : les tables dépendent du matériau, de la microstructure et du traitement.',
    quizEyebrow:'EXERCICE GUIDÉ', quizTitle:'Lire la courbe', check:'Vérifier', next:'Question suivante', correct:'Correct. ', incorrect:'Pas tout à fait. ',
    questions:[
      {q:'Que représente la pente initiale de la courbe ?',a:['Le module de Young','La ténacité','L’allongement à la rupture'],ok:0,e:'Dans le domaine élastique linéaire, la pente σ/ε est le module de Young.'},
      {q:'Quelle aire représente la ténacité ?',a:['Seulement la zone élastique','L’aire sous la courbe jusqu’à rupture','La hauteur du pic de contrainte'],ok:1,e:'La ténacité volumique est liée à l’énergie absorbée jusqu’à la rupture.'},
      {q:'Que compare la méthode du décalage de 0,2 % ?',a:['Une droite parallèle à la zone élastique, décalée de 0,002 en déformation','La contrainte à la dureté Vickers','La longueur finale au diamètre'],ok:0,e:'La limite conventionnelle est l’intersection avec la droite parallèle décalée de 0,2 %.'},
      {q:'Pourquoi n’existe-t-il pas de conversion universelle HV–HRC ?',a:['Parce que les deux échelles mesurent exactement la même chose','Parce que la conversion dépend du matériau et de son état','Parce que la dureté ne se mesure pas'],ok:1,e:'ASTM E140 indique que les conversions sont approximatives et spécifiques aux matériaux concernés.'}
    ],
    limitsTitle:'Portée et limites scientifiques', limits:'Les profils cuivre, acier, aluminium et céramique sont des archétypes schématiques, et non des données certifiées de nuances commerciales. La courbe utilise une construction phénoménologique par morceaux : élasticité linéaire, écrouissage, baisse de contrainte conventionnelle après le maximum et rupture. Le point force/allongement est calculé par F/A₀ et ΔL/L₀, sans modifier la courbe du profil. L’aire est une estimation pédagogique ; anisotropie, vitesse de déformation, température, triaxialité, striction locale et mécanique de la rupture ne sont pas modélisées. La dureté est expliquée, mais ni prédite ni convertie entre échelles.',
    guide:'Guide scientifique des propriétés mécaniques', sources:'Normes et sources', reset:'Réinitialiser', invalid:'Vérifiez les valeurs : force et allongement non négatifs ; section et longueur utiles positives.',
    brittleNote:'Matériau fragile : la courbe idéalisée reste élastique jusqu’à rupture ; aucune limite d’écoulement de type métallique n’est attribuée.',
    ductileNote:'Archétype ductile : la partie initiale est élastique, puis la déformation devient plastique ; le maximum de contrainte conventionnelle précède la baisse liée à la striction.'
  }
};

const PROFILE_LABELS = { copper:'copper', steel:'steel', aluminium:'aluminium', ceramic:'ceramic' };
const panel = `
<section id="mechanical-panel" class="panel mechanical-panel" aria-live="polite">
  <div class="panel-heading compact"><div><span class="eyebrow" id="mechanical-eyebrow">ENSAYOS MECÁNICOS · MÓDULO 11</span><h2 id="mechanical-title">Propiedades mecánicas y ensayo de tracción</h2></div><span class="learning-code">σ / ε</span></div>
  <p id="mechanical-intro" class="learning-intro"></p>
  <div class="mechanical-controls">
    <label class="mechanical-field"><span id="mechanical-profile-label">Perfil ilustrativo</span><select id="mechanical-profile" class="full-select"></select></label>
    <label class="mechanical-field"><span id="mechanical-force-label">Fuerza aplicada</span><input id="mechanical-force" type="range" min="0" max="20000" step="100" value="2000"><output id="mechanical-force-value">2000 N</output></label>
    <label class="mechanical-field"><span id="mechanical-area-label">Área inicial A₀</span><input id="mechanical-area" type="range" min="5" max="200" step="1" value="50"><output id="mechanical-area-value">50 mm²</output></label>
    <label class="mechanical-field"><span id="mechanical-length-label">Longitud calibrada L₀</span><input id="mechanical-length" type="range" min="10" max="100" step="1" value="50"><output id="mechanical-length-value">50 mm</output></label>
    <label class="mechanical-field"><span id="mechanical-extension-label">Alargamiento ΔL</span><input id="mechanical-extension" type="range" min="0" max="5" step="0.01" value="0.01"><output id="mechanical-extension-value">0.01 mm</output></label>
  </div>
  <div class="mechanical-readout">
    <div><span id="mechanical-current-label">Punto de ensayo</span><strong id="mechanical-current-stress">40.0 MPa</strong><small id="mechanical-current-strain">0.020 %</small></div>
    <div><span id="mechanical-stress-label">Tensión ingenieril</span><strong id="mechanical-stress-formula">F / A₀</strong><small id="mechanical-stress-value">40.0 MPa</small></div>
    <div><span id="mechanical-strain-label">Deformación ingenieril</span><strong id="mechanical-strain-formula">ΔL / L₀</strong><small id="mechanical-strain-value">0.020 %</small></div>
  </div>
  <div class="mechanical-chart-head"><strong id="mechanical-chart-title">Curva tensión–deformación ingenieril</strong><span id="mechanical-profile-name">Metal dúctil tipo cobre</span></div>
  <div id="mechanical-chart" class="mechanical-chart" role="img" aria-label="Engineering stress strain curve"></div>
  <div class="mechanical-legend"><span><i class="mechanical-legend-curve"></i><span id="mechanical-curve-label">Curva ilustrativa</span></span><span><i class="mechanical-legend-offset"></i><span id="mechanical-offset-label">Límite convencional al 0,2 %</span></span><span><i class="mechanical-legend-point"></i><span id="mechanical-point-label">Punto medido</span></span></div>
  <div class="mechanical-metrics-head"><strong id="mechanical-metrics-title">Propiedades derivadas del perfil</strong><span id="mechanical-profile-kind"></span></div>
  <div class="mechanical-metrics">
    <div><span id="mechanical-young-label">Módulo de Young</span><strong id="mechanical-young">117 GPa</strong></div>
    <div><span id="mechanical-yield-label">Límite convencional (0,2 %)</span><strong id="mechanical-yield">70 MPa</strong></div>
    <div><span id="mechanical-uts-label">Resistencia máxima a tracción</span><strong id="mechanical-uts">220 MPa</strong></div>
    <div><span id="mechanical-resilience-label">Resiliencia estimada</span><strong id="mechanical-resilience">0.02 MJ/m³</strong></div>
    <div><span id="mechanical-toughness-label">Tenacidad hasta fractura</span><strong id="mechanical-toughness">65.9 MJ/m³</strong></div>
    <div><span id="mechanical-ductility-label">Alargamiento a rotura</span><strong id="mechanical-ductility">42 %</strong></div>
  </div>
  <p id="mechanical-curve-note" class="mechanical-note"></p>
  <div class="mechanical-energy-note"><span id="mechanical-energy-title">Energía por unidad de volumen</span><p id="mechanical-energy-note">Resiliencia y tenacidad.</p></div>
  <div class="mechanical-hardness"><strong id="mechanical-hardness-title">Ensayos de dureza · lectura complementaria</strong><p id="mechanical-hardness-text"></p></div>
  <div class="mechanical-quiz">
    <div><span class="eyebrow" id="mechanical-quiz-eyebrow">PRÁCTICA GUIADA</span><h3 id="mechanical-quiz-title">Interpreta la curva</h3></div>
    <p id="mechanical-quiz-question" class="practice-question"></p>
    <div id="mechanical-quiz-options" class="practice-choices" role="group" aria-label="Mechanical properties answers"></div>
    <div class="practice-actions"><button id="mechanical-quiz-check" type="button" class="small-button">Comprobar</button><button id="mechanical-quiz-next" type="button" class="small-button" disabled>Siguiente pregunta</button></div>
    <p id="mechanical-quiz-feedback" class="practice-feedback" role="status" aria-live="polite"></p>
  </div>
  <div class="mechanical-limits"><strong id="mechanical-limits-title">Alcance y límites científicos</strong><p id="mechanical-limits"></p></div>
  <div class="mechanical-sources"><span id="mechanical-source-label">Normas y fuentes</span><a id="mechanical-guide" href="docs/mechanical-properties-guide.md">Guía científica</a><a href="https://store.astm.org/e0008_e0008m-25.html" target="_blank" rel="noreferrer">ASTM E8/E8M-25</a><a href="https://store.astm.org/standards/e140" target="_blank" rel="noreferrer">ASTM E140</a><a href="https://mechanics.ju.se/SolidMechanics/MaterialProperties.html" target="_blank" rel="noreferrer">Lund University</a></div>
</section>`;

const $ = id => document.getElementById(id);
const fmt = (value, digits = 2) => Number(value).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
let language = 'es', quizIndex = 0, quizSelected = null, quizAnswered = false;
const t = () => COPY[language];
const setText = (id, value) => { const node = $(id); if (node) node.textContent = value; };

function renderChart(metrics, measured, copy) {
  const width = 820, height = 370, left = 78, right = 22, top = 24, bottom = 62;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maxStrain = Math.max(metrics.fractureStrain * 100, measured.strain * 100, 0.1) * 1.12;
  const maxStress = Math.max(metrics.utsMPa, measured.stressMPa, 1) * 1.16;
  const x = strain => left + (strain * 100 / maxStrain) * plotWidth;
  const y = stress => top + plotHeight - stress / maxStress * plotHeight;
  const path = metrics.curve.map((point,index)=>`${index?'L':'M'}${x(point.strain).toFixed(2)},${y(point.stressMPa).toFixed(2)}`).join(' ');
  const grid = Array.from({length:6},(_,index)=>{
    const ratio=index/5, gy=top+plotHeight-ratio*plotHeight, gx=left+ratio*plotWidth;
    return `<line class="mechanical-grid" x1="${left}" y1="${gy}" x2="${left+plotWidth}" y2="${gy}"/><text class="mechanical-tick" x="${left-12}" y="${gy+4}" text-anchor="end">${fmt(maxStress*ratio,0)}</text><line class="mechanical-grid" x1="${gx}" y1="${top}" x2="${gx}" y2="${top+plotHeight}"/><text class="mechanical-tick" x="${gx}" y="${top+plotHeight+22}" text-anchor="middle">${fmt(maxStrain*ratio,2)}</text>`;
  }).join('');
  const offset = metrics.offsetYieldStrain === null ? '' : `<line class="mechanical-offset-line" x1="${x(0.002)}" y1="${y(0)}" x2="${x(metrics.offsetYieldStrain)}" y2="${y(metrics.offsetYieldStrengthMPa)}"/><circle class="mechanical-yield-dot" cx="${x(metrics.offsetYieldStrain)}" cy="${y(metrics.offsetYieldStrengthMPa)}" r="5"/>`;
  const marker = measured.strain <= maxStrain/100 && measured.stressMPa <= maxStress
    ? `<circle class="mechanical-measured-dot" cx="${x(measured.strain)}" cy="${y(measured.stressMPa)}" r="7"/><circle class="mechanical-measured-ring" cx="${x(measured.strain)}" cy="${y(measured.stressMPa)}" r="12"/>` : '';
  const yieldDot = metrics.profile.kind === 'ductile' ? `<circle class="mechanical-yield-dot" cx="${x(metrics.elasticYieldStrain)}" cy="${y(metrics.yieldStrengthMPa)}" r="4"/>` : '';
  const utsDot = `<circle class="mechanical-uts-dot" cx="${x(metrics.strainAtUTS)}" cy="${y(metrics.utsMPa)}" r="5"/>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${copy.chartTitle}"><title>${copy.chartTitle}</title><desc>${copy.curve}: ${metrics.profile.name}. ${copy.point}: ${fmt(measured.stressMPa,1)} MPa, ${fmt(measured.strain*100,3)} %.</desc>${grid}<line class="mechanical-axis" x1="${left}" y1="${top+plotHeight}" x2="${left+plotWidth}" y2="${top+plotHeight}"/><line class="mechanical-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top+plotHeight}"/><path class="mechanical-stress-curve" d="${path}"/>${offset}${yieldDot}${utsDot}${marker}<text class="mechanical-axis-label" x="${left+plotWidth/2}" y="${height-12}" text-anchor="middle">${copy.xAxis}</text><text class="mechanical-axis-label" transform="translate(18 ${top+plotHeight/2}) rotate(-90)" text-anchor="middle">${copy.yAxis}</text></svg>`;
}

function render() {
  const copy=t(), profileId=$('mechanical-profile').value;
  try {
    const metrics=calculateMechanicalProperties(profileId);
    const measured=specimenMeasurement({
      forceN:Number($('mechanical-force').value),
      originalAreaMm2:Number($('mechanical-area').value),
      extensionMm:Number($('mechanical-extension').value),
      originalGaugeLengthMm:Number($('mechanical-length').value)
    });
    setText('mechanical-force-value',`${fmt(Number($('mechanical-force').value),0)} N`);
    setText('mechanical-area-value',`${fmt(Number($('mechanical-area').value),0)} mm²`);
    setText('mechanical-length-value',`${fmt(Number($('mechanical-length').value),0)} mm`);
    setText('mechanical-extension-value',`${fmt(Number($('mechanical-extension').value),2)} mm`);
    setText('mechanical-current-stress',`${fmt(measured.stressMPa,1)} MPa`);
    setText('mechanical-current-strain',`${fmt(measured.strain*100,3)} %`);
    setText('mechanical-stress-value',`${fmt(measured.stressMPa,1)} MPa`);
    setText('mechanical-strain-value',`${fmt(measured.strain*100,3)} %`);
    const profileLabel=copy[PROFILE_LABELS[profileId]];
    setText('mechanical-profile-name',profileLabel);
    setText('mechanical-profile-kind',metrics.profile.kind==='brittle'?copy.brittleNote:copy.ductileNote);
    setText('mechanical-young',`${fmt(metrics.youngModulusGPa,1)} GPa`);
    setText('mechanical-yield',metrics.offsetYieldStrengthMPa===null?copy.noYield:`${fmt(metrics.offsetYieldStrengthMPa,1)} MPa`);
    setText('mechanical-uts',`${fmt(metrics.utsMPa,1)} MPa`);
    setText('mechanical-resilience',metrics.resilienceMJm3===null?'—':`${fmt(metrics.resilienceMJm3,3)} MJ/m³`);
    setText('mechanical-toughness',`${fmt(metrics.toughnessMJm3,2)} MJ/m³`);
    setText('mechanical-ductility',`${fmt(metrics.ductilityPercent,2)} %`);
    $('mechanical-chart').innerHTML=renderChart(metrics,measured,copy);
    $('mechanical-chart').dataset.profile=profileId;
    $('mechanical-chart').dataset.stress=String(measured.stressMPa);
    $('mechanical-chart').dataset.strain=String(measured.strain);
    setText('mechanical-curve-note',metrics.profile.kind==='brittle'?copy.brittleNote:copy.ductileNote);
    $('mechanical-limits').textContent=copy.limits;
  } catch {
    $('mechanical-chart').innerHTML='';
    setText('mechanical-current-stress','—');setText('mechanical-current-strain','—');
    setText('mechanical-curve-note',copy.invalid);
  }
}

function renderQuiz() {
  const copy=t(), question=copy.questions[quizIndex];
  setText('mechanical-quiz-question',question.q);
  $('mechanical-quiz-options').innerHTML=question.a.map((answer,index)=>`<button type="button" data-mechanical-answer="${index}" aria-pressed="${quizSelected===index}" ${quizAnswered?'disabled':''}>${answer}</button>`).join('');
  $('mechanical-quiz-options').querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
    if(quizAnswered)return;
    quizSelected=Number(button.dataset.mechanicalAnswer);
    $('mechanical-quiz-options').querySelectorAll('button').forEach((item,index)=>item.setAttribute('aria-pressed',String(index===quizSelected)));
    $('mechanical-quiz-check').disabled=false;
  }));
  setText('mechanical-quiz-feedback',quizAnswered?`${quizSelected===question.ok?copy.correct:copy.incorrect}${question.e}`:'');
  $('mechanical-quiz-check').disabled=quizSelected===null||quizAnswered;
  $('mechanical-quiz-next').disabled=!quizAnswered;
}

function setLanguage() {
  language=COPY[$('language')?.value]?$('language').value:'es';
  const copy=t();
  const labels={
    'mechanical-eyebrow':'eyebrow','mechanical-title':'title','mechanical-intro':'intro','mechanical-profile-label':'profile',
    'mechanical-force-label':'force','mechanical-area-label':'area','mechanical-length-label':'length','mechanical-extension-label':'extension',
    'mechanical-current-label':'current','mechanical-stress-label':'stress','mechanical-strain-label':'strain','mechanical-chart-title':'chartTitle',
    'mechanical-curve-label':'curve','mechanical-offset-label':'offset','mechanical-point-label':'point','mechanical-metrics-title':'metrics',
    'mechanical-young-label':'young','mechanical-yield-label':'yield','mechanical-uts-label':'uts','mechanical-resilience-label':'resilience',
    'mechanical-toughness-label':'toughness','mechanical-ductility-label':'ductility','mechanical-energy-title':'energyTitle','mechanical-energy-note':'energyNote',
    'mechanical-hardness-title':'hardnessTitle','mechanical-hardness-text':'hardnessText','mechanical-quiz-eyebrow':'quizEyebrow',
    'mechanical-quiz-title':'quizTitle','mechanical-quiz-check':'check','mechanical-quiz-next':'next','mechanical-limits-title':'limitsTitle',
    'mechanical-limits':'limits','mechanical-guide':'guide','mechanical-source-label':'sources'
  };
  for(const [id,key] of Object.entries(labels))setText(id,copy[key]);
  const select=$('mechanical-profile'),selected=select.value||'copper';
  select.innerHTML=Object.keys(PROFILE_LABELS).map(id=>`<option value="${id}">${copy[PROFILE_LABELS[id]]}</option>`).join('');
  select.value=selected;
  setText('mechanical-stress-formula','F / A₀');setText('mechanical-strain-formula','ΔL / L₀');
  render();renderQuiz();
}

const anchor=document.getElementById('heat-treatment-panel');
if(anchor&&!document.getElementById('mechanical-panel'))anchor.insertAdjacentHTML('afterend',panel);
if(document.getElementById('mechanical-panel')){
  ['mechanical-force','mechanical-area','mechanical-length','mechanical-extension'].forEach(id=>$(id).addEventListener('input',render));
  $('mechanical-profile').addEventListener('change',render);
  $('mechanical-quiz-check').addEventListener('click',()=>{if(quizSelected===null||quizAnswered)return;quizAnswered=true;renderQuiz();});
  $('mechanical-quiz-next').addEventListener('click',()=>{quizIndex=(quizIndex+1)%t().questions.length;quizSelected=null;quizAnswered=false;renderQuiz();});
  $('language')?.addEventListener('change',setLanguage);
  setLanguage();
}
