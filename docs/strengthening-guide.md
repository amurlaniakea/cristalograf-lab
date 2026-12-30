<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->
# Endurecimiento y mecanismos de refuerzo · guía científica

## Español

### 1. Idea central: dificultar el movimiento de dislocaciones

La deformación plástica de muchos metales cristalinos ocurre principalmente mediante el movimiento de dislocaciones. Átomos de soluto, otras dislocaciones, partículas de segunda fase y fronteras de grano pueden obstaculizar ese movimiento. En términos generales, se necesita una tensión mayor para continuar el deslizamiento y aumenta la resistencia a la fluencia. Ningún mecanismo actúa de forma aislada en una aleación real.

### 2. Afinamiento de grano: relación Hall–Petch

Una frontera de grano cambia la orientación cristalográfica y puede dificultar la transmisión del deslizamiento al grano vecino. En el intervalo clásico de muchos policristales, el módulo usa:

$$
\sigma_y=\sigma_0+k_y d^{-1/2}.
$$

Aquí $d$ es el diámetro medio de grano expresado en metros, $\sigma_0$ es una tensión de referencia y $k_y$ es el coeficiente Hall–Petch (MPa·m$^{1/2}$ en la convención del módulo). Al reducir el tamaño de grano aumenta el término $k_y d^{-1/2}$ dentro del dominio de validez. La relación no debe extrapolarse sin cuidado a granos nanométricos extremos: pueden cambiar los mecanismos de deformación y aparecer desviaciones o un efecto Hall–Petch inverso.

### 3. Endurecimiento por deformación: relación de Taylor

La deformación plástica puede aumentar la densidad de dislocaciones. Sus campos elásticos interactúan y hacen más difícil el movimiento posterior. Una forma habitual de representar la contribución es:

$$
\Delta\sigma_\rho=M\alpha G b\sqrt{\rho}.
$$

$M$ es el factor de Taylor, $\alpha$ un factor de interacción, $G$ el módulo de cizalla, $b$ el módulo del vector de Burgers y $\rho$ la densidad de dislocaciones. Si las demás entradas se mantienen constantes, cuadruplicar $\rho$ duplica esta contribución. La recuperación y la recristalización durante tratamientos térmicos pueden reducir el endurecimiento acumulado.

### 4. Endurecimiento por solución sólida

Los átomos sustitucionales o intersticiales pueden distorsionar la red y crear campos que interactúan con las dislocaciones. La eficacia depende de la química, la diferencia de tamaño y módulo, la concentración, la temperatura y el estado de orden. Para permitir una comparación sencilla, el laboratorio usa una ley empírica de raíz cuadrada:

$$
\Delta\sigma_{ss}=k_{ss}\sqrt{c}.
$$

$c$ se introduce como porcentaje en masa y $k_{ss}$ es un coeficiente didáctico. Esta expresión no es una ley universal ni proporciona un coeficiente transferible entre aleaciones; debe calibrarse con datos de un sistema concreto para uso cuantitativo.

### 5. Precipitación y dispersión: aproximación de Orowan

Las partículas finas pueden obstaculizar las dislocaciones. Dependiendo de su tamaño, coherencia, estructura y resistencia, una dislocación puede cortar una partícula o arquearse entre obstáculos no cortables y rodearlos, dejando bucles. El modo Orowan simplificado usado por el laboratorio es:

$$
\Delta\sigma_{Or}\approx\frac{M G b}{2\pi\sqrt{1-\nu}\,\lambda_p}\ln\left(\frac{d_p}{b}\right).
$$

$\lambda_p$ es la separación efectiva entre obstáculos, $d_p$ un tamaño característico de partícula, $\nu$ el coeficiente de Poisson y $b$ el módulo del vector de Burgers. El cálculo presupone obstáculos no cortables, una distribución idealizada y una expresión aproximada de Orowan; no optimiza la forma, la coherencia ni la distribución real de precipitados. En una aleación real, el endurecimiento por precipitación depende también de la evolución de tamaño y separación durante el envejecimiento.

### 6. Comparación de primer orden y límites

La interfaz combina las contribuciones activadas como una estimación didáctica:

$$
\sigma_y\approx\sigma_0+\Delta\sigma_{HP}+\Delta\sigma_\rho+\Delta\sigma_{ss}+\Delta\sigma_{Or}.
$$

No es una regla exacta de superposición. Las contribuciones pueden interactuar, compartir obstáculos y depender de la historia termomecánica. Los valores iniciales y coeficientes del panel son parámetros ilustrativos, no propiedades asignadas a una calidad comercial de acero o aleación. No se calculan anisotropía, textura, endurecimiento cinemático, daño, velocidad de deformación, temperatura, recuperación, recristalización ni transformaciones de fase.

### 7. Referencias

- Kailas, S. V. *Dislocations and Strengthening Mechanisms*. Material docente, Indian Institute of Science / NPTEL, capítulo 7. [PDF](https://archive.nptel.ac.in/content/storage2/courses/112108150/pdf/Lecture_Notes/MLN_06.pdf).
- Valiev, R. Z., Usmanov, A. V. & Rezyapova, O. A. (2022). “The Superstrength of Nanostructured Metallic Materials: Their Physical Nature and Hardening Mechanisms”. *Physics of Metals and Metallography*. [DOI: 10.1134/S0031918X22601627](https://doi.org/10.1134/S0031918X22601627).
- Pande, C. S. & Cooper, K. P. (2009). “Nanomechanics of Hall–Petch relationship in nanocrystalline materials”. *Progress in Materials Science*. [DOI: 10.1016/j.pmatsci.2009.03.008](https://doi.org/10.1016/j.pmatsci.2009.03.008).
- Paa-Rai, C. (2016). *Optimising Precipitate Shape and Habit for Strengthening in Magnesium Alloys*. University of Manchester. [Thesis (PDF)](https://pure.manchester.ac.uk/ws/portalfiles/portal/60826388/FULL_TEXT.PDF).

## English

### 1. Core idea: hinder dislocation motion

Plastic deformation in many crystalline metals occurs mainly through dislocation motion. Solute atoms, other dislocations, second-phase particles and grain boundaries can obstruct this motion. A higher stress is then required for continued slip, raising resistance to yielding. No mechanism acts in isolation in a real alloy.

### 2. Grain refinement: Hall–Petch relation

A grain boundary changes crystallographic orientation and can impede slip transfer into a neighbouring grain. For the classical range of many polycrystals, the module uses:

$$
\sigma_y=\sigma_0+k_y d^{-1/2}.
$$

$d$ is the mean grain diameter in metres, $\sigma_0$ is a reference stress, and $k_y$ is the Hall–Petch coefficient (MPa·m$^{1/2}$ in this module). Decreasing grain size raises the $k_y d^{-1/2}$ term within its validity range. Do not extrapolate the relation uncritically to extreme nanometre grain sizes: deformation mechanisms can change and deviations or inverse Hall–Petch behaviour may occur.

### 3. Strain hardening: Taylor relation

Plastic deformation can increase dislocation density. Their elastic fields interact and make further motion more difficult. A common representation is:

$$
\Delta\sigma_\rho=M\alpha G b\sqrt{\rho}.
$$

$M$ is the Taylor factor, $\alpha$ an interaction factor, $G$ the shear modulus, $b$ the magnitude of the Burgers vector, and $\rho$ the dislocation density. With all other inputs fixed, a fourfold increase in $\rho$ doubles this contribution. Recovery and recrystallization during heat treatment can reduce accumulated strain hardening.

### 4. Solid-solution strengthening

Substitutional or interstitial solute atoms can distort the lattice and create fields that interact with dislocations. Effectiveness depends on chemistry, size and modulus misfit, concentration, temperature and ordering. For a simple comparison, the lab uses a square-root empirical relation:

$$
\Delta\sigma_{ss}=k_{ss}\sqrt{c}.
$$

$c$ is entered as weight percent and $k_{ss}$ is a teaching coefficient. This is not a universal law and the coefficient cannot be transferred between alloys; quantitative use requires calibration for a specific system.

### 5. Precipitation and dispersion: Orowan approximation

Fine particles can impede dislocations. Depending on size, coherency, structure and strength, a dislocation may shear a particle or bow between non-shearable obstacles and bypass them, leaving loops. The simplified Orowan form used in the lab is:

$$
\Delta\sigma_{Or}\approx\frac{M G b}{2\pi\sqrt{1-\nu}\,\lambda_p}\ln\left(\frac{d_p}{b}\right).
$$

$\lambda_p$ is the effective obstacle spacing, $d_p$ a characteristic particle size, $\nu$ Poisson’s ratio, and $b$ the magnitude of the Burgers vector. The calculation assumes non-shearable obstacles, an idealized distribution and an approximate Orowan expression; it does not optimize real precipitate shape, coherency or distribution. In real alloys, precipitation strengthening also depends on particle-size and spacing evolution during ageing.

### 6. First-order comparison and limitations

The interface combines enabled contributions as a teaching estimate:

$$
\sigma_y\approx\sigma_0+\Delta\sigma_{HP}+\Delta\sigma_\rho+\Delta\sigma_{ss}+\Delta\sigma_{Or}.
$$

This is not an exact superposition rule. Contributions can interact, share obstacles and depend on thermomechanical history. Initial values and coefficients in the panel are illustrative parameters, not properties assigned to a commercial steel or alloy grade. Anisotropy, texture, kinematic hardening, damage, strain rate, temperature, recovery, recrystallization and phase transformations are not calculated.

### 7. References

- Kailas, S. V. *Dislocations and Strengthening Mechanisms*. Teaching material, Indian Institute of Science / NPTEL, chapter 7. [PDF](https://archive.nptel.ac.in/content/storage2/courses/112108150/pdf/Lecture_Notes/MLN_06.pdf).
- Valiev, R. Z., Usmanov, A. V. & Rezyapova, O. A. (2022). “The Superstrength of Nanostructured Metallic Materials: Their Physical Nature and Hardening Mechanisms”. *Physics of Metals and Metallography*. [DOI: 10.1134/S0031918X22601627](https://doi.org/10.1134/S0031918X22601627).
- Pande, C. S. & Cooper, K. P. (2009). “Nanomechanics of Hall–Petch relationship in nanocrystalline materials”. *Progress in Materials Science*. [DOI: 10.1016/j.pmatsci.2009.03.008](https://doi.org/10.1016/j.pmatsci.2009.03.008).
- Paa-Rai, C. (2016). *Optimising Precipitate Shape and Habit for Strengthening in Magnesium Alloys*. University of Manchester. [Thesis (PDF)](https://pure.manchester.ac.uk/ws/portalfiles/portal/60826388/FULL_TEXT.PDF).

## Français

### 1. Idée centrale : freiner le mouvement des dislocations

La déformation plastique de nombreux métaux cristallins se produit principalement par le mouvement des dislocations. Les atomes de soluté, les autres dislocations, les particules de seconde phase et les joints de grains peuvent entraver ce mouvement. Une contrainte plus élevée devient alors nécessaire pour poursuivre le glissement, ce qui augmente la résistance à l’écoulement. Dans un alliage réel, aucun mécanisme n’agit isolément.

### 2. Affinement des grains : relation de Hall–Petch

Un joint de grains change l’orientation cristallographique et peut gêner le transfert du glissement vers le grain voisin. Dans le domaine classique de nombreux polycristaux, le module utilise :

$$
\sigma_y=\sigma_0+k_y d^{-1/2}.
$$

$d$ est le diamètre moyen des grains en mètres, $\sigma_0$ une contrainte de référence et $k_y$ le coefficient de Hall–Petch (MPa·m$^{1/2}$ dans ce module). La réduction de la taille des grains augmente le terme $k_y d^{-1/2}$ dans son domaine de validité. Il ne faut pas extrapoler sans précaution cette relation aux tailles nanométriques extrêmes : les mécanismes de déformation peuvent changer et un comportement Hall–Petch inverse peut apparaître.

### 3. Écrouissage : relation de Taylor

La déformation plastique peut augmenter la densité de dislocations. Leurs champs élastiques interagissent et rendent leur mouvement ultérieur plus difficile. Une représentation courante est :

$$
\Delta\sigma_\rho=M\alpha G b\sqrt{\rho}.
$$

$M$ est le facteur de Taylor, $\alpha$ un facteur d’interaction, $G$ le module de cisaillement, $b$ le module du vecteur de Burgers et $\rho$ la densité de dislocations. Toutes les autres entrées étant constantes, multiplier $\rho$ par quatre double cette contribution. La restauration et la recristallisation pendant un traitement thermique peuvent réduire l’écrouissage accumulé.

### 4. Renforcement par solution solide

Les atomes substitutionnels ou interstitiels peuvent déformer le réseau et créer des champs qui interagissent avec les dislocations. L’efficacité dépend de la chimie, des écarts de taille et de module, de la concentration, de la température et de l’ordre atomique. Pour une comparaison simple, le laboratoire utilise une relation empirique en racine carrée :

$$
\Delta\sigma_{ss}=k_{ss}\sqrt{c}.
$$

$c$ est saisi en pourcentage massique et $k_{ss}$ est un coefficient pédagogique. Cette expression n’est pas une loi universelle et le coefficient ne peut pas être transféré d’un alliage à l’autre ; une utilisation quantitative exige un étalonnage pour un système précis.

### 5. Précipitation et dispersion : approximation d’Orowan

Les particules fines peuvent gêner les dislocations. Selon leur taille, leur cohérence, leur structure et leur résistance, une dislocation peut cisailler une particule ou se courber entre des obstacles non cisaillables et les contourner, en laissant des boucles. La forme simplifiée d’Orowan utilisée est :

$$
\Delta\sigma_{Or}\approx\frac{M G b}{2\pi\sqrt{1-\nu}\,\lambda_p}\ln\left(\frac{d_p}{b}\right).
$$

$\lambda_p$ est l’espacement effectif des obstacles, $d_p$ une taille caractéristique des particules, $\nu$ le coefficient de Poisson et $b$ le module du vecteur de Burgers. Le calcul suppose des obstacles non cisaillables, une distribution idéalisée et une expression d’Orowan approximative ; il n’optimise pas la forme, la cohérence ni la distribution réelle des précipités. Dans les alliages réels, le renforcement dépend aussi de l’évolution de la taille et de l’espacement pendant le vieillissement.

### 6. Comparaison de premier ordre et limites

L’interface combine les contributions activées en une estimation pédagogique :

$$
\sigma_y\approx\sigma_0+\Delta\sigma_{HP}+\Delta\sigma_\rho+\Delta\sigma_{ss}+\Delta\sigma_{Or}.
$$

Il ne s’agit pas d’une règle exacte de superposition. Les contributions peuvent interagir, partager des obstacles et dépendre de l’histoire thermomécanique. Les valeurs initiales et coefficients du panneau sont illustratifs et ne décrivent aucune nuance commerciale d’acier ou d’alliage. L’anisotropie, la texture, l’écrouissage cinématique, l’endommagement, la vitesse de déformation, la température, la restauration, la recristallisation et les transformations de phase ne sont pas calculés.

### 7. Références

- Kailas, S. V. *Dislocations and Strengthening Mechanisms*. Support pédagogique, Indian Institute of Science / NPTEL, chapitre 7. [PDF](https://archive.nptel.ac.in/content/storage2/courses/112108150/pdf/Lecture_Notes/MLN_06.pdf).
- Valiev, R. Z., Usmanov, A. V. & Rezyapova, O. A. (2022). “The Superstrength of Nanostructured Metallic Materials: Their Physical Nature and Hardening Mechanisms”. *Physics of Metals and Metallography*. [DOI : 10.1134/S0031918X22601627](https://doi.org/10.1134/S0031918X22601627).
- Pande, C. S. & Cooper, K. P. (2009). “Nanomechanics of Hall–Petch relationship in nanocrystalline materials”. *Progress in Materials Science*. [DOI : 10.1016/j.pmatsci.2009.03.008](https://doi.org/10.1016/j.pmatsci.2009.03.008).
- Paa-Rai, C. (2016). *Optimising Precipitate Shape and Habit for Strengthening in Magnesium Alloys*. University of Manchester. [Thèse (PDF)](https://pure.manchester.ac.uk/ws/portalfiles/portal/60826388/FULL_TEXT.PDF).
