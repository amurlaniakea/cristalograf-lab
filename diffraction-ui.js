/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
import {MATERIALS,MATERIAL_COPY} from './materials.js';
import {CU_KA1_ANGSTROM,simulatePowderPattern,powderProfileAt} from './diffraction.js';

const $=id=>document.getElementById(id);
const CHALLENGE_SAMPLES=['copper','alphaIron','magnesium'];
const COPY={
  es:{eyebrow:'CARACTERIZACIÓN · MÓDULO 06',heading:'Difracción de rayos X (DRX)',intro:'Explora cómo los planos cristalográficos producen reflexiones de Bragg. Cambia el material, la longitud de onda y el intervalo angular para comparar patrones ideales.',material:'Material de referencia',choose:'Selecciona una estructura…',wavelength:'Longitud de onda λ (Å)',rangeMin:'2θ mínimo (°)',rangeMax:'2θ máximo (°)',fwhm:'Anchura visual FWHM (°)',fwhmNote:'Solo suavizado gráfico',equation:'Ley de Bragg',equationNote:'nλ = 2dₕₖₗ sin θ · el detector representa 2θ',chartLabel:'Patrón de polvo simulado',chartAxis:'Ángulo de difracción 2θ (°)',chartIntensity:'Intensidad relativa geométrica (%)',count:'Reflexiones permitidas',strongest:'Reflexión geométrica mayor',angle:'Posición 2θ',tableTitle:'Reflexiones en el intervalo',twoTheta:'2θ (°)',spacing:'d (Å)',hkl:'Índices (hkl)',multiplicity:'Multiplicidad',relative:'I geom. (%)',noPeaks:'No hay reflexiones en este intervalo. Amplía el rango o revisa λ.',invalid:'Parámetros no válidos: usa λ positiva y un intervalo 0 ≤ 2θ mínimo < máximo ≤ 180°.',patternKnown:'Material seleccionado',patternUnknown:'Muestra desconocida',tableCaption:'Las intensidades son geométricas y aproximadas; no son intensidades experimentales.',quizEyebrow:'IDENTIFICACIÓN DE FASE · PRÁCTICA',quizHeading:'¿Qué familia de red revela el patrón?',quizIntro:'Genera una muestra sorpresa. Usa las posiciones y ausencias sistemáticas de las reflexiones para inferir la familia de red.',quizNew:'Nuevo patrón sorpresa',quizCheck:'Comprobar',quizChoose:'Selecciona una familia antes de comprobar.',quizCorrect:'¡Correcto!',quizIncorrect:'No coincide.',quizReveal:'Familia correcta',quizFamilies:{cF:'Cúbica F · FCC',cI:'Cúbica I · BCC',hP:'Hexagonal P · HCP'},quizReason:{copper:'El patrón de cobre muestra reflexiones compatibles con el centrado F; por ejemplo, 111 y 200 están permitidas, mientras 100 y 110 se extinguen.',alphaIron:'El patrón de α-hierro cumple la condición de centrado I: h+k+l debe ser par; 110 es la primera reflexión permitida.',magnesium:'El patrón hexagonal de Mg combina la métrica hexagonal con su base de dos átomos; 002 aparece y 001 se extingue para esta base.',},quizNumber:'Muestra',limitsTitle:'Alcance y límites del cálculo',limits:'Modelo cinemático ideal de primer orden: posiciones por Bragg y factor estructural calculado con fⱼ(0) aproximado por el número de electrones (Na⁺=10, Cl⁻=18). I_rel ∝ multiplicidad × |F|². No incluye factores atómicos dependientes de sinθ/λ, dispersión anómala, Lorentz-polarización, Debye–Waller, absorción, orientación preferente, doblete Kα, fondo ni ensanchamiento físico. FWHM solo suaviza el dibujo.',docs:'Guía científica DRX',sourceIUCr:'IUCr · estructura e intensidades',sourceNIST:'NIST · λ Cu Kα₁',sourceCromer:'IUCr · coeficientes Cromer–Mann',sourceCOD:'COD · estructuras cristalinas',reference:'Referencias',
  },
  en:{eyebrow:'CHARACTERIZATION · MODULE 06',heading:'X-ray diffraction (XRD)',intro:'Explore how crystal planes produce Bragg reflections. Change the material, wavelength and angular range to compare idealized powder patterns.',material:'Reference material',choose:'Choose a structure…',wavelength:'Wavelength λ (Å)',rangeMin:'Minimum 2θ (°)',rangeMax:'Maximum 2θ (°)',fwhm:'Visual FWHM (°)',fwhmNote:'Graphical smoothing only',equation:'Bragg law',equationNote:'nλ = 2dₕₖₗ sin θ · the detector axis is 2θ',chartLabel:'Simulated powder pattern',chartAxis:'Diffraction angle 2θ (°)',chartIntensity:'Geometric relative intensity (%)',count:'Allowed reflections',strongest:'Largest geometric reflection',angle:'2θ position',tableTitle:'Reflections in range',twoTheta:'2θ (°)',spacing:'d (Å)',hkl:'Indices (hkl)',multiplicity:'Multiplicity',relative:'Geometric I (%)',noPeaks:'No reflections in this interval. Expand the range or check λ.',invalid:'Invalid parameters: use positive λ and 0 ≤ minimum 2θ < maximum ≤ 180°.',patternKnown:'Selected material',patternUnknown:'Unknown sample',tableCaption:'Intensities are approximate geometric values; they are not experimental intensities.',quizEyebrow:'PHASE IDENTIFICATION · PRACTICE',quizHeading:'Which lattice family does this pattern reveal?',quizIntro:'Generate a mystery sample. Use peak positions and systematic absences to infer the lattice family.',quizNew:'New mystery pattern',quizCheck:'Check',quizChoose:'Choose a family before checking.',quizCorrect:'Correct!',quizIncorrect:'Not quite.',quizReveal:'Correct family',quizFamilies:{cF:'Face-centred cubic · FCC',cI:'Body-centred cubic · BCC',hP:'Primitive hexagonal · HCP'},quizReason:{copper:'The copper pattern is consistent with F centring; for example, 111 and 200 are allowed while 100 and 110 are extinct.',alphaIron:'The α-iron pattern follows I-centring: h+k+l must be even; 110 is the first allowed reflection.',magnesium:'The Mg hexagonal pattern combines hexagonal metrics with a two-atom basis; 002 appears and 001 is extinct for this basis.'},quizNumber:'Sample',limitsTitle:'Scope and limits',limits:'Ideal first-order kinematic model: Bragg positions and a structure factor using fⱼ(0) approximated by electron count (Na⁺=10, Cl⁻=18). I_rel ∝ multiplicity × |F|². It omits angle-dependent atomic form factors, anomalous scattering, Lorentz-polarization, Debye–Waller, absorption, preferred orientation, the Kα doublet, background and physical peak broadening. FWHM only smooths the drawing.',docs:'XRD scientific guide',sourceIUCr:'IUCr · structure factors and intensities',sourceNIST:'NIST · Cu Kα₁ wavelength',sourceCromer:'IUCr · Cromer–Mann coefficients',sourceCOD:'COD · crystal structures',reference:'References'},
  fr:{eyebrow:'CARACTÉRISATION · MODULE 06',heading:'Diffraction des rayons X (DRX)',intro:'Explorez comment les plans cristallographiques produisent des réflexions de Bragg. Modifiez le matériau, la longueur d’onde et l’intervalle angulaire pour comparer des diagrammes idéalisés.',material:'Matériau de référence',choose:'Choisir une structure…',wavelength:'Longueur d’onde λ (Å)',rangeMin:'2θ minimum (°)',rangeMax:'2θ maximum (°)',fwhm:'FWHM visuel (°)',fwhmNote:'Lissage graphique uniquement',equation:'Loi de Bragg',equationNote:'nλ = 2dₕₖₗ sin θ · l’axe du détecteur est 2θ',chartLabel:'Diagramme de poudre simulé',chartAxis:'Angle de diffraction 2θ (°)',chartIntensity:'Intensité relative géométrique (%)',count:'Réflexions permises',strongest:'Réflexion géométrique maximale',angle:'Position 2θ',tableTitle:'Réflexions dans l’intervalle',twoTheta:'2θ (°)',spacing:'d (Å)',hkl:'Indices (hkl)',multiplicity:'Multiplicité',relative:'I géom. (%)',noPeaks:'Aucune réflexion dans cet intervalle. Élargissez la plage ou vérifiez λ.',invalid:'Paramètres invalides : λ doit être positive et 0 ≤ 2θ min < max ≤ 180°.',patternKnown:'Matériau sélectionné',patternUnknown:'Échantillon inconnu',tableCaption:'Les intensités sont géométriques et approximatives ; elles ne sont pas expérimentales.',quizEyebrow:'IDENTIFICATION DE PHASE · EXERCICE',quizHeading:'Quelle famille de réseau révèle ce diagramme ?',quizIntro:'Générez un échantillon mystère. Utilisez les positions et les extinctions systématiques pour déduire la famille du réseau.',quizNew:'Nouveau diagramme mystère',quizCheck:'Vérifier',quizChoose:'Choisissez une famille avant de vérifier.',quizCorrect:'Correct !',quizIncorrect:'Pas tout à fait.',quizReveal:'Famille correcte',quizFamilies:{cF:'Cubique faces centrées · CFC',cI:'Cubique centré · CC',hP:'Hexagonal primitif · HCP'},quizReason:{copper:'Le diagramme du cuivre est compatible avec le centrage F : 111 et 200 sont permises, tandis que 100 et 110 sont éteintes.',alphaIron:'Le diagramme du fer α respecte le centrage I : h+k+l doit être pair ; 110 est la première réflexion permise.',magnesium:'Le diagramme hexagonal du Mg combine la métrique hexagonale et une base de deux atomes ; 002 apparaît et 001 est éteinte pour cette base.'},quizNumber:'Échantillon',limitsTitle:'Portée et limites',limits:'Modèle cinématique idéal au premier ordre : positions de Bragg et facteur de structure avec fⱼ(0) approximé par le nombre d’électrons (Na⁺=10, Cl⁻=18). I_rel ∝ multiplicité × |F|². Il ne comprend pas les facteurs atomiques dépendant de sinθ/λ, la diffusion anomale, Lorentz-polarisation, Debye–Waller, absorption, orientation préférentielle, doublet Kα, fond ni élargissement physique. FWHM lisse uniquement le dessin.',docs:'Guide scientifique DRX',sourceIUCr:'IUCr · facteurs de structure et intensités',sourceNIST:'NIST · longueur d’onde Cu Kα₁',sourceCromer:'IUCr · coefficients de Cromer–Mann',sourceCOD:'COD · structures cristallines',reference:'Références'}
};

let currentMaterial='copper';
let challengeIndex=-1;
let selectedFamily=null;
let checked=false;
let lastPattern=null;

function language(){return $('language')?.value||'es';}
function copy(){return COPY[language()]||COPY.es;}
function materialName(id){return MATERIAL_COPY[language()]?.items?.[id]?.name||id;}
function fmt(value,digits=2){return Number(value).toFixed(digits);}
function setText(id,value){const node=$(id);if(node)node.textContent=value;}
function setHref(id,url){const node=$(id);if(node)node.href=url;}

function buildMaterialOptions(){
  const select=$('xrd-material'),lang=language(),texts=MATERIAL_COPY[lang].items;
  const previous=challengeIndex>=0?'':currentMaterial;
  select.replaceChildren();
  const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent=copy().choose;select.append(placeholder);
  for(const id of Object.keys(MATERIALS)){
    const option=document.createElement('option');option.value=id;option.textContent=texts[id].name;select.append(option);
  }
  select.value=previous;
}

function updateLabels(){
  const c=copy();
  for(const [id,key] of Object.entries({
    'xrd-eyebrow':'eyebrow','xrd-heading':'heading','xrd-intro':'intro','xrd-material-label':'material','xrd-wavelength-label':'wavelength','xrd-min-label':'rangeMin','xrd-max-label':'rangeMax','xrd-fwhm-label':'fwhm','xrd-fwhm-note':'fwhmNote','xrd-equation-title':'equation','xrd-equation-note':'equationNote','xrd-chart-title':'chartLabel','xrd-count-label':'count','xrd-strongest-label':'strongest','xrd-angle-label':'angle','xrd-table-title':'tableTitle','xrd-th-two-theta':'twoTheta','xrd-th-spacing':'spacing','xrd-th-hkl':'hkl','xrd-th-multiplicity':'multiplicity','xrd-th-relative':'relative','xrd-quiz-eyebrow':'quizEyebrow','xrd-quiz-heading':'quizHeading','xrd-quiz-intro':'quizIntro','xrd-quiz-new':'quizNew','xrd-quiz-check':'quizCheck','xrd-limits-title':'limitsTitle','xrd-limits':'limits','xrd-doc-link':'docs'
  }))setText(id,c[key]);
  $('xrd-source-iucr').textContent=c.sourceIUCr;$('xrd-source-nist').textContent=c.sourceNIST;
  $('xrd-source-cromer').textContent=c.sourceCromer;$('xrd-source-cod').textContent=c.sourceCOD;$('xrd-quiz-check').textContent=c.quizCheck;
  $('xrd-source-label').textContent=c.reference;
  $('xrd-chart').setAttribute('aria-label',c.chartLabel);
  buildMaterialOptions();
}

function formatPeak(peak){return `(${peak.h} ${peak.k} ${peak.l})`;}

function drawPattern(pattern,fwhm){
  const canvas=$('xrd-chart'),rect=canvas.getBoundingClientRect();
  const width=Math.max(320,rect.width||720),height=300,dpr=Math.max(1,window.devicePixelRatio||1);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  const context=canvas.getContext('2d');context.setTransform(dpr,0,0,dpr,0,0);
  context.clearRect(0,0,width,height);
  const left=58,right=18,top=22,bottom=48,plotW=width-left-right,plotH=height-top-bottom;
  const min=pattern.twoThetaMin,max=pattern.twoThetaMax;
  const grid='rgba(145,165,185,.24)',muted=getComputedStyle(document.documentElement).getPropertyValue('--muted').trim()||'#9aa8b8';
  const text=getComputedStyle(document.documentElement).getPropertyValue('--text').trim()||'#e8edf2';
  const x=value=>left+(value-min)/(max-min)*plotW;
  const y=value=>top+plotH-(value/100)*plotH;
  context.font='12px system-ui';context.lineWidth=1;context.strokeStyle=grid;context.fillStyle=muted;
  for(let value=0;value<=100;value+=25){const py=y(value);context.beginPath();context.moveTo(left,py);context.lineTo(width-right,py);context.stroke();context.textAlign='right';context.fillText(String(value),left-10,py+4);}
  const tickStep=(max-min)>65?10:5;
  const start=Math.ceil(min/tickStep)*tickStep;
  for(let value=start;value<=max;value+=tickStep){const px=x(value);context.beginPath();context.moveTo(px,top);context.lineTo(px,top+plotH);context.stroke();context.textAlign='center';context.fillText(String(value),px,height-bottom+19);}
  context.strokeStyle='rgba(150,170,190,.7)';context.beginPath();context.moveTo(left,top);context.lineTo(left,top+plotH);context.lineTo(width-right,top+plotH);context.stroke();
  const profilePoints=520;let values=[];let maxValue=0;
  for(let index=0;index<=profilePoints;index++){
    const angle=min+(max-min)*index/profilePoints;
    const value=powderProfileAt(angle,pattern.peaks,fwhm);
    values.push({angle,value});maxValue=Math.max(maxValue,value);
  }
  if(maxValue>0)values=values.map(point=>({...point,value:point.value/maxValue*100}));
  context.beginPath();values.forEach((point,index)=>{const px=x(point.angle),py=y(point.value);if(index===0)context.moveTo(px,py);else context.lineTo(px,py);});
  context.strokeStyle='#62d5df';context.lineWidth=2.2;context.stroke();
  for(const peak of pattern.peaks){
    const px=x(peak.twoTheta),py=y(Math.max(4,peak.relativeIntensity));
    context.beginPath();context.moveTo(px,top+plotH);context.lineTo(px,py);context.strokeStyle='rgba(98,213,223,.46)';context.lineWidth=1;context.stroke();
  }
  const labels=[...pattern.peaks].sort((a,b)=>b.relativeIntensity-a.relativeIntensity).slice(0,4);
  context.font='11px ui-monospace,monospace';context.fillStyle=text;context.textAlign='center';
  labels.forEach(peak=>{const px=x(peak.twoTheta);context.fillText(formatPeak(peak),Math.max(left+20,Math.min(width-right-20,px)),top+12+(labels.indexOf(peak)%2)*13);});
  context.font='12px system-ui';context.fillStyle=muted;context.textAlign='center';context.fillText(copy().chartAxis,left+plotW/2,height-8);
  context.save();context.translate(15,top+plotH/2);context.rotate(-Math.PI/2);context.fillText(copy().chartIntensity,0,0);context.restore();
}

function renderTable(peaks){
  const body=$('xrd-peak-rows');body.replaceChildren();
  const c=copy();
  for(const peak of peaks.slice(0,16)){
    const row=document.createElement('tr');
    const values=[fmt(peak.twoTheta,2),fmt(peak.d,4),formatPeak(peak),String(peak.multiplicity),fmt(peak.relativeIntensity,1)];
    values.forEach((value,index)=>{const cell=document.createElement('td');cell.textContent=value;if(index===2)cell.className='xrd-hkl';row.append(cell);});
    body.append(row);
  }
  setText('xrd-table-caption',c.tableCaption);
}

function setError(message){
  setText('xrd-error',message);$('xrd-error').hidden=!message;
  $('xrd-chart').getContext('2d').clearRect(0,0,$('xrd-chart').width,$('xrd-chart').height);
  $('xrd-peak-rows').replaceChildren();
  setText('xrd-peak-count','—');setText('xrd-strongest','—');setText('xrd-strongest-angle','—');
}

function render(){
  const c=copy(),wavelength=Number($('xrd-wavelength').value),twoThetaMin=Number($('xrd-range-min').value),twoThetaMax=Number($('xrd-range-max').value),fwhm=Number($('xrd-fwhm').value);
  const materialId=challengeIndex>=0?CHALLENGE_SAMPLES[challengeIndex]:currentMaterial;
  try{
    const pattern=simulatePowderPattern(materialId,{wavelength,twoThetaMin,twoThetaMax});
    lastPattern=pattern;$('xrd-error').hidden=true;
    const name=challengeIndex>=0?`${c.patternUnknown} · ${challengeIndex+1}/3`:materialName(materialId);
    setText('xrd-pattern-name',name);
    setText('xrd-peak-count',String(pattern.peaks.length));
    const strongest=[...pattern.peaks].sort((a,b)=>b.intensity-a.intensity)[0];
    setText('xrd-strongest',strongest?formatPeak(strongest):'—');
    setText('xrd-strongest-angle',strongest?`${fmt(strongest.twoTheta,2)}°`:'—');
    setText('xrd-material-state',challengeIndex>=0?c.patternUnknown:c.patternKnown);
    if(pattern.peaks.length){renderTable(pattern.peaks);drawPattern(pattern,fwhm);}else{renderTable([]);setError(c.noPeaks);}
    setText('xrd-fwhm-value',`${fmt(fwhm,2)}°`);
    setText('xrd-chart-summary',pattern.peaks.length?`${pattern.peaks.length} ${c.count.toLocaleLowerCase()} · ${name}`:c.noPeaks);
  }catch(error){lastPattern=null;setError(c.invalid);}
}

function updateQuiz(){
  const c=copy();
  document.querySelectorAll('[data-xrd-answer]').forEach(button=>{
    button.setAttribute('aria-pressed',String(selectedFamily===button.dataset.xrdAnswer));
    button.textContent=c.quizFamilies[button.dataset.xrdAnswer];
  });
  $('xrd-quiz-check').disabled=challengeIndex<0||checked;
  $('xrd-quiz-new').textContent=challengeIndex<0?c.quizNew:`${c.quizNew} · ${c.quizNumber} ${challengeIndex+1}/3`;
  setText('xrd-quiz-feedback','');
  if(checked&&challengeIndex>=0){
    const id=CHALLENGE_SAMPLES[challengeIndex],family=MATERIALS[id].bravais;
    const name=materialName(id),correct=selectedFamily===family;
    setText('xrd-quiz-feedback',`${correct?c.quizCorrect:c.quizIncorrect} ${c.quizReveal}: ${c.quizFamilies[family]}. ${name}. ${c.quizReason[id]}`);
    $('xrd-quiz-feedback').dataset.result=correct?'correct':'incorrect';
  }else if(challengeIndex<0){$('xrd-quiz-feedback').dataset.result='';}
}

function nextChallenge(){
  challengeIndex=(challengeIndex+1)%CHALLENGE_SAMPLES.length;
  selectedFamily=null;checked=false;
  $('xrd-material').value='';
  render();updateQuiz();
}
function checkChallenge(){
  if(selectedFamily===null){setText('xrd-quiz-feedback',copy().quizChoose);$('xrd-quiz-feedback').dataset.result='';return;}
  checked=true;updateQuiz();
}

export function initDiffractionPanel(){
  if(!$('diffraction-panel'))return;
  $('xrd-wavelength').value=String(CU_KA1_ANGSTROM);
  $('xrd-fwhm').value='0.16';
  currentMaterial='copper';
  $('xrd-material').value=currentMaterial;
  updateLabels();
  $('xrd-material').addEventListener('change',event=>{
    if(!event.target.value)return;
    currentMaterial=event.target.value;challengeIndex=-1;selectedFamily=null;checked=false;updateQuiz();render();
  });
  for(const id of ['xrd-wavelength','xrd-range-min','xrd-range-max'])$(id).addEventListener('change',render);
  $('xrd-fwhm').addEventListener('input',render);
  $('xrd-quiz-new').addEventListener('click',nextChallenge);
  $('xrd-quiz-check').addEventListener('click',checkChallenge);
  document.querySelectorAll('[data-xrd-answer]').forEach(button=>button.addEventListener('click',()=>{
    if(challengeIndex<0||checked)return;
    selectedFamily=button.dataset.xrdAnswer;updateQuiz();
  }));
  $('language').addEventListener('change',()=>{updateLabels();render();updateQuiz();});
  window.addEventListener('resize',()=>{if(lastPattern)drawPattern(lastPattern,Number($('xrd-fwhm').value));});
  updateQuiz();render();
}
