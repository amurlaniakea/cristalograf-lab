<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->
# Mechanical properties and tensile testing

This guide is available in Spanish, English and French. The browser module is a teaching model, not a material certificate or a replacement for a standardized test report.

## Español

### Qué mide un ensayo de tracción

Un ensayo de tracción uniaxial aplica una fuerza creciente a una probeta y registra fuerza y alargamiento. Para comparar probetas con dimensiones diferentes se utilizan magnitudes ingenieriles referidas a la geometría inicial:

$$
\sigma_{\mathrm{eng}}=\frac{F}{A_0},\qquad
\varepsilon_{\mathrm{eng}}=\frac{\Delta L}{L_0}.
$$

Con F en newtons y A₀ en mm², la tensión se obtiene en N/mm² = MPa. La deformación ingenieril es adimensional; se muestra como porcentaje cuando se multiplica por 100.

### Propiedades que se leen en la curva

- **Módulo de Young, E:** pendiente del tramo elástico lineal, E = dσ/dε. Mide rigidez elástica, no resistencia ni tenacidad.
- **Límite elástico / resistencia convencional al 0,2 %:** cuando no existe un punto de fluencia nítido, se usa una recta paralela a la pendiente elástica desplazada en ε = 0,002. La intersección define una resistencia convencional, no un límite físico universal.
- **Resistencia máxima a tracción (UTS):** máximo de la tensión ingenieril F/A₀ registrado durante el ensayo. En una probeta dúctil suele preceder a la estricción localizada.
- **Ductilidad:** puede expresarse mediante elongación porcentual a rotura o reducción de área; son medidas relacionadas, pero no idénticas.
- **Resiliencia:** energía elástica absorbida por unidad de volumen hasta el límite elástico. Si el tramo es lineal y se aproxima el límite mediante σᵧ, el módulo de resiliencia triangular es:

$$
U_r\approx\frac{1}{2}\sigma_y\varepsilon_y
=\frac{\sigma_y^2}{2E}.
$$

- **Tenacidad:** energía absorbida por unidad de volumen hasta fractura, representada por el área bajo la curva tensión–deformación hasta la rotura:

$$
U_t=\int_0^{\varepsilon_f}\sigma_{\mathrm{eng}}(\varepsilon)\,d\varepsilon.
$$

Como 1 MPa = 1 MJ/m³, el área integrada usando tensión en MPa se expresa en MJ/m³.

### Qué hace el simulador

El selector ofrece cuatro perfiles matemáticos ilustrativos: metal dúctil tipo cobre, metal tipo acero estructural, metal tipo aleación de aluminio y sólido cerámico frágil. Cada perfil especifica E, límite de inicio plástico cuando procede, resistencia máxima, deformación uniforme y deformación de fractura. La curva se construye por tramos: elasticidad lineal, endurecimiento, descenso de tensión ingenieril tras el máximo y fractura. El perfil frágil se mantiene elástico hasta rotura y no recibe un límite de fluencia metálico.

Los controles de fuerza, área inicial, longitud calibrada y alargamiento forman un punto de lectura independiente. El módulo calcula F/A₀ y ΔL/L₀ y lo representa sobre la curva seleccionada; ese punto no ajusta el perfil ni realiza una regresión experimental.

La resiliencia usa el área triangular idealizada hasta el inicio plástico del perfil. La tenacidad se integra numéricamente mediante trapecios sobre la curva esquemática. La resistencia convencional al 0,2 % se obtiene buscando la intersección de la curva con la recta elástica desplazada.

### Dureza: Brinell, Vickers y Rockwell

Los ensayos Brinell (HBW), Vickers (HV) y Rockwell (HR) utilizan penetradores, cargas, geometrías y procedimientos diferentes. La dureza de indentación no es idéntica a la resistencia a tracción. Las tablas de conversión son aproximadas y solo deben usarse dentro de los materiales y condiciones para los que se establecieron; ASTM E140 advierte que aleación, estructura y tratamiento térmico pueden alterar la relación. El simulador explica las escalas, pero no calcula dureza ni convierte valores.

### Límites del modelo

Los cuatro perfiles son **arquetipos didácticos**, no datos certificados de cobre, acero, aluminio o una cerámica comercial concreta. No se asignan incertidumbres ni tolerancias. La curva es una construcción fenomenológica por tramos, no una ley constitutiva validada ni una simulación de elementos finitos. El marcador F/A₀ y ΔL/L₀ es una lectura de probeta independiente y no altera la curva del perfil.

No se modelan anisotropía, textura, tamaño de grano, temperatura, velocidad de deformación, geometría real de la probeta, cumplimiento del extensómetro, triaxialidad, estricción local, tensiones verdaderas, mecánica de fractura ni efectos del entorno. El área bajo la curva es una estimación del modelo. Para diseño, certificación o aceptación de material se requieren probetas, equipos, procedimientos, calibración e informes conformes a la especificación aplicable. ASTM E8/E8M describe métodos normalizados de ensayo de tracción de materiales metálicos; esta aplicación no implementa el procedimiento completo.

## English

### What a tensile test measures

A uniaxial tensile test applies an increasing force to a specimen and records force and extension. To compare specimens with different initial dimensions, engineering quantities refer to the original geometry:

$$
\sigma_{\mathrm{eng}}=\frac{F}{A_0},\qquad
\varepsilon_{\mathrm{eng}}=\frac{\Delta L}{L_0}.
$$

With F in newtons and A₀ in mm², stress is N/mm² = MPa. Engineering strain is dimensionless and is shown as a percentage when multiplied by 100.

### Properties read from the curve

- **Young’s modulus, E:** slope of the linear elastic segment, E = dσ/dε. It measures elastic stiffness, not strength or toughness.
- **Yield strength / 0.2% proof strength:** when there is no distinct yield point, a line parallel to the elastic slope is offset by ε = 0.002. Its intersection defines a conventional proof strength, not a universal physical boundary.
- **Ultimate tensile strength (UTS):** maximum engineering stress F/A₀ recorded during the test. In a ductile specimen it commonly precedes localized necking.
- **Ductility:** may be reported as percentage elongation at fracture or reduction of area; these are related but not identical measures.
- **Resilience:** elastic energy absorbed per unit volume up to the elastic limit. For a linear segment and a yield-strength approximation σᵧ:

$$
U_r\approx\frac{1}{2}\sigma_y\varepsilon_y
=\frac{\sigma_y^2}{2E}.
$$

- **Toughness:** energy absorbed per unit volume up to fracture, represented by the area under the stress–strain curve to rupture:

$$
U_t=\int_0^{\varepsilon_f}\sigma_{\mathrm{eng}}(\varepsilon)\,d\varepsilon.
$$

Since 1 MPa = 1 MJ/m³, integrating stress in MPa gives energy density in MJ/m³.

### What the simulator does

The selector provides four illustrative mathematical profiles: a copper-like ductile metal, a structural-steel-like metal, an aluminium-alloy-like metal and a brittle ceramic-like solid. Each profile specifies E, plastic-onset strength where applicable, peak strength, uniform strain and fracture strain. The curve is piecewise: linear elasticity, strain hardening, an engineering-stress drop after the maximum and fracture. The brittle archetype remains elastic until fracture and is not assigned a metal-style yield strength.

Force, original area, gauge length and extension controls define an independent measured point. The module calculates F/A₀ and ΔL/L₀ and plots that point against the selected curve; it does not fit the profile or perform an experimental regression.

Resilience uses the idealized triangular area up to the profile’s plastic-onset knee. Toughness is integrated numerically by the trapezoidal rule over the schematic curve. The 0.2% proof strength is found from the intersection with the offset elastic line.

### Hardness: Brinell, Vickers and Rockwell

Brinell (HBW), Vickers (HV) and Rockwell (HR) tests use different indenters, loads, geometries and procedures. Indentation hardness is not identical to tensile strength. Conversion tables are approximate and should only be used for the materials and conditions for which they were established; ASTM E140 notes that alloy, structure and heat treatment can alter the relationship. The simulator explains the scales but neither calculates hardness nor converts between scales.

### Model boundaries

The four profiles are **teaching archetypes**, not certified data for a particular commercial copper, steel, aluminium or ceramic grade. No uncertainties or tolerances are assigned. The curve is a piecewise phenomenological construction, not a validated constitutive law or finite-element simulation. The F/A₀ and ΔL/L₀ marker is an independent specimen readout and does not change the profile curve.

Anisotropy, texture, grain size, temperature, strain rate, actual specimen geometry, extensometer compliance, stress triaxiality, local necking, true stress, fracture mechanics and environmental effects are not modelled. Curve area is a model estimate. Design, certification or material acceptance requires specimens, equipment, procedures, calibration and reports meeting the applicable specification. ASTM E8/E8M describes standardized tension-test methods for metallic materials; this application does not implement the complete procedure.

## Français

### Ce que mesure un essai de traction

Un essai de traction uniaxiale applique une force croissante à une éprouvette et enregistre la force et l’allongement. Pour comparer des éprouvettes de dimensions initiales différentes, les grandeurs conventionnelles se rapportent à la géométrie initiale :

$$
\sigma_{\mathrm{eng}}=\frac{F}{A_0},\qquad
\varepsilon_{\mathrm{eng}}=\frac{\Delta L}{L_0}.
$$

Avec F en newtons et A₀ en mm², la contrainte est en N/mm² = MPa. La déformation conventionnelle est sans dimension ; elle est affichée en pourcentage après multiplication par 100.

### Propriétés lues sur la courbe

- **Module de Young, E :** pente de la partie élastique linéaire, E = dσ/dε. Il mesure la rigidité élastique, et non la résistance ou la ténacité.
- **Limite d’élasticité / limite conventionnelle à 0,2 % :** en l’absence de palier d’écoulement net, une droite parallèle à la pente élastique est décalée de ε = 0,002. Son intersection définit une limite conventionnelle, et non une frontière physique universelle.
- **Résistance maximale à la traction (UTS) :** contrainte conventionnelle maximale F/A₀ enregistrée pendant l’essai. Pour une éprouvette ductile, elle précède souvent la striction localisée.
- **Ductilité :** elle peut être exprimée par l’allongement à la rupture ou la réduction de section ; ces mesures sont liées mais non identiques.
- **Résilience :** énergie élastique absorbée par unité de volume jusqu’à la limite élastique. Pour une partie linéaire et une approximation par σᵧ :

$$
U_r\approx\frac{1}{2}\sigma_y\varepsilon_y
=\frac{\sigma_y^2}{2E}.
$$

- **Ténacité :** énergie absorbée par unité de volume jusqu’à rupture, représentée par l’aire sous la courbe contrainte–déformation jusqu’à la rupture :

$$
U_t=\int_0^{\varepsilon_f}\sigma_{\mathrm{eng}}(\varepsilon)\,d\varepsilon.
$$

Puisque 1 MPa = 1 MJ/m³, l’intégration d’une contrainte en MPa donne une énergie volumique en MJ/m³.

### Fonctionnement du simulateur

Le sélecteur propose quatre profils mathématiques illustratifs : métal ductile de type cuivre, métal de type acier de construction, métal de type alliage d’aluminium et solide céramique fragile. Chaque profil définit E, la contrainte de début plastique si elle existe, la résistance maximale, la déformation uniforme et la déformation à rupture. La courbe est construite par morceaux : élasticité linéaire, écrouissage, baisse de contrainte conventionnelle après le maximum et rupture. L’archétype fragile reste élastique jusqu’à rupture et ne reçoit pas de limite d’écoulement métallique.

Les commandes de force, section initiale, longueur utile et allongement définissent un point mesuré indépendant. Le module calcule F/A₀ et ΔL/L₀ et place ce point sur la courbe sélectionnée ; il n’ajuste pas le profil et ne réalise pas de régression expérimentale.

La résilience utilise l’aire triangulaire idéalisée jusqu’au début plastique. La ténacité est intégrée numériquement par la méthode des trapèzes sur la courbe schématique. La limite conventionnelle à 0,2 % est obtenue par l’intersection avec la droite élastique décalée.

### Dureté : Brinell, Vickers et Rockwell

Les essais Brinell (HBW), Vickers (HV) et Rockwell (HR) utilisent des pénétrateurs, charges, géométries et procédures différents. La dureté par indentation n’est pas identique à la résistance à la traction. Les tables de conversion sont approximatives et ne doivent être utilisées que pour les matériaux et états auxquels elles s’appliquent ; ASTM E140 précise que l’alliage, la structure et le traitement thermique peuvent modifier la relation. Le simulateur présente les échelles, mais ne calcule pas la dureté et ne convertit pas les valeurs.

### Limites du modèle

Les quatre profils sont des **archétypes pédagogiques**, et non des données certifiées pour une nuance commerciale de cuivre, d’acier, d’aluminium ou de céramique. Aucune incertitude ni tolérance n’est attribuée. La courbe est une construction phénoménologique par morceaux, et non une loi de comportement validée ou une simulation par éléments finis. Le marqueur F/A₀ et ΔL/L₀ est une lecture indépendante et ne modifie pas la courbe du profil.

L’anisotropie, la texture, la taille de grain, la température, la vitesse de déformation, la géométrie réelle de l’éprouvette, la compliance de l’extensomètre, la triaxialité, la striction locale, la contrainte vraie, la mécanique de la rupture et l’environnement ne sont pas modélisés. L’aire de la courbe est une estimation du modèle. La conception, la certification ou l’acceptation d’un matériau exigent éprouvettes, équipements, procédures, étalonnage et rapports conformes à la spécification applicable. ASTM E8/E8M décrit des méthodes normalisées d’essai de traction des matériaux métalliques ; cette application ne met pas en œuvre la procédure complète.


## Referencias / References / Références

- ASTM International, **ASTM E8/E8M-25**, *Standard Test Methods for Tension Testing of Metallic Materials*: https://store.astm.org/e0008_e0008m-25.html. Standard scope for tensile testing and determination of yield strength, tensile strength, elongation and reduction of area.
- ASTM International, **ASTM E140**, *Standard Hardness Conversion Tables for Metals*: https://store.astm.org/standards/e140. Conversion tables are material- and condition-dependent and approximate.
- Lund University, Applied Mechanics, *Material properties and the tensile test*: https://mechanics.ju.se/SolidMechanics/MaterialProperties.html. Educational treatment of modulus, yield, tensile strength, ductility and toughness.
- Indian Institute of Technology Kanpur, Virtual Labs, *Tensile test: theory*: https://mec-met-iitk.vlabs.ac.in/exp/tensile-test-strain/theory.html. Educational definitions of resilience and toughness.
