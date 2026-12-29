/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */

export const DISLOCATION_GEOMETRY = {
  edge: {burgers:[1,0,0], line:[0,0,1], angle:90},
  screw: {burgers:[0,0,1], line:[0,0,1], angle:0},
  mixed: {burgers:[1,0,0], line:[1,0,1], angle:45}
};

export const DEFORMATION_PROFILES = {
  copper: {
    structure:'fcc', plane:'{111}', planeIndices:[1,1,1], direction:'⟨110⟩',
    burgers:'a/2 ⟨110⟩', primarySystems:12, source:'https://www.doitpoms.ac.uk/tlplib/dislocations/summary.php',
    sourceDoi:'', comparison:'ductile-metal'
  },
  alphaIron: {
    structure:'bcc', plane:'{110} (also {112}, {123})', planeIndices:[1,1,0], direction:'⟨111⟩',
    burgers:'a/2 ⟨111⟩', primarySystems:12, source:'https://doi.org/10.1017/CBO9781139086233.008',
    sourceDoi:'10.1017/CBO9781139086233.008', comparison:'bcc-metal'
  },
  magnesium: {
    structure:'hcp', plane:'(0001) basal', planeIndices:[0,0,1], direction:'⟨11̄20⟩',
    burgers:'a/3 ⟨11̄20⟩', primarySystems:3, independentSystems:2,
    source:'https://doi.org/10.1016/j.msea.2021.141152', sourceDoi:'10.1016/j.msea.2021.141152', comparison:'hcp-metal'
  },
  silicon: {
    structure:'diamond-cubic', plane:null, planeIndices:null, direction:null,
    burgers:'Depends on the active full or partial dislocation', primarySystems:null,
    source:'https://doi.org/10.1103/PhysRevLett.104.235502', sourceDoi:'10.1103/PhysRevLett.104.235502', comparison:'covalent-solid'
  },
  sodiumChloride: {
    structure:'rock-salt', plane:null, planeIndices:null, direction:null,
    burgers:'Requires a slip-system model for the ionic crystal', primarySystems:null,
    source:'https://www.doitpoms.ac.uk/tlplib/dislocations/printall.php', sourceDoi:'', comparison:'ionic-solid'
  }
};

const GENERIC_BY_BRAVAIS={cF:'copper',cI:'alphaIron',hP:'magnesium'};

export const DEFORMATION_COPY = {
  es: {
    eyebrow:'MECÁNICA CRISTALINA · MÓDULO 05', heading:'Dislocaciones y deslizamiento',
    intro:'Relaciona la geometría de una dislocación con los sistemas de deslizamiento característicos del material seleccionado en «Materiales reales».',
    material:'Material de referencia', generic:'Ejemplo estructural', mode:'Tipo de dislocación', overlay:'Mostrar esquema en el visor',
    relation:'Relación entre b y ξ', angle:'Ángulo |b, ξ|', burger:'Vector de Burgers', line:'Línea de dislocación',
    slip:'Sistema(s) de deslizamiento', systemCount:'Sistemas de la familia principal', note:'Interpretación', source:'Referencia científica',
    modes:{
      edge:{label:'Arista',relation:'b ⟂ ξ · perpendicular',explain:'El vector de Burgers b es perpendicular a la línea ξ (90°). La sección muestra un semiplano extra que termina en la línea de dislocación.'},
      screw:{label:'Hélice',relation:'b ∥ ξ · paralelo',explain:'El vector de Burgers b es paralelo a la línea ξ (0°). El desplazamiento alrededor del núcleo tiene carácter helicoidal.'},
      mixed:{label:'Mixta',relation:'0° < |b, ξ| < 90°',explain:'La dislocación combina componentes de arista y hélice. El ángulo mostrado es un ejemplo geométrico, no un valor propio de un material.'}
    },
    profiles:{
      copper:{name:'Cobre · FCC',slip:'{111} ⟨110⟩',count:'12 sistemas equivalentes',burgers:'a/2 ⟨110⟩',note:'El cobre FCC dispone de doce sistemas {111}⟨110⟩. La multiplicidad de sistemas fáciles contribuye a su ductilidad, aunque la respuesta también depende del tamaño de grano, pureza, textura, temperatura y estado de deformación.'},
      alphaIron:{name:'Hierro α · BCC',slip:'{110} ⟨111⟩; también {112} y {123}',count:'12 en la familia {110}; otras familias pueden activarse',burgers:'a/2 ⟨111⟩',note:'En BCC las direcciones de deslizamiento son ⟨111⟩. Los planos activos y la movilidad de dislocaciones dependen de temperatura, orientación y velocidad de deformación; no existe una jerarquía universal independiente de esas condiciones.'},
      magnesium:{name:'Magnesio · HCP',slip:'Basal (0001) ⟨11̄20⟩',count:'3 variantes basales; 2 direcciones independientes',burgers:'a/3 ⟨11̄20⟩',note:'El deslizamiento basal es el más fácil a temperatura ambiente en Mg, pero por sí solo no acomoda deformación general a lo largo del eje c. El deslizamiento no basal y el maclado también pueden intervenir.'},
      silicon:{name:'Silicio · estructura diamante',slip:'No se resume con un único sistema metálico',count:'Depende de orientación, temperatura y escala',burgers:'Depende de la dislocación completa o parcial',note:'El silicio macroscópico suele fracturarse de forma frágil a baja temperatura; a temperaturas mayores o escalas pequeñas puede activarse plasticidad mediada por dislocaciones. No se asigna un número fijo de sistemas en esta ficha.'},
      sodiumChloride:{name:'Cloruro de sodio · tipo sal gema',slip:'No se asigna una familia metálica genérica',count:'Depende de la familia de deslizamiento y condiciones',burgers:'Requiere un modelo específico del cristal iónico',note:'NaCl es un sólido iónico. La geometría de la red por sí sola no determina la movilidad: deben especificarse especies, planos, direcciones y condiciones de carga.'},
      generic:{name:'Estructura geométrica',slip:'Selecciona un material de referencia para concretar el sistema',count:'No calculado',burgers:'No asignado',note:'Los índices de una red no bastan para predecir la plasticidad: hacen falta la base, los enlaces, la temperatura, la orientación y el estado de carga.'}
    },
    compareTitle:'Dos respuestas materiales, no una regla universal',
    compareCopper:'Cobre FCC',compareCopperText:'Metal FCC con sistemas {111}⟨110⟩; suele mostrar buena capacidad de deformación plástica.',
    compareSilicon:'Silicio',compareSiliconText:'Sólido covalente; a baja temperatura y escala macroscópica predomina la fractura frágil, con transición a plasticidad bajo otras condiciones.',
    caveat:'Límite del simulador: el esquema superpuesto ilustra la relación angular entre b y ξ. No desplaza átomos, no relaja el núcleo, no calcula tensiones, energías, movilidad, curvas esfuerzo–deformación ni predice ductilidad.',
    noPlane:'Sin plano primario único en esta ficha',geometryLabel:'Esquema geométrico ilustrativo',schematic:'esquema'
  },
  en: {
    eyebrow:'CRYSTAL MECHANICS · MODULE 05', heading:'Dislocations and slip',
    intro:'Connect dislocation geometry with the characteristic slip systems of the material selected in “Real materials”.',
    material:'Reference material', generic:'Structural example', mode:'Dislocation type', overlay:'Show schematic in viewport',
    relation:'Relationship between b and ξ', angle:'Angle |b, ξ|', burger:'Burgers vector', line:'Dislocation line',
    slip:'Slip system(s)', systemCount:'Systems in primary family', note:'Interpretation', source:'Scientific reference',
    modes:{
      edge:{label:'Edge',relation:'b ⟂ ξ · perpendicular',explain:'The Burgers vector b is perpendicular to the dislocation line ξ (90°). The cross-section shows an extra half-plane terminating at the dislocation line.'},
      screw:{label:'Screw',relation:'b ∥ ξ · parallel',explain:'The Burgers vector b is parallel to the dislocation line ξ (0°). The displacement around the core has a helical character.'},
      mixed:{label:'Mixed',relation:'0° < |b, ξ| < 90°',explain:'The dislocation combines edge and screw components. The displayed angle is a geometric example, not a material-specific value.'}
    },
    profiles:{
      copper:{name:'Copper · FCC',slip:'{111} ⟨110⟩',count:'12 equivalent systems',burgers:'a/2 ⟨110⟩',note:'FCC copper has twelve {111}⟨110⟩ slip systems. Their multiplicity contributes to ductility, although response also depends on grain size, purity, texture, temperature and deformation state.'},
      alphaIron:{name:'α-Iron · BCC',slip:'{110} ⟨111⟩; {112} and {123} may also operate',count:'12 in the {110} family; other families may activate',burgers:'a/2 ⟨111⟩',note:'In BCC crystals, slip directions are ⟨111⟩. Active planes and dislocation mobility depend on temperature, orientation and strain rate; there is no condition-independent universal ranking.'},
      magnesium:{name:'Magnesium · HCP',slip:'Basal (0001) ⟨11̄20⟩',count:'3 basal variants; 2 independent directions',burgers:'a/3 ⟨11̄20⟩',note:'Basal slip is easiest in Mg at ambient temperature, but by itself it cannot accommodate general deformation along the c axis. Non-basal slip and twinning may also contribute.'},
      silicon:{name:'Silicon · diamond structure',slip:'Not represented by one universal metallic slip system',count:'Depends on orientation, temperature and length scale',burgers:'Depends on the full or partial dislocation',note:'Bulk silicon is usually brittle at low temperature; at higher temperatures or small scales, dislocation-mediated plasticity can become active. This card does not assign a fixed slip-system count.'},
      sodiumChloride:{name:'Sodium chloride · rock salt',slip:'No generic metallic slip family is assigned',count:'Depends on slip family and conditions',burgers:'Requires a model specific to the ionic crystal',note:'NaCl is an ionic solid. The lattice geometry alone does not determine mobility: species, planes, directions and loading conditions must be specified.'},
      generic:{name:'Geometric structure',slip:'Select a reference material to specify its slip system',count:'Not calculated',burgers:'Not assigned',note:'Lattice indices alone cannot predict plasticity: the basis, bonding, temperature, orientation and loading state also matter.'}
    },
    compareTitle:'Two material responses, not a universal rule',
    compareCopper:'FCC copper',compareCopperText:'An FCC metal with {111}⟨110⟩ systems; it commonly exhibits substantial plastic deformability.',
    compareSilicon:'Silicon',compareSiliconText:'A covalent solid; brittle fracture often dominates at low temperature and bulk scale, with plasticity emerging under other conditions.',
    caveat:'Model boundary: the overlay illustrates the angle between b and ξ. It does not displace atoms, relax a core, calculate stresses, energies, mobility, stress–strain curves or predict ductility.',
    noPlane:'No single primary plane in this profile',geometryLabel:'Illustrative geometric schematic',schematic:'schematic'
  },
  fr: {
    eyebrow:'MÉCANIQUE CRISTALLINE · MODULE 05', heading:'Dislocations et glissement',
    intro:'Reliez la géométrie d’une dislocation aux systèmes de glissement caractéristiques du matériau choisi dans « Matériaux réels ».',
    material:'Matériau de référence', generic:'Exemple structural', mode:'Type de dislocation', overlay:'Afficher le schéma dans la vue',
    relation:'Relation entre b et ξ', angle:'Angle |b, ξ|', burger:'Vecteur de Burgers', line:'Ligne de dislocation',
    slip:'Système(s) de glissement', systemCount:'Systèmes de la famille principale', note:'Interprétation', source:'Référence scientifique',
    modes:{
      edge:{label:'Coin',relation:'b ⟂ ξ · perpendiculaire',explain:'Le vecteur de Burgers b est perpendiculaire à la ligne de dislocation ξ (90°). La coupe montre un demi-plan supplémentaire qui se termine sur la ligne.'},
      screw:{label:'Vis',relation:'b ∥ ξ · parallèle',explain:'Le vecteur de Burgers b est parallèle à la ligne de dislocation ξ (0°). Le déplacement autour du cœur présente un caractère hélicoïdal.'},
      mixed:{label:'Mixte',relation:'0° < |b, ξ| < 90°',explain:'La dislocation combine des composantes coin et vis. L’angle affiché est un exemple géométrique, pas une valeur propre à un matériau.'}
    },
    profiles:{
      copper:{name:'Cuivre · CFC',slip:'{111} ⟨110⟩',count:'12 systèmes équivalents',burgers:'a/2 ⟨110⟩',note:'Le cuivre CFC possède douze systèmes {111}⟨110⟩. Leur multiplicité contribue à la ductilité, mais la réponse dépend aussi de la taille des grains, de la pureté, de la texture, de la température et de l’état de déformation.'},
      alphaIron:{name:'Fer α · CC',slip:'{110} ⟨111⟩ ; {112} et {123} peuvent aussi intervenir',count:'12 dans la famille {110} ; d’autres familles peuvent s’activer',burgers:'a/2 ⟨111⟩',note:'Dans les cristaux CC, les directions de glissement sont ⟨111⟩. Les plans actifs et la mobilité des dislocations dépendent de la température, de l’orientation et de la vitesse de déformation.'},
      magnesium:{name:'Magnésium · HC',slip:'Basal (0001) ⟨11̄20⟩',count:'3 variantes basales ; 2 directions indépendantes',burgers:'a/3 ⟨11̄20⟩',note:'Le glissement basal est le plus facile dans Mg à température ambiante, mais ne permet pas à lui seul une déformation générale selon l’axe c. Le glissement non basal et le maclage peuvent aussi intervenir.'},
      silicon:{name:'Silicium · structure diamant',slip:'Pas de système métallique unique',count:'Dépend de l’orientation, de la température et de l’échelle',burgers:'Dépend de la dislocation complète ou partielle',note:'Le silicium massif est généralement fragile à basse température ; à température plus élevée ou à petite échelle, une plasticité médiée par les dislocations peut apparaître. Aucun nombre fixe de systèmes n’est attribué ici.'},
      sodiumChloride:{name:'Chlorure de sodium · type halite',slip:'Aucune famille métallique générique n’est attribuée',count:'Dépend de la famille de glissement et des conditions',burgers:'Nécessite un modèle propre au cristal ionique',note:'NaCl est un solide ionique. La seule géométrie du réseau ne détermine pas la mobilité : espèces, plans, directions et conditions de charge doivent être précisés.'},
      generic:{name:'Structure géométrique',slip:'Choisissez un matériau de référence pour préciser le système',count:'Non calculé',burgers:'Non attribué',note:'Les indices du réseau ne suffisent pas à prédire la plasticité : la base, les liaisons, la température, l’orientation et la charge comptent aussi.'}
    },
    compareTitle:'Deux réponses des matériaux, pas une règle universelle',
    compareCopper:'Cuivre CFC',compareCopperText:'Métal CFC avec des systèmes {111}⟨110⟩ ; il présente généralement une bonne aptitude à la déformation plastique.',
    compareSilicon:'Silicium',compareSiliconText:'Solide covalent ; à basse température et à l’échelle macroscopique, la rupture fragile domine souvent, tandis que la plasticité apparaît dans d’autres conditions.',
    caveat:'Limite du modèle : le schéma illustre l’angle entre b et ξ. Il ne déplace pas les atomes, ne relaxe pas le cœur, ne calcule ni contraintes, ni énergies, ni mobilité, ni courbes contrainte–déformation, ni ductilité.',
    noPlane:'Aucun plan primaire unique dans cette fiche',geometryLabel:'Schéma géométrique illustratif',schematic:'schéma'
  }
};

export function classifyDislocation(burgers,line,tolerance=1e-8){
  for(const [name,vector] of [['Burgers vector',burgers],['Dislocation line',line]]){
    if(!Array.isArray(vector)||vector.length!==3||!vector.every(Number.isFinite)) throw new TypeError(`${name} must be a finite 3D vector`);
    if(Math.hypot(...vector)<=tolerance) throw new RangeError(`${name} must be non-zero`);
  }
  if(!Number.isFinite(tolerance)||tolerance<0) throw new RangeError('Tolerance must be finite and non-negative');
  const dot=burgers.reduce((sum,value,index)=>sum+value*line[index],0);
  const bNorm=Math.hypot(...burgers),lineNorm=Math.hypot(...line);
  const cosine=Math.min(1,Math.max(0,Math.abs(dot)/(bNorm*lineNorm)));
  const angleDegrees=Math.acos(cosine)*180/Math.PI;
  const kind=angleDegrees<=tolerance*180/Math.PI?'screw':angleDegrees>=90-tolerance*180/Math.PI?'edge':'mixed';
  return {kind,angleDegrees};
}

export function dislocationGeometry(kind){
  const geometry=DISLOCATION_GEOMETRY[kind];
  if(!geometry) throw new RangeError(`Unknown dislocation type: ${kind}`);
  return {burgers:[...geometry.burgers],line:[...geometry.line],...classifyDislocation(geometry.burgers,geometry.line)};
}

export function deformationProfile(materialId,bravaisCode){
  const id=materialId||GENERIC_BY_BRAVAIS[bravaisCode]||null;
  return {id,profile:id?DEFORMATION_PROFILES[id]:null};
}
