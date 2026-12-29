/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
export const MATERIALS = {
  copper: {
    bravais:'cF', spaceGroup:'Fm-3m', spaceGroupNumber:225,
    parameters:{a:3.6149,b:3.6149,c:3.6149,alpha:90,beta:90,gamma:90},
    basis:[{position:[0,0,0],element:'Cu',color:'#d7834d'}],
    conditions:{es:'Parámetro de celda de referencia; la fuente no especifica la temperatura.',en:'Reference cell parameter; temperature is not specified by the source page.',fr:'Paramètre de maille de référence ; la source ne précise pas la température.'},
    source:'https://webelements.com/copper/crystal_structure.html',
    doi:'10.17188/1204433'
  },
  alphaIron: {
    bravais:'cI', spaceGroup:'Im-3m', spaceGroupNumber:229,
    parameters:{a:2.8665,b:2.8665,c:2.8665,alpha:90,beta:90,gamma:90},
    basis:[{position:[0,0,0],element:'Fe',color:'#b8c5d2'}],
    conditions:{es:'El registro COD 9008536 informa de una muestra a 298 K.',en:'COD entry 9008536 reports a sample at 298 K.',fr:'La fiche COD 9008536 indique un échantillon à 298 K.'},
    source:'https://www.crystallography.net/cod/9008536.html',
    doi:null
  },
  magnesium: {
    bravais:'hP', spaceGroup:'P63/mmc', spaceGroupNumber:194,
    parameters:{a:3.2094,b:3.2094,c:5.2108,alpha:90,beta:90,gamma:120},
    basis:[
      {position:[1/3,2/3,1/4],element:'Mg',color:'#80c9d4'},
      {position:[2/3,1/3,3/4],element:'Mg',color:'#80c9d4'}
    ],
    conditions:{es:'Parámetros hexagonales de referencia; c/a se aproxima a la razón HCP ideal.',en:'Reference hexagonal cell parameters; c/a is close to the ideal HCP ratio.',fr:'Paramètres hexagonaux de référence ; c/a est proche du rapport HCP idéal.'},
    source:'https://webelements.com/magnesium/crystal_structure.html',
    doi:null
  },
  silicon: {
    bravais:'cF', spaceGroup:'Fd-3m', spaceGroupNumber:227,
    parameters:{a:5.4309,b:5.4309,c:5.4309,alpha:90,beta:90,gamma:90},
    basis:[
      {position:[0,0,0],element:'Si',color:'#b9a2ed'},
      {position:[1/4,1/4,1/4],element:'Si',color:'#b9a2ed'}
    ],
    conditions:{es:'Silicio cúbico de diamante; la celda convencional contiene ocho átomos.',en:'Diamond-cubic silicon; conventional cell contains eight atoms.',fr:'Silicium cubique diamant ; la maille conventionnelle contient huit atomes.'},
    source:'https://webelements.com/silicon/crystal_structure.html',
    doi:null
  },
  sodiumChloride: {
    bravais:'cF', spaceGroup:'Fm-3m', spaceGroupNumber:225,
    parameters:{a:5.640,b:5.640,c:5.640,alpha:90,beta:90,gamma:90},
    basis:[
      {position:[0,0,0],element:'Na',color:'#8cb9f2',radiusScale:.82},
      {position:[1/2,1/2,1/2],element:'Cl',color:'#91d29b',radiusScale:1}
    ],
    conditions:{es:'Estructura AIST de referencia a 25 °C; a = 5,640(8) Å.',en:'AIST reference structure at 25 °C; a = 5.640(8) Å.',fr:'Structure AIST de référence à 25 °C ; a = 5,640(8) Å.'},
    source:'https://unit.aist.go.jp/mmri/ja/organization/db-nomura/common/struc-coord/NaCl-c.html',
    doi:null
  }
};

export const MATERIAL_COPY = {
  es: {
    eyebrow:'MATERIALES REALES · FICHAS ESTRUCTURALES', heading:'De la red al material',
    intro:'Carga un ejemplo documentado. La red de Bravais y la base atómica se muestran por separado: una estructura cristalina no es solo su red.',
    select:'Material de referencia', choose:'Selecciona un material…', bravais:'Red de Bravais', spaceGroup:'Grupo espacial', atoms:'Átomos / iones por celda convencional', coordination:'Coordinación local', nearest:'Primer vecino', source:'Fuente de datos', condition:'Condiciones / alcance', basisLabel:'Base atómica / motivo', custom:'Parámetros modificados: la ficha conserva los datos de referencia originales.', reference:'Parámetros de referencia cargados. Puedes modificarlos con los controles de celda.',
    mixedApf:'FEA no mostrado: el modelo de esferas idénticas no representa radios iónicos distintos.', items:{
      copper:{name:'Cobre (Cu)',type:'Metal cúbico compacto',basis:'Un sitio Cu en (0, 0, 0) sobre cada punto cF.',description:'Cobre metálico: red cF (FCC) con una especie atómica en la base. Cada átomo tiene 12 vecinos más próximos.'},
      alphaIron:{name:'Hierro α (α-Fe)',type:'Metal cúbico centrado en el cuerpo',basis:'Un sitio Fe en (0, 0, 0); el centrado I genera dos Fe por celda.',description:'Ferrita a 298 K: red cI (BCC), con dos átomos por celda convencional y coordinación 8.'},
      magnesium:{name:'Magnesio (Mg)',type:'Metal hexagonal compacto',basis:'Wyckoff 2c: (⅓, ⅔, ¼) y (⅔, ⅓, ¾).',description:'Estructura HCP: red hP y base de dos átomos. La coordinación ideal es 12; la pequeña desviación de c/a separa ligeramente las distancias.'},
      silicon:{name:'Silicio (Si)',type:'Estructura cúbica de diamante',basis:'Dos sitios Si: (0, 0, 0) y (¼, ¼, ¼).',description:'Red cF con base de dos átomos idénticos: ocho átomos por celda convencional y coordinación tetraédrica 4.'},
      sodiumChloride:{name:'Cloruro de sodio (NaCl)',type:'Estructura tipo sal gema',basis:'Na en (0, 0, 0) y Cl en (½, ½, ½) sobre cF.',description:'Red cF con base Na/Cl: ocho iones por celda convencional. Cada ion tiene seis vecinos de signo opuesto; los tamaños se dibujan de forma esquemática.'}
    }
  },
  en: {
    eyebrow:'REAL MATERIALS · STRUCTURE CARDS', heading:'From lattice to material',
    intro:'Load a documented example. The Bravais lattice and atomic basis are shown separately: a crystal structure is more than its lattice.',
    select:'Reference material', choose:'Choose a material…', bravais:'Bravais lattice', spaceGroup:'Space group', atoms:'Atoms / ions per conventional cell', coordination:'Local coordination', nearest:'Nearest neighbour', source:'Data source', condition:'Conditions / scope', basisLabel:'Atomic basis / motif', custom:'Parameters modified: this card still cites the original reference data.', reference:'Reference parameters loaded. You can edit them with the cell controls.',
    mixedApf:'APF hidden: an identical-hard-sphere model cannot represent different ionic radii.', items:{
      copper:{name:'Copper (Cu)',type:'Close-packed cubic metal',basis:'One Cu site at (0, 0, 0) on each cF point.',description:'Metallic copper: cF (FCC) lattice with a one-atom basis. Each atom has 12 nearest neighbours.'},
      alphaIron:{name:'α-Iron (α-Fe)',type:'Body-centred cubic metal',basis:'One Fe site at (0, 0, 0); I centring gives two Fe per cell.',description:'Ferrite at 298 K: cI (BCC) lattice, two atoms per conventional cell and coordination 8.'},
      magnesium:{name:'Magnesium (Mg)',type:'Hexagonal close-packed metal',basis:'Wyckoff 2c: (⅓, ⅔, ¼) and (⅔, ⅓, ¾).',description:'HCP structure: hP lattice and a two-atom basis. Ideal coordination is 12; the slight c/a deviation splits neighbour distances.'},
      silicon:{name:'Silicon (Si)',type:'Diamond-cubic structure',basis:'Two Si sites: (0, 0, 0) and (¼, ¼, ¼).',description:'cF lattice with a two-atom identical basis: eight atoms per conventional cell and tetrahedral coordination 4.'},
      sodiumChloride:{name:'Sodium chloride (NaCl)',type:'Rock-salt structure',basis:'Na at (0, 0, 0) and Cl at (½, ½, ½) on cF.',description:'cF lattice with a Na/Cl basis: eight ions per conventional cell. Each ion has six opposite-charge neighbours; sizes are schematic.'}
    }
  },
  fr: {
    eyebrow:'MATÉRIAUX RÉELS · FICHES STRUCTURALES', heading:'Du réseau au matériau',
    intro:'Chargez un exemple documenté. Le réseau de Bravais et la base atomique sont présentés séparément : une structure cristalline ne se réduit pas à son réseau.',
    select:'Matériau de référence', choose:'Choisir un matériau…', bravais:'Réseau de Bravais', spaceGroup:'Groupe spatial', atoms:'Atomes / ions par maille conventionnelle', coordination:'Coordination locale', nearest:'Plus proche voisin', source:'Source des données', condition:'Conditions / portée', basisLabel:'Base atomique / motif', custom:'Paramètres modifiés : la fiche conserve les données de référence originales.', reference:'Paramètres de référence chargés. Vous pouvez les modifier avec les commandes de maille.',
    mixedApf:'FEA masqué : le modèle de sphères identiques ne représente pas des rayons ioniques différents.', items:{
      copper:{name:'Cuivre (Cu)',type:'Métal cubique compact',basis:'Un site Cu en (0, 0, 0) sur chaque point cF.',description:'Cuivre métallique : réseau cF (CFC) avec une espèce atomique dans la base. Chaque atome possède 12 plus proches voisins.'},
      alphaIron:{name:'Fer α (α-Fe)',type:'Métal cubique centré',basis:'Un site Fe en (0, 0, 0) ; le centrage I donne deux Fe par maille.',description:'Ferrite à 298 K : réseau cI (CC), deux atomes par maille conventionnelle et coordination 8.'},
      magnesium:{name:'Magnésium (Mg)',type:'Métal hexagonal compact',basis:'Wyckoff 2c : (⅓, ⅔, ¼) et (⅔, ⅓, ¾).',description:'Structure HCP : réseau hP et base de deux atomes. La coordination idéale est 12 ; le léger écart de c/a sépare les distances.'},
      silicon:{name:'Silicium (Si)',type:'Structure cubique diamant',basis:'Deux sites Si : (0, 0, 0) et (¼, ¼, ¼).',description:'Réseau cF avec une base de deux atomes identiques : huit atomes par maille conventionnelle et coordination tétraédrique 4.'},
      sodiumChloride:{name:'Chlorure de sodium (NaCl)',type:'Structure type halite',basis:'Na en (0, 0, 0) et Cl en (½, ½, ½) sur cF.',description:'Réseau cF avec une base Na/Cl : huit ions par maille conventionnelle. Chaque ion possède six voisins de charge opposée ; les tailles sont schématiques.'}
    }
  }
};

export const PRACTICE = {
  es:{eyebrow:'TALLER GUIADO · RETOS DE CRISTALOGRAFÍA',heading:'Pon a prueba tu intuición',intro:'Resuelve cada reto, comprueba la respuesta y lee la explicación antes de avanzar.',check:'Comprobar respuesta',next:'Siguiente reto',chooseFirst:'Elige una respuesta antes de comprobar.',correct:'¡Correcto!',incorrect:'Todavía no: revisa la explicación.',progress:'Reto',of:'de',questions:[
    {prompt:'En NaCl, ¿qué red de Bravais subyace a la estructura tipo sal gema?',choices:['cF · cúbica centrada en las caras','cI · cúbica centrada en el cuerpo','cP · cúbica primitiva'],answer:0,explanation:'La red de Bravais es cF. La base contiene Na y Cl; al combinarla con los cuatro puntos de red de la celda convencional aparecen ocho iones.'},
    {prompt:'¿Cuántos vecinos más próximos tiene un átomo de silicio en la estructura de diamante?',choices:['4 · coordinación tetraédrica','6 · coordinación octaédrica','12 · coordinación compacta'],answer:0,explanation:'La estructura de diamante tiene coordinación 4. No debe confundirse la red cF subyacente, cuyos puntos tienen coordinación 12, con la estructura cF más su base de dos átomos.'},
    {prompt:'A 298 K, ¿qué red describe la fase α del hierro?',choices:['cF · cúbica centrada en las caras','cI · cúbica centrada en el cuerpo','hP · hexagonal primitiva'],answer:1,explanation:'La ferrita α es BCC (cI), grupo espacial Im-3m, número 229, con dos átomos por celda convencional y coordinación 8.'},
    {prompt:'¿Qué representa una vacante en el modelo de defectos puntuales?',choices:['Un sitio de red normalmente ocupado que está vacío','Un átomo añadido en un hueco intersticial','Una frontera entre dos granos'],answer:0,explanation:'Una vacante es un sitio de red que debería estar ocupado pero no contiene átomo. Una dislocación o una frontera de grano son defectos extendidos, no puntuales.'}
    ,{prompt:'En una dislocación de hélice, ¿cómo se orientan el vector de Burgers b y la línea ξ?',choices:['Paralelos','Perpendiculares','Forman siempre 45°'],answer:0,explanation:'En una dislocación de hélice ideal, b es paralelo a ξ. En una dislocación de arista son perpendiculares; los casos intermedios son mixtos.'},
    {prompt:'En el deslizamiento basal del magnesio HCP, ¿cuántas direcciones son linealmente independientes?',choices:['2','3','5'],answer:0,explanation:'Hay tres variantes basales equivalentes de tipo ⟨a⟩, pero solo dos direcciones linealmente independientes en el plano basal. Por eso también pueden ser necesarios modos no basales o maclado.'}
  ]},
  en:{eyebrow:'GUIDED WORKSHOP · CRYSTALLOGRAPHY CHALLENGES',heading:'Test your intuition',intro:'Answer each challenge, check your choice and read the explanation before moving on.',check:'Check answer',next:'Next challenge',chooseFirst:'Choose an answer before checking.',correct:'Correct!',incorrect:'Not quite: review the explanation.',progress:'Challenge',of:'of',questions:[
    {prompt:'In NaCl, which Bravais lattice underlies the rock-salt structure?',choices:['cF · face-centred cubic','cI · body-centred cubic','cP · primitive cubic'],answer:0,explanation:'The Bravais lattice is cF. The basis contains Na and Cl; combining it with the four lattice points in the conventional cell gives eight ions.'},
    {prompt:'How many nearest neighbours does a silicon atom have in the diamond structure?',choices:['4 · tetrahedral coordination','6 · octahedral coordination','12 · close-packed coordination'],answer:0,explanation:'Diamond structure has coordination 4. Do not confuse the underlying cF lattice (coordination 12) with the cF lattice plus its two-atom basis.'},
    {prompt:'At 298 K, which lattice describes α-iron?',choices:['cF · face-centred cubic','cI · body-centred cubic','hP · primitive hexagonal'],answer:1,explanation:'Ferritic α-iron is BCC (cI), space group Im-3m, number 229, with two atoms per conventional cell and coordination 8.'},
    {prompt:'What does a vacancy represent in a point-defect model?',choices:['A normally occupied lattice site that is empty','An atom added at an interstitial site','A boundary between two grains'],answer:0,explanation:'A vacancy is a lattice site that should be occupied but is empty. A dislocation or grain boundary is an extended defect, not a point defect.'},
    {prompt:'In an ideal screw dislocation, how are the Burgers vector b and line ξ oriented?',choices:['Parallel','Perpendicular','Always at 45°'],answer:0,explanation:'For an ideal screw dislocation, b is parallel to ξ. For an edge dislocation they are perpendicular; intermediate cases are mixed.'},
    {prompt:'In basal slip of HCP magnesium, how many directions are linearly independent?',choices:['2','3','5'],answer:0,explanation:'There are three equivalent basal ⟨a⟩ variants, but only two linearly independent directions in the basal plane. Non-basal modes or twinning may therefore also be needed.'}
  ]},
  fr:{eyebrow:'ATELIER GUIDÉ · DÉFIS DE CRISTALLOGRAPHIE',heading:'Testez votre intuition',intro:'Répondez à chaque défi, vérifiez votre choix et lisez l’explication avant de continuer.',check:'Vérifier la réponse',next:'Défi suivant',chooseFirst:'Choisissez une réponse avant de vérifier.',correct:'Correct !',incorrect:'Pas tout à fait : lisez l’explication.',progress:'Défi',of:'sur',questions:[
    {prompt:'Dans NaCl, quel réseau de Bravais sous-tend la structure type halite ?',choices:['cF · cubique à faces centrées','cI · cubique centrée','cP · cubique primitive'],answer:0,explanation:'Le réseau de Bravais est cF. La base contient Na et Cl ; avec les quatre points du réseau dans la maille conventionnelle, on obtient huit ions.'},
    {prompt:'Combien de plus proches voisins possède un atome de silicium dans la structure diamant ?',choices:['4 · coordination tétraédrique','6 · coordination octaédrique','12 · coordination compacte'],answer:0,explanation:'La structure diamant a une coordination 4. Il ne faut pas confondre le réseau cF sous-jacent (coordination 12) et le réseau cF avec sa base de deux atomes.'},
    {prompt:'À 298 K, quel réseau décrit la phase α du fer ?',choices:['cF · cubique à faces centrées','cI · cubique centré','hP · hexagonal primitif'],answer:1,explanation:'La ferrite α est BCC (cI), groupe spatial Im-3m, numéro 229, avec deux atomes par maille conventionnelle et une coordination 8.'},
    {prompt:'Que représente une lacune dans le modèle des défauts ponctuels ?',choices:['Un site du réseau normalement occupé mais vide','Un atome ajouté dans un site interstitiel','Une frontière entre deux grains'],answer:0,explanation:'Une lacune est un site du réseau qui devrait être occupé mais qui est vide. Une dislocation ou une frontière de grain est un défaut étendu, pas ponctuel.'},
    {prompt:'Dans une dislocation vis idéale, comment sont orientés le vecteur de Burgers b et la ligne ξ ?',choices:['Parallèles','Perpendiculaires','Toujours à 45°'],answer:0,explanation:'Pour une dislocation vis idéale, b est parallèle à ξ. Pour une dislocation coin, ils sont perpendiculaires ; les cas intermédiaires sont mixtes.'},
    {prompt:'Dans le glissement basal du magnésium HC, combien de directions sont linéairement indépendantes ?',choices:['2','3','5'],answer:0,explanation:'Il existe trois variantes basales ⟨a⟩ équivalentes, mais seulement deux directions linéairement indépendantes dans le plan basal. Des modes non basaux ou le maclage peuvent donc aussi être nécessaires.'}
  ]}
};
