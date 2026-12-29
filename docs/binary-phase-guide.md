<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2026 Pedro Sordo Martínez -->
# Binary A–B phase-diagram laboratory / Laboratorio de diagramas binarios

## Español

### Objetivo

Este módulo enseña el equilibrio sólido–líquido de un sistema binario **isomorfo ideal** A–B. Se supone miscibilidad completa en una única solución sólida sustitucional α y en una única solución líquida L. El usuario modifica las temperaturas de fusión puras, las entalpías de fusión, la composición global y la temperatura; el motor calcula las composiciones de equilibrio, la línea de enlace y las fracciones molares de fase.

Los valores iniciales (A: 900 K y 10 kJ mol⁻¹; B: 1500 K y 15 kJ mol⁻¹) son **parámetros didácticos elegidos para generar una región bifásica visible**. No describen Cu–Ni, ni ningún otro par real.

### Modelo termodinámico

Para cada fase φ (sólida α o líquida L), la energía libre molar de una solución binaria ideal es:

$$
G^\phi=x_A G_A^\phi+x_B G_B^\phi+RT\left(x_A\ln x_A+x_B\ln x_B\right),\qquad x_A+x_B=1.
$$

Se supone que la diferencia entre las energías libres molares de los componentes puros al fundir es:

$$
G_i^L-G_i^\alpha=\Delta H_{\mathrm{fus},i}\left(1-\frac{T}{T_{m,i}}\right),
$$

con entalpía de fusión constante y diferencia de capacidades caloríficas de fusión despreciable. La igualdad de potenciales químicos de A y B entre α y L da:

$$
K_i(T)=\frac{x_i^L}{x_i^\alpha}=\exp\left[\frac{\Delta H_{\mathrm{fus},i}}{R}\left(\frac{1}{T_{m,i}}-\frac{1}{T}\right)\right].
$$

Como $x_A+x_B=1$, las composiciones en la línea de enlace se obtienen de:

$$
x_A^\alpha=\frac{1-K_B}{K_A-K_B},\qquad x_A^L=K_Ax_A^\alpha.
$$

El *solidus* es la composición de la solución sólida $x_A^\alpha(T)$; el *liquidus* es la composición del líquido $x_A^L(T)$. En una aleación de composición global $x_0$ situada entre ambos extremos, la regla de la palanca proporciona fracciones molares:

$$
f_L=\frac{x_0-x_A^\alpha}{x_A^L-x_A^\alpha},\qquad f_\alpha=\frac{x_A^L-x_0}{x_A^L-x_A^\alpha},\qquad f_L+f_\alpha=1.
$$

Ejemplo de referencia con los parámetros iniciales, a 1100 K y $x_0=0.64$:

- $x_A^\alpha\approx0.5629$ y $x_A^L\approx0.7178$.
- $f_L\approx0.4977$ y $f_\alpha\approx0.5023$ (fracciones molares).
- El balance $f_Lx_A^L+f_\alpha x_A^\alpha=x_0$ se satisface.

### Qué representa y qué no

- Las composiciones son **fracciones molares de A**, no porcentajes en masa.
- El modelo supone soluciones ideales en ambas fases; el término de Gibbs de exceso es cero.
- No se incluyen eutécticos, peritécticos, compuestos intermetálicos, ordenamiento, brechas de miscibilidad, fases sólidas adicionales ni transformaciones sólido–sólido.
- Se ignora la dependencia de las entalpías y capacidades caloríficas con la temperatura; tampoco se modelan presión variable, magnetismo, difusión, nucleación, crecimiento dendrítico, segregación ni cinética.
- No es una evaluación CALPHAD ni un diagrama experimental. Para sistemas reales se necesitan datos termodinámicos evaluados y la minimización de la energía libre de todas las fases pertinentes.
- En el punto de fusión de un componente puro, una línea de enlace puede colapsar a longitud cero. En ese caso las fracciones de fase no quedan determinadas por la regla de la palanca; la interfaz muestra «—» en lugar de inventar porcentajes.
- Si los dos componentes tienen exactamente los mismos parámetros de fusión, el modelo no genera una lente bifásica binaria resoluble.

### Uso docente sugerido

1. Mantener los parámetros iniciales y variar la temperatura entre los dos puntos de fusión puros.
2. Identificar los extremos de la línea de enlace sobre solidus y liquidus.
3. Elegir $x_0$ dentro de la región α + L y calcular $f_L$ y $f_\alpha$.
4. Comprobar el balance de composición y que las fracciones suman uno.
5. Intercambiar los puntos de fusión de A y B: la orientación de la línea de enlace cambia, pero el balance debe seguir funcionando.
6. Igualar los dos puntos de fusión y discutir por qué desaparece la región bifásica diferenciada.

### Fuentes

- Kattner, U. R. (1997). “The thermodynamic modeling of multicomponent phase equilibria”. *JOM*, 49(12), 14–19. DOI: [10.1007/s11837-997-0024-5](https://doi.org/10.1007/s11837-997-0024-5). [NIST record](https://www.metallurgy.nist.gov/phase/papers/jom/thermo_model.html). Introducción al modelado de diagramas y a la minimización de Gibbs/CALPHAD.
- Kőrösy, G., Roósz, A. & Mende, T. (2024). “The Concept of the Estimation of Phase Diagrams, Part I: Binary Equilibrium Phase Diagrams”. *Metals*, 14(11), 1266. DOI: [10.3390/met14111266](https://doi.org/10.3390/met14111266). Discute soluciones ideales, equilibrio binario, liquidus y solidus.
- Pelton, A. D. (2020). “Temperature–Composition Phase Diagrams”. *Phase Transitions in Materials*, Cambridge University Press, pp. 21–58. DOI: [10.1017/9781108641449.004](https://doi.org/10.1017/9781108641449.004). Diagramas T–composición, construcción de tangentes comunes y regla de la palanca.

## English

### Purpose

This module teaches solid–liquid equilibrium in an **ideal isomorphous binary A–B system**. Complete miscibility is assumed in one substitutional solid solution α and one liquid solution L. Users edit the pure-component melting temperatures, fusion enthalpies, overall composition and temperature; the engine calculates equilibrium compositions, the tie-line and phase mole fractions.

The initial values (A: 900 K and 10 kJ mol⁻¹; B: 1500 K and 15 kJ mol⁻¹) are **teaching parameters selected to make a visible two-phase field**. They do not describe Cu–Ni or any other real alloy.

### Thermodynamic model

For phase φ (solid α or liquid L), the molar Gibbs energy of an ideal binary solution is:

$$
G^\phi=x_A G_A^\phi+x_B G_B^\phi+RT\left(x_A\ln x_A+x_B\ln x_B\right),\qquad x_A+x_B=1.
$$

The pure-component fusion Gibbs-energy difference is approximated by:

$$
G_i^L-G_i^\alpha=\Delta H_{\mathrm{fus},i}\left(1-\frac{T}{T_{m,i}}\right),
$$

assuming constant fusion enthalpy and negligible fusion heat-capacity difference. Equality of the chemical potentials of A and B in α and L gives:

$$
K_i(T)=\frac{x_i^L}{x_i^\alpha}=\exp\left[\frac{\Delta H_{\mathrm{fus},i}}{R}\left(\frac{1}{T_{m,i}}-\frac{1}{T}\right)\right].
$$

Using $x_A+x_B=1$, the tie-line compositions are:

$$
x_A^\alpha=\frac{1-K_B}{K_A-K_B},\qquad x_A^L=K_Ax_A^\alpha.
$$

The *solidus* is the solid-solution composition $x_A^\alpha(T)$; the *liquidus* is the liquid composition $x_A^L(T)$. For an overall alloy composition $x_0$ between the endpoints, the lever rule gives phase mole fractions:

$$
f_L=\frac{x_0-x_A^\alpha}{x_A^L-x_A^\alpha},\qquad f_\alpha=\frac{x_A^L-x_0}{x_A^L-x_A^\alpha},\qquad f_L+f_\alpha=1.
$$

Reference example with the default parameters, at 1100 K and $x_0=0.64$:

- $x_A^\alpha\approx0.5629$ and $x_A^L\approx0.7178$.
- $f_L\approx0.4977$ and $f_\alpha\approx0.5023$ (mole fractions).
- The composition balance $f_Lx_A^L+f_\alpha x_A^\alpha=x_0$ is satisfied.

### Scope and limitations

- Compositions are **mole fractions of A**, not weight percentages.
- Both phases are ideal solutions; the excess Gibbs-energy term is zero.
- Eutectics, peritectics, intermetallic compounds, ordering, miscibility gaps, additional solid phases and solid–solid transformations are not included.
- Temperature-dependent enthalpies/heat capacities, variable pressure, magnetism, diffusion, nucleation, dendritic growth, segregation and kinetics are not modelled.
- This is not a CALPHAD assessment or an experimental phase diagram. Real systems require assessed thermodynamic data and minimization of the Gibbs energy across all relevant phases.
- At a pure-component melting point, a tie-line may collapse to zero length. The lever rule then cannot determine phase fractions; the interface displays “—” rather than fabricated percentages.
- If both components have identical melting parameters, the model has no resolvable binary two-phase lens.

### Suggested classroom activity

1. Keep the default parameters and vary temperature between the pure-component melting points.
2. Locate the tie-line endpoints on the solidus and liquidus.
3. Choose $x_0$ inside α + L and calculate $f_L$ and $f_\alpha$.
4. Verify the composition balance and that the fractions sum to one.
5. Swap the melting points of A and B: the tie-line orientation changes, but the balance must still hold.
6. Set both melting points equal and discuss why the distinct two-phase field disappears.

### Sources

- Kattner, U. R. (1997). “The thermodynamic modeling of multicomponent phase equilibria”. *JOM*, 49(12), 14–19. DOI: [10.1007/s11837-997-0024-5](https://doi.org/10.1007/s11837-997-0024-5). [NIST record](https://www.metallurgy.nist.gov/phase/papers/jom/thermo_model.html).
- Kőrösy, G., Roósz, A. & Mende, T. (2024). “The Concept of the Estimation of Phase Diagrams, Part I: Binary Equilibrium Phase Diagrams”. *Metals*, 14(11), 1266. DOI: [10.3390/met14111266](https://doi.org/10.3390/met14111266).
- Pelton, A. D. (2020). “Temperature–Composition Phase Diagrams”. *Phase Transitions in Materials*, Cambridge University Press, pp. 21–58. DOI: [10.1017/9781108641449.004](https://doi.org/10.1017/9781108641449.004).

## Français

### Objectif

Ce module présente l’équilibre solide–liquide d’un système binaire A–B **isomorphe idéal**. La miscibilité est supposée complète dans une solution solide substitutionnelle α et une solution liquide L. L’utilisateur modifie les températures de fusion pures, les enthalpies de fusion, la composition globale et la température ; le moteur calcule les compositions d’équilibre, la ligne de liaison et les fractions molaires des phases.

Les valeurs initiales (A : 900 K et 10 kJ mol⁻¹ ; B : 1500 K et 15 kJ mol⁻¹) sont des **paramètres pédagogiques choisis pour rendre visible le domaine biphasé**. Elles ne décrivent ni Cu–Ni ni un autre alliage réel.

### Modèle thermodynamique

Pour une phase φ (solide α ou liquide L), l’énergie libre molaire d’une solution binaire idéale est :

$$
G^\phi=x_A G_A^\phi+x_B G_B^\phi+RT\left(x_A\ln x_A+x_B\ln x_B\right),\qquad x_A+x_B=1.
$$

La différence d’énergie libre de fusion du composant pur est approximée par :

$$
G_i^L-G_i^\alpha=\Delta H_{\mathrm{fus},i}\left(1-\frac{T}{T_{m,i}}\right),
$$

en supposant une enthalpie de fusion constante et une différence de capacité calorifique de fusion négligeable. L’égalité des potentiels chimiques de A et B entre α et L donne :

$$
K_i(T)=\frac{x_i^L}{x_i^\alpha}=\exp\left[\frac{\Delta H_{\mathrm{fus},i}}{R}\left(\frac{1}{T_{m,i}}-\frac{1}{T}\right)\right].
$$

Avec $x_A+x_B=1$, les compositions aux extrémités de la ligne de liaison sont :

$$
x_A^\alpha=\frac{1-K_B}{K_A-K_B},\qquad x_A^L=K_Ax_A^\alpha.
$$

Le *solidus* est la composition de la solution solide $x_A^\alpha(T)$ ; le *liquidus* est la composition du liquide $x_A^L(T)$. Pour une composition globale $x_0$ située entre les deux extrémités, la règle du levier donne les fractions molaires :

$$
f_L=\frac{x_0-x_A^\alpha}{x_A^L-x_A^\alpha},\qquad f_\alpha=\frac{x_A^L-x_0}{x_A^L-x_A^\alpha},\qquad f_L+f_\alpha=1.
$$

Exemple avec les paramètres initiaux, à 1100 K et $x_0=0.64$ :

- $x_A^\alpha\approx0.5629$ et $x_A^L\approx0.7178$.
- $f_L\approx0.4977$ et $f_\alpha\approx0.5023$ (fractions molaires).
- Le bilan $f_Lx_A^L+f_\alpha x_A^\alpha=x_0$ est satisfait.

### Portée et limites

- Les compositions sont des **fractions molaires de A**, et non des pourcentages massiques.
- Les deux phases sont idéales ; le terme d’énergie libre d’excès est nul.
- Les eutectiques, péritectiques, composés intermétalliques, phénomènes d’ordre, lacunes de miscibilité, phases solides supplémentaires et transformations solide–solide ne sont pas inclus.
- Les enthalpies/capacités calorifiques dépendant de la température, la pression variable, le magnétisme, la diffusion, la nucléation, la croissance dendritique, la ségrégation et la cinétique ne sont pas modélisés.
- Il ne s’agit ni d’une évaluation CALPHAD ni d’un diagramme expérimental. Un système réel nécessite des données thermodynamiques évaluées et la minimisation de Gibbs pour toutes les phases pertinentes.
- Au point de fusion d’un composant pur, une ligne de liaison peut se réduire à une longueur nulle. La règle du levier ne détermine alors pas les fractions ; l’interface affiche « — » au lieu d’inventer des pourcentages.
- Si les deux composants ont des paramètres de fusion identiques, le modèle ne produit pas de lentille biphasée résoluble.

### Activité pédagogique suggérée

1. Conserver les paramètres initiaux et faire varier la température entre les points de fusion purs.
2. Repérer les extrémités de la ligne de liaison sur le solidus et le liquidus.
3. Choisir $x_0$ dans α + L et calculer $f_L$ et $f_\alpha$.
4. Vérifier le bilan de composition et la somme des fractions.
5. Inverser les températures de fusion de A et B : l’orientation change, mais le bilan reste valable.
6. Égaliser les deux températures de fusion et discuter la disparition du domaine biphasé distinct.

### Sources

- Kattner, U. R. (1997). “The thermodynamic modeling of multicomponent phase equilibria”. *JOM*, 49(12), 14–19. DOI : [10.1007/s11837-997-0024-5](https://doi.org/10.1007/s11837-997-0024-5). [Notice NIST](https://www.metallurgy.nist.gov/phase/papers/jom/thermo_model.html).
- Kőrösy, G., Roósz, A. & Mende, T. (2024). “The Concept of the Estimation of Phase Diagrams, Part I: Binary Equilibrium Phase Diagrams”. *Metals*, 14(11), 1266. DOI : [10.3390/met14111266](https://doi.org/10.3390/met14111266).
- Pelton, A. D. (2020). “Temperature–Composition Phase Diagrams”. *Phase Transitions in Materials*, Cambridge University Press, pp. 21–58. DOI : [10.1017/9781108641449.004](https://doi.org/10.1017/9781108641449.004).
