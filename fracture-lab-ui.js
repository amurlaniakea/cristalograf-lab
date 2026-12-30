/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
import {
  buildCharpyTransitionCurve,
  charpyTransitionEnergy,
  criticalCrackLengthMm,
  modeIStressIntensityFactor,
  simulateParisGrowth
} from './fracture.js';

const COPY = {
  es: {
    eyebrow:'ANÁLISIS DE FALLOS · MÓDULO 12',title:'Fractografía, fatiga y mecánica de la fractura',
    intro:'Conecta la apariencia de una superficie de rotura con la propagación de grietas y la respuesta al impacto. Los dibujos y curvas son modelos docentes, no micrografías ni datos certificados.',
    morphologyEyebrow:'MORFOLOGÍA',fatigueEyebrow:'PROPAGACIÓN DE GRIETAS',charpyEyebrow:'ENSAYO DE IMPACTO',morphologyImageLabel:'Esquema vectorial abstracto de una superficie de fractura',morphologyTitle:'1 · Lectura fractográfica',morphologyIntro:'Selecciona una morfología para explorar sus rasgos típicos. Los esquemas son patrones vectoriales abstractos, no imágenes SEM.',modeLabel:'Morfología',
    modeNames:{ductile:'Fractura dúctil · hoyuelos',cleavage:'Clivaje transgranular',intergranular:'Fractura intergranular',fatigue:'Superficie de fatiga'},
    modeText:{
      ductile:'Los hoyuelos se asocian a nucleación, crecimiento y coalescencia de microcavidades, a menudo alrededor de partículas o inclusiones. La deformación plástica suele dejar labios de cizalla y reducción de sección.',
      cleavage:'El clivaje avanza a través de los granos siguiendo planos cristalográficos preferentes. Las facetas y escalones de clivaje son rasgos de fractura frágil transgranular; no equivalen a una única causa metalúrgica.',
      intergranular:'La grieta sigue las fronteras entre granos y deja facetas que delinean la estructura granular. Es una descripción del camino de fractura, no un diagnóstico único: la causa requiere contexto microestructural y ambiental.',
      fatigue:'La propagación cíclica puede dejar bandas macroscópicas de avance y, en ciertas condiciones y escalas, estrías microscópicas. Las bandas de playa no representan necesariamente un ciclo cada una y las estrías no siempre son visibles.'
    },
    fatigueTitle:'2 · Fatiga: ley de Paris y tamaño de grieta',fatigueIntro:'Estima ciclos para que una grieta pase de a₀ a a₁ con amplitud constante, geometría simplificada y la ley de Paris en el régimen estable intermedio.',
    a0:'Grieta inicial a₀ (mm)',af:'Grieta final elegida a₁ (mm)',deltaSigma:'Rango de tensión Δσ (MPa)',sigmaMax:'Tensión máxima σmax (MPa)',geometry:'Factor geométrico Y',kic:'Tenacidad KIC (MPa√m)',coefficient:'Escala de C (× 10⁻¹¹)',exponent:'Exponente de Paris m',
    coefficientHint:'C real = valor × 10⁻¹¹ m/ciclo/(MPa√m)ᵐ',parisEq:'da/dN = C (ΔK)ᵐ',deltaKEq:'ΔK = Y Δσ √(πa)',
    cycles:'Ciclos estimados hasta a₁',cyclesUnit:'ciclos',rateUnit:'μm/ciclo',dkStart:'ΔK inicial',dkEnd:'ΔK final',rateStart:'Velocidad inicial',kmax:'Kmax en a₁',critical:'Tamaño crítico simple aᶜ',
    parisChart:'Crecimiento de grieta estimado',cycleAxis:'Ciclos N',crackAxis:'Longitud de grieta a (mm)',
    parisStable:'En el punto final elegido, Kmax permanece por debajo del KIC introducido. La estimación sigue siendo una idealización del régimen de Paris.',
    parisWarning:'El Kmax calculado alcanza o supera el KIC introducido. La longitud final elegida rebasa el criterio LEFM simplificado: no interpretes los ciclos como una vida segura hasta rotura.',
    parisInputWarning:'La grieta inicial ya alcanza o supera el tamaño crítico LEFM estimado. Revisa los parámetros: el estado inicial no representa un crecimiento estable válido.',
    invalidParis:'Revisa los datos: a₁ debe ser mayor que a₀ y los parámetros mecánicos deben ser positivos y finitos.',
    charpyTitle:'3 · Impacto Charpy y transición dúctil-frágil',charpyIntro:'Modifica la temperatura y el punto medio para observar una curva logística idealizada de energía absorbida. No representa una serie experimental.',
    temp:'Temperatura de ensayo (°C)',midpoint:'Punto medio T₅₀ (°C)',lowerShelf:'Plataforma inferior (J)',upperShelf:'Plataforma superior (J)',energy:'Energía absorbida estimada',
    charpyChart:'Curva conceptual energía–temperatura',tempAxis:'Temperatura (°C)',energyAxis:'Energía absorbida (J)',
    t50Note:'T₅₀ es el punto medio matemático entre las dos plataformas elegidas. No es una definición universal de temperatura de transición dúctil-frágil (DBTT).',
    invalidCharpy:'Revisa la curva: la plataforma superior debe ser mayor que la inferior; las energías no pueden ser negativas.',
    limitsTitle:'Alcance y límites científicos',
    limits:'Los patrones fractográficos no son micrografías y la morfología por sí sola no determina la causa del fallo. El modelo Paris usa ΔK = Y Δσ √(πa), con Y constante, carga de amplitud constante y C en unidades compatibles; integra numéricamente solo el régimen II. No incorpora iniciación de grieta, umbral ΔKth, cierre, relación de carga R, secuencias variables, tensiones residuales, evolución de Y ni la región III de inestabilidad. KIC solo es comparable si se ha determinado bajo condiciones de validez de deformación plana y geometría aplicables. La curva Charpy logística es ilustrativa: no simula un péndulo, una probeta normalizada ni una temperatura DBTT medida. Charpy no proporciona KIC.',
    guide:'Guía científica de fractografía y fractura',sources:'Normas y fuentes',
    ductileShort:'Hoyuelos · microcavidades',cleavageShort:'Facetas · clivaje',intergranularShort:'Fronteras de grano',fatigueShort:'Bandas · estrías'
  },
  en: {
    eyebrow:'FAILURE ANALYSIS · MODULE 12',title:'Fractography, fatigue and fracture mechanics',
    intro:'Connect fracture-surface appearance with crack propagation and impact response. Drawings and curves are teaching models, not SEM micrographs or certified data.',
    morphologyEyebrow:'MORPHOLOGY',fatigueEyebrow:'CRACK PROPAGATION',charpyEyebrow:'IMPACT TESTING',morphologyImageLabel:'Abstract vector diagram of a fracture surface',morphologyTitle:'1 · Fractographic reading',morphologyIntro:'Select a morphology to explore typical features. The diagrams are abstract vector patterns, not SEM images.',modeLabel:'Morphology',
    modeNames:{ductile:'Ductile fracture · dimples',cleavage:'Transgranular cleavage',intergranular:'Intergranular fracture',fatigue:'Fatigue fracture surface'},
    modeText:{
      ductile:'Dimples are associated with nucleation, growth and coalescence of microvoids, often around particles or inclusions. Plastic deformation may leave shear lips and section reduction.',
      cleavage:'Cleavage advances through grains along preferred crystallographic planes. Cleavage facets and steps are features of brittle transgranular fracture; they do not identify a unique metallurgical cause.',
      intergranular:'The crack follows grain boundaries and leaves facets that outline the grain structure. This describes the fracture path, not a unique diagnosis: the cause requires microstructural and environmental context.',
      fatigue:'Cyclic propagation may leave macroscopic advance bands and, under some conditions and at suitable scales, microscopic striations. Beach marks do not necessarily represent one cycle each, and striations are not always visible.'
    },
    fatigueTitle:'2 · Fatigue: Paris law and crack size',fatigueIntro:'Estimate cycles for a crack to grow from a₀ to a₁ under constant-amplitude loading, simplified geometry and the Paris law in the intermediate steady-growth regime.',
    a0:'Initial crack a₀ (mm)',af:'Chosen final crack a₁ (mm)',deltaSigma:'Stress range Δσ (MPa)',sigmaMax:'Maximum stress σmax (MPa)',geometry:'Geometry factor Y',kic:'Toughness KIC (MPa√m)',coefficient:'C scale (× 10⁻¹¹)',exponent:'Paris exponent m',
    coefficientHint:'Actual C = value × 10⁻¹¹ m/cycle/(MPa√m)ᵐ',parisEq:'da/dN = C (ΔK)ᵐ',deltaKEq:'ΔK = Y Δσ √(πa)',
    cycles:'Estimated cycles to a₁',cyclesUnit:'cycles',rateUnit:'μm/cycle',dkStart:'Initial ΔK',dkEnd:'Final ΔK',rateStart:'Initial rate',kmax:'Kmax at a₁',critical:'Simplified critical size aᶜ',
    parisChart:'Estimated crack growth',cycleAxis:'Cycles N',crackAxis:'Crack length a (mm)',
    parisStable:'At the selected final point, Kmax remains below the entered KIC. The estimate is still an idealization of the Paris regime.',
    parisWarning:'The calculated Kmax reaches or exceeds the entered KIC. The chosen final length exceeds the simplified LEFM criterion: do not interpret the cycle estimate as a safe life to fracture.',
    parisInputWarning:'The initial crack already reaches or exceeds the estimated LEFM critical size. Review the inputs: the initial state is not a valid stable-growth case.',
    invalidParis:'Check the inputs: a₁ must exceed a₀ and all mechanical parameters must be finite and positive.',
    charpyTitle:'3 · Charpy impact and the ductile-to-brittle transition',charpyIntro:'Change temperature and the midpoint to explore an idealized logistic absorbed-energy curve. It is not an experimental dataset.',
    temp:'Test temperature (°C)',midpoint:'Midpoint T₅₀ (°C)',lowerShelf:'Lower shelf (J)',upperShelf:'Upper shelf (J)',energy:'Estimated absorbed energy',
    charpyChart:'Conceptual energy–temperature curve',tempAxis:'Temperature (°C)',energyAxis:'Absorbed energy (J)',
    t50Note:'T₅₀ is the mathematical midpoint between the two selected shelves. It is not a universal definition of the ductile-to-brittle transition temperature (DBTT).',
    invalidCharpy:'Check the curve: the upper shelf must exceed the lower shelf; energies cannot be negative.',
    limitsTitle:'Scientific scope and limitations',
    limits:'The fractographic patterns are not micrographs, and morphology alone does not determine failure cause. The Paris model uses ΔK = Y Δσ √(πa), constant Y, constant-amplitude loading and compatible units for C; it numerically integrates region II only. It excludes crack initiation, threshold ΔKth, closure, load ratio R, variable-amplitude sequences, residual stresses, changing Y and region III instability. KIC is comparable only when established under applicable plane-strain validity and geometry conditions. The logistic Charpy curve is illustrative: it does not simulate a pendulum, a standardized specimen or a measured DBTT. Charpy does not provide KIC.',
    guide:'Fractography and fracture scientific guide',sources:'Standards and sources',
    ductileShort:'Dimples · microvoids',cleavageShort:'Facets · cleavage',intergranularShort:'Grain boundaries',fatigueShort:'Bands · striations'
  },
  fr: {
    eyebrow:'ANALYSE DES RUPTURES · MODULE 12',title:'Fractographie, fatigue et mécanique de la rupture',
    intro:'Reliez l’aspect des surfaces rompues à la propagation des fissures et à la réponse au choc. Les dessins et courbes sont pédagogiques, et non des micrographies MEB ou des données certifiées.',
    morphologyEyebrow:'MORPHOLOGIE',fatigueEyebrow:'PROPAGATION DES FISSURES',charpyEyebrow:'ESSAI DE CHOC',morphologyImageLabel:'Schéma vectoriel abstrait d’une surface de rupture',morphologyTitle:'1 · Lecture fractographique',morphologyIntro:'Choisissez une morphologie pour explorer ses caractéristiques typiques. Les schémas sont des motifs vectoriels abstraits, et non des images MEB.',modeLabel:'Morphologie',
    modeNames:{ductile:'Rupture ductile · cupules',cleavage:'Clivage transgranulaire',intergranular:'Rupture intergranulaire',fatigue:'Surface de fatigue'},
    modeText:{
      ductile:'Les cupules sont associées à la nucléation, à la croissance et à la coalescence de microcavités, souvent autour de particules ou d’inclusions. La déformation plastique peut laisser des lèvres de cisaillement et une réduction de section.',
      cleavage:'Le clivage progresse à travers les grains suivant des plans cristallographiques privilégiés. Les facettes et marches de clivage caractérisent une rupture fragile transgranulaire ; elles ne désignent pas une cause métallurgique unique.',
      intergranular:'La fissure suit les joints de grains et laisse des facettes qui dessinent la structure granulaire. Cela décrit le trajet de rupture, pas un diagnostic unique : la cause exige un contexte microstructural et environnemental.',
      fatigue:'La propagation cyclique peut laisser des lignes macroscopiques d’avancement et, dans certaines conditions et à une échelle adaptée, des stries microscopiques. Les lignes d’arrêt ne représentent pas nécessairement un cycle chacune, et les stries ne sont pas toujours visibles.'
    },
    fatigueTitle:'2 · Fatigue : loi de Paris et taille de fissure',fatigueIntro:'Estimez le nombre de cycles pour qu’une fissure passe de a₀ à a₁ sous chargement d’amplitude constante, géométrie simplifiée et loi de Paris dans le régime intermédiaire stable.',
    a0:'Fissure initiale a₀ (mm)',af:'Fissure finale choisie a₁ (mm)',deltaSigma:'Étendue de contrainte Δσ (MPa)',sigmaMax:'Contrainte maximale σmax (MPa)',geometry:'Facteur géométrique Y',kic:'Ténacité KIC (MPa√m)',coefficient:'Échelle de C (× 10⁻¹¹)',exponent:'Exposant de Paris m',
    coefficientHint:'C réel = valeur × 10⁻¹¹ m/cycle/(MPa√m)ᵐ',parisEq:'da/dN = C (ΔK)ᵐ',deltaKEq:'ΔK = Y Δσ √(πa)',
    cycles:'Cycles estimés jusqu’à a₁',cyclesUnit:'cycles',rateUnit:'μm/cycle',dkStart:'ΔK initial',dkEnd:'ΔK final',rateStart:'Vitesse initiale',kmax:'Kmax à a₁',critical:'Taille critique simplifiée aᶜ',
    parisChart:'Propagation de fissure estimée',cycleAxis:'Cycles N',crackAxis:'Longueur de fissure a (mm)',
    parisStable:'Au point final choisi, Kmax reste inférieur au KIC saisi. L’estimation reste une idéalisation du régime de Paris.',
    parisWarning:'Le Kmax calculé atteint ou dépasse le KIC saisi. La longueur finale choisie dépasse le critère simplifié de mécanique linéaire de la rupture : n’interprétez pas les cycles comme une durée de vie sûre avant rupture.',
    parisInputWarning:'La fissure initiale atteint ou dépasse déjà la taille critique estimée par la mécanique linéaire de la rupture. Vérifiez les paramètres : l’état initial ne correspond pas à une croissance stable valide.',
    invalidParis:'Vérifiez les données : a₁ doit être supérieur à a₀ et les paramètres mécaniques doivent être finis et positifs.',
    charpyTitle:'3 · Impact Charpy et transition ductile-fragile',charpyIntro:'Modifiez la température et le point médian pour explorer une courbe logistique idéalisée de l’énergie absorbée. Elle ne représente pas une série expérimentale.',
    temp:'Température d’essai (°C)',midpoint:'Point médian T₅₀ (°C)',lowerShelf:'Palier inférieur (J)',upperShelf:'Palier supérieur (J)',energy:'Énergie absorbée estimée',
    charpyChart:'Courbe conceptuelle énergie–température',tempAxis:'Température (°C)',energyAxis:'Énergie absorbée (J)',
    t50Note:'T₅₀ est le milieu mathématique entre les deux paliers choisis. Ce n’est pas une définition universelle de la température de transition ductile-fragile (DBTT).',
    invalidCharpy:'Vérifiez la courbe : le palier supérieur doit dépasser le palier inférieur ; les énergies ne peuvent pas être négatives.',
    limitsTitle:'Portée et limites scientifiques',
    limits:'Les motifs fractographiques ne sont pas des micrographies et la morphologie seule ne détermine pas la cause de la défaillance. Le modèle de Paris utilise ΔK = Y Δσ √(πa), Y constant, chargement d’amplitude constante et unités compatibles pour C ; il intègre numériquement le seul domaine II. Il exclut l’amorçage, le seuil ΔKth, la fermeture, le rapport de charge R, les séquences d’amplitude variable, les contraintes résiduelles, l’évolution de Y et l’instabilité du domaine III. KIC n’est comparable que s’il a été établi selon les conditions de validité en déformation plane et la géométrie applicables. La courbe Charpy logistique est illustrative : elle ne simule ni pendule, ni éprouvette normalisée, ni DBTT mesurée. Charpy ne fournit pas KIC.',
    guide:'Guide scientifique de fractographie et rupture',sources:'Normes et sources',
    ductileShort:'Cupules · microcavités',cleavageShort:'Facettes · clivage',intergranularShort:'Joints de grains',fatigueShort:'Lignes · stries'
  }
};

const panel = `
<section id="fracture-panel" class="panel fracture-panel" aria-live="polite">
  <div class="panel-heading compact"><div><span class="eyebrow" id="fracture-eyebrow">ANÁLISIS DE FALLOS · MÓDULO 12</span><h2 id="fracture-title">Fractografía, fatiga y mecánica de la fractura</h2></div><span class="learning-code">FRACTURE</span></div>
  <p id="fracture-intro" class="learning-intro"></p>
  <section class="fracture-subpanel">
    <div class="panel-heading compact"><div><span class="eyebrow" id="fracture-morphology-eyebrow">MORFOLOGÍA</span><h3 id="fracture-morphology-title">1 · Lectura fractográfica</h3></div></div>
    <p id="fracture-morphology-intro" class="fracture-copy"></p>
    <label class="fracture-field fracture-mode-field"><span id="fracture-mode-label">Morfología</span><select id="fracture-mode" class="full-select"><option value="ductile">Fractura dúctil · hoyuelos</option><option value="cleavage">Clivaje transgranular</option><option value="intergranular">Fractura intergranular</option><option value="fatigue">Superficie de fatiga</option></select></label>
    <div id="fracture-micrograph" class="fracture-visual"></div>
    <p id="fracture-mode-description" class="fracture-note"></p>
  </section>
  <section class="fracture-subpanel">
    <div class="panel-heading compact"><div><span class="eyebrow" id="fracture-fatigue-eyebrow">PROPAGACIÓN DE GRIETAS</span><h3 id="fracture-fatigue-title">2 · Fatiga: ley de Paris y tamaño de grieta</h3></div><span class="fracture-equation">da/dN = C (ΔK)ᵐ</span></div>
    <p id="fracture-fatigue-intro" class="fracture-copy"></p>
    <div class="fracture-controls">
      <label class="fracture-field"><span id="fracture-a0-label">Grieta inicial a₀ (mm)</span><input id="fracture-a0" type="number" min="0.01" max="100" step="0.01" value="0.5"></label>
      <label class="fracture-field"><span id="fracture-af-label">Grieta final elegida a₁ (mm)</span><input id="fracture-af" type="number" min="0.02" max="100" step="0.01" value="5"></label>
      <label class="fracture-field"><span id="fracture-delta-sigma-label">Rango de tensión Δσ (MPa)</span><input id="fracture-delta-sigma" type="number" min="0.1" max="2000" step="1" value="100"></label>
      <label class="fracture-field"><span id="fracture-sigma-max-label">Tensión máxima σmax (MPa)</span><input id="fracture-sigma-max" type="number" min="0.1" max="4000" step="1" value="150"></label>
      <label class="fracture-field"><span id="fracture-y-label">Factor geométrico Y</span><input id="fracture-y" type="number" min="0.1" max="10" step="0.01" value="1.12"></label>
      <label class="fracture-field"><span id="fracture-kic-label">Tenacidad KIC (MPa√m)</span><input id="fracture-kic" type="number" min="1" max="300" step="1" value="50"></label>
      <label class="fracture-field"><span id="fracture-c-label">Escala de C (× 10⁻¹¹)</span><input id="fracture-c" type="number" min="0.01" max="100" step="0.01" value="1"><small id="fracture-c-hint">C real = valor × 10⁻¹¹ m/ciclo/(MPa√m)ᵐ</small></label>
      <label class="fracture-field"><span id="fracture-m-label">Exponente de Paris m</span><input id="fracture-m" type="number" min="1" max="6" step="0.1" value="3"></label>
    </div>
    <div class="fracture-equations"><span id="fracture-paris-equation">da/dN = C (ΔK)ᵐ</span><span id="fracture-dk-equation">ΔK = Y Δσ √(πa)</span></div>
    <div class="fracture-metrics">
      <div><span id="fracture-cycles-label">Ciclos estimados hasta a₁</span><strong id="fracture-paris-n">—</strong></div>
      <div><span id="fracture-dk-start-label">ΔK inicial</span><strong id="fracture-dk-start">—</strong></div>
      <div><span id="fracture-dk-end-label">ΔK final</span><strong id="fracture-dk-end">—</strong></div>
      <div><span id="fracture-rate-start-label">Velocidad inicial</span><strong id="fracture-rate-start">—</strong></div>
      <div><span id="fracture-kmax-label">Kmax en a₁</span><strong id="fracture-kmax">—</strong></div>
      <div><span id="fracture-critical-label">Tamaño crítico simple aᶜ</span><strong id="fracture-critical">—</strong></div>
    </div>
    <div class="fracture-chart-wrap"><div class="fracture-chart-head"><strong id="fracture-paris-chart-title">Crecimiento de grieta estimado</strong><span>ΔK · Paris</span></div><div id="fracture-paris-chart" class="fracture-chart"></div></div>
    <p id="fracture-paris-status" class="fracture-status" role="status" aria-live="polite"></p>
  </section>
  <section class="fracture-subpanel">
    <div class="panel-heading compact"><div><span class="eyebrow" id="fracture-charpy-eyebrow">ENSAYO DE IMPACTO</span><h3 id="fracture-charpy-title">3 · Impacto Charpy y transición dúctil-frágil</h3></div><span class="fracture-equation">E(T)</span></div>
    <p id="fracture-charpy-intro" class="fracture-copy"></p>
    <div class="fracture-controls fracture-charpy-controls">
      <label class="fracture-field"><span id="fracture-temp-label">Temperatura de ensayo (°C)</span><input id="fracture-temp" type="range" min="-100" max="150" step="1" value="20"><output id="fracture-temp-value">20 °C</output></label>
      <label class="fracture-field"><span id="fracture-midpoint-label">Punto medio T₅₀ (°C)</span><input id="fracture-midpoint" type="number" min="-100" max="150" step="1" value="0"></label>
      <label class="fracture-field"><span id="fracture-lower-label">Plataforma inferior (J)</span><input id="fracture-lower" type="number" min="0" max="500" step="1" value="20"></label>
      <label class="fracture-field"><span id="fracture-upper-label">Plataforma superior (J)</span><input id="fracture-upper" type="number" min="1" max="1000" step="1" value="120"></label>
    </div>
    <div class="fracture-charpy-readout"><span id="fracture-energy-label">Energía absorbida estimada</span><strong id="fracture-energy">—</strong></div>
    <div class="fracture-chart-wrap"><div class="fracture-chart-head"><strong id="fracture-charpy-chart-title">Curva conceptual energía–temperatura</strong><span>Charpy V</span></div><div id="fracture-charpy-chart" class="fracture-chart"></div></div>
    <p id="fracture-t50-note" class="fracture-note"></p>
    <p id="fracture-charpy-status" class="fracture-status" role="status" aria-live="polite"></p>
  </section>
  <div class="fracture-limits"><strong id="fracture-limits-title">Alcance y límites científicos</strong><p id="fracture-limits"></p></div>
  <div class="fracture-sources"><span id="fracture-sources-label">Normas y fuentes</span><a id="fracture-guide" href="docs/fracture-guide.md">Guía científica</a><a href="https://store.astm.org/standards/e647" target="_blank" rel="noreferrer">ASTM E647-24</a><a href="https://store.astm.org/e0399-24.html" target="_blank" rel="noreferrer">ASTM E399-24</a><a href="https://store.astm.org/standards/e23" target="_blank" rel="noreferrer">ASTM E23-25</a><a href="https://www.twi-global.com/technical-knowledge/job-knowledge/mechanical-testing-notched-bar-or-impact-testing-071" target="_blank" rel="noreferrer">TWI · Charpy</a></div>
</section>`;

const $ = id => document.getElementById(id);
let language = 'es';
const t = () => COPY[language];
const setText = (id, value) => { const node = $(id); if (node) node.textContent = value; };
const number = id => Number($(id).value);
const fmt = (value, digits = 2) => Number(value).toLocaleString(language === 'fr' ? 'fr-FR' : language === 'es' ? 'es-ES' : 'en-US', {
  minimumFractionDigits: digits, maximumFractionDigits: digits
});
const compact = value => Number(value).toLocaleString(language === 'fr' ? 'fr-FR' : language === 'es' ? 'es-ES' : 'en-US', { maximumFractionDigits: 0 });

function renderFractography(mode, copy) {
  const shapes = {
    ductile: `<g class="fracture-dimples">${[
      [85,65,21],[150,54,15],[225,74,25],[308,52,17],[385,71,22],[470,51,16],[555,75,25],[648,53,18],
      [115,145,17],[195,154,24],[285,139,15],[365,160,25],[455,143,18],[540,155,22],[630,145,15],
      [75,221,14],[165,225,19],[260,214,21],[350,226,14],[445,216,23],[535,225,16],[635,219,21]
    ].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/><ellipse cx="${x-4}" cy="${y-5}" rx="${r*.46}" ry="${r*.22}"/>`).join('')}</g>`,
    cleavage: `<g class="fracture-facets">${[
      '25,25 170,30 126,123','170,30 320,20 294,112 126,123','320,20 470,33 448,130 294,112','470,33 645,20 680,118 448,130',
      '126,123 294,112 270,250 95,250','294,112 448,130 470,250 270,250','448,130 680,118 680,250 470,250'
    ].map(points=>`<polygon points="${points}"/>`).join('')}</g><g class="fracture-rivers"><path d="M126 123 L210 77 L294 112 M448 130 L520 74 L645 20 M294 112 L348 174 L270 250"/></g>`,
    intergranular: `<g class="fracture-grains">${Array.from({length:4},(_,row)=>Array.from({length:6},(_,col)=>{
      const x=col*118+(row%2)*58-8, y=row*77+16;
      return `<polygon points="${x+24},${y} ${x+87},${y+4} ${x+111},${y+39} ${x+78},${y+70} ${x+16},${y+62} ${x},${y+28}"/>`;
    }).join('')).join('')}</g>`,
    fatigue: `<g class="fracture-beach"><path d="M85 225 C100 175 190 120 300 114 C440 106 545 157 625 225"/><path d="M85 225 C120 185 210 141 306 139 C432 136 525 171 625 225"/><path d="M85 225 C135 200 218 163 312 163 C425 163 510 188 625 225"/><path d="M85 225 C160 211 240 186 320 187 C420 188 500 204 625 225"/><path d="M85 225 C190 219 250 207 325 207 C418 207 475 215 625 225"/></g><g class="fracture-striations">${Array.from({length:16},(_,index)=>{const x=240+index*17;return `<path d="M${x} ${48+(index%3)*7} l${22+(index%4)*4} 118"/>`;}).join('')}</g><circle class="fracture-origin" cx="85" cy="225" r="8"/>`
  };
  const title = copy.modeNames[mode] || copy.modeNames.ductile;
  return `<svg viewBox="0 0 720 270" role="img" aria-label="${copy.morphologyImageLabel}: ${title}"><title>${title}</title><desc>${copy.modeText[mode]}</desc><rect class="fracture-svg-bg" x="0" y="0" width="720" height="270" rx="12"/>${shapes[mode] || shapes.ductile}</svg>`;
}

function renderParisChart(result, copy) {
  const width = 780, height = 300, left = 72, right = 22, top = 22, bottom = 58;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maxN = Math.max(result.totalCycles, 1);
  const minA = result.initialCrackMm, maxA = result.finalCrackMm;
  const x = n => left + n / maxN * plotWidth;
  const y = a => top + plotHeight - (a - minA) / (maxA - minA) * plotHeight;
  const path = result.points.map((point,index)=>`${index?'L':'M'}${x(point.cycles).toFixed(2)},${y(point.crackLengthMm).toFixed(2)}`).join(' ');
  const grid = Array.from({length:5},(_,index)=>{
    const ratio=index/4, gx=left+ratio*plotWidth, gy=top+ratio*plotHeight;
    return `<line class="fracture-grid" x1="${gx}" y1="${top}" x2="${gx}" y2="${top+plotHeight}"/><line class="fracture-grid" x1="${left}" y1="${gy}" x2="${left+plotWidth}" y2="${gy}"/><text class="fracture-tick" x="${gx}" y="${top+plotHeight+20}" text-anchor="middle">${compact(maxN*ratio)}</text><text class="fracture-tick" x="${left-10}" y="${gy+4}" text-anchor="end">${fmt(maxA-(maxA-minA)*ratio,1)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${copy.parisChart}"><title>${copy.parisChart}</title>${grid}<path class="fracture-paris-line" d="${path}"/><circle class="fracture-paris-point" cx="${x(maxN)}" cy="${y(maxA)}" r="5"/><line class="fracture-axis" x1="${left}" y1="${top+plotHeight}" x2="${left+plotWidth}" y2="${top+plotHeight}"/><line class="fracture-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top+plotHeight}"/><text class="fracture-axis-label" x="${left+plotWidth/2}" y="${height-9}" text-anchor="middle">${copy.cycleAxis}</text><text class="fracture-axis-label" transform="translate(17 ${top+plotHeight/2}) rotate(-90)" text-anchor="middle">${copy.crackAxis}</text></svg>`;
}

function renderCharpyChart(midpointC, lowerShelfJ, upperShelfJ, transitionWidthC, temperatureC, energyJ, copy) {
  const points = buildCharpyTransitionCurve({midpointC,lowerShelfJ,upperShelfJ,transitionWidthC});
  const width = 780, height = 300, left = 72, right = 22, top = 22, bottom = 58;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maxEnergy = Math.max(upperShelfJ * 1.12, 1);
  const x = temp => left + (temp + 100) / 250 * plotWidth;
  const y = energy => top + plotHeight - energy / maxEnergy * plotHeight;
  const path = points.map((point,index)=>`${index?'L':'M'}${x(point.temperatureC).toFixed(2)},${y(point.energyJ).toFixed(2)}`).join(' ');
  const grid = Array.from({length:6},(_,index)=>{
    const ratio=index/5, gx=left+ratio*plotWidth, gy=top+plotHeight-ratio*plotHeight;
    return `<line class="fracture-grid" x1="${gx}" y1="${top}" x2="${gx}" y2="${top+plotHeight}"/><line class="fracture-grid" x1="${left}" y1="${gy}" x2="${left+plotWidth}" y2="${gy}"/><text class="fracture-tick" x="${gx}" y="${top+plotHeight+20}" text-anchor="middle">${Math.round(-100+250*ratio)}</text><text class="fracture-tick" x="${left-10}" y="${gy+4}" text-anchor="end">${fmt(maxEnergy*ratio,0)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${copy.charpyChart}"><title>${copy.charpyChart}</title>${grid}<path class="fracture-charpy-line" d="${path}"/><line class="fracture-current-line" x1="${x(temperatureC)}" y1="${top}" x2="${x(temperatureC)}" y2="${top+plotHeight}"/><circle class="fracture-charpy-point" cx="${x(temperatureC)}" cy="${y(energyJ)}" r="6"/><line class="fracture-axis" x1="${left}" y1="${top+plotHeight}" x2="${left+plotWidth}" y2="${top+plotHeight}"/><line class="fracture-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top+plotHeight}"/><text class="fracture-axis-label" x="${left+plotWidth/2}" y="${height-9}" text-anchor="middle">${copy.tempAxis}</text><text class="fracture-axis-label" transform="translate(17 ${top+plotHeight/2}) rotate(-90)" text-anchor="middle">${copy.energyAxis}</text></svg>`;
}

function renderFatigue() {
  const copy = t();
  try {
    const a0 = number('fracture-a0'), af = number('fracture-af');
    const deltaSigma = number('fracture-delta-sigma'), sigmaMax = number('fracture-sigma-max');
    const Y = number('fracture-y'), KIC = number('fracture-kic'), C = number('fracture-c') * 1e-11, m = number('fracture-m');
    const growth = simulateParisGrowth({
      initialCrackMm:a0, finalCrackMm:af, stressRangeMPa:deltaSigma,
      geometryFactor:Y, coefficient:C, exponent:m
    });
    const Kmax = modeIStressIntensityFactor(sigmaMax,af/1000,Y);
    const critical = criticalCrackLengthMm(KIC,sigmaMax,Y);
    const rateUnit = value => `${fmt(value*1e6,3)} ${copy.rateUnit}`;
    setText('fracture-paris-n',`${compact(growth.totalCycles)} ${copy.cyclesUnit}`);
    setText('fracture-dk-start',`${fmt(growth.initialDeltaK,2)} MPa√m`);
    setText('fracture-dk-end',`${fmt(growth.finalDeltaK,2)} MPa√m`);
    setText('fracture-rate-start',rateUnit(growth.initialRateMPerCycle));
    setText('fracture-kmax',`${fmt(Kmax,2)} MPa√m / ${fmt(KIC,1)}`);
    setText('fracture-critical',`${fmt(critical,2)} mm`);
    $('fracture-paris-chart').innerHTML = renderParisChart(growth,copy);
    const status = a0 >= critical ? copy.parisInputWarning : Kmax >= KIC ? copy.parisWarning : copy.parisStable;
    $('fracture-paris-status').textContent = status;
    $('fracture-paris-status').dataset.state = a0 >= critical || Kmax >= KIC ? 'warning' : 'valid';
  } catch {
    ['fracture-paris-n','fracture-dk-start','fracture-dk-end','fracture-rate-start','fracture-kmax','fracture-critical'].forEach(id=>setText(id,'—'));
    $('fracture-paris-chart').innerHTML = '';
    $('fracture-paris-status').textContent = copy.invalidParis;
    $('fracture-paris-status').dataset.state = 'error';
  }
}

function renderCharpy() {
  const copy = t();
  try {
    const temperatureC = number('fracture-temp'), midpointC = number('fracture-midpoint');
    const lowerShelfJ = number('fracture-lower'), upperShelfJ = number('fracture-upper');
    const transitionWidthC = 18;
    const energyJ = charpyTransitionEnergy({temperatureC,midpointC,lowerShelfJ,upperShelfJ,transitionWidthC});
    setText('fracture-temp-value',`${fmt(temperatureC,0)} °C`);
    setText('fracture-energy',`${fmt(energyJ,1)} J`);
    $('fracture-charpy-chart').innerHTML = renderCharpyChart(midpointC,lowerShelfJ,upperShelfJ,transitionWidthC,temperatureC,energyJ,copy);
    $('fracture-charpy-status').textContent = '';
    $('fracture-charpy-status').dataset.state = 'valid';
  } catch {
    setText('fracture-energy','—');
    $('fracture-charpy-chart').innerHTML = '';
    $('fracture-charpy-status').textContent = copy.invalidCharpy;
    $('fracture-charpy-status').dataset.state = 'error';
  }
}

function setLanguage() {
  language = COPY[$('language')?.value] ? $('language').value : 'es';
  const copy = t();
  const labels = {
    'fracture-eyebrow':'eyebrow','fracture-title':'title','fracture-intro':'intro',
    'fracture-morphology-eyebrow':'morphologyEyebrow','fracture-fatigue-eyebrow':'fatigueEyebrow','fracture-charpy-eyebrow':'charpyEyebrow',
    'fracture-morphology-title':'morphologyTitle','fracture-morphology-intro':'morphologyIntro','fracture-mode-label':'modeLabel',
    'fracture-fatigue-title':'fatigueTitle','fracture-fatigue-intro':'fatigueIntro','fracture-a0-label':'a0','fracture-af-label':'af',
    'fracture-delta-sigma-label':'deltaSigma','fracture-sigma-max-label':'sigmaMax','fracture-y-label':'geometry','fracture-kic-label':'kic',
    'fracture-c-label':'coefficient','fracture-c-hint':'coefficientHint','fracture-m-label':'exponent',
    'fracture-paris-equation':'parisEq','fracture-dk-equation':'deltaKEq','fracture-cycles-label':'cycles','fracture-dk-start-label':'dkStart',
    'fracture-dk-end-label':'dkEnd','fracture-rate-start-label':'rateStart','fracture-kmax-label':'kmax','fracture-critical-label':'critical',
    'fracture-paris-chart-title':'parisChart','fracture-charpy-title':'charpyTitle','fracture-charpy-intro':'charpyIntro',
    'fracture-temp-label':'temp','fracture-midpoint-label':'midpoint','fracture-lower-label':'lowerShelf','fracture-upper-label':'upperShelf',
    'fracture-energy-label':'energy','fracture-charpy-chart-title':'charpyChart','fracture-t50-note':'t50Note',
    'fracture-limits-title':'limitsTitle','fracture-limits':'limits','fracture-sources-label':'sources'
  };
  for(const [id,key] of Object.entries(labels)) setText(id,copy[key]);
  const mode = $('fracture-mode').value || 'ductile';
  $('fracture-mode').innerHTML = Object.entries(copy.modeNames).map(([id,label])=>`<option value="${id}">${label}</option>`).join('');
  $('fracture-mode').value = mode;
  $('fracture-guide').textContent = copy.guide;
  renderAll();
}

function renderAll() {
  const copy = t(), mode = $('fracture-mode').value || 'ductile';
  $('fracture-micrograph').innerHTML = renderFractography(mode,copy);
  $('fracture-mode-description').textContent = copy.modeText[mode];
  renderFatigue();
  renderCharpy();
}

const anchor = document.getElementById('mechanical-panel');
if(anchor && !document.getElementById('fracture-panel')) anchor.insertAdjacentHTML('afterend',panel);
if(document.getElementById('fracture-panel')) {
  ['fracture-a0','fracture-af','fracture-delta-sigma','fracture-sigma-max','fracture-y','fracture-kic','fracture-c','fracture-m',
   'fracture-temp','fracture-midpoint','fracture-lower','fracture-upper'].forEach(id=>$(id).addEventListener('input',renderAll));
  $('fracture-mode').addEventListener('change',renderAll);
  $('language')?.addEventListener('change',setLanguage);
  setLanguage();
}
