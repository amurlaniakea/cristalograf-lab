# Fractografía, fatiga y mecánica de la fractura / Fractography, fatigue and fracture mechanics / Fractographie, fatigue et mécanique de la rupture

## Español

### 1. Qué puede revelar una superficie de fractura

La **fractografía** estudia la topografía de las superficies de rotura a escala macroscópica y microscópica. La interpretación debe combinarse con el historial de carga, geometría, material, microestructura, temperatura y ambiente: una textura aislada rara vez demuestra por sí sola la causa del fallo.

- **Fractura dúctil por coalescencia de microcavidades:** cavidades que se nuclean, crecen y se unen; en microscopía electrónica de barrido suelen aparecer como hoyuelos (*dimples*). Puede observarse deformación plástica macroscópica, estricción y labios de cizalla.
- **Clivaje transgranular:** la grieta atraviesa los granos siguiendo planos cristalográficos preferentes. Las facetas de clivaje, escalones y marcas de río son rasgos compatibles con propagación frágil a través del grano.
- **Fractura intergranular:** la grieta sigue las fronteras entre granos y deja facetas que delinean la estructura granular. El trayecto no determina por sí solo el mecanismo causante: pueden intervenir química de fronteras, fragilización, corrosión bajo tensión y otras condiciones.
- **Fatiga:** la propagación cíclica puede dejar bandas de avance macroscópicas (*beach marks*) y, en determinadas condiciones y escalas, estrías microscópicas. Las bandas de playa suelen reflejar cambios en el historial de propagación y no equivalen necesariamente a ciclos individuales. Las estrías no aparecen en todas las superficies ni permiten contar ciclos de forma universal.

Los dibujos de la interfaz son **esquemas vectoriales abstractos**: no son imágenes SEM ni representan escalas, densidades de defectos o distribuciones estadísticas medidas.

### 2. Mecánica lineal-elástica de la fractura (LEFM)

Para un modo I idealizado:

$$
K_I=Y\,\sigma\sqrt{\pi a},
$$

donde \(\sigma\) es la tensión nominal aplicada, \(a\) una longitud característica de grieta y \(Y\) un factor geométrico adimensional que depende del caso de carga, geometría y definición de longitud de grieta. El factor no es universal.

La tenacidad de deformación plana \(K_{IC}\) se determina mediante un procedimiento normalizado y condiciones de validez específicas, incluyendo tamaño de probeta, espesor, grieta previa por fatiga y respuesta predominantemente elástica. No debe identificarse cualquier valor de \(K_c\) o cualquier estimación de un simulador con un \(K_{IC}\) válido. Véase ASTM E399.

En la aproximación más simple con \(Y\) constante, el tamaño crítico se obtiene imponiendo \(K_{I,\max}=K_{IC}\):

$$
a_c=\frac{1}{\pi}\left(\frac{K_{IC}}{Y\,\sigma_{\max}}\right)^2.
$$

La interfaz calcula esta expresión solo como **estimación geométrica LEFM**. No sustituye una evaluación de integridad: plastificación de la sección neta, espesor, forma de grieta, tensiones residuales, ambiente, orientación, anisotropía y validez de \(K_{IC}\) pueden cambiar el resultado.

### 3. Crecimiento de grieta por fatiga: ley de Paris

Bajo carga cíclica se define \(\Delta K=K_{\max}-K_{\min}\). Para amplitud constante y geometría simplificada:

$$
\Delta K=Y\,\Delta\sigma\sqrt{\pi a},
\qquad
\frac{da}{dN}=C(\Delta K)^m.
$$

\(da/dN\) es el avance por ciclo, \(C\) y \(m\) son parámetros empíricos del material y las condiciones de ensayo, y \(N\) es el número de ciclos. En un diagrama logarítmico \(da/dN\) frente a \(\Delta K\), la ley de Paris representa principalmente la **región II**, aproximadamente lineal en escala log–log.

La curva típica presenta tres regiones: I, próxima al umbral \(\Delta K_{th}\), con crecimiento muy lento; II, propagación estable descrita aproximadamente por Paris; y III, crecimiento acelerado al acercarse a la inestabilidad. Por tanto, la ley de Paris no describe por sí sola toda la vida a fatiga ni el fallo final. ASTM E647 normaliza la medición de velocidades de crecimiento en función de \(\Delta K\) y advierte que relación de carga, temperatura y ambiente pueden influir.

El módulo integra numéricamente:

$$
N\approx\int_{a_0}^{a_1}\frac{da}{C\,[Y\,\Delta\sigma\sqrt{\pi a}]^m},
$$

usando puntos medios entre la grieta inicial \(a_0\) y la longitud final elegida \(a_1\). Se expresa \(a\) en metros durante la integración. Con el convenio de la interfaz, \(da/dN\) está en m/ciclo, \(\Delta K\) en MPa\(\sqrt{\mathrm m}\), y el coeficiente introducido es \(C=(valor)\times10^{-11}\;\mathrm{m/ciclo}/(\mathrm{MPa}\sqrt{\mathrm m})^m\). Las unidades de \(C\) cambian con \(m\); los valores de ejemplo no corresponden a una aleación real.

El cálculo es una **demostración de sensibilidad**, no una predicción de vida de componente. Supone \(Y\) constante, grieta de longitud representativa, carga de amplitud constante y validez de la ley de Paris en todo el intervalo integrado. No incluye iniciación, umbral, cierre de grieta, relación de carga \(R\), secuencias de amplitud variable, sobrecargas, tensiones residuales, evolución geométrica de \(Y\), ambiente, corrosión-fatiga ni la región III. ASTM E647 y los modelos de rango completo como NASGRO son referencias para comprender por qué se requieren datos y modelos adicionales.

### 4. Ensayo Charpy y transición dúctil-frágil

El ensayo de impacto Charpy utiliza una probeta entallada apoyada en dos puntos y golpeada por un péndulo. Se mide la energía absorbida durante la rotura bajo carga rápida y un estado tensional multiaxial alrededor de la entalla. ASTM E23 define métodos de ensayo de impacto con probetas entalladas para materiales metálicos.

En ciertos materiales, especialmente algunos metales con transición dúctil-frágil, la energía absorbida y el aspecto de fractura cambian con la temperatura: plataforma inferior, intervalo de transición y plataforma superior. La temperatura de transición depende del criterio elegido (energía, porcentaje de fractura por clivaje, expansión lateral, etc.), además de la geometría de probeta, orientación y procedimiento. No existe una única definición universal para todo uso.

La interfaz usa solo una curva logística didáctica:

$$
E(T)=E_L+\frac{E_U-E_L}{1+\exp[-(T-T_{50})/w]},
$$

donde \(E_L\) y \(E_U\) son las plataformas escogidas, \(T_{50}\) el punto medio matemático y \(w\) un parámetro de anchura. \(T_{50}\) no se etiqueta como una DBTT normalizada ni como una medición experimental.

**Charpy no proporciona directamente \(K_{IC}\).** La energía de impacto y la tenacidad de fractura son magnitudes diferentes y no deben convertirse entre sí mediante una relación universal. Charpy puede servir para comparar respuestas al impacto o comprobar requisitos definidos para un material/procedimiento, pero una evaluación de tolerancia al daño requiere el ensayo de tenacidad apropiado.

### Alcance y límites

El módulo es una herramienta docente sin dependencias externas. No analiza imágenes reales, no identifica automáticamente el origen de una grieta y no certifica materiales. Las constantes de Paris, el factor geométrico, \(K_{IC}\) y las plataformas Charpy son entradas ilustrativas. No debe usarse para diseño, inspección, aceptación de material, evaluación de defectos ni decisiones de seguridad.

## English

### 1. What a fracture surface can reveal

**Fractography** examines fracture-surface topography at macroscopic and microscopic scales. Interpretation should be combined with loading history, geometry, material, microstructure, temperature and environment: an isolated texture rarely proves the cause of failure by itself.

- **Ductile microvoid-coalescence fracture:** voids nucleate, grow and join; scanning electron microscopy often shows dimples. Macroscopic plastic deformation, necking and shear lips may also be present.
- **Transgranular cleavage:** the crack passes through grains along preferred crystallographic planes. Cleavage facets, steps and river patterns are consistent with brittle through-grain propagation.
- **Intergranular fracture:** the crack follows grain boundaries and leaves facets outlining the grain structure. The path alone does not establish the cause; boundary chemistry, embrittlement, stress-corrosion cracking and other conditions may be involved.
- **Fatigue:** cyclic propagation may leave macroscopic advance bands (beach marks) and, under some conditions and at suitable scales, microscopic striations. Beach marks generally reflect changes in propagation history and are not necessarily individual cycles. Striations are not present on every surface and are not a universal cycle counter.

The interface drawings are **abstract vector schematics**: they are not SEM images and do not represent measured scales, defect densities or statistical distributions.

### 2. Linear-elastic fracture mechanics (LEFM)

For an idealized Mode I case:

$$
K_I=Y\,\sigma\sqrt{\pi a},
$$

where \(\sigma\) is the nominal applied stress, \(a\) a characteristic crack length, and \(Y\) a dimensionless geometry factor depending on loading, geometry and crack-length definition. The factor is not universal.

Plane-strain fracture toughness \(K_{IC}\) is determined using a standardized procedure and specific validity conditions, including specimen size, thickness, fatigue precracking and predominantly elastic response. An arbitrary \(K_c\) value or a simulator estimate must not be identified as a valid \(K_{IC}\). See ASTM E399.

In the simplest constant-\(Y\) approximation, the critical size follows from \(K_{I,\max}=K_{IC}\):

$$
a_c=\frac{1}{\pi}\left(\frac{K_{IC}}{Y\,\sigma_{\max}}\right)^2.
$$

The interface calculates this expression only as a **simplified LEFM geometry estimate**. It is not a structural-integrity assessment: net-section yielding, thickness, crack shape, residual stress, environment, orientation, anisotropy and \(K_{IC}\) validity may change the result.

### 3. Fatigue crack growth: Paris law

Under cyclic loading, \(\Delta K=K_{\max}-K_{\min}\). For constant amplitude and simplified geometry:

$$
\Delta K=Y\,\Delta\sigma\sqrt{\pi a},
\qquad
\frac{da}{dN}=C(\Delta K)^m.
$$

\(da/dN\) is crack advance per cycle, \(C\) and \(m\) are empirical parameters for the material and test conditions, and \(N\) is the number of cycles. On a log–log plot of \(da/dN\) against \(\Delta K\), Paris law mainly describes **region II**, which is approximately linear on those axes.

A typical fatigue crack-growth curve has three regions: I, near the threshold \(\Delta K_{th}\), with very slow growth; II, stable propagation approximately described by Paris law; and III, accelerated growth approaching instability. Paris law therefore does not describe the entire fatigue life or final failure by itself. ASTM E647 standardizes measurement of fatigue crack-growth rates as a function of \(\Delta K\) and notes that load ratio, temperature and environment can matter.

The module numerically integrates:

$$
N\approx\int_{a_0}^{a_1}\frac{da}{C\,[Y\,\Delta\sigma\sqrt{\pi a}]^m},
$$

using midpoint steps between initial crack size \(a_0\) and the selected final length \(a_1\). Crack length is converted to metres during integration. In the interface convention, \(da/dN\) is in m/cycle, \(\Delta K\) in MPa\(\sqrt{\mathrm m}\), and the entered coefficient is \(C=(value)\times10^{-11}\;\mathrm{m/cycle}/(\mathrm{MPa}\sqrt{\mathrm m})^m\). The units of \(C\) change with \(m\); the example values do not correspond to a real alloy.

This calculation is a **sensitivity demonstration**, not a component-life prediction. It assumes constant \(Y\), a representative crack length, constant-amplitude loading and Paris-law validity over the entire integrated interval. It excludes initiation, threshold, crack closure, load ratio \(R\), variable-amplitude sequences, overloads, residual stress, changing geometry factor, environment, corrosion fatigue and region III. ASTM E647 and full-range models such as NASGRO help explain why additional data and models are needed.

### 4. Charpy impact test and ductile-to-brittle transition

The Charpy impact test uses a notched specimen supported at two points and struck by a pendulum. The absorbed energy during fracture is measured under rapid loading and a multiaxial stress state around the notch. ASTM E23 defines notched-bar impact-test methods for metallic materials.

For some materials, particularly metals with a ductile-to-brittle transition, absorbed energy and fracture appearance change with temperature: a lower shelf, transition interval and upper shelf. The transition temperature depends on the selected criterion (energy, percentage cleavage appearance, lateral expansion, etc.), specimen geometry, orientation and procedure. There is no single universal definition for every application.

The interface uses only an illustrative logistic curve:

$$
E(T)=E_L+\frac{E_U-E_L}{1+\exp[-(T-T_{50})/w]},
$$

where \(E_L\) and \(E_U\) are the chosen shelves, \(T_{50}\) the mathematical midpoint and \(w\) a width parameter. \(T_{50}\) is not labelled as a standardized DBTT or an experimental measurement.

**Charpy does not directly provide \(K_{IC}\).** Impact energy and fracture toughness are different quantities and must not be converted using a universal relationship. Charpy can compare impact response or verify requirements defined for a particular material/procedure, but damage-tolerance assessment requires an appropriate fracture-toughness test.

### Scope and limitations

This is a dependency-free teaching tool. It does not analyse real images, automatically identify crack origins or certify materials. Paris constants, geometry factor, \(K_{IC}\) and Charpy shelves are illustrative inputs. Do not use it for design, inspection, material acceptance, defect assessment or safety decisions.

## Français

### 1. Ce qu’une surface de rupture peut révéler

La **fractographie** étudie la topographie des surfaces rompues aux échelles macroscopique et microscopique. L’interprétation doit être associée à l’historique de chargement, à la géométrie, au matériau, à la microstructure, à la température et à l’environnement : une texture isolée prouve rarement à elle seule la cause de la défaillance.

- **Rupture ductile par coalescence de microcavités :** les cavités se nucléent, croissent et se rejoignent ; la microscopie électronique à balayage montre souvent des cupules. Une déformation plastique macroscopique, une striction et des lèvres de cisaillement peuvent également apparaître.
- **Clivage transgranulaire :** la fissure traverse les grains suivant des plans cristallographiques privilégiés. Les facettes, marches et marques en rivière sont compatibles avec une propagation fragile à travers les grains.
- **Rupture intergranulaire :** la fissure suit les joints de grains et laisse des facettes qui dessinent la structure granulaire. Le trajet seul n’établit pas la cause ; la chimie des joints, la fragilisation, la corrosion sous contrainte et d’autres conditions peuvent intervenir.
- **Fatigue :** la propagation cyclique peut laisser des lignes d’avancement macroscopiques (*beach marks*) et, dans certaines conditions et à une échelle adaptée, des stries microscopiques. Les lignes d’arrêt reflètent généralement des changements de l’historique de propagation et ne correspondent pas nécessairement à des cycles individuels. Les stries ne sont pas présentes sur toutes les surfaces et ne constituent pas un compteur universel de cycles.

Les dessins de l’interface sont des **schémas vectoriels abstraits** : ce ne sont pas des images MEB et ils ne représentent ni échelle mesurée, ni densité de défauts, ni distribution statistique.

### 2. Mécanique linéaire élastique de la rupture (MLER)

Pour un cas idéal de mode I :

$$
K_I=Y\,\sigma\sqrt{\pi a},
$$

où \(\sigma\) est la contrainte nominale appliquée, \(a\) une longueur caractéristique de fissure et \(Y\) un facteur géométrique adimensionnel dépendant du chargement, de la géométrie et de la définition de la longueur de fissure. Ce facteur n’est pas universel.

La ténacité en déformation plane \(K_{IC}\) est déterminée par une procédure normalisée et des conditions de validité précises : dimensions et épaisseur de l’éprouvette, préfissuration de fatigue et réponse essentiellement élastique. Une valeur quelconque de \(K_c\) ou une estimation du simulateur ne doit pas être assimilée à un \(K_{IC}\) valide. Voir ASTM E399.

Dans l’approximation la plus simple avec \(Y\) constant, la taille critique est obtenue en imposant \(K_{I,\max}=K_{IC}\) :

$$
a_c=\frac{1}{\pi}\left(\frac{K_{IC}}{Y\,\sigma_{\max}}\right)^2.
$$

L’interface ne calcule cette expression qu’en tant qu’**estimation géométrique simplifiée de MLER**. Elle ne remplace pas une évaluation d’intégrité : plastification de la section nette, épaisseur, forme de fissure, contraintes résiduelles, environnement, orientation, anisotropie et validité de \(K_{IC}\) peuvent modifier le résultat.

### 3. Propagation de fissure par fatigue : loi de Paris

Sous chargement cyclique, on définit \(\Delta K=K_{\max}-K_{\min}\). Pour une amplitude constante et une géométrie simplifiée :

$$
\Delta K=Y\,\Delta\sigma\sqrt{\pi a},
\qquad
\frac{da}{dN}=C(\Delta K)^m.
$$

\(da/dN\) est l’avancement par cycle, \(C\) et \(m\) sont des paramètres empiriques du matériau et des conditions d’essai, et \(N\) désigne le nombre de cycles. Sur un diagramme logarithmique \(da/dN\) en fonction de \(\Delta K\), la loi de Paris décrit principalement la **région II**, approximativement linéaire en échelle log–log.

Une courbe typique de propagation par fatigue comporte trois régions : I, proche du seuil \(\Delta K_{th}\), avec une propagation très lente ; II, propagation stable approximativement décrite par Paris ; III, croissance accélérée à l’approche de l’instabilité. La loi de Paris ne décrit donc pas à elle seule toute la durée de vie en fatigue ni la rupture finale. ASTM E647 normalise la mesure des vitesses de propagation en fonction de \(\Delta K\) et indique que le rapport de charge, la température et l’environnement peuvent intervenir.

Le module intègre numériquement :

$$
N\approx\int_{a_0}^{a_1}\frac{da}{C\,[Y\,\Delta\sigma\sqrt{\pi a}]^m},
$$

avec des pas au point milieu entre la fissure initiale \(a_0\) et la longueur finale choisie \(a_1\). La longueur est convertie en mètres pendant l’intégration. Selon la convention de l’interface, \(da/dN\) est en m/cycle, \(\Delta K\) en MPa\(\sqrt{\mathrm m}\), et le coefficient saisi est \(C=(valeur)\times10^{-11}\;\mathrm{m/cycle}/(\mathrm{MPa}\sqrt{\mathrm m})^m\). Les unités de \(C\) varient avec \(m\) ; les valeurs d’exemple ne correspondent pas à un alliage réel.

Ce calcul est une **démonstration de sensibilité**, et non une prédiction de durée de vie d’un composant. Il suppose \(Y\) constant, une longueur de fissure représentative, un chargement d’amplitude constante et la validité de la loi de Paris sur tout l’intervalle intégré. Il exclut l’amorçage, le seuil, la fermeture de fissure, le rapport de charge \(R\), les séquences d’amplitude variable, les surcharges, les contraintes résiduelles, l’évolution de \(Y\), l’environnement, la fatigue-corrosion et la région III. ASTM E647 et les modèles sur toute la plage comme NASGRO montrent pourquoi des données et modèles supplémentaires sont nécessaires.

### 4. Essai Charpy et transition ductile-fragile

L’essai d’impact Charpy utilise une éprouvette entaillée, posée sur deux appuis et frappée par un pendule. On mesure l’énergie absorbée lors de la rupture sous chargement rapide et dans un état de contrainte multiaxial autour de l’entaille. ASTM E23 définit des méthodes d’essai de choc sur éprouvettes entaillées pour les matériaux métalliques.

Pour certains matériaux, notamment les métaux présentant une transition ductile-fragile, l’énergie absorbée et l’aspect de rupture évoluent avec la température : palier inférieur, intervalle de transition et palier supérieur. La température de transition dépend du critère choisi (énergie, pourcentage de faciès de clivage, expansion latérale, etc.), de la géométrie de l’éprouvette, de l’orientation et de la procédure. Il n’existe pas une définition universelle unique pour toutes les applications.

L’interface utilise uniquement une courbe logistique pédagogique :

$$
E(T)=E_L+\frac{E_U-E_L}{1+\exp[-(T-T_{50})/w]},
$$

où \(E_L\) et \(E_U\) sont les paliers choisis, \(T_{50}\) le point médian mathématique et \(w\) un paramètre de largeur. \(T_{50}\) n’est pas présenté comme une DBTT normalisée ni comme une mesure expérimentale.

**Charpy ne fournit pas directement \(K_{IC}\).** L’énergie d’impact et la ténacité à la rupture sont des grandeurs différentes et ne doivent pas être converties au moyen d’une relation universelle. Charpy peut comparer la réponse au choc ou vérifier des exigences définies pour un matériau/procédure donné, mais une évaluation de tolérance aux dommages exige un essai de ténacité à la rupture approprié.

### Portée et limites

Ce module est un outil pédagogique sans dépendance externe. Il n’analyse pas d’images réelles, ne détecte pas automatiquement l’origine d’une fissure et ne certifie pas les matériaux. Les constantes de Paris, le facteur géométrique, \(K_{IC}\) et les paliers Charpy sont des entrées illustratives. Ne pas l’utiliser pour la conception, l’inspection, l’acceptation des matériaux, l’évaluation de défauts ou des décisions de sécurité.

## Références / References / Références

- ASTM International, **ASTM E647-24**, *Standard Test Method for Measurement of Fatigue Crack Growth Rates*: https://store.astm.org/standards/e647. Measurement of crack-growth rate versus stress-intensity-factor range; load ratio and environmental variables matter.
- ASTM International, **ASTM E399-24**, *Standard Test Method for Linear-Elastic Plane-Strain Fracture Toughness of Metallic Materials*: https://store.astm.org/e0399-24.html. Validity conditions and determination of plane-strain fracture toughness \(K_{IC}\).
- ASTM International, **ASTM E23-25**, *Standard Test Methods for Notched Bar Impact Testing of Metallic Materials*: https://store.astm.org/standards/e23. Notched-bar impact testing and significance of Charpy-type results.
- NASA, *Fatigue Crack Growth* (NASA technical report, chapter on crack-growth regions): https://ntrs.nasa.gov/api/citations/20140008837/downloads/20140008837.pdf. Three regions of fatigue crack growth and the applicability of Paris law to region II.
- TWI, *Mechanical Testing – Notched Bar or Impact Testing*: https://www.twi-global.com/technical-knowledge/job-knowledge/mechanical-testing-notched-bar-or-impact-testing-071. Charpy procedure and the distinction between impact energy and fracture toughness.
- École des Mines d’Albi, *Fracture surfaces – The heart of crystalline materials*: https://nte.mines-albi.fr/SciMat/en/co/SM6uc1-4.html. Macroscopic and microscopic features of ductile, cleavage and intergranular fracture.
- University of Cantabria, *Materials – Tensile strength*, section 4.4, fractographic analysis: https://ocw.unican.es/pluginfile.php/2230/course/section/2118/topic_4.pdf. Educational overview of dimpled ductile fracture and brittle fracture morphologies.
