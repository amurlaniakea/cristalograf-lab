/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
import { STRENGTHENING_DEFAULTS, calculateStrengthening, buildGrainSizeCurve } from './strengthening.js';

const COPY = {
  es: {
    eyebrow:'MICROESTRUCTURA · MÓDULO 14', title:'Endurecimiento y mecanismos de refuerzo',
    intro:'Compara cómo los obstáculos al movimiento de dislocaciones elevan la tensión de fluencia. Modifica cada mecanismo, activa o desactiva su contribución y observa el efecto estimado.',
    baseTitle:'Estado de referencia', base:'Tensión de fluencia base σ₀', grain:'Tamaño medio de grano d', ky:'Coeficiente Hall–Petch kᵧ',
    dislocationTitle:'Endurecimiento por deformación', rho:'Densidad de dislocaciones ρ', shear:'Módulo de cizalla G', burgers:'Vector de Burgers b', alpha:'Factor de interacción α',
    solutionTitle:'Endurecimiento por solución sólida', solute:'Concentración de soluto', solutionK:'Coeficiente empírico kₛₛ',
    precipitationTitle:'Precipitación y dispersión', particle:'Diámetro de partícula dₚ', spacing:'Separación media λₚ',
    include:'Incluir en la suma', useGrain:'Afinamiento de grano', useDislocations:'Dislocaciones', useSolution:'Solución sólida', usePrecipitation:'Precipitación',
    totalTitle:'Límite elástico estimado', totalNote:'Suma lineal de referencia · MPa', breakdown:'Contribuciones estimadas', baseBar:'Base σ₀', grainBar:'Grano', dislocationBar:'Dislocaciones', solutionBar:'Soluto', precipitationBar:'Precipitados',
    chartTitle:'Efecto del tamaño de grano', chartSubtitle:'La curva mantiene constantes las otras entradas y usa Hall–Petch en el intervalo mostrado.', xAxis:'Tamaño de grano (µm) · escala logarítmica', yAxis:'Límite elástico estimado (MPa)', currentGrain:'Tamaño seleccionado',
    mechanismsTitle:'Qué frena a las dislocaciones', strainName:'Deformación en frío', strainText:'Aumenta la densidad de dislocaciones. Sus campos elásticos interactúan y dificultan el deslizamiento posterior; el recocido puede reducir el endurecimiento mediante recuperación y recristalización.',
    solutionName:'Átomos en solución sólida', solutionText:'Átomos sustitucionales o intersticiales distorsionan la red e interactúan con dislocaciones. La magnitud depende de la química, el tamaño relativo, la concentración y la temperatura.',
    grainName:'Fronteras de grano', grainText:'Las diferencias de orientación y la estructura de la frontera dificultan la transmisión del deslizamiento entre granos. La relación Hall–Petch es una aproximación para muchos policristales.',
    precipName:'Precipitados y dispersoides', precipText:'Partículas de segunda fase pueden cortarse o rodearse por dislocaciones. El cálculo usa una aproximación Orowan para obstáculos no cortables; el mecanismo real depende del tamaño, coherencia, forma y distribución.',
    quizEyebrow:'PRÁCTICA GUIADA', quizTitle:'Razona el efecto de las dislocaciones', quizNext:'Otra pregunta', quizCorrectTitle:'¡Muy bien!', quizIncorrectTitle:'No exactamente.', quizCorrectDetail:'Tu respuesta es correcta.', quizIncorrectDetail:'La respuesta correcta es:', quizExplanationLabel:'Explicación:',
    questions:[
      {q:'Si la densidad de dislocaciones aumenta cuatro veces, ¿qué ocurre con la contribución de Taylor?',a:['Se duplica','Se cuadruplica','Se reduce a la mitad'],ok:0,e:'La relación de Taylor es proporcional a √ρ. Multiplicar ρ por cuatro multiplica la contribución por √4 = 2.'},
      {q:'¿Qué predice Hall–Petch en su intervalo clásico?',a:['Granos más grandes aumentan el límite elástico','Granos más pequeños aumentan el límite elástico','El tamaño de grano no influye'],ok:1,e:'σᵧ = σ₀ + kᵧ d⁻¹ᐟ²: al disminuir d aumenta el término Hall–Petch, dentro del rango de validez.'},
      {q:'¿Qué ocurre alrededor de un precipitado no cortable?',a:['La dislocación puede arquearse y rodearlo','El precipitado desaparece siempre','La red deja de tener dislocaciones'],ok:0,e:'En el mecanismo Orowan, la dislocación se arquea entre partículas y puede dejar bucles alrededor de ellas.'}
    ],
    limitsTitle:'Hipótesis y límites científicos', limits:'La salida combina σ₀ con contribuciones tipo Taylor, Hall–Petch, solución sólida empírica y Orowan simplificada. Es una comparación didáctica de primer orden, no una predicción de un acero o aleación concreta. Los coeficientes dependen del material y del estado; los mecanismos interactúan y sus contribuciones no siempre son estrictamente aditivas. Hall–Petch no debe extrapolarse sin más a tamaños nanométricos extremos. Orowan solo se usa como aproximación para precipitados no cortables; el corte de partículas, coherencia, forma, distribución, textura, temperatura, recuperación, recristalización y daño no se modelan.',
    guide:'Guía científica de endurecimiento', sources:'Fuentes científicas', status:'Revisa los valores: tamaños, módulo y coeficientes deben ser positivos; ρ y la concentración no pueden ser negativos.',
    note:'M = 3,06 y ν = 0,30 son valores didácticos fijados para el factor de Taylor y la expresión Orowan. G, b y α son editables.',
    baseUnit:'MPa', grainUnit:'µm', rhoUnit:'m⁻²', concentrationUnit:'% en masa', sizeUnit:'nm'
  },
  en: {
    eyebrow:'MICROSTRUCTURE · MODULE 14', title:'Hardening and strengthening mechanisms',
    intro:'Compare how obstacles to dislocation motion raise yield strength. Adjust each mechanism, switch its contribution on or off, and inspect the estimated effect.',
    baseTitle:'Reference state', base:'Base yield strength σ₀', grain:'Mean grain size d', ky:'Hall–Petch coefficient kᵧ',
    dislocationTitle:'Strain hardening', rho:'Dislocation density ρ', shear:'Shear modulus G', burgers:'Burgers vector b', alpha:'Interaction factor α',
    solutionTitle:'Solid-solution strengthening', solute:'Solute concentration', solutionK:'Empirical coefficient kₛₛ',
    precipitationTitle:'Precipitation and dispersion', particle:'Particle diameter dₚ', spacing:'Mean spacing λₚ',
    include:'Include in the sum', useGrain:'Grain refinement', useDislocations:'Dislocations', useSolution:'Solid solution', usePrecipitation:'Precipitation',
    totalTitle:'Estimated yield strength', totalNote:'Linear reference sum · MPa', breakdown:'Estimated contributions', baseBar:'Base σ₀', grainBar:'Grain', dislocationBar:'Dislocations', solutionBar:'Solute', precipitationBar:'Precipitates',
    chartTitle:'Grain-size effect', chartSubtitle:'Other inputs are held constant; Hall–Petch is applied over the displayed interval.', xAxis:'Grain size (µm) · logarithmic scale', yAxis:'Estimated yield strength (MPa)', currentGrain:'Selected size',
    mechanismsTitle:'How dislocations are impeded', strainName:'Cold work', strainText:'Raises dislocation density. Their elastic fields interact and hinder further glide; annealing can reduce work hardening through recovery and recrystallization.',
    solutionName:'Solute atoms', solutionText:'Substitutional or interstitial atoms distort the lattice and interact with dislocations. The magnitude depends on chemistry, size misfit, concentration and temperature.',
    grainName:'Grain boundaries', grainText:'Orientation changes and boundary structure make slip transfer between grains more difficult. Hall–Petch is an approximation for many polycrystals.',
    precipName:'Precipitates and dispersoids', precipText:'Second-phase particles may be sheared or bypassed by dislocations. The calculation uses a simplified Orowan estimate for non-shearable obstacles; the actual mechanism depends on size, coherency, shape and distribution.',
    quizEyebrow:'GUIDED PRACTICE', quizTitle:'Reason about dislocations', quizNext:'Another question', quizCorrectTitle:'Correct!', quizIncorrectTitle:'Not quite.', quizCorrectDetail:'Your answer is correct.', quizIncorrectDetail:'The correct answer is:', quizExplanationLabel:'Explanation:',
    questions:[
      {q:'If dislocation density increases fourfold, what happens to the Taylor contribution?',a:['It doubles','It quadruples','It halves'],ok:0,e:'The Taylor relation is proportional to √ρ. Multiplying ρ by four multiplies the contribution by √4 = 2.'},
      {q:'What does Hall–Petch predict in its classical range?',a:['Larger grains raise yield strength','Smaller grains raise yield strength','Grain size has no effect'],ok:1,e:'σᵧ = σ₀ + kᵧ d⁻¹ᐟ²: reducing d raises the Hall–Petch term within its validity range.'},
      {q:'What can a dislocation do at a non-shearable precipitate?',a:['Bow between particles and bypass them','Always dissolve the precipitate','Remove all dislocations from the lattice'],ok:0,e:'In Orowan bypass, the dislocation bows between particles and can leave loops around them.'}
    ],
    limitsTitle:'Scientific assumptions and limitations', limits:'The output combines σ₀ with Taylor-like, Hall–Petch, empirical solid-solution and simplified Orowan contributions. It is a first-order teaching comparison, not a prediction for a particular steel or alloy. Coefficients depend on material and condition; mechanisms interact and their contributions are not always strictly additive. Hall–Petch should not be extrapolated without care to extreme nanometre grain sizes. Orowan is used only as an approximation for non-shearable precipitates; particle cutting, coherency, shape, distribution, texture, temperature, recovery, recrystallization and damage are not modelled.',
    guide:'Strengthening scientific guide', sources:'Scientific sources', status:'Check the values: sizes, modulus and coefficients must be positive; ρ and concentration cannot be negative.',
    note:'M = 3.06 and ν = 0.30 are teaching values fixed for the Taylor factor and the Orowan expression. G, b and α are editable.',
    baseUnit:'MPa', grainUnit:'µm', rhoUnit:'m⁻²', concentrationUnit:'wt-%', sizeUnit:'nm'
  },
  fr: {
    eyebrow:'MICROSTRUCTURE · MODULE 14', title:'Durcissement et mécanismes de renforcement',
    intro:'Comparez comment les obstacles au mouvement des dislocations augmentent la limite d’élasticité. Modifiez chaque mécanisme, activez ou désactivez sa contribution et observez l’effet estimé.',
    baseTitle:'État de référence', base:'Limite d’élasticité de base σ₀', grain:'Taille moyenne des grains d', ky:'Coefficient Hall–Petch kᵧ',
    dislocationTitle:'Écrouissage', rho:'Densité de dislocations ρ', shear:'Module de cisaillement G', burgers:'Vecteur de Burgers b', alpha:'Facteur d’interaction α',
    solutionTitle:'Renforcement par solution solide', solute:'Concentration en soluté', solutionK:'Coefficient empirique kₛₛ',
    precipitationTitle:'Précipitation et dispersion', particle:'Diamètre des particules dₚ', spacing:'Espacement moyen λₚ',
    include:'Inclure dans la somme', useGrain:'Affinement des grains', useDislocations:'Dislocations', useSolution:'Solution solide', usePrecipitation:'Précipitation',
    totalTitle:'Limite d’élasticité estimée', totalNote:'Somme linéaire de référence · MPa', breakdown:'Contributions estimées', baseBar:'Base σ₀', grainBar:'Grains', dislocationBar:'Dislocations', solutionBar:'Soluté', precipitationBar:'Précipités',
    chartTitle:'Effet de la taille des grains', chartSubtitle:'Les autres entrées restent constantes ; Hall–Petch est appliqué sur l’intervalle affiché.', xAxis:'Taille des grains (µm) · échelle logarithmique', yAxis:'Limite d’élasticité estimée (MPa)', currentGrain:'Taille sélectionnée',
    mechanismsTitle:'Comment les dislocations sont freinées', strainName:'Écrouissage à froid', strainText:'Augmente la densité de dislocations. Leurs champs élastiques interagissent et gênent le glissement ultérieur ; le recuit peut réduire l’écrouissage par restauration et recristallisation.',
    solutionName:'Atomes en solution solide', solutionText:'Les atomes substitutionnels ou interstitiels déforment le réseau et interagissent avec les dislocations. L’effet dépend de la chimie, de l’écart de taille, de la concentration et de la température.',
    grainName:'Joints de grains', grainText:'Les changements d’orientation et la structure du joint rendent le transfert du glissement entre grains plus difficile. Hall–Petch est une approximation pour de nombreux polycristaux.',
    precipName:'Précipités et dispersoïdes', precipText:'Les particules de seconde phase peuvent être cisaillées ou contournées par les dislocations. Le calcul utilise une approximation d’Orowan pour des obstacles non cisaillables ; le mécanisme réel dépend de la taille, de la cohérence, de la forme et de la distribution.',
    quizEyebrow:'EXERCICE GUIDÉ', quizTitle:'Raisonner sur les dislocations', quizNext:'Question suivante', quizCorrectTitle:'Bonne réponse !', quizIncorrectTitle:'Pas tout à fait.', quizCorrectDetail:'Votre réponse est correcte.', quizIncorrectDetail:'La bonne réponse est :', quizExplanationLabel:'Explication :',
    questions:[
      {q:'Si la densité de dislocations est multipliée par quatre, que devient la contribution de Taylor ?',a:['Elle double','Elle quadruple','Elle est divisée par deux'],ok:0,e:'La relation de Taylor est proportionnelle à √ρ. Multiplier ρ par quatre multiplie la contribution par √4 = 2.'},
      {q:'Que prévoit Hall–Petch dans son domaine classique ?',a:['De gros grains augmentent la limite d’élasticité','De petits grains augmentent la limite d’élasticité','La taille des grains n’a aucun effet'],ok:1,e:'σᵧ = σ₀ + kᵧ d⁻¹ᐟ² : lorsque d diminue, le terme Hall–Petch augmente dans son domaine de validité.'},
      {q:'Que peut faire une dislocation devant un précipité non cisaillable ?',a:['Se courber entre les particules et les contourner','Dissoudre toujours le précipité','Supprimer toutes les dislocations du réseau'],ok:0,e:'Dans le contournement d’Orowan, la dislocation se courbe entre les particules et peut laisser des boucles autour de celles-ci.'}
    ],
    limitsTitle:'Hypothèses et limites scientifiques', limits:'Le résultat combine σ₀ et des contributions de type Taylor, Hall–Petch, solution solide empirique et Orowan simplifiée. Il s’agit d’une comparaison pédagogique de premier ordre, et non d’une prédiction pour un acier ou alliage précis. Les coefficients dépendent du matériau et de son état ; les mécanismes interagissent et leurs contributions ne sont pas toujours strictement additives. Hall–Petch ne doit pas être extrapolé sans précaution aux tailles nanométriques extrêmes. Orowan est utilisé uniquement comme approximation pour des précipités non cisaillables ; le cisaillement des particules, la cohérence, la forme, la distribution, la texture, la température, la restauration, la recristallisation et l’endommagement ne sont pas modélisés.',
    guide:'Guide scientifique du renforcement', sources:'Sources scientifiques', status:'Vérifiez les valeurs : tailles, module et coefficients doivent être positifs ; ρ et la concentration ne peuvent pas être négatifs.',
    note:'M = 3,06 et ν = 0,30 sont des valeurs pédagogiques fixées pour le facteur de Taylor et l’expression d’Orowan. G, b et α sont modifiables.',
    baseUnit:'MPa', grainUnit:'µm', rhoUnit:'m⁻²', concentrationUnit:'% massique', sizeUnit:'nm'
  }
};

const panel = `
<section id="strengthening-panel" class="panel strengthening-panel" aria-live="polite">
  <div class="panel-heading compact"><div><span class="eyebrow" id="strengthening-eyebrow"></span><h2 id="strengthening-title"></h2></div><span class="learning-code">σᵧ</span></div>
  <p id="strengthening-intro" class="learning-intro"></p>
  <div class="strengthening-controls">
    <fieldset class="strengthening-card">
      <legend id="strengthening-base-title"></legend>
      <label class="strengthening-field"><span id="strengthening-base-label"></span><input id="strengthening-base" type="number" min="1" max="100000" step="1" value="70"><small>MPa</small></label>
      <label class="strengthening-field"><span id="strengthening-grain-label"></span><input id="strengthening-grain" type="number" min="0.01" max="10000" step="any" value="15"><small>µm</small></label>
      <label class="strengthening-field"><span id="strengthening-ky-label"></span><input id="strengthening-ky" type="number" min="0" max="10" step="any" value="0.18"><small>MPa·m¹ᐟ²</small></label>
      <label class="strengthening-check"><input id="strengthening-use-grain" type="checkbox" checked><span id="strengthening-use-grain-label"></span></label>
    </fieldset>
    <fieldset class="strengthening-card">
      <legend id="strengthening-dislocation-title"></legend>
      <label class="strengthening-field"><span id="strengthening-rho-label"></span><input id="strengthening-rho" type="range" min="10" max="15" step="0.1" value="14"><output id="strengthening-rho-output">10¹⁴ m⁻²</output></label>
      <label class="strengthening-field"><span id="strengthening-shear-label"></span><input id="strengthening-shear" type="number" min="0.1" max="300" step="any" value="26"><small>GPa</small></label>
      <label class="strengthening-field"><span id="strengthening-burgers-label"></span><input id="strengthening-burgers" type="number" min="0.001" max="10" step="any" value="0.256"><small>nm</small></label>
      <label class="strengthening-field"><span id="strengthening-alpha-label"></span><input id="strengthening-alpha" type="number" min="0" max="2" step="any" value="0.25"><small>—</small></label>
      <label class="strengthening-check"><input id="strengthening-use-dislocations" type="checkbox" checked><span id="strengthening-use-dislocations-label"></span></label>
    </fieldset>
    <fieldset class="strengthening-card">
      <legend id="strengthening-solution-title"></legend>
      <label class="strengthening-field"><span id="strengthening-solute-label"></span><input id="strengthening-solute" type="range" min="0" max="15" step="0.1" value="2"><output id="strengthening-solute-output">2 %</output></label>
      <label class="strengthening-field"><span id="strengthening-solution-k-label"></span><input id="strengthening-solution-k" type="number" min="0" max="1000" step="any" value="18"><small>MPa·(wt-%)⁻¹ᐟ²</small></label>
      <label class="strengthening-check"><input id="strengthening-use-solution" type="checkbox" checked><span id="strengthening-use-solution-label"></span></label>
    </fieldset>
    <fieldset class="strengthening-card">
      <legend id="strengthening-precipitation-title"></legend>
      <label class="strengthening-field"><span id="strengthening-particle-label"></span><input id="strengthening-particle" type="number" min="0.01" max="10000" step="any" value="25"><small>nm</small></label>
      <label class="strengthening-field"><span id="strengthening-spacing-label"></span><input id="strengthening-spacing" type="number" min="0.01" max="100000" step="any" value="200"><small>nm</small></label>
      <label class="strengthening-check"><input id="strengthening-use-precipitation" type="checkbox" checked><span id="strengthening-use-precipitation-label"></span></label>
    </fieldset>
  </div>
  <div class="strengthening-results">
    <section class="strengthening-total-card"><span id="strengthening-total-title"></span><strong id="strengthening-total">—</strong><small id="strengthening-total-note"></small></section>
    <section class="strengthening-breakdown"><div class="strengthening-chart-head"><strong id="strengthening-breakdown-title"></strong><span>MPa</span></div>
      <div class="strengthening-bar-row"><span id="strengthening-base-bar-label"></span><div class="strengthening-bar-track"><span id="strengthening-base-bar"></span></div><strong id="strengthening-base-value">—</strong></div>
      <div class="strengthening-bar-row"><span id="strengthening-grain-bar-label"></span><div class="strengthening-bar-track"><span id="strengthening-grain-bar"></span></div><strong id="strengthening-grain-value">—</strong></div>
      <div class="strengthening-bar-row"><span id="strengthening-dislocation-bar-label"></span><div class="strengthening-bar-track"><span id="strengthening-dislocation-bar"></span></div><strong id="strengthening-dislocation-value">—</strong></div>
      <div class="strengthening-bar-row"><span id="strengthening-solution-bar-label"></span><div class="strengthening-bar-track"><span id="strengthening-solution-bar"></span></div><strong id="strengthening-solution-value">—</strong></div>
      <div class="strengthening-bar-row"><span id="strengthening-precipitation-bar-label"></span><div class="strengthening-bar-track"><span id="strengthening-precipitation-bar"></span></div><strong id="strengthening-precipitation-value">—</strong></div>
    </section>
  </div>
  <section class="strengthening-curve-section"><div class="strengthening-chart-head"><div><strong id="strengthening-chart-title"></strong><p id="strengthening-chart-subtitle"></p></div><span id="strengthening-current-grain"></span></div><div id="strengthening-grain-chart" class="strengthening-chart" role="img"></div></section>
  <section class="strengthening-mechanisms"><div class="panel-heading compact"><div><span class="eyebrow">MICROSTRUCTURE</span><h3 id="strengthening-mechanisms-title"></h3></div></div>
    <div class="strengthening-mechanism-grid">
      <article><span aria-hidden="true" class="strengthening-symbol">× · × · ×</span><strong id="strengthening-strain-name"></strong><p id="strengthening-strain-text"></p></article>
      <article><span aria-hidden="true" class="strengthening-symbol">● ○ ●</span><strong id="strengthening-solution-name"></strong><p id="strengthening-solution-text"></p></article>
      <article><span aria-hidden="true" class="strengthening-symbol">▦│▦</span><strong id="strengthening-grain-name"></strong><p id="strengthening-grain-text"></p></article>
      <article><span aria-hidden="true" class="strengthening-symbol">○ • ○</span><strong id="strengthening-precip-name"></strong><p id="strengthening-precip-text"></p></article>
    </div>
  </section>
  <section class="strengthening-practice"><div class="panel-heading compact"><div><span class="eyebrow" id="strengthening-quiz-eyebrow"></span><h3 id="strengthening-quiz-title"></h3></div></div><p id="strengthening-quiz-question"></p><div id="strengthening-quiz-options" class="strengthening-quiz-options"></div><div id="strengthening-quiz-feedback" class="practice-feedback" role="status" aria-live="polite" hidden><strong id="strengthening-quiz-feedback-title"></strong><p id="strengthening-quiz-feedback-detail"></p></div><div class="strengthening-quiz-actions"><button id="strengthening-quiz-next" class="small-button" type="button"></button></div></section>
  <div class="strengthening-limits"><strong id="strengthening-limits-title"></strong><p id="strengthening-limits"></p><p id="strengthening-note" class="strengthening-note"></p></div>
  <div class="strengthening-sources"><span id="strengthening-sources-label"></span><a id="strengthening-guide" href="docs/strengthening-guide.md"></a><a href="https://archive.nptel.ac.in/content/storage2/courses/112108150/pdf/Lecture_Notes/MLN_06.pdf" target="_blank" rel="noreferrer">IISc · NPTEL</a><a href="https://link.springer.com/article/10.1134/S0031918X22601627" target="_blank" rel="noreferrer">Springer · Taylor / Hall–Petch</a><a href="https://www.doi.org/10.1016/j.pmatsci.2009.03.008" target="_blank" rel="noreferrer">Pande & Cooper</a></div>
  <p id="strengthening-status" class="strengthening-status" role="status" aria-live="polite"></p>
</section>`;

const $ = id => document.getElementById(id);
let language = 'es';
let quizIndex = 0;
let quizSelection = null;
let quizAnswered = false;
const number = id => Number($(id).value);
const format = (value, digits = 1) => Number(value).toLocaleString(language === 'fr' ? 'fr-FR' : language === 'es' ? 'es-ES' : 'en-US', { maximumFractionDigits: digits, minimumFractionDigits: 0 });
const setText = (id, value) => { $(id).textContent = value; };

function readParameters() {
  return {
    baseYieldStrengthMPa: number('strengthening-base'),
    grainSizeMicrometres: number('strengthening-grain'),
    hallPetchCoefficientMPaSqrtM: number('strengthening-ky'),
    dislocationDensityM2: 10 ** number('strengthening-rho'),
    shearModulusGPa: number('strengthening-shear'),
    burgersVectorNm: number('strengthening-burgers'),
    taylorFactor: STRENGTHENING_DEFAULTS.taylorFactor,
    dislocationInteractionFactor: number('strengthening-alpha'),
    soluteConcentrationWtPercent: number('strengthening-solute'),
    solidSolutionCoefficientMPaPerSqrtWtPercent: number('strengthening-solution-k'),
    precipitateDiameterNm: number('strengthening-particle'),
    precipitateSpacingNm: number('strengthening-spacing'),
    poissonRatio: STRENGTHENING_DEFAULTS.poissonRatio,
    include: {
      grainSize: $('strengthening-use-grain').checked,
      dislocations: $('strengthening-use-dislocations').checked,
      solidSolution: $('strengthening-use-solution').checked,
      precipitation: $('strengthening-use-precipitation').checked
    }
  };
}

function renderBars(result) {
  const copy = COPY[language];
  const rows = [
    ['base', result.baseYieldStrengthMPa, 'strengthening-base'],
    ['grain', result.contributionsMPa.grainSize, 'strengthening-grain'],
    ['dislocation', result.contributionsMPa.dislocations, 'strengthening-dislocation'],
    ['solution', result.contributionsMPa.solidSolution, 'strengthening-solution'],
    ['precipitation', result.contributionsMPa.precipitation, 'strengthening-precipitation']
  ];
  const max = Math.max(1, ...rows.map(row => row[1]));
  for (const [key, value] of rows) {
    const bar = $(`strengthening-${key}-bar`);
    bar.style.width = `${Math.max(0, Math.min(100, value / max * 100))}%`;
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', String(max));
    bar.setAttribute('aria-valuenow', String(value));
    setText(`strengthening-${key}-value`, `${format(value)} MPa`);
  }
  setText('strengthening-base-bar-label', copy.baseBar);
  setText('strengthening-grain-bar-label', copy.grainBar);
  setText('strengthening-dislocation-bar-label', copy.dislocationBar);
  setText('strengthening-solution-bar-label', copy.solutionBar);
  setText('strengthening-precipitation-bar-label', copy.precipitationBar);
}

function renderGrainCurve(parameters) {
  const copy = COPY[language];
  const points = buildGrainSizeCurve(parameters, { minMicrometres: 0.5, maxMicrometres: 200, count: 48 });
  const values = points.map(point => point.yieldStrengthMPa);
  const minY = Math.max(0, Math.min(...values) - 10);
  const maxY = Math.max(...values) + 10;
  const left = 64, right = 612, top = 18, bottom = 174;
  const x = grain => left + (Math.log(grain) - Math.log(0.5)) / (Math.log(200) - Math.log(0.5)) * (right - left);
  const y = strength => bottom - (strength - minY) / (maxY - minY || 1) * (bottom - top);
  const path = points.map((point, index) => `${index ? 'L' : 'M'}${x(point.grainSizeMicrometres).toFixed(2)},${y(point.yieldStrengthMPa).toFixed(2)}`).join(' ');
  const current = calculateStrengthening(parameters);
  const currentX = x(current.grainSizeMicrometres), currentY = y(current.totalMPa);
  const ticks = [0,1,2,3].map(index => {
    const value = minY + (maxY - minY) * index / 3;
    return `<g><line class="strengthening-grid-line" x1="${left}" x2="${right}" y1="${y(value)}" y2="${y(value)}"/><text class="strengthening-tick" x="${left-8}" y="${y(value)+4}" text-anchor="end">${format(value,0)}</text></g>`;
  }).join('');
  $('strengthening-grain-chart').setAttribute('aria-label', `${copy.chartTitle}. ${copy.currentGrain}: ${format(current.grainSizeMicrometres,1)} µm.`);
  $('strengthening-grain-chart').innerHTML = `<svg viewBox="0 0 640 224" role="img" aria-label="${copy.chartTitle}">${ticks}<line class="strengthening-axis" x1="${left}" x2="${right}" y1="${bottom}" y2="${bottom}"/><path class="strengthening-hall-petch-line" d="${path}"/><line class="strengthening-current-line" x1="${currentX}" x2="${currentX}" y1="${top}" y2="${bottom}"/><circle class="strengthening-current-dot" cx="${currentX}" cy="${currentY}" r="5"/><text class="strengthening-tick" x="${left}" y="${bottom+18}">0.5</text><text class="strengthening-tick" x="${(left+right)/2}" y="${bottom+18}" text-anchor="middle">10</text><text class="strengthening-tick" x="${right}" y="${bottom+18}" text-anchor="end">200</text><text class="strengthening-axis-label" x="${(left+right)/2}" y="${bottom+42}" text-anchor="middle">${copy.xAxis}</text><text class="strengthening-axis-label" transform="translate(15 ${(top+bottom)/2}) rotate(-90)" text-anchor="middle">${copy.yAxis}</text></svg>`;
  setText('strengthening-current-grain', `${copy.currentGrain}: ${format(current.grainSizeMicrometres,1)} µm`);
}

function render() {
  const copy = COPY[language];
  try {
    const parameters = readParameters();
    const result = calculateStrengthening(parameters);
    setText('strengthening-total', `${format(result.totalMPa)} MPa`);
    setText('strengthening-rho-output', `10^${format(number('strengthening-rho'),1)} m⁻²`);
    setText('strengthening-solute-output', `${format(number('strengthening-solute'),1)} ${copy.concentrationUnit}`);
    renderBars(result);
    renderGrainCurve(parameters);
    $('strengthening-status').dataset.state = 'valid';
    setText('strengthening-status', '');
  } catch (error) {
    $('strengthening-status').dataset.state = 'error';
    setText('strengthening-status', `${copy.status} ${error.message}`);
    setText('strengthening-total', '—');
  }
}

function renderPractice() {
  const copy = COPY[language], question = copy.questions[quizIndex];
  setText('strengthening-quiz-question', question.q);
  $('strengthening-quiz-options').innerHTML = question.a.map((answer,index) => {
    const selected = quizSelection === index;
    const correct = quizAnswered && index === question.ok;
    const incorrect = quizAnswered && selected && !correct;
    const stateClass = correct ? ' is-correct' : incorrect ? ' is-incorrect' : '';
    return `<button type="button" class="strengthening-quiz-option${selected?' is-selected':''}${stateClass}" data-strengthening-answer="${index}" aria-pressed="${selected}" ${quizAnswered?'disabled':''}><span class="strengthening-quiz-marker" aria-hidden="true"></span><span>${answer}</span></button>`;
  }).join('');
  for (const button of $('strengthening-quiz-options').querySelectorAll('[data-strengthening-answer]')) {
    button.addEventListener('click', () => {
      if (!quizAnswered) {
        quizSelection = Number(button.dataset.strengtheningAnswer);
        quizAnswered = true;
        renderPractice();
      }
    });
  }
  $('strengthening-quiz-next').disabled = !quizAnswered;
  const feedback = $('strengthening-quiz-feedback');
  feedback.hidden = !quizAnswered;
  if (quizAnswered) {
    const correct = quizSelection === question.ok;
    setText('strengthening-quiz-feedback-title', correct ? copy.quizCorrectTitle : copy.quizIncorrectTitle);
    const detail = correct
      ? `${copy.quizCorrectDetail} ${copy.quizExplanationLabel} ${question.e}`
      : `${copy.quizIncorrectDetail} ${question.a[question.ok]}. ${copy.quizExplanationLabel} ${question.e}`;
    setText('strengthening-quiz-feedback-detail', detail);
    feedback.dataset.state = correct ? 'correct' : 'incorrect';
  } else {
    setText('strengthening-quiz-feedback-title', '');
    setText('strengthening-quiz-feedback-detail', '');
    feedback.dataset.state = '';
  }
}

function setLanguage() {
  language = COPY[$('language')?.value] ? $('language').value : 'es';
  const copy = COPY[language];
  const labels = {
    'strengthening-eyebrow':'eyebrow','strengthening-title':'title','strengthening-intro':'intro',
    'strengthening-base-title':'baseTitle','strengthening-base-label':'base','strengthening-grain-label':'grain','strengthening-ky-label':'ky',
    'strengthening-dislocation-title':'dislocationTitle','strengthening-rho-label':'rho','strengthening-shear-label':'shear','strengthening-burgers-label':'burgers','strengthening-alpha-label':'alpha',
    'strengthening-solution-title':'solutionTitle','strengthening-solute-label':'solute','strengthening-solution-k-label':'solutionK',
    'strengthening-precipitation-title':'precipitationTitle','strengthening-particle-label':'particle','strengthening-spacing-label':'spacing',
    'strengthening-total-title':'totalTitle','strengthening-total-note':'totalNote','strengthening-breakdown-title':'breakdown',
    'strengthening-chart-title':'chartTitle','strengthening-chart-subtitle':'chartSubtitle','strengthening-mechanisms-title':'mechanismsTitle',
    'strengthening-strain-name':'strainName','strengthening-strain-text':'strainText','strengthening-solution-name':'solutionName','strengthening-solution-text':'solutionText',
    'strengthening-grain-name':'grainName','strengthening-grain-text':'grainText','strengthening-precip-name':'precipName','strengthening-precip-text':'precipText',
    'strengthening-quiz-eyebrow':'quizEyebrow','strengthening-quiz-title':'quizTitle','strengthening-limits-title':'limitsTitle','strengthening-limits':'limits',
    'strengthening-note':'note','strengthening-sources-label':'sources','strengthening-guide':'guide'
  };
  for (const [id,key] of Object.entries(labels)) setText(id, copy[key]);
  const checks = {
    'strengthening-use-grain-label':'useGrain','strengthening-use-dislocations-label':'useDislocations',
    'strengthening-use-solution-label':'useSolution','strengthening-use-precipitation-label':'usePrecipitation'
  };
  for (const [id,key] of Object.entries(checks)) setText(id, copy[key]);
  render();
  renderPractice();
}

const anchor = document.getElementById('diffusion-panel');
if (anchor && !document.getElementById('strengthening-panel')) anchor.insertAdjacentHTML('afterend', panel);
if (document.getElementById('strengthening-panel')) {
  const inputs = ['strengthening-base','strengthening-grain','strengthening-ky','strengthening-rho','strengthening-shear','strengthening-burgers','strengthening-alpha','strengthening-solute','strengthening-solution-k','strengthening-particle','strengthening-spacing'];
  for (const id of inputs) $(id).addEventListener('input', render);
  for (const id of ['strengthening-use-grain','strengthening-use-dislocations','strengthening-use-solution','strengthening-use-precipitation']) $(id).addEventListener('change', render);
  $('strengthening-quiz-next').addEventListener('click', () => { quizIndex = (quizIndex + 1) % COPY[language].questions.length; quizSelection = null; quizAnswered = false; renderPractice(); });
  $('language')?.addEventListener('change', setLanguage);
  setLanguage();
}
