<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->
# Difusión en sólidos · guía científica

## Español

### 1. Qué describe la difusión

La difusión es el transporte neto de especies debido a un gradiente de concentración o, de forma más general, de potencial químico. En un sólido cristalino los saltos atómicos pueden ocurrir mediante vacantes (difusión sustitucional) o entre posiciones intersticiales. El coeficiente de difusión depende de la especie, la fase, la temperatura, la composición y el mecanismo de transporte.

### 2. Primera ley de Fick: flujo estacionario

En un medio isotrópico, sin fuerzas externas y para un coeficiente de difusión escalar, la primera ley en una dimensión es:

$$
J_A=-D_A\frac{\partial C_A}{\partial x}.
$$

El flujo $J_A$ es una cantidad de especie por unidad de área y tiempo; con $C$ en mol/m³ y $x$ en m, sus unidades son mol·m⁻²·s⁻¹. El signo menos indica transporte neto hacia concentraciones menores. Para una lámina plana de espesor $L$, con D constante y concentraciones de contorno $C_L$ y $C_R$, el gradiente es lineal en régimen estacionario y:

$$
J_x=D\frac{C_L-C_R}{L}.
$$

El signo de $J_x$ conserva la orientación elegida para el eje x. La calculadora del módulo devuelve el flujo firmado respecto a +x; no calcula el caudal total, que requeriría multiplicar por el área.

### 3. Segunda ley de Fick: difusión no estacionaria

La conservación de materia combina el flujo con el balance local:

$$
\frac{\partial C}{\partial t}=-\frac{\partial J}{\partial x}.
$$

Al introducir la primera ley, si D es constante e independiente de C:

$$
\frac{\partial C}{\partial t}=D\frac{\partial^2 C}{\partial x^2}.
$$

Para un sólido semiinfinito, inicialmente uniforme a $C_0$, con concentración superficial mantenida a $C_s$ desde $t=0$, la solución es:

$$
\frac{C(x,t)-C_0}{C_s-C_0}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{Dt}}\right)
=1-\operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right).
$$

La condición idealizada es $C(0,t)=C_s$ y $C(\infty,t)=C_0$. Para enriquecimiento superficial, $C_s>C_0$ y el perfil desciende desde la superficie hacia el interior. El módulo evalúa una aproximación numérica de erfc y encuentra por bisección la profundidad correspondiente a una concentración objetivo $C^*$.

La longitud $\sqrt{Dt}$ es una escala característica de difusión, no un borde físico de la capa. Para cada valor de concentración objetivo se obtiene una profundidad distinta.

### 4. Dependencia de la temperatura: Arrhenius

En un intervalo donde el mecanismo y la fase no cambien, una aproximación habitual es:

$$
D=D_0\exp\!\left(-\frac{Q}{RT}\right),
$$

con $D_0$ en m²/s, $Q$ en J/mol, $R=8{,}314462618$ J·mol⁻¹·K⁻¹ y T absoluta en kelvin. La interfaz acepta Q en kJ/mol y T en °C y realiza las conversiones de unidades. En un diagrama $\ln D$ frente a $1/T$, la pendiente ideal es $-Q/R$.

### 5. Ejercicio: cementación conceptual del acero

El ejemplo editable reproduce los parámetros de un problema docente del módulo de endurecimiento superficial de NPTEL–IIT Kharagpur: $T=927\,°C$, $t=10$ h, $C_0=0{,}2$ % masa C, $C_s=1{,}2$ % masa C, $D_0=0{,}7\times10^{-4}$ m²/s y $Q=157$ kJ/mol. El coeficiente resultante es del orden de $10^{-11}$ m²/s. Son valores de un ejercicio académico concreto, no parámetros universales ni una caracterización de una calidad comercial.

La solución representa una superficie cuyo contenido de carbono permanece constante y un interior suficientemente alejado para conservar $C_0$. En un proceso real el potencial de carbono, las reacciones superficiales, la composición, la fase austenítica, el tamaño de pieza, los elementos de aleación y la evolución microestructural modifican la respuesta. Tras cementar suele existir un tratamiento térmico posterior; este módulo no lo simula.

### 6. Mecanismos y caminos rápidos

- **Sustitucional:** el átomo cambia de sitio mediante una vacante. La energía de formación y migración de vacantes influye en la movilidad.
- **Intersticial:** especies pequeñas pueden saltar entre huecos intersticiales; el mecanismo puede ser mucho más rápido que el sustitucional, pero depende de la pareja especie–red.
- **Caminos rápidos:** superficies, dislocaciones y fronteras de grano pueden contribuir al transporte. El coeficiente efectivo puede ser anisótropo o variar con la composición y la microestructura.

### 7. Alcance y límites computacionales

El módulo calcula flujo estacionario en una lámina y una solución 1D de segunda ley para D constante, isotrópico, con concentración superficial fija y sólido semiinfinito. Arrhenius se usa como interpolación térmica sencilla cuando no cambia el mecanismo. La función erfc se aproxima numéricamente.

No se resuelven numéricamente ecuaciones con D(C), difusión multicomponente acoplada, potencial químico no ideal, efecto Kirkendall, difusión por fronteras de grano, reacción superficial limitante, precipitación de carburos, transformaciones de fase, tensiones, distorsión ni enfriamiento. El resultado no predice dureza, profundidad normalizada de capa, vida a fatiga ni condiciones industriales.

### Referencias

1. Massachusetts Institute of Technology, 3.091 Introduction to Solid-State Chemistry (2018). *Recitation 26: Steady State Diffusion*. [MIT OpenCourseWare (PDF)](https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/aa1e1cabaa1d4904209040f98b4436a3_MIT3_091F18_REC26.pdf). Primera ley, unidades de flujo y significado del gradiente.
2. Ghosh, R. N., IIT Kharagpur / NPTEL. *Module 37: Surface Hardening, Lecture 37*. [NPTEL (PDF)](https://archive.nptel.ac.in/content/storage2/courses/113105023/Lecture37.pdf), especialmente diapositiva 5. Solución semiinfinita para cementación, condición superficial y ejemplo numérico de Arrhenius.
3. National Institute of Standards and Technology. *Diffusivity and Mobility Data* (2009). [NIST (PDF)](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=854444). Balance de materia, ecuación de difusión general y soluciones bajo hipótesis de D independiente de la concentración.
4. Cantor, B. (2020). *The Equations of Materials*, cap. 7, “Fick’s Laws: Diffusion”. Oxford University Press. [DOI: 10.1093/oso/9780198851875.003.0007](https://doi.org/10.1093/oso/9780198851875.003.0007). Mecanismos de salto, difusión, efecto Kirkendall y dependencia de Arrhenius.

## English

### 1. What diffusion describes

Diffusion is the net transport of species driven by a concentration gradient or, more generally, a chemical-potential gradient. In crystalline solids, atomic jumps may occur through vacancies (substitutional diffusion) or between interstitial sites. The diffusion coefficient depends on species, phase, temperature, composition and transport mechanism.

### 2. Fick’s first law: steady-state flux

For an isotropic medium without external forces and with a scalar diffusivity:

$$
J_A=-D_A\frac{\partial C_A}{\partial x}.
$$

With C in mol/m³ and x in metres, flux has units mol·m⁻²·s⁻¹. The minus sign means net transport is down the concentration gradient. For a flat slab of thickness L, constant D and boundary concentrations $C_L$ and $C_R$, the steady linear profile gives:

$$
J_x=D\frac{C_L-C_R}{L}.
$$

The returned sign follows the chosen +x direction. The calculator reports flux per unit area, not total transfer rate; area would be needed for that.

### 3. Fick’s second law: non-steady diffusion

Local conservation combines flux and mass balance:

$$
\frac{\partial C}{\partial t}=-\frac{\partial J}{\partial x}.
$$

For concentration-independent, constant D:

$$
\frac{\partial C}{\partial t}=D\frac{\partial^2 C}{\partial x^2}.
$$

For a semi-infinite solid initially uniform at $C_0$, with its surface held at $C_s$ from $t=0$:

$$
\frac{C(x,t)-C_0}{C_s-C_0}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{Dt}}\right)
=1-\operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right).
$$

The ideal boundary conditions are $C(0,t)=C_s$ and $C(\infty,t)=C_0$. For surface enrichment, $C_s>C_0$ and concentration decreases into the solid. The module evaluates a numerical approximation to erfc and uses bisection to find the depth corresponding to a selected target concentration.

The length $\sqrt{Dt}$ is a characteristic diffusion scale, not a physical boundary of the case. Each target concentration defines a different depth.

### 4. Temperature dependence: Arrhenius

Over a range where phase and mechanism remain unchanged, a common approximation is:

$$
D=D_0\exp\!\left(-\frac{Q}{RT}\right),
$$

where $D_0$ is in m²/s, Q in J/mol, $R=8.314462618$ J·mol⁻¹·K⁻¹ and T is absolute temperature. The interface accepts Q in kJ/mol and T in °C and converts units. An ideal plot of $\ln D$ against $1/T$ has slope $-Q/R$.

### 5. Exercise: conceptual steel carburizing

The editable example reproduces parameters from an NPTEL–IIT Kharagpur teaching problem on surface hardening: $T=927\,°C$, $t=10$ h, $C_0=0.2$ wt% C, $C_s=1.2$ wt% C, $D_0=0.7\times10^{-4}$ m²/s and $Q=157$ kJ/mol. The resulting diffusivity is of order $10^{-11}$ m²/s. These are inputs from a specific academic exercise, not universal constants or a characterization of a commercial steel grade.

The solution assumes a constant surface carbon concentration and an interior far enough away to remain at $C_0$. In a real process, carbon potential, surface reactions, composition, austenitic phase, component size, alloying elements and microstructural evolution affect the response. A heat treatment usually follows carburizing; it is not simulated here.

### 6. Mechanisms and fast paths

- **Substitutional:** an atom changes lattice site through a vacancy. Vacancy formation and migration energies affect mobility.
- **Interstitial:** small species may jump between interstitial sites; this can be much faster than substitutional transport, depending on the species–lattice pair.
- **Fast paths:** surfaces, dislocations and grain boundaries may contribute to transport. Effective diffusivity can be anisotropic or vary with composition and microstructure.

### 7. Computational scope and limitations

The module calculates steady-state flux through a slab and a one-dimensional second-law solution with constant, isotropic D, fixed surface concentration and a semi-infinite solid. Arrhenius is used as a simple thermal interpolation when the mechanism does not change. The complementary error function is evaluated numerically.

It does not solve D(C), coupled multicomponent diffusion, non-ideal chemical potentials, the Kirkendall effect, grain-boundary diffusion, rate-limiting surface reactions, carbide precipitation, phase transformations, stresses, distortion or cooling. Results do not predict hardness, standardized case depth, fatigue life or industrial process conditions.

### References

1. Massachusetts Institute of Technology, 3.091 Introduction to Solid-State Chemistry (2018). *Recitation 26: Steady State Diffusion*. [MIT OpenCourseWare (PDF)](https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/aa1e1cabaa1d4904209040f98b4436a3_MIT3_091F18_REC26.pdf).
2. Ghosh, R. N., IIT Kharagpur / NPTEL. *Module 37: Surface Hardening, Lecture 37*. [NPTEL (PDF)](https://archive.nptel.ac.in/content/storage2/courses/113105023/Lecture37.pdf), especially slide 5.
3. National Institute of Standards and Technology. *Diffusivity and Mobility Data* (2009). [NIST (PDF)](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=854444).
4. Cantor, B. (2020). *The Equations of Materials*, chapter 7, “Fick’s Laws: Diffusion”. Oxford University Press. [DOI: 10.1093/oso/9780198851875.003.0007](https://doi.org/10.1093/oso/9780198851875.003.0007).

## Français

### 1. Ce que décrit la diffusion

La diffusion est le transport net d’espèces dû à un gradient de concentration ou, plus généralement, de potentiel chimique. Dans un solide cristallin, les sauts atomiques peuvent se produire par des lacunes (diffusion substitutionnelle) ou entre des sites interstitiels. Le coefficient de diffusion dépend de l’espèce, de la phase, de la température, de la composition et du mécanisme.

### 2. Première loi de Fick : flux stationnaire

Dans un milieu isotrope, sans force externe et avec un coefficient scalaire :

$$
J_A=-D_A\frac{\partial C_A}{\partial x}.
$$

Avec C en mol/m³ et x en mètres, le flux s’exprime en mol·m⁻²·s⁻¹. Le signe moins signifie que le transport net suit le gradient décroissant. Pour une plaque plane d’épaisseur L, avec D constant et concentrations aux limites $C_L$ et $C_R$, le profil stationnaire est linéaire :

$$
J_x=D\frac{C_L-C_R}{L}.
$$

Le signe dépend de l’axe +x choisi. Le calculateur fournit le flux par unité de surface, pas le débit total.

### 3. Deuxième loi de Fick : diffusion non stationnaire

La conservation locale combine le flux et le bilan de matière :

$$
\frac{\partial C}{\partial t}=-\frac{\partial J}{\partial x}.
$$

Pour D constant et indépendant de la concentration :

$$
\frac{\partial C}{\partial t}=D\frac{\partial^2 C}{\partial x^2}.
$$

Pour un solide semi-infini, initialement uniforme à $C_0$, dont la surface est maintenue à $C_s$ dès $t=0$ :

$$
\frac{C(x,t)-C_0}{C_s-C_0}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{Dt}}\right)
=1-\operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right).
$$

Les conditions idéales sont $C(0,t)=C_s$ et $C(\infty,t)=C_0$. Pour un enrichissement de surface, $C_s>C_0$ et la concentration diminue vers le cœur. Le module évalue une approximation numérique d’erfc et utilise une dichotomie pour trouver la profondeur correspondant à une concentration cible.

La longueur $\sqrt{Dt}$ est une échelle caractéristique de diffusion, et non une limite physique de la couche. Chaque concentration cible définit une profondeur différente.

### 4. Dépendance thermique : Arrhenius

Sur un intervalle où la phase et le mécanisme ne changent pas, une approximation courante est :

$$
D=D_0\exp\!\left(-\frac{Q}{RT}\right),
$$

où $D_0$ est en m²/s, Q en J/mol, $R=8{,}314462618$ J·mol⁻¹·K⁻¹ et T en kelvins. L’interface accepte Q en kJ/mol et T en °C et effectue les conversions. La pente idéale de $\ln D$ en fonction de $1/T$ vaut $-Q/R$.

### 5. Exercice : cémentation conceptuelle de l’acier

L’exemple modifiable reprend les paramètres d’un exercice pédagogique du module de durcissement superficiel NPTEL–IIT Kharagpur : $T=927\,°C$, $t=10$ h, $C_0=0{,}2$ % massique C, $C_s=1{,}2$ % massique C, $D_0=0{,}7\times10^{-4}$ m²/s et $Q=157$ kJ/mol. Le coefficient obtenu est de l’ordre de $10^{-11}$ m²/s. Il s’agit des données d’un exercice académique précis, et non de constantes universelles ni de la caractérisation d’une nuance commerciale.

La solution suppose une concentration superficielle constante et un cœur suffisamment éloigné pour rester à $C_0$. En pratique, le potentiel carbone, les réactions de surface, la composition, la phase austénitique, la taille de la pièce, les éléments d’alliage et l’évolution microstructurale influencent la réponse. Un traitement thermique suit généralement la cémentation ; il n’est pas simulé ici.

### 6. Mécanismes et chemins rapides

- **Substitutionnel :** un atome change de site par l’intermédiaire d’une lacune. La formation et la migration des lacunes influencent la mobilité.
- **Interstitiel :** de petites espèces peuvent sauter entre des sites interstitiels ; ce mécanisme peut être beaucoup plus rapide, selon le couple espèce–réseau.
- **Chemins rapides :** surfaces, dislocations et joints de grains peuvent contribuer au transport. Le coefficient effectif peut être anisotrope ou varier avec la composition et la microstructure.

### 7. Portée et limites numériques

Le module calcule le flux stationnaire à travers une plaque et une solution 1D de la deuxième loi avec D constant et isotrope, une concentration superficielle fixe et un solide semi-infini. Arrhenius sert d’interpolation thermique simple lorsque le mécanisme ne change pas. La fonction erreur complémentaire est évaluée numériquement.

Le module ne résout pas D(C), la diffusion multicomposant couplée, les potentiels chimiques non idéaux, l’effet Kirkendall, la diffusion aux joints de grains, une réaction de surface limitante, la précipitation de carbures, les transformations de phase, les contraintes, les distorsions ni le refroidissement. Les résultats ne prédisent ni dureté, ni profondeur normalisée de couche, ni durée de vie en fatigue, ni conditions industrielles.

### Références

1. Massachusetts Institute of Technology, 3.091 Introduction to Solid-State Chemistry (2018). *Recitation 26: Steady State Diffusion*. [MIT OpenCourseWare (PDF)](https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/aa1e1cabaa1d4904209040f98b4436a3_MIT3_091F18_REC26.pdf).
2. Ghosh, R. N., IIT Kharagpur / NPTEL. *Module 37: Surface Hardening, Lecture 37*. [NPTEL (PDF)](https://archive.nptel.ac.in/content/storage2/courses/113105023/Lecture37.pdf), notamment la diapositive 5.
3. National Institute of Standards and Technology. *Diffusivity and Mobility Data* (2009). [NIST (PDF)](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=854444).
4. Cantor, B. (2020). *The Equations of Materials*, chapitre 7, « Fick’s Laws: Diffusion ». Oxford University Press. [DOI : 10.1093/oso/9780198851875.003.0007](https://doi.org/10.1093/oso/9780198851875.003.0007).
