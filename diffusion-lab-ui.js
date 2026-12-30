/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
import {
  arrheniusDiffusivity,
  buildDiffusionProfile,
  carburizingDepthMm,
  characteristicDiffusionDistanceMm,
  fickFirstLawFlux
} from './diffusion.js';

const COPY = {
  es: {
    eyebrow:'TRANSPORTE DE MATERIA · MÓDULO 13', title:'Difusión en sólidos y leyes de Fick',
    intro:'Conecta el gradiente de concentración, el flujo atómico y el tiempo de tratamiento. Los cálculos son unidimensionales y declaran sus hipótesis; no son una receta industrial.',
    law1:'1 · Primera ley de Fick · régimen estacionario', law1Intro:'Flujo molar a través de una lámina plana cuando D y el gradiente son constantes. El signo indica la dirección respecto a +x.',
    diffusivity:'Difusividad D (m²/s)', left:'Concentración en x = 0 (mol/m³)', right:'Concentración en x = L (mol/m³)', thickness:'Espesor L (mm)',
    flux:'Flujo molar Jₓ', gradient:'Gradiente dC/dx', direction:'Dirección neta', positiveX:'Hacia +x', negativeX:'Hacia −x', noFlux:'Flujo neto nulo',
    law2:'2 · Dependencia térmica · Arrhenius', law2Intro:'La difusión es activada térmicamente. Q se expresa en kJ/mol y la temperatura de entrada en °C; el cálculo convierte a kelvin.',
    d0:'Factor preexponencial D₀ (m²/s)', activation:'Energía de activación Q (kJ/mol)', temperature:'Temperatura T (°C)',
    calculatedD:'Difusividad calculada D', exponent:'Exponente −Q/RT', useD:'Usar D calculada en el perfil',
    profileTitle:'3 · Segunda ley de Fick · cementación conceptual', profileIntro:'Sólido semiinfinito, concentración superficial constante y D independiente de la concentración. El perfil cambia con la profundidad y el tiempo.',
    profileD:'Difusividad D (m²/s)', time:'Tiempo de tratamiento (h)', initial:'Concentración inicial C₀ (% masa C)', surface:'Concentración superficial Cₛ (% masa C)', target:'Concentración objetivo C* (% masa C)', maxDepth:'Profundidad mostrada (mm)',
    targetDepth:'Profundidad a C*', characteristic:'Longitud característica √(Dt)', chartTitle:'Perfil de concentración calculado', xAxis:'Profundidad desde la superficie (mm)', yAxis:'Concentración de carbono (% masa)',
    chartSurface:'Superficie Cₛ', chartInitial:'Interior C₀', chartTarget:'Objetivo C*',
    profileStatus:'El marcador señala la profundidad donde el perfil alcanza C*. No es una profundidad normalizada de capa endurecida.',
    mechanismEyebrow:'IMAGEN ATÓMICA', mechanismTitle:'¿Cómo saltan los átomos?', vacancyTitle:'Difusión sustitucional · vacantes', vacancyText:'Un átomo de soluto sustitucional intercambia posición con una vacante vecina. La disponibilidad de vacantes y la energía de migración condicionan la movilidad.',
    interstitialTitle:'Difusión intersticial', interstitialText:'Átomos pequeños pueden desplazarse entre huecos intersticiales sin ocupar primero una vacante de red. El mecanismo depende del tamaño, la estructura y la especie.',
    limitsTitle:'Hipótesis y límites', limits:'El perfil usa la solución de la función error complementaria para un sólido semiinfinito con Cₛ constante, C₀ uniforme, D constante e isotropía 1D. No incluye reacción superficial limitante, D(C), gradientes multidimensionales, difusión por juntas de grano, evolución de fases, precipitación de carburos ni enfriamiento posterior. Los parámetros del ejemplo de cementación proceden de un problema docente NPTEL y no son datos certificados de una calidad de acero.',
    sources:'Fuentes', guide:'Guía científica de difusión', invalidFlux:'Revisa los valores: D y L deben ser positivos y las concentraciones no negativas.', invalidArrhenius:'Revisa D₀, Q y T: deben ser físicamente admisibles.', invalidProfile:'El objetivo debe quedar entre C₀ y Cₛ; D, tiempo y profundidad deben ser positivos.',
    sampleNote:'Ejemplo docente NPTEL: T = 927 °C, t = 10 h, C₀ = 0,2 %, Cₛ = 1,2 %, D₀ = 0,7 × 10⁻⁴ m²/s y Q = 157 kJ/mol. El valor de D resultante se usa como aproximación ilustrativa.',
    quizTitle:'Lectura física', quizText:'En la primera ley, el signo menos indica que el flujo difusivo apunta hacia concentraciones menores. En la segunda ley, el perfil evoluciona con el tiempo.'
  },
  en: {
    eyebrow:'MASS TRANSPORT · MODULE 13', title:'Diffusion in solids and Fick’s laws',
    intro:'Connect concentration gradients, atomic flux and treatment time. The calculations are one-dimensional and state their assumptions; they are not an industrial process recipe.',
    law1:'1 · Fick’s first law · steady state', law1Intro:'Molar flux through a flat slab when D and the concentration gradient are constant. The sign gives the direction relative to +x.',
    diffusivity:'Diffusivity D (m²/s)', left:'Concentration at x = 0 (mol/m³)', right:'Concentration at x = L (mol/m³)', thickness:'Slab thickness L (mm)',
    flux:'Molar flux Jₓ', gradient:'Gradient dC/dx', direction:'Net direction', positiveX:'Toward +x', negativeX:'Toward −x', noFlux:'No net flux',
    law2:'2 · Temperature dependence · Arrhenius', law2Intro:'Diffusion is thermally activated. Q is entered in kJ/mol and temperature in °C; the calculation converts it to kelvin.',
    d0:'Pre-exponential factor D₀ (m²/s)', activation:'Activation energy Q (kJ/mol)', temperature:'Temperature T (°C)',
    calculatedD:'Calculated diffusivity D', exponent:'Exponent −Q/RT', useD:'Use calculated D in the profile',
    profileTitle:'3 · Fick’s second law · conceptual carburizing', profileIntro:'Semi-infinite solid, constant surface concentration and concentration-independent D. The profile evolves with depth and time.',
    profileD:'Diffusivity D (m²/s)', time:'Treatment time (h)', initial:'Initial concentration C₀ (wt% C)', surface:'Surface concentration Cₛ (wt% C)', target:'Target concentration C* (wt% C)', maxDepth:'Displayed depth (mm)',
    targetDepth:'Depth at C*', characteristic:'Characteristic length √(Dt)', chartTitle:'Calculated concentration profile', xAxis:'Depth from surface (mm)', yAxis:'Carbon concentration (wt%)',
    chartSurface:'Surface Cₛ', chartInitial:'Interior C₀', chartTarget:'Target C*',
    profileStatus:'The marker shows the depth where the profile reaches C*. This is not a standardized hardened-case depth.',
    mechanismEyebrow:'ATOMIC PICTURE', mechanismTitle:'How do atoms jump?', vacancyTitle:'Substitutional diffusion · vacancies', vacancyText:'A substitutional solute atom exchanges position with a neighbouring vacancy. Vacancy availability and migration energy affect its mobility.',
    interstitialTitle:'Interstitial diffusion', interstitialText:'Small atoms can move between interstitial sites without first occupying a lattice vacancy. The mechanism depends on size, structure and species.',
    limitsTitle:'Assumptions and limits', limits:'The profile uses the complementary-error-function solution for a semi-infinite solid with constant Cₛ, uniform C₀, constant D and one-dimensional isotropic transport. It omits surface-reaction limitation, D(C), multidimensional gradients, grain-boundary diffusion, phase evolution, carbide precipitation and subsequent cooling. The carburizing example parameters come from an NPTEL teaching problem and are not certified data for a steel grade.',
    sources:'Sources', guide:'Diffusion scientific guide', invalidFlux:'Check the values: D and L must be positive and concentrations non-negative.', invalidArrhenius:'Check D₀, Q and T: they must be physically admissible.', invalidProfile:'The target must lie between C₀ and Cₛ; D, time and depth must be positive.',
    sampleNote:'NPTEL teaching example: T = 927 °C, t = 10 h, C₀ = 0.2%, Cₛ = 1.2%, D₀ = 0.7 × 10⁻⁴ m²/s and Q = 157 kJ/mol. The resulting D is used as an illustrative approximation.',
    quizTitle:'Physical interpretation', quizText:'In the first law, the minus sign means diffusive flux points toward lower concentration. In the second law, the profile evolves with time.'
  },
  fr: {
    eyebrow:'TRANSPORT DE MATIÈRE · MODULE 13', title:'Diffusion dans les solides et lois de Fick',
    intro:'Reliez gradient de concentration, flux atomique et durée du traitement. Les calculs sont unidimensionnels et leurs hypothèses sont explicites ; ils ne constituent pas une recette industrielle.',
    law1:'1 · Première loi de Fick · régime stationnaire', law1Intro:'Flux molaire à travers une plaque plane lorsque D et le gradient de concentration sont constants. Le signe indique la direction par rapport à +x.',
    diffusivity:'Coefficient de diffusion D (m²/s)', left:'Concentration en x = 0 (mol/m³)', right:'Concentration en x = L (mol/m³)', thickness:'Épaisseur L (mm)',
    flux:'Flux molaire Jₓ', gradient:'Gradient dC/dx', direction:'Direction nette', positiveX:'Vers +x', negativeX:'Vers −x', noFlux:'Flux net nul',
    law2:'2 · Dépendance thermique · Arrhenius', law2Intro:'La diffusion est thermiquement activée. Q est saisi en kJ/mol et la température en °C ; le calcul la convertit en kelvins.',
    d0:'Facteur pré-exponentiel D₀ (m²/s)', activation:'Énergie d’activation Q (kJ/mol)', temperature:'Température T (°C)',
    calculatedD:'Coefficient D calculé', exponent:'Exposant −Q/RT', useD:'Utiliser D calculé dans le profil',
    profileTitle:'3 · Deuxième loi de Fick · cémentation conceptuelle', profileIntro:'Solide semi-infini, concentration de surface constante et D indépendant de la concentration. Le profil évolue avec la profondeur et le temps.',
    profileD:'Coefficient D (m²/s)', time:'Durée du traitement (h)', initial:'Concentration initiale C₀ (% massique C)', surface:'Concentration de surface Cₛ (% massique C)', target:'Concentration cible C* (% massique C)', maxDepth:'Profondeur affichée (mm)',
    targetDepth:'Profondeur à C*', characteristic:'Longueur caractéristique √(Dt)', chartTitle:'Profil de concentration calculé', xAxis:'Profondeur depuis la surface (mm)', yAxis:'Concentration en carbone (% massique)',
    chartSurface:'Surface Cₛ', chartInitial:'Cœur C₀', chartTarget:'Cible C*',
    profileStatus:'Le marqueur indique la profondeur où le profil atteint C*. Ce n’est pas une profondeur normalisée de couche durcie.',
    mechanismEyebrow:'MÉCANISMES ATOMIQUES', mechanismTitle:'Comment les atomes sautent-ils ?', vacancyTitle:'Diffusion substitutionnelle · lacunes', vacancyText:'Un atome de soluté substitutionnel échange sa position avec une lacune voisine. La disponibilité des lacunes et l’énergie de migration déterminent sa mobilité.',
    interstitialTitle:'Diffusion interstitielle', interstitialText:'De petits atomes peuvent se déplacer entre les sites interstitiels sans occuper au préalable une lacune du réseau. Le mécanisme dépend de la taille, de la structure et de l’espèce.',
    limitsTitle:'Hypothèses et limites', limits:'Le profil utilise la solution par fonction erreur complémentaire pour un solide semi-infini avec Cₛ constant, C₀ uniforme, D constant et transport isotrope 1D. Il exclut la limitation par réaction de surface, D(C), les gradients multidimensionnels, la diffusion aux joints de grains, l’évolution des phases, la précipitation de carbures et le refroidissement ultérieur. Les paramètres de l’exemple de cémentation proviennent d’un exercice pédagogique NPTEL et ne sont pas des données certifiées pour une nuance d’acier.',
    sources:'Sources', guide:'Guide scientifique sur la diffusion', invalidFlux:'Vérifiez les valeurs : D et L doivent être positifs et les concentrations non négatives.', invalidArrhenius:'Vérifiez D₀, Q et T : les valeurs doivent être physiquement admissibles.', invalidProfile:'La cible doit être comprise entre C₀ et Cₛ ; D, le temps et la profondeur doivent être positifs.',
    sampleNote:'Exemple pédagogique NPTEL : T = 927 °C, t = 10 h, C₀ = 0,2 %, Cₛ = 1,2 %, D₀ = 0,7 × 10⁻⁴ m²/s et Q = 157 kJ/mol. Le D obtenu sert d’approximation illustrative.',
    quizTitle:'Interprétation physique', quizText:'Dans la première loi, le signe moins signifie que le flux diffusif pointe vers les concentrations plus faibles. Dans la deuxième loi, le profil évolue avec le temps.'
  }
};

const panel = `
<section id="diffusion-panel" class="panel diffusion-panel" aria-live="polite">
  <div class="panel-heading compact"><div><span class="eyebrow" id="diffusion-eyebrow"></span><h2 id="diffusion-title"></h2></div><span class="learning-code">FICK I / II</span></div>
  <p id="diffusion-intro" class="learning-intro"></p>
  <div class="diffusion-equations"><span>J = −D · dC/dx</span><span>∂C/∂t = D · ∂²C/∂x²</span><span>D = D₀ exp(−Q/RT)</span></div>
  <div class="diffusion-grid">
    <section class="diffusion-subpanel">
      <div class="panel-heading compact"><div><span class="eyebrow">FICK I</span><h3 id="diffusion-law1"></h3></div></div>
      <p id="diffusion-law1-intro" class="diffusion-copy"></p>
      <div class="diffusion-controls">
        <label class="diffusion-field"><span id="diffusion-flux-d-label"></span><input id="diffusion-flux-d" type="number" min="1e-20" max="1" step="any" value="1e-10"></label>
        <label class="diffusion-field"><span id="diffusion-left-label"></span><input id="diffusion-left" type="number" min="0" step="any" value="1000"></label>
        <label class="diffusion-field"><span id="diffusion-right-label"></span><input id="diffusion-right" type="number" min="0" step="any" value="100"></label>
        <label class="diffusion-field"><span id="diffusion-thickness-label"></span><input id="diffusion-thickness" type="number" min="0.001" max="100000" step="any" value="2"></label>
      </div>
      <div class="diffusion-readouts">
        <div><span id="diffusion-flux-label"></span><strong id="diffusion-flux">—</strong><small>mol·m⁻²·s⁻¹</small></div>
        <div><span id="diffusion-gradient-label"></span><strong id="diffusion-gradient">—</strong><small>mol·m⁻⁴</small></div>
        <div><span id="diffusion-direction-label"></span><strong id="diffusion-direction">—</strong></div>
      </div>
      <p id="diffusion-flux-status" class="diffusion-status" role="status"></p>
    </section>
    <section class="diffusion-subpanel">
      <div class="panel-heading compact"><div><span class="eyebrow">ARRHENIUS</span><h3 id="diffusion-law2"></h3></div></div>
      <p id="diffusion-law2-intro" class="diffusion-copy"></p>
      <div class="diffusion-controls">
        <label class="diffusion-field"><span id="diffusion-d0-label"></span><input id="diffusion-d0" type="number" min="1e-30" max="1" step="any" value="7e-5"></label>
        <label class="diffusion-field"><span id="diffusion-activation-label"></span><input id="diffusion-activation" type="number" min="0" max="2000" step="any" value="157"></label>
        <label class="diffusion-field"><span id="diffusion-temperature-label"></span><input id="diffusion-temperature" type="number" min="-272.99" max="5000" step="any" value="927"></label>
      </div>
      <div class="diffusion-readouts diffusion-arrhenius-readout">
        <div><span id="diffusion-calculated-d-label"></span><strong id="diffusion-calculated-d">—</strong><small>m²/s</small></div>
        <div><span id="diffusion-exponent-label"></span><strong id="diffusion-exponent">—</strong></div>
      </div>
      <p id="diffusion-arrhenius-status" class="diffusion-status" role="status"></p>
      <button id="diffusion-use-arrhenius" class="small-button" type="button"></button>
      <p id="diffusion-sample-note" class="diffusion-note"></p>
    </section>
    <section class="diffusion-subpanel diffusion-profile-panel">
      <div class="panel-heading compact"><div><span class="eyebrow">FICK II</span><h3 id="diffusion-profile-title"></h3></div><span class="learning-code">C(x,t)</span></div>
      <p id="diffusion-profile-intro" class="diffusion-copy"></p>
      <div class="diffusion-controls diffusion-profile-controls">
        <label class="diffusion-field"><span id="diffusion-profile-d-label"></span><input id="diffusion-profile-d" type="number" min="1e-30" max="1" step="any" value="1.028143e-11"></label>
        <label class="diffusion-field"><span id="diffusion-time-label"></span><input id="diffusion-time" type="number" min="0.0001" max="100000" step="any" value="10"></label>
        <label class="diffusion-field"><span id="diffusion-initial-label"></span><input id="diffusion-initial" type="number" min="0" max="100" step="any" value="0.2"></label>
        <label class="diffusion-field"><span id="diffusion-surface-label"></span><input id="diffusion-surface" type="number" min="0" max="100" step="any" value="1.2"></label>
        <label class="diffusion-field"><span id="diffusion-target-label"></span><input id="diffusion-target" type="number" min="0" max="100" step="any" value="0.6"></label>
        <label class="diffusion-field"><span id="diffusion-max-depth-label"></span><input id="diffusion-max-depth" type="number" min="0.01" max="1000" step="any" value="2"></label>
      </div>
      <div class="diffusion-readouts">
        <div><span id="diffusion-target-depth-label"></span><strong id="diffusion-target-depth">—</strong><small>mm</small></div>
        <div><span id="diffusion-characteristic-label"></span><strong id="diffusion-characteristic">—</strong><small>mm</small></div>
        <div><span id="diffusion-profile-dynamic-label">D</span><strong id="diffusion-profile-dynamic">—</strong><small>m²/s</small></div>
      </div>
      <div class="diffusion-chart-wrap">
        <div class="diffusion-chart-head"><strong id="diffusion-chart-title"></strong><span id="diffusion-chart-time">10 h</span></div>
        <div id="diffusion-profile-chart" class="diffusion-chart" role="img" aria-label="Diffusion concentration profile"></div>
      </div>
      <p id="diffusion-profile-status" class="diffusion-status" role="status"></p>
    </section>
    <section class="diffusion-subpanel diffusion-mechanisms">
      <div class="panel-heading compact"><div><span class="eyebrow" id="diffusion-mechanism-eyebrow"></span><h3 id="diffusion-mechanism-title"></h3></div></div>
      <div class="diffusion-mechanism-grid">
        <article><span class="diffusion-mechanism-icon">□ → □</span><strong id="diffusion-vacancy-title"></strong><p id="diffusion-vacancy-text"></p></article>
        <article><span class="diffusion-mechanism-icon">● ↗ · ↘</span><strong id="diffusion-interstitial-title"></strong><p id="diffusion-interstitial-text"></p></article>
      </div>
      <div class="diffusion-limits"><strong id="diffusion-limits-title"></strong><p id="diffusion-limits"></p></div>
      <div class="diffusion-sources"><span id="diffusion-sources-label"></span><a id="diffusion-guide-link" href="docs/diffusion-guide.md"></a><a href="https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/aa1e1cabaa1d4904209040f98b4436a3_MIT3_091F18_REC26.pdf" target="_blank" rel="noreferrer">MIT OCW</a><a href="https://archive.nptel.ac.in/content/storage2/courses/113105023/Lecture37.pdf" target="_blank" rel="noreferrer">NPTEL · IIT Kharagpur</a></div>
    </section>
  </div>
  <p class="diffusion-quiz-text"><strong id="diffusion-quiz-title"></strong><span id="diffusion-quiz-text"></span></p>
</section>`;

const $ = id => document.getElementById(id);
let language = 'es';
let calculatedDiffusivity = null;
const SECONDS_PER_HOUR = 3600;
const format = (value, digits = 3) => Number(value).toLocaleString(language === 'fr' ? 'fr-FR' : language === 'es' ? 'es-ES' : 'en-US', { maximumFractionDigits: digits, minimumFractionDigits: 0 });
const scientific = value => Number(value).toExponential(3).replace('.', language === 'fr' || language === 'es' ? ',' : '.');
const value = id => Number($(id).value);
const setText = (id, text) => { $(id).textContent = text; };

function renderFlux() {
  const copy = COPY[language];
  try {
    const result = fickFirstLawFlux({
      diffusivityM2S: value('diffusion-flux-d'),
      leftConcentrationMolM3: value('diffusion-left'),
      rightConcentrationMolM3: value('diffusion-right'),
      thicknessM: value('diffusion-thickness') / 1000
    });
    setText('diffusion-flux', scientific(result.fluxMolM2S));
    setText('diffusion-gradient', scientific(result.concentrationGradientMolM4));
    setText('diffusion-direction', result.direction === '+x' ? copy.positiveX : result.direction === '−x' ? copy.negativeX : copy.noFlux);
    setText('diffusion-flux-status', result.fluxMolM2S === 0 ? copy.noFlux : result.direction === '+x' ? copy.positiveX : copy.negativeX);
    $('diffusion-flux-status').dataset.state = 'valid';
  } catch {
    ['diffusion-flux','diffusion-gradient','diffusion-direction'].forEach(id => setText(id, '—'));
    setText('diffusion-flux-status', copy.invalidFlux);
    $('diffusion-flux-status').dataset.state = 'error';
  }
}

function renderArrhenius() {
  const copy = COPY[language];
  try {
    const result = arrheniusDiffusivity({
      preExponentialM2S: value('diffusion-d0'),
      activationEnergyKJMol: value('diffusion-activation'),
      temperatureC: value('diffusion-temperature')
    });
    calculatedDiffusivity = result.diffusivityM2S;
    setText('diffusion-calculated-d', scientific(result.diffusivityM2S));
    setText('diffusion-exponent', format(result.exponent, 4));
    setText('diffusion-arrhenius-status', '');
    $('diffusion-arrhenius-status').dataset.state = 'valid';
  } catch {
    calculatedDiffusivity = null;
    setText('diffusion-calculated-d', '—');
    setText('diffusion-exponent', '—');
    setText('diffusion-arrhenius-status', copy.invalidArrhenius);
    $('diffusion-arrhenius-status').dataset.state = 'error';
  }
}

function renderProfileChart(profile, initial, surface, target, depth, maxDepth, copy) {
  const width = 780, height = 330, left = 78, right = 24, top = 22, bottom = 58;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const low = Math.max(0, Math.min(initial, surface) - Math.abs(surface - initial) * 0.12);
  const high = Math.max(initial, surface) + Math.abs(surface - initial) * 0.12;
  const x = mm => left + mm / maxDepth * plotWidth;
  const y = concentration => top + plotHeight - (concentration - low) / (high - low || 1) * plotHeight;
  const path = profile.map((point, index) => `${index ? 'L' : 'M'}${x(point.depthMm).toFixed(2)},${y(point.concentration).toFixed(2)}`).join(' ');
  const grid = Array.from({ length: 5 }, (_, index) => {
    const ratio = index / 4, gx = left + ratio * plotWidth, gy = top + ratio * plotHeight;
    return `<line class="diffusion-gridline" x1="${gx}" y1="${top}" x2="${gx}" y2="${top + plotHeight}"/><line class="diffusion-gridline" x1="${left}" y1="${gy}" x2="${left + plotWidth}" y2="${gy}"/><text class="diffusion-tick" x="${gx}" y="${top + plotHeight + 20}" text-anchor="middle">${format(maxDepth * ratio, 2)}</text><text class="diffusion-tick" x="${left - 10}" y="${gy + 4}" text-anchor="end">${format(high - (high - low) * ratio, 2)}</text>`;
  }).join('');
  const marker = depth <= maxDepth ? `<line class="diffusion-target-line" x1="${x(depth)}" y1="${top}" x2="${x(depth)}" y2="${top + plotHeight}"/><circle class="diffusion-target-point" cx="${x(depth)}" cy="${y(target)}" r="6"/>` : '';
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${copy.chartTitle}"><title>${copy.chartTitle}</title>${grid}<line class="diffusion-reference" x1="${left}" y1="${y(surface)}" x2="${left + plotWidth}" y2="${y(surface)}"/><line class="diffusion-reference" x1="${left}" y1="${y(initial)}" x2="${left + plotWidth}" y2="${y(initial)}"/><line class="diffusion-reference diffusion-target-reference" x1="${left}" y1="${y(target)}" x2="${left + plotWidth}" y2="${y(target)}"/><path class="diffusion-profile-line" d="${path}"/>${marker}<text class="diffusion-target-label" x="${left + plotWidth - 8}" y="${Math.max(top + 12, y(target) - 7)}" text-anchor="end">${copy.chartTarget} · ${format(target, 2)}</text><line class="diffusion-axis" x1="${left}" y1="${top + plotHeight}" x2="${left + plotWidth}" y2="${top + plotHeight}"/><line class="diffusion-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top + plotHeight}"/><text class="diffusion-axis-label" x="${left + plotWidth / 2}" y="${height - 10}" text-anchor="middle">${copy.xAxis}</text><text class="diffusion-axis-label" transform="translate(18 ${top + plotHeight / 2}) rotate(-90)" text-anchor="middle">${copy.yAxis}</text><text class="diffusion-legend" x="${left + 8}" y="${top + 14}">${copy.chartSurface} · ${format(surface, 2)}</text><text class="diffusion-legend" x="${left + 8}" y="${top + plotHeight - 8}">${copy.chartInitial} · ${format(initial, 2)}</text></svg>`;
}

function renderProfile() {
  const copy = COPY[language];
  try {
    const diffusivityM2S = value('diffusion-profile-d');
    const timeS = value('diffusion-time') * SECONDS_PER_HOUR;
    const initial = value('diffusion-initial');
    const surface = value('diffusion-surface');
    const target = value('diffusion-target');
    const maxDepth = value('diffusion-max-depth');
    const profile = buildDiffusionProfile({ initialConcentration: initial, surfaceConcentration: surface, diffusivityM2S, timeS, maxDepthMm: maxDepth, points: 121 });
    const depth = carburizingDepthMm({ initialConcentration: initial, surfaceConcentration: surface, targetConcentration: target, diffusivityM2S, timeS });
    const characteristic = characteristicDiffusionDistanceMm(diffusivityM2S, timeS);
    setText('diffusion-target-depth', format(depth, 3));
    setText('diffusion-characteristic', format(characteristic, 3));
    setText('diffusion-profile-dynamic', scientific(diffusivityM2S));
    setText('diffusion-chart-time', `${format(value('diffusion-time'), 2)} h`);
    $('diffusion-profile-chart').setAttribute('aria-label', copy.chartTitle);
    $('diffusion-profile-chart').innerHTML = renderProfileChart(profile, initial, surface, target, depth, maxDepth, copy);
    setText('diffusion-profile-status', depth > maxDepth ? `${copy.profileStatus} (${format(depth, 3)} mm > ${format(maxDepth, 2)} mm)` : copy.profileStatus);
    $('diffusion-profile-status').dataset.state = 'valid';
  } catch {
    ['diffusion-target-depth','diffusion-characteristic','diffusion-profile-dynamic'].forEach(id => setText(id, '—'));
    $('diffusion-profile-chart').innerHTML = '';
    setText('diffusion-profile-status', copy.invalidProfile);
    $('diffusion-profile-status').dataset.state = 'error';
  }
}

function setLanguage() {
  language = COPY[$('language')?.value] ? $('language').value : 'es';
  const copy = COPY[language];
  const labels = {
    'diffusion-eyebrow':'eyebrow','diffusion-title':'title','diffusion-intro':'intro',
    'diffusion-law1':'law1','diffusion-law1-intro':'law1Intro','diffusion-flux-d-label':'diffusivity',
    'diffusion-left-label':'left','diffusion-right-label':'right','diffusion-thickness-label':'thickness',
    'diffusion-flux-label':'flux','diffusion-gradient-label':'gradient','diffusion-direction-label':'direction',
    'diffusion-law2':'law2','diffusion-law2-intro':'law2Intro','diffusion-d0-label':'d0',
    'diffusion-activation-label':'activation','diffusion-temperature-label':'temperature',
    'diffusion-calculated-d-label':'calculatedD','diffusion-exponent-label':'exponent','diffusion-use-arrhenius':'useD',
    'diffusion-profile-title':'profileTitle','diffusion-profile-intro':'profileIntro','diffusion-profile-d-label':'profileD',
    'diffusion-time-label':'time','diffusion-initial-label':'initial','diffusion-surface-label':'surface',
    'diffusion-target-label':'target','diffusion-max-depth-label':'maxDepth','diffusion-target-depth-label':'targetDepth',
    'diffusion-characteristic-label':'characteristic','diffusion-chart-title':'chartTitle',
    'diffusion-mechanism-eyebrow':'mechanismEyebrow','diffusion-mechanism-title':'mechanismTitle','diffusion-vacancy-title':'vacancyTitle','diffusion-vacancy-text':'vacancyText',
    'diffusion-interstitial-title':'interstitialTitle','diffusion-interstitial-text':'interstitialText',
    'diffusion-limits-title':'limitsTitle','diffusion-limits':'limits','diffusion-sources-label':'sources',
    'diffusion-guide-link':'guide','diffusion-sample-note':'sampleNote','diffusion-quiz-title':'quizTitle','diffusion-quiz-text':'quizText'
  };
  for (const [id, key] of Object.entries(labels)) setText(id, copy[key]);
  renderFlux();
  renderArrhenius();
  renderProfile();
}

const anchor = document.getElementById('fracture-panel');
if (anchor && !document.getElementById('diffusion-panel')) anchor.insertAdjacentHTML('afterend', panel);
if (document.getElementById('diffusion-panel')) {
  ['diffusion-flux-d','diffusion-left','diffusion-right','diffusion-thickness'].forEach(id => $(id).addEventListener('input', renderFlux));
  ['diffusion-d0','diffusion-activation','diffusion-temperature'].forEach(id => $(id).addEventListener('input', renderArrhenius));
  ['diffusion-profile-d','diffusion-time','diffusion-initial','diffusion-surface','diffusion-target','diffusion-max-depth'].forEach(id => $(id).addEventListener('input', renderProfile));
  $('diffusion-use-arrhenius').addEventListener('click', () => {
    if (calculatedDiffusivity) {
      $('diffusion-profile-d').value = calculatedDiffusivity.toExponential(7);
      renderProfile();
    }
  });
  $('language').addEventListener('change', setLanguage);
  setLanguage();
}
