# Difracción de rayos X / X-ray diffraction / Diffraction des rayons X

**SPDX-License-Identifier:** AGPL-3.0-or-later

**Autoría:** Pedro Sordo Martínez
**Módulo:** 06 · Cristalograf-Lab

---

## Español

### Qué representa el simulador

El módulo calcula posiciones de reflexiones para un patrón de polvo ideal a partir de cinco estructuras del catálogo: Cu (cF/FCC), α-Fe (cI/BCC), Mg (hP/HCP), Si (diamante) y NaCl (sal gema). El usuario puede cambiar el material, la longitud de onda, el intervalo de 2θ y el FWHM usado únicamente para suavizar el dibujo.

La condición de Bragg, en primer orden, es:

\[
\lambda = 2d_{hkl}\sin\theta,\qquad 2\theta=2\arcsin\left(\frac{\lambda}{2d_{hkl}}\right).
\]

El ángulo que se muestra en el eje horizontal es **2θ**; θ es la mitad de ese ángulo. Si \(\lambda>2d_{hkl}\), no existe una solución de primer orden para esa reflexión con esa radiación y se omite.

Para sistemas cúbicos:

\[
\frac{1}{d_{hkl}^{2}}=\frac{h^2+k^2+l^2}{a^2}.
\]

Para el sistema hexagonal, usando índices de tres componentes (hkl):

\[
\frac{1}{d_{hkl}^{2}}=\frac{4}{3a^2}(h^2+hk+k^2)+\frac{l^2}{c^2}.
\]

El factor de estructura se calcula sobre las posiciones fraccionarias de la celda convencional:

\[
F_{hkl}=\sum_j f_j\exp\{2\pi i(hx_j+ky_j+lz_j)\}.
\]

La intensidad geométrica simplificada que usa esta práctica es:

\[
I_{\mathrm{geom}}\propto m_{hkl}|F_{hkl}|^2,
\]

donde \(m_{hkl}\) cuenta las reflexiones con el mismo espaciado interplanar dentro de la simetría y el intervalo enumerado.

### Hipótesis explícitas

- Se considera difracción cinemática, elástica y de primer orden; no se resuelve la dinámica de múltiples dispersiones.
- Para cada especie se usa un factor de dispersión constante en el ángulo, aproximado por el número de electrones en \(s=\sin\theta/\lambda=0\). Para NaCl se aproxima Na⁺ por 10 electrones y Cl⁻ por 18. No se evalúan los factores atómicos dependientes de \(s\), ni la dispersión anómala.
- La altura relativa usa solo multiplicidad y \(|F|^2\). No incluye Lorentz–polarización, absorción, orientación preferente, Debye–Waller, fracción de fase, microabsorción, fondo ni doblete Kα₁/Kα₂.
- El perfil gaussiano y su FWHM son **un suavizado gráfico**, no una predicción de tamaño de cristalito, microdeformación ni resolución instrumental.
- La muestra se trata como polvo ideal con orientaciones estadísticas. No hay mezcla multifásica, textura, tensiones residuales ni refinamiento Rietveld.
- El catálogo usa parámetros y bases de referencia existentes en `materials.js`. Si el usuario edita la celda en el visor principal, el módulo DRX conserva su catálogo independiente y no pretende seguir una estructura personalizada.
- Para Mg se usan índices hexagonales de tres componentes (hkl). No se convierten a la notación de cuatro índices de Miller–Bravais (hkil).

El objetivo didáctico es comparar posiciones, ausencias sistemáticas y tendencias geométricas. **No debe usarse para identificar muestras reales ni para ajustar datos experimentales.**

### Secuencia breve para el aula

1. Fijar Cu Kα₁ (\(\lambda=1.540598\) Å) y comparar Cu, α-Fe y Mg.
2. Identificar qué cambia al pasar de centrado F a I y a la red hexagonal hP.
3. Comparar (hkl), d y 2θ: al aumentar d, la reflexión aparece a menor 2θ para una misma longitud de onda.
4. Cambiar λ y predecir el desplazamiento angular antes de observarlo.
5. Generar una muestra sorpresa e inferir FCC, BCC o HCP a partir de las posiciones y de las reflexiones ausentes.
6. Debatir por qué los picos del modelo no tienen la misma intensidad que un difractograma medido.

### Fuentes y datos

- Dinnebier, R. E. & Scardi, P. (2023). *X-ray powder diffraction in education. Part II. Intensity of a powder pattern*. **Journal of Applied Crystallography**, 56, 834–853. DOI: [10.1107/S1600576723002121](https://doi.org/10.1107/S1600576723002121). Describe multiplicidad y correcciones de intensidad en patrones de polvo.
- International Union of Crystallography (IUCr), [Introduction to the calculation of structure factors](https://www.iucr.org/what-we-do/education/pamphlets/introduction-calculation-of-structure-factors). Derivación de la ley de Bragg y del factor de estructura.
- IUCr, [Cromer–Mann coefficients](https://dictionary.iucr.org/Cromer%E2%80%93Mann_coefficients). Define la dependencia angular de los factores de dispersión; el módulo no evalúa esos coeficientes.
- National Bureau of Standards, *Standard X-ray Diffraction Powder Patterns*, NBS Monograph 25, Section 17 (1980), [PDF](https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nbsmonograph25-17.pdf). Los patrones de referencia indican Cu Kα₁, λ = 1.540598 Å.
- [Crystallography Open Database (COD)](https://www.crystallography.net/cod/) y fuentes particulares enlazadas en `materials.js` para los modelos estructurales de referencia.

---

## English

### What the simulator represents

The module calculates reflection positions for an ideal powder pattern using five structures from the catalogue: Cu (cF/FCC), α-Fe (cI/BCC), Mg (hP/HCP), Si (diamond) and NaCl (rock salt). The user can change the material, wavelength, 2θ range and the FWHM used only to smooth the drawing.

The first-order Bragg condition is:

\[
\lambda = 2d_{hkl}\sin\theta,\qquad 2\theta=2\arcsin\left(\frac{\lambda}{2d_{hkl}}\right).
\]

The horizontal axis displays **2θ**; θ is half that angle. If \(\lambda>2d_{hkl}\), no first-order solution exists for that reflection and wavelength, so it is omitted.

For cubic systems:

\[
\frac{1}{d_{hkl}^{2}}=\frac{h^2+k^2+l^2}{a^2}.
\]

For the hexagonal system, using three-index (hkl) notation:

\[
\frac{1}{d_{hkl}^{2}}=\frac{4}{3a^2}(h^2+hk+k^2)+\frac{l^2}{c^2}.
\]

The structure factor is calculated from fractional positions in the conventional cell:

\[
F_{hkl}=\sum_j f_j\exp\{2\pi i(hx_j+ky_j+lz_j)\}.
\]

The simplified geometric intensity used by this exercise is:

\[
I_{\mathrm{geom}}\propto m_{hkl}|F_{hkl}|^2,
\]

where \(m_{hkl}\) counts reflections with the same interplanar spacing within the enumerated symmetry and range.

### Explicit assumptions

- Kinematic, elastic, first-order diffraction is assumed; multiple-scattering dynamics are not solved.
- Each species uses an angle-independent scattering factor approximated by its electron count at \(s=\sin\theta/\lambda=0\). Na⁺ is approximated by 10 electrons and Cl⁻ by 18 for NaCl. Angle-dependent atomic form factors and anomalous scattering are not evaluated.
- Relative peak height uses multiplicity and \(|F|^2\) only. Lorentz–polarization, absorption, preferred orientation, Debye–Waller, phase fraction, microabsorption, background and the Kα₁/Kα₂ doublet are omitted.
- The Gaussian profile and its FWHM are **graphical smoothing**, not a prediction of crystallite size, microstrain or instrument resolution.
- The sample is treated as an ideal powder with statistical orientations. There is no multiphase mixture, texture, residual stress or Rietveld refinement.
- The catalogue uses reference parameters and bases stored in `materials.js`. Editing the main viewer's cell does not change the independent XRD reference catalogue.
- Mg uses three-index hexagonal (hkl) indices; the module does not convert them to four-index Miller–Bravais (hkil) notation.

The educational purpose is to compare positions, systematic absences and geometrical trends. **Do not use it to identify real samples or fit experimental data.**

### Short classroom sequence

1. Set Cu Kα₁ (\(\lambda=1.540598\) Å) and compare Cu, α-Fe and Mg.
2. Identify what changes from F centring to I centring and to the primitive hexagonal lattice hP.
3. Compare (hkl), d and 2θ: for a fixed wavelength, larger d gives a smaller 2θ.
4. Change λ and predict the angular shift before viewing it.
5. Generate a mystery sample and infer FCC, BCC or HCP from peak positions and absent reflections.
6. Discuss why model peak heights are not the same as measured diffractogram intensities.

### Sources and data

- Dinnebier, R. E. & Scardi, P. (2023). *X-ray powder diffraction in education. Part II. Intensity of a powder pattern*. **Journal of Applied Crystallography**, 56, 834–853. DOI: [10.1107/S1600576723002121](https://doi.org/10.1107/S1600576723002121). Discusses powder-pattern multiplicity and intensity corrections.
- International Union of Crystallography (IUCr), [Introduction to the calculation of structure factors](https://www.iucr.org/what-we-do/education/pamphlets/introduction-calculation-of-structure-factors). Derivation of Bragg's law and the structure factor.
- IUCr, [Cromer–Mann coefficients](https://dictionary.iucr.org/Cromer%E2%80%93Mann_coefficients). Defines angular dependence of scattering factors; this module does not evaluate these coefficients.
- National Bureau of Standards, *Standard X-ray Diffraction Powder Patterns*, NBS Monograph 25, Section 17 (1980), [PDF](https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nbsmonograph25-17.pdf). Reference patterns state Cu Kα₁, λ = 1.540598 Å.
- [Crystallography Open Database (COD)](https://www.crystallography.net/cod/) and the material-specific sources linked from `materials.js`.

---

## Français

### Ce que représente le simulateur

Le module calcule les positions des réflexions d’un diagramme de poudre idéal à partir de cinq structures du catalogue : Cu (cF/CFC), α-Fe (cI/CC), Mg (hP/HCP), Si (diamant) et NaCl (halite). L’utilisateur peut modifier le matériau, la longueur d’onde, l’intervalle de 2θ et le FWHM utilisé uniquement pour lisser le tracé.

La condition de Bragg au premier ordre est :

\[
\lambda = 2d_{hkl}\sin\theta,\qquad 2\theta=2\arcsin\left(\frac{\lambda}{2d_{hkl}}\right).
\]

L’axe horizontal affiche **2θ** ; θ correspond à la moitié de cet angle. Si \(\lambda>2d_{hkl}\), aucune solution au premier ordre n’existe pour cette réflexion et cette longueur d’onde ; elle est omise.

Pour les systèmes cubiques :

\[
\frac{1}{d_{hkl}^{2}}=\frac{h^2+k^2+l^2}{a^2}.
\]

Pour le système hexagonal, avec les indices à trois composantes (hkl) :

\[
\frac{1}{d_{hkl}^{2}}=\frac{4}{3a^2}(h^2+hk+k^2)+\frac{l^2}{c^2}.
\]

Le facteur de structure est calculé à partir des positions fractionnaires de la maille conventionnelle :

\[
F_{hkl}=\sum_j f_j\exp\{2\pi i(hx_j+ky_j+lz_j)\}.
\]

L’intensité géométrique simplifiée utilisée par cet exercice est :

\[
I_{\mathrm{geom}}\propto m_{hkl}|F_{hkl}|^2,
\]

où \(m_{hkl}\) compte les réflexions de même distance interréticulaire dans la symétrie et l’intervalle énumérés.

### Hypothèses explicites

- On suppose une diffraction cinématique, élastique et au premier ordre ; les diffusions multiples ne sont pas résolues.
- Pour chaque espèce, le facteur de diffusion est constant en angle et approximé par le nombre d’électrons à \(s=\sin\theta/\lambda=0\). Pour NaCl, Na⁺ est approximé par 10 électrons et Cl⁻ par 18. Les facteurs atomiques dépendant de l’angle et la diffusion anomale ne sont pas calculés.
- La hauteur relative utilise uniquement la multiplicité et \(|F|^2\). Lorentz-polarisation, absorption, orientation préférentielle, Debye–Waller, fraction de phase, microabsorption, fond et doublet Kα₁/Kα₂ sont omis.
- Le profil gaussien et son FWHM sont un **lissage graphique**, pas une prédiction de taille de cristallite, de microdéformation ou de résolution instrumentale.
- L’échantillon est traité comme une poudre idéale à orientations statistiques. Il n’y a ni mélange multiphasé, ni texture, ni contrainte résiduelle, ni affinement de Rietveld.
- Le catalogue utilise les paramètres et les bases de référence dans `materials.js`. La modification de la maille dans le visualiseur principal ne change pas le catalogue DRX indépendant.
- Mg utilise les indices hexagonaux à trois composantes (hkl) ; le module ne les convertit pas en notation de Miller–Bravais à quatre indices (hkil).

L’objectif pédagogique est de comparer les positions, les extinctions systématiques et les tendances géométriques. **Ne pas utiliser ce modèle pour identifier des échantillons réels ni ajuster des données expérimentales.**

### Courte séquence pédagogique

1. Fixer Cu Kα₁ (\(\lambda=1.540598\) Å) et comparer Cu, α-Fe et Mg.
2. Identifier les changements du centrage F au centrage I puis au réseau hexagonal primitif hP.
3. Comparer (hkl), d et 2θ : à longueur d’onde constante, une distance d plus grande donne un 2θ plus petit.
4. Modifier λ et prédire le déplacement angulaire avant de l’observer.
5. Générer un échantillon mystère et déduire FCC, BCC ou HCP à partir des positions et des réflexions absentes.
6. Discuter pourquoi les hauteurs de pics du modèle ne correspondent pas aux intensités d’un diffractogramme mesuré.

### Sources et données

- Dinnebier, R. E. & Scardi, P. (2023). *X-ray powder diffraction in education. Part II. Intensity of a powder pattern*. **Journal of Applied Crystallography**, 56, 834–853. DOI : [10.1107/S1600576723002121](https://doi.org/10.1107/S1600576723002121). Multiplicité et corrections d’intensité des diagrammes de poudre.
- Union internationale de cristallographie (IUCr), [Introduction to the calculation of structure factors](https://www.iucr.org/what-we-do/education/pamphlets/introduction-calculation-of-structure-factors). Démonstration de la loi de Bragg et du facteur de structure.
- IUCr, [Cromer–Mann coefficients](https://dictionary.iucr.org/Cromer%E2%80%93Mann_coefficients). Dépendance angulaire des facteurs de diffusion ; le module ne calcule pas ces coefficients.
- National Bureau of Standards, *Standard X-ray Diffraction Powder Patterns*, NBS Monograph 25, Section 17 (1980), [PDF](https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nbsmonograph25-17.pdf). Les diagrammes de référence indiquent Cu Kα₁, λ = 1.540598 Å.
- [Crystallography Open Database (COD)](https://www.crystallography.net/cod/) et les sources spécifiques des matériaux liées dans `materials.js`.
