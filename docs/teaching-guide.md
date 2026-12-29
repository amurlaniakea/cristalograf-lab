<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->

# Crystal-Lattice-Lab · Teaching guide

This guide accompanies the interactive field guide in `index.html`. The examples identify a **specific material phase and its reported space group**; they are not claims that an element or compound always has one crystal structure.

## Español

### Secuencia de aprendizaje

1. **Simetría:** selecciona un tipo de Bravais y comprueba las restricciones de longitudes y ángulos.
2. **Centrado:** cuenta las contribuciones de esquinas, caras y/o centro del cuerpo. El resultado es el número de puntos de red de la celda convencional, no necesariamente el número de átomos.
3. **Estructura:** añade mentalmente una base (motivo) a cada punto de red. La estructura cristalina es red + base.
4. **Orientación:** cambia `(hkl)`, identifica los interceptos y distingue una familia de planos `{hkl}` de un plano concreto `(hkl)`.
5. **Realidad material:** contrasta el modelo ideal con un grupo espacial, la fase y las condiciones experimentales de un material real.

### Las 14 redes y sus puntos por celda convencional

| Tipo | Sistema | Centrado | Puntos | Restricción métrica de referencia |
|---|---|---:|---:|---|
| aP | Triclínico | P | 1 | a, b, c y α, β, γ sin restricciones de igualdad/ortogonalidad |
| mP | Monoclínico | P | 1 | dos ángulos rectos y uno oblicuo |
| mC | Monoclínico | C | 2 | dos ángulos rectos y uno oblicuo |
| oP | Ortorrómbico | P | 1 | a ≠ b ≠ c; todos los ángulos 90° |
| oC | Ortorrómbico | C | 2 | a ≠ b ≠ c; todos los ángulos 90° |
| oI | Ortorrómbico | I | 2 | a ≠ b ≠ c; todos los ángulos 90° |
| oF | Ortorrómbico | F | 4 | a ≠ b ≠ c; todos los ángulos 90° |
| tP | Tetragonal | P | 1 | a = b ≠ c; todos los ángulos 90° |
| tI | Tetragonal | I | 2 | a = b ≠ c; todos los ángulos 90° |
| hP | Hexagonal | P | 1 | a = b ≠ c; α = β = 90°, γ = 120° |
| hR | Trigonal/romboédrico | R | 3 | red R mostrada en ejes hexagonales |
| cP | Cúbico | P | 1 | a = b = c; todos los ángulos 90° |
| cI | Cúbico | I | 2 | a = b = c; todos los ángulos 90° |
| cF | Cúbico | F | 4 | a = b = c; todos los ángulos 90° |

Los símbolos P, I, F, C y R describen traslaciones de red. En nomenclatura independiente del ajuste, IUCr también utiliza mS y oS para centrados de cara lateral; el visor conserva mC y oC como etiquetas de los ajustes convencionales usados en sus coordenadas.

### Ejemplos estructurales documentados

| Tipo | Ejemplo | Grupo espacial / aclaración |
|---|---|---|
| aP | Calcanthita, CuSO₄·5H₂O | P1 |
| mP | Baddeleyita, ZrO₂ | P2₁/c |
| mC | Yeso, CaSO₄·2H₂O | C2/c |
| oP | Celestina, SrSO₄ | Pnma |
| oC | Uranio α | Cmcm |
| oI | Sin ejemplo único asignado | Verificar el grupo espacial/CIF; no deducirlo de una ilustración |
| oF | Azufre α, S₈ | Fddd; la base contiene moléculas S₈ |
| tP | Rutilo, TiO₂ | P4₂/mnm |
| tI | Estaño β | I4₁/amd |
| hP | Magnesio | Estructura HCP: red hP más base de dos sitios en la celda primitiva |
| hR | Calcita, CaCO₃ | R-3c, ajuste hexagonal |
| cP | Polonio α | Ejemplo clásico de cúbica simple |
| cI | Hierro α y wolframio | BCC/cI en las fases indicadas |
| cF | Cobre, aluminio y níquel | FCC/cF en las fases indicadas |

**Cuidado con los ejemplos:** el azufre α tiene moléculas S₈ por celda convencional; no es una colección de esferas monoatómicas. HCP requiere una base de dos sitios sobre hP. En CsCl la red de Bravais es cúbica P con una base de dos especies, no cI; NaCl se describe como FCC más una base iónica. La estructura no se obtiene mirando solamente el dibujo de una celda.

Para consultar parámetros de celda, coordenadas de base, condiciones experimentales y fuentes de los presets de Cu, α-Fe, Mg, Si y NaCl, véase [Ejemplos de materiales](material-examples.md).

### Lectura de los índices de Miller

Para un plano cuyos interceptos son `a/h`, `b/k` y `c/l`, los índices son los recíprocos de los interceptos expresados en unidades de los vectores de red. En coordenadas fraccionarias:

\[
 hx + ky + lz = C.
\]

- Un índice cero representa un intercepto infinito: el plano es paralelo al eje correspondiente.
- Un índice negativo sitúa el intercepto en el semieje negativo.
- `(hkl)` designa una orientación/plano de la familia; `{hkl}` se usa para la familia de planos equivalentes por simetría.
- La normal física se expresa con la red recíproca: `h a* + k b* + l c*`. En general no debe confundirse `[hkl]` con la normal cartesiana.

El visor desplaza un representante de la familia para que cruce el centro de la celda. Mantiene la orientación y no afirma que el plano dibujado tenga siempre `C = 1`.

### Fuentes y lecturas

- IUCr, [Miller indices — Online Dictionary of Crystallography](https://dictionary.iucr.org/Miller_indices).
- IUCr, [The reciprocal lattice — Teaching Pamphlet](https://www.iucr.org/what-we-do/education/pamphlets/reciprocal-lattice).
- IUCr, [Nomenclature for crystal families and Bravais-lattice types](https://www.iucr.org/who-we-are/commissions/commission-on-crystallographic-nomenclature/published-reports/bravais).
- Novelli et al. (2022), *Use of a miniature diamond-anvil cell in a joint X-ray and neutron high-pressure study on copper sulfate pentahydrate*. DOI: [10.1107/S2052252521010708](https://doi.org/10.1107/S2052252521010708).
- U.S. Department of Energy, *Fundamentals Handbook: Material Science*, DOE-HDBK-1017/1-93, [PDF](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1017-93_VOL1.pdf).
- AFLOW, [Gypsum crystallographic prototype](https://aflow.org/prototype-encyclopedia/AB4C6D_mC48_15_e_2f_3f_e-001/).
- Aalto University, [Allotropy of tin](https://wiki.aalto.fi/spaces/SSC/pages/203118913/Allotropy+of+tin), [Rutile TiO₂](https://wiki.aalto.fi/spaces/SSC/pages/133893766/TiO2+Rutile), [Allotropy of sulfur](https://wiki.aalto.fi/spaces/SSC/pages/203118920/Allotropy+of+sulfur) and [Calcite](https://wiki.aalto.fi/spaces/SSC/pages/416451945/Calcite).
- University of Sheffield, [Uranium crystal structure](https://www.webelements.com/uranium/crystal_structure.html).

## English

### Learning sequence

1. **Symmetry:** select a Bravais type and inspect its length and angle constraints.
2. **Centring:** count corner, face and/or body-centre contributions. This gives lattice points in the conventional cell, not automatically atoms.
3. **Structure:** imagine an atomic basis (motif) attached to every lattice point. Crystal structure = lattice + basis.
4. **Orientation:** change `(hkl)`, read the intercepts, and distinguish one plane `(hkl)` from a symmetry-related family `{hkl}`.
5. **Material reality:** compare the ideal model with a material's space group, phase and experimental conditions.

### The 14 lattices

| Type | Crystal system | Centring | Points per conventional cell |
|---|---|---:|---:|
| aP | Triclinic | P | 1 |
| mP | Monoclinic | P | 1 |
| mC | Monoclinic | C | 2 |
| oP | Orthorhombic | P | 1 |
| oC | Orthorhombic | C | 2 |
| oI | Orthorhombic | I | 2 |
| oF | Orthorhombic | F | 4 |
| tP | Tetragonal | P | 1 |
| tI | Tetragonal | I | 2 |
| hP | Hexagonal | P | 1 |
| hR | Trigonal/rhombohedral | R | 3 in the hexagonal setting shown |
| cP | Cubic | P | 1 |
| cI | Cubic | I | 2 |
| cF | Cubic | F | 4 |

### Documented structure examples

Chalcanthite CuSO₄·5H₂O (P1, aP); baddeleyite ZrO₂ (P2₁/c, mP); gypsum CaSO₄·2H₂O (C2/c, mC); celestite SrSO₄ (Pnma, oP); α-uranium (Cmcm, oC); α-sulfur S₈ (Fddd, oF); rutile TiO₂ (P4₂/mnm, tP); β-tin (I4₁/amd, tI); magnesium HCP (hP plus a two-site basis); calcite CaCO₃ (R-3c, hR); α-polonium (cP); α-iron and tungsten (cI); copper, aluminum and nickel (cF). No single oI material is assigned in this guide: verify a candidate from its space-group translation lattice or CIF rather than guessing from a drawing.

The phase and conditions matter. α-sulfur contains S₈ molecules in its conventional cell; HCP is a two-site basis on hP. CsCl is simple-cubic Bravais plus a two-species basis, not cI; NaCl is FCC plus an ionic basis.

For the unit-cell parameters, basis coordinates, experimental conditions and sources behind the Cu, α-Fe, Mg, Si and NaCl presets, see [Material examples](material-examples.md).

### Miller indices

For intercepts `a/h`, `b/k`, `c/l`, the indices are the reciprocals of the intercepts expressed in lattice-vector units. In fractional coordinates:

\[
 hx + ky + lz = C.
\]

A zero index means an infinite intercept (parallel plane); a negative index puts the intercept on the negative semiaxis. `(hkl)` identifies an orientation/plane and `{hkl}` a symmetry-related family. The physical plane normal is `h a* + k b* + l c*` in the reciprocal basis; it is not generally the direct-space direction `[hkl]`. The viewer translates one representative plane through the cell centre while preserving its orientation.

### References

See the linked IUCr Miller-index dictionary and reciprocal-lattice pamphlet, the IUCr Bravais nomenclature report, the DOE Materials Science handbook, AFLOW crystal prototypes, and the Aalto University structure notes listed in the Spanish section. The chalcanthite diffraction study has DOI [10.1107/S2052252521010708](https://doi.org/10.1107/S2052252521010708).

## Français

### Parcours d’apprentissage

1. **Symétrie :** choisir un type de Bravais et examiner les contraintes sur les longueurs et les angles.
2. **Centrage :** compter les contributions des sommets, des faces et/ou du centre du volume. On obtient les nœuds de la maille conventionnelle, pas nécessairement les atomes.
3. **Structure :** associer mentalement une base atomique (motif) à chaque nœud. Structure cristalline = réseau + base.
4. **Orientation :** modifier `(hkl)`, lire les intersections et distinguer un plan `(hkl)` de la famille équivalente `{hkl}`.
5. **Matériau réel :** comparer le modèle idéal au groupe spatial, à la phase et aux conditions expérimentales.

### Les 14 réseaux

| Type | Système cristallin | Centrage | Nœuds par maille conventionnelle |
|---|---|---:|---:|
| aP | Triclinique | P | 1 |
| mP | Monoclinique | P | 1 |
| mC | Monoclinique | C | 2 |
| oP | Orthorhombique | P | 1 |
| oC | Orthorhombique | C | 2 |
| oI | Orthorhombique | I | 2 |
| oF | Orthorhombique | F | 4 |
| tP | Tétragonal | P | 1 |
| tI | Tétragonal | I | 2 |
| hP | Hexagonal | P | 1 |
| hR | Trigonal/rhomboédrique | R | 3 dans le réglage hexagonal affiché |
| cP | Cubique | P | 1 |
| cI | Cubique | I | 2 |
| cF | Cubique | F | 4 |

### Exemples de structures documentées

Chalcanthite CuSO₄·5H₂O (P1, aP) ; baddeleyite ZrO₂ (P2₁/c, mP) ; gypse CaSO₄·2H₂O (C2/c, mC) ; célestine SrSO₄ (Pnma, oP) ; uranium α (Cmcm, oC) ; soufre α S₈ (Fddd, oF) ; rutile TiO₂ (P4₂/mnm, tP) ; étain β (I4₁/amd, tI) ; magnésium HCP (hP avec une base de deux sites) ; calcite CaCO₃ (R-3c, hR) ; polonium α (cP) ; fer α et tungstène (cI) ; cuivre, aluminium et nickel (cF). Aucun matériau oI unique n’est attribué dans ce guide : vérifiez le réseau de translations du groupe spatial ou le fichier CIF au lieu de déduire le type à partir d’un dessin.

La phase et les conditions comptent. Le soufre α contient des molécules S₈ dans sa maille conventionnelle ; HCP est une base à deux sites sur hP. CsCl est un réseau de Bravais cubique P avec une base de deux espèces, et non cI ; NaCl est FCC avec une base ionique.

Pour les paramètres de maille, les coordonnées de base, les conditions expérimentales et les sources des exemples Cu, α-Fe, Mg, Si et NaCl, voir [Exemples de matériaux](material-examples.md).

### Indices de Miller

Pour les intersections `a/h`, `b/k`, `c/l`, les indices sont les inverses des intersections exprimées dans les unités des vecteurs du réseau. En coordonnées fractionnaires :

\[
 hx + ky + lz = C.
\]

Un indice nul correspond à une intersection infinie (plan parallèle) ; un indice négatif place l’intersection sur le demi-axe négatif. `(hkl)` identifie une orientation/un plan et `{hkl}` une famille liée par symétrie. La normale physique est `h a* + k b* + l c*` dans la base réciproque ; elle n’est généralement pas la direction directe `[hkl]`. Le visualiseur translate un représentant de la famille à travers le centre de la maille tout en conservant son orientation.

### Références

Voir les liens IUCr sur les indices de Miller, le réseau réciproque et la nomenclature de Bravais, le manuel DOE de science des matériaux, les prototypes AFLOW et les notes de l’Université Aalto répertoriés dans la section espagnole. L’étude de diffraction de la chalcanthite possède le DOI [10.1107/S2052252521010708](https://doi.org/10.1107/S2052252521010708).
