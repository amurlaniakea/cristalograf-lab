<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->
# Equilibrio y transformaciones de fase / Phase equilibrium / Équilibre des phases

## Español

### 1. Qué representa el módulo

El módulo usa hierro puro cerca de 1 bar como ejemplo de alotropía. Al calentar, la secuencia de referencia es:

| Intervalo aproximado | Fase | Estructura | Observación |
|---|---|---|---|
| 300–1185 K | α-Fe (ferrita) | BCC, `Im-3m` | Ferromagnético por debajo de unos 1043 K; paramagnético por encima. |
| 1185–1667 K | γ-Fe (austenita) | FCC, `Fm-3m` | Fase paramagnética en el intervalo de referencia. |
| 1667–1811 K | δ-Fe | BCC, `Im-3m` | Fase sólida de alta temperatura. |
| Desde unos 1811 K | Líquido | Sin red cristalina | Fusión. |

Los valores son temperaturas canónicas aproximadas de hierro puro a presión próxima a la ambiente; no describen un acero ni un diagrama Fe–C. La temperatura de Curie, aproximadamente 1043 K (770 °C), cambia el orden magnético del α-Fe, pero no cambia su red cristalográfica BCC. La denominación histórica β-Fe se ha usado para el estado BCC paramagnético. Existe un debate sobre si la diferencia de simetría magnética debe representarse como una fase distinta: Laughlin (2018) defiende esa distinción; este módulo enseña la secuencia cristalográfica convencional y no calcula grupos espaciales magnéticos.

### 2. Criterio de estabilidad

A temperatura y presión fijadas, la fase estable de un sistema puro es la que minimiza la energía libre molar de Gibbs:

$$
G_{\mathrm{estable}}(T,P)=\min_{\phi}\,G_{\phi}(T,P).
$$

En una transición de primer orden entre dos fases en equilibrio, sus potenciales químicos (o energías molares de Gibbs para una sustancia pura) son iguales. Una representación elemental a presión fija es:

$$
\Delta G_{\alpha\rightarrow\gamma}(T)=\Delta H_{\mathrm{tr}}-T\,\Delta S_{\mathrm{tr}},\qquad
T_{\mathrm{tr}}=\frac{\Delta H_{\mathrm{tr}}}{\Delta S_{\mathrm{tr}}}.
$$

**Importante:** las curvas dibujadas por este módulo son esquemáticas, relativas y sin unidades físicas. Se han construido para ilustrar el orden de estabilidad y los cruces en las temperaturas de referencia; no son funciones de Gibbs experimentales ni una evaluación CALPHAD.

### 3. Efecto de la presión: relación de Clapeyron

La pendiente local de una frontera de coexistencia de dos fases viene dada por:

$$
\frac{dP}{dT}=\frac{\Delta S}{\Delta V}
=\frac{\Delta H}{T\,\Delta V}.
$$

En la calculadora genérica, si $\Delta H$ se introduce en kJ·mol⁻¹, $T$ en K y $\Delta V$ en cm³·mol⁻¹, la pendiente resultante queda en GPa·K⁻¹ porque 1 kJ·cm⁻³ = 1 GPa. Para un pequeño cambio de presión se muestra la aproximación lineal:

$$
\Delta T\approx\frac{\Delta P}{dP/dT}.
$$

La calculadora no está ajustada a una frontera del hierro: el usuario introduce $\Delta H$ y $\Delta V$ en el mismo sentido de transición. Para obtener fronteras reales de Fe a alta presión se necesitan datos experimentales o funciones termodinámicas evaluadas.

### 4. Qué es CALPHAD

CALPHAD (*CALculation of PHAse Diagrams*) describe cada fase mediante funciones de energía de Gibbs parametrizadas y optimizadas frente a datos experimentales y termodinámicos. El presente laboratorio no contiene una base TDB ni ejecuta un cálculo CALPHAD: enseña el criterio de mínimo de $G$ y el significado de una frontera de fase.

### 5. Actividades

1. Mueve el control de temperatura desde α-Fe hasta γ-Fe y δ-Fe; identifica BCC → FCC → BCC.
2. Localiza el punto de Curie. Explica por qué cambia el magnetismo sin cambiar el grupo espacial BCC.
3. Compara la fase estable con las curvas esquemáticas de $G$; busca los cruces en 1185 K y 1667 K.
4. Cambia $\Delta H$, $\Delta V$ y $\Delta P$ en la calculadora de Clapeyron. Predice el signo de la pendiente antes de mirar el resultado.
5. Explica por qué un diagrama Fe–C no puede deducirse del diagrama de hierro puro.

### Límites del modelo

- El diagrama de hierro es una secuencia unidimensional de temperatura para hierro puro cerca de 1 bar, no un diagrama de composición, presión y temperatura.
- Las curvas de Gibbs son esquemas relativos con unidades arbitrarias; no representan calor específico, entropía, magnetismo, expansividad ni datos CALPHAD.
- La influencia de presión se explica con una calculadora genérica de Clapeyron; no modifica ni predice la secuencia de fases del hierro que aparece arriba.
- No se calculan cinética de transformación, nucleación, difusión, histéresis, metastabilidad, tamaño de grano ni efectos de aleación.
- La temperatura de Curie es una transición magnética, no una transformación de red BCC a otra red.

### Fuentes

1. Desai, P. D. (1986). “Thermodynamic Properties of Iron and Silicon”. *Journal of Physical and Chemical Reference Data*, 15, 967. DOI: [10.1063/1.555761](https://doi.org/10.1063/1.555761). Evaluación crítica de propiedades termodinámicas; resume las estructuras y temperaturas de transición del hierro.
2. Laughlin, D. E. (2018). “The β Iron Controversy Revisited”. *Journal of Phase Equilibria and Diffusion*, 39, 274–279. DOI: [10.1007/s11669-018-0638-z](https://doi.org/10.1007/s11669-018-0638-z). Discute el estado BCC paramagnético y su relación con el punto de Curie.
3. Patiño Douce, A. E. (2011). “Phase equilibrium and phase diagrams”. En *Thermodynamics of the Earth and Planets*, Cambridge University Press. DOI: [10.1017/CBO9780511974854.007](https://doi.org/10.1017/CBO9780511974854.007). Estabilidad de fases mediante la energía libre de Gibbs.
4. Abe, T. (2026). “CALPHAD”. *Netsu Sokutei*, 53(2), 71–77. DOI: [10.11311/jscta.53.2_71](https://doi.org/10.11311/jscta.53.2_71). Revisión del enfoque CALPHAD y de bases de funciones de Gibbs.

---

## English

### 1. What the module represents

The module uses pure iron near 1 bar as an allotropy example. On heating, the canonical reference sequence is:

| Approximate interval | Phase | Structure | Note |
|---|---|---|---|
| 300–1185 K | α-Fe (ferrite) | BCC, `Im-3m` | Ferromagnetic below about 1043 K; paramagnetic above. |
| 1185–1667 K | γ-Fe (austenite) | FCC, `Fm-3m` | Paramagnetic in the reference interval. |
| 1667–1811 K | δ-Fe | BCC, `Im-3m` | High-temperature solid phase. |
| Above about 1811 K | Liquid | No crystal lattice | Melting. |

These are approximate canonical temperatures for pure iron near ambient pressure; they do not describe steel or an Fe–C diagram. The Curie temperature, about 1043 K (770 °C), changes magnetic order in α-Fe but not its crystallographic BCC lattice. The historical label β-Fe has been used for paramagnetic BCC iron. Whether the change in magnetic symmetry should be represented as a distinct phase is debated: Laughlin (2018) argues for that distinction; this module teaches the conventional crystallographic sequence and does not calculate magnetic space groups.

### 2. Stability criterion

At fixed temperature and pressure, the stable phase of a pure system is the one with the minimum molar Gibbs free energy:

$$
G_{\mathrm{stable}}(T,P)=\min_{\phi}\,G_{\phi}(T,P).
$$

At a first-order transition, the chemical potentials (or molar Gibbs energies for a pure substance) of the coexisting phases are equal. A simple fixed-pressure representation is:

$$
\Delta G_{\alpha\rightarrow\gamma}(T)=\Delta H_{\mathrm{tr}}-T\,\Delta S_{\mathrm{tr}},\qquad
T_{\mathrm{tr}}=\frac{\Delta H_{\mathrm{tr}}}{\Delta S_{\mathrm{tr}}}.
$$

**Important:** the plotted curves are schematic, relative and dimensionless. They illustrate stability ordering and crossings at the reference temperatures; they are not experimental Gibbs functions or a CALPHAD assessment.

### 3. Pressure effect: Clapeyron relation

The local slope of a two-phase coexistence boundary is:

$$
\frac{dP}{dT}=\frac{\Delta S}{\Delta V}
=\frac{\Delta H}{T\,\Delta V}.
$$

In the generic calculator, entering $\Delta H$ in kJ·mol⁻¹, $T$ in K and $\Delta V$ in cm³·mol⁻¹ gives GPa·K⁻¹, because 1 kJ·cm⁻³ = 1 GPa. For a small pressure change, the displayed local estimate is:

$$
\Delta T\approx\frac{\Delta P}{dP/dT}.
$$

The calculator is not fitted to an iron boundary: users enter $\Delta H$ and $\Delta V$ with the same phase-transition direction. Real high-pressure iron boundaries require experimental data or assessed thermodynamic functions.

### 4. What CALPHAD means

CALPHAD (*CALculation of PHAse Diagrams*) describes each phase with parameterized Gibbs-energy functions assessed against experimental and thermodynamic data. This lab contains no TDB database and does not run CALPHAD; it teaches the minimum-$G$ criterion and the meaning of a phase boundary.

### 5. Classroom activities

1. Move the temperature control through α-Fe, γ-Fe and δ-Fe; identify BCC → FCC → BCC.
2. Locate the Curie point. Explain why magnetism changes while the BCC space group remains.
3. Compare the stable phase with the schematic $G$ curves and locate the crossings at 1185 K and 1667 K.
4. Change $\Delta H$, $\Delta V$ and $\Delta P$ in the Clapeyron calculator. Predict the slope sign first.
5. Explain why an Fe–C diagram cannot be inferred from the pure-iron diagram.

### Model boundaries

- The iron diagram is a one-dimensional temperature sequence for pure iron near 1 bar, not a composition–pressure–temperature diagram.
- Gibbs curves are relative sketches in arbitrary units; they do not represent heat capacity, entropy, magnetism, thermal expansion or CALPHAD data.
- Pressure is discussed through a generic Clapeyron calculator; it does not modify or predict the iron phase sequence shown above.
- Transformation kinetics, nucleation, diffusion, hysteresis, metastability, grain-size effects and alloying are not calculated.
- The Curie point is a magnetic transition, not a BCC-to-other-lattice transformation.

### Sources

1. Desai, P. D. (1986). “Thermodynamic Properties of Iron and Silicon”. *Journal of Physical and Chemical Reference Data*, 15, 967. DOI: [10.1063/1.555761](https://doi.org/10.1063/1.555761).
2. Laughlin, D. E. (2018). “The β Iron Controversy Revisited”. *Journal of Phase Equilibria and Diffusion*, 39, 274–279. DOI: [10.1007/s11669-018-0638-z](https://doi.org/10.1007/s11669-018-0638-z).
3. Patiño Douce, A. E. (2011). “Phase equilibrium and phase diagrams”. *Thermodynamics of the Earth and Planets*. DOI: [10.1017/CBO9780511974854.007](https://doi.org/10.1017/CBO9780511974854.007).
4. Abe, T. (2026). “CALPHAD”. *Netsu Sokutei*, 53(2), 71–77. DOI: [10.11311/jscta.53.2_71](https://doi.org/10.11311/jscta.53.2_71).

---

## Français

### 1. Ce que représente le module

Le module utilise le fer pur près de 1 bar comme exemple d’allotropie. Lors du chauffage, la séquence de référence est :

| Intervalle approximatif | Phase | Structure | Remarque |
|---|---|---|---|
| 300–1185 K | α-Fe (ferrite) | BCC, `Im-3m` | Ferromagnétique sous environ 1043 K ; paramagnétique au-dessus. |
| 1185–1667 K | γ-Fe (austénite) | FCC, `Fm-3m` | Paramagnétique dans l’intervalle de référence. |
| 1667–1811 K | δ-Fe | BCC, `Im-3m` | Phase solide à haute température. |
| Au-dessus d’environ 1811 K | Liquide | Pas de réseau cristallin | Fusion. |

Ces températures sont des valeurs canoniques approximatives pour le fer pur près de la pression ambiante ; elles ne décrivent ni un acier ni un diagramme Fe–C. La température de Curie, environ 1043 K (770 °C), modifie l’ordre magnétique de α-Fe mais pas son réseau cristallographique BCC. Le terme historique β-Fe a désigné le fer BCC paramagnétique. La question de savoir si le changement de symétrie magnétique doit être représenté comme une phase distincte reste débattue : Laughlin (2018) défend cette distinction ; ce module présente la séquence cristallographique conventionnelle et ne calcule pas les groupes d’espace magnétiques.

### 2. Critère de stabilité

À température et pression fixées, la phase stable d’un système pur est celle qui minimise l’énergie libre molaire de Gibbs :

$$
G_{\mathrm{stable}}(T,P)=\min_{\phi}\,G_{\phi}(T,P).
$$

Lors d’une transition du premier ordre, les potentiels chimiques (ou les énergies molaires de Gibbs pour un corps pur) des phases coexistantes sont égaux. Une représentation simple à pression fixée est :

$$
\Delta G_{\alpha\rightarrow\gamma}(T)=\Delta H_{\mathrm{tr}}-T\,\Delta S_{\mathrm{tr}},\qquad
T_{\mathrm{tr}}=\frac{\Delta H_{\mathrm{tr}}}{\Delta S_{\mathrm{tr}}}.
$$

**Important :** les courbes tracées sont schématiques, relatives et sans dimension. Elles illustrent l’ordre de stabilité et les croisements aux températures de référence ; ce ne sont ni des fonctions de Gibbs expérimentales ni une évaluation CALPHAD.

### 3. Effet de la pression : relation de Clapeyron

La pente locale d’une frontière de coexistence entre deux phases est :

$$
\frac{dP}{dT}=\frac{\Delta S}{\Delta V}
=\frac{\Delta H}{T\,\Delta V}.
$$

Dans le calculateur générique, saisir $\Delta H$ en kJ·mol⁻¹, $T$ en K et $\Delta V$ en cm³·mol⁻¹ donne une pente en GPa·K⁻¹, car 1 kJ·cm⁻³ = 1 GPa. Pour une petite variation de pression, l’estimation locale est :

$$
\Delta T\approx\frac{\Delta P}{dP/dT}.
$$

Le calculateur n’est pas ajusté à une frontière du fer : l’utilisateur saisit $\Delta H$ et $\Delta V$ dans le même sens de transition. Les frontières réelles du fer à haute pression nécessitent des données expérimentales ou des fonctions thermodynamiques évaluées.

### 4. Que signifie CALPHAD ?

CALPHAD (*CALculation of PHAse Diagrams*) décrit chaque phase par des fonctions d’énergie de Gibbs paramétrées et évaluées à partir de données expérimentales et thermodynamiques. Ce laboratoire ne contient pas de base TDB et n’exécute pas CALPHAD ; il enseigne le critère du minimum de $G$ et la signification d’une frontière de phase.

### 5. Activités pédagogiques

1. Déplacez le curseur de température à travers α-Fe, γ-Fe et δ-Fe ; identifiez BCC → FCC → BCC.
2. Repérez le point de Curie. Expliquez pourquoi le magnétisme change sans changement du groupe spatial BCC.
3. Comparez la phase stable aux courbes schématiques de $G$ et repérez les croisements à 1185 K et 1667 K.
4. Modifiez $\Delta H$, $\Delta V$ et $\Delta P$ dans le calculateur de Clapeyron. Prévoyez d’abord le signe de la pente.
5. Expliquez pourquoi un diagramme Fe–C ne peut pas être déduit du diagramme du fer pur.

### Limites du modèle

- Le diagramme du fer est une séquence unidimensionnelle en température pour le fer pur près de 1 bar, et non un diagramme composition–pression–température.
- Les courbes de Gibbs sont des schémas relatifs en unités arbitraires ; elles ne représentent ni capacité thermique, ni entropie, ni magnétisme, ni dilatation thermique, ni données CALPHAD.
- La pression est abordée avec un calculateur générique de Clapeyron ; elle ne modifie ni ne prédit la séquence de phases du fer affichée ci-dessus.
- La cinétique des transformations, la nucléation, la diffusion, l’hystérésis, la métastabilité, la taille des grains et les effets d’alliage ne sont pas calculés.
- Le point de Curie est une transition magnétique, pas une transformation du réseau BCC.

### Sources

1. Desai, P. D. (1986). “Thermodynamic Properties of Iron and Silicon”. *Journal of Physical and Chemical Reference Data*, 15, 967. DOI : [10.1063/1.555761](https://doi.org/10.1063/1.555761).
2. Laughlin, D. E. (2018). “The β Iron Controversy Revisited”. *Journal of Phase Equilibria and Diffusion*, 39, 274–279. DOI : [10.1007/s11669-018-0638-z](https://doi.org/10.1007/s11669-018-0638-z).
3. Patiño Douce, A. E. (2011). “Phase equilibrium and phase diagrams”. *Thermodynamics of the Earth and Planets*. DOI : [10.1017/CBO9780511974854.007](https://doi.org/10.1017/CBO9780511974854.007).
4. Abe, T. (2026). “CALPHAD”. *Netsu Sokutei*, 53(2), 71–77. DOI : [10.11311/jscta.53.2_71](https://doi.org/10.11311/jscta.53.2_71).
