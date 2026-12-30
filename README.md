<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->
# Crystal-Lattice-Lab

**An interactive, trilingual field lab for crystallography, Bravais lattices, Miller planes and point defects.**

[![License: AGPL-3.0-or-later](https://img.shields.io/badge/License-AGPL--3.0--or--later-blue.svg)](LICENSE) [![Zero dependencies](https://img.shields.io/badge/dependencies-zero-35a98b.svg)](#architecture) [![Languages](https://img.shields.io/badge/languages-ES%20%2F%20FR%20%2F%20EN-6578bd.svg)](#languages)

**Author:** Pedro Sordo Martínez · **GitHub:** [@amurlaniakea](https://github.com/amurlaniakea) · **License:** AGPL-3.0-or-later

> «Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»

## Languages

- [Español](#español)
- [English](#english)
- [Français](#français)

---

## Español

### ¿Qué explora?

Crystal-Lattice-Lab es un laboratorio visual para conectar la simetría cristalina con propiedades y limitaciones de los materiales. Sirve de puente didáctico entre el átomo aislado y la materia macroscópica: permite observar cómo se repite una red en tres dimensiones y cómo los planos y defectos modifican la descripción geométrica.

### Funciones

- **14 redes de Bravais:** selector con las combinaciones cristalográficas válidas: aP; mP, mC; oP, oC, oI, oF; tP, tI; hP; hR; cP, cI, cF.
- **Parámetros métricos:** ajustar a, b, c y α, β, γ con restricciones de simetría aplicadas en la interfaz.
- **Visor 3D propio:** Canvas 2D, proyección ortográfica, rotación por arrastre, celdas repetidas de 1×1×1 a 3×3×3, esferas o esqueleto.
- **Planos de Miller:** corte orientativo (hkl), índices negativos y guía dinámica de interceptos, ecuación fraccionaria y red recíproca.
- **Defectos puntuales esquemáticos:** vacante, intersticial y sustitucional.
- **Telemetría:** volumen de celda, nodos de red por celda, número de coordinación, distancia al vecino más próximo y factor de empaquetamiento atómico (FEA) para el modelo de esferas rígidas.
- **Interfaz ES / FR / EN**, modo oscuro inicial y modo claro.
- **Guía interactiva de las 14 redes:** simetría, centrado, conteo de nodos, observaciones y ejemplos materiales por fase; guía de Miller traducida.
- **Exploración 3D ampliada:** controles de giro e inclinación, zoom y superceldas con motivos atómicos sin solapamientos.
- **Cinco fichas estructurales documentadas:** Cu, α-Fe, Mg, Si y NaCl, con grupo espacial, base, coordinación y condiciones de referencia.
- **Prácticas guiadas ES / FR / EN:** seis preguntas autocorregibles con explicación, ahora también sobre el carácter de las dislocaciones y el deslizamiento basal del magnesio.
- **Módulo de mecánica cristalina:** esquemas de dislocaciones de arista, hélice y mixtas; vector de Burgers, línea de dislocación y sistemas de deslizamiento de Cu, α-Fe, Mg y Si.
- **Difracción de rayos X (DRX):** ley de Bragg, distancias interplanares, factor de estructura, extinciones sistemáticas y patrones ideales de Cu, α-Fe, Mg, Si y NaCl. Incluye una práctica de identificación FCC / BCC / HCP.
- **Equilibrio y transformaciones de fase:** secuencia alotrópica aproximada del hierro puro cerca de 1 bar (α-BCC → γ-FCC → δ-BCC → líquido), punto de Curie, criterio de estabilidad de Gibbs y calculadora genérica de Clapeyron.
- **Diagramas binarios A–B:** modelo isomorfo ideal con liquidus, solidus, línea de enlace, composiciones de equilibrio y regla de la palanca para fracciones molares de líquido y sólido.
- **Cinética y tratamientos térmicos:** TTT isotérmico y CCT de enfriamiento continuo esquemáticos, lectura de perlita/bainita, Ms y estimación Koistinen–Marburger de martensita en la austenita restante; revenido cualitativo.
- **Propiedades mecánicas y tracción:** curva tensión–deformación ingenieril, perfiles didácticos dúctiles/frágiles, módulo de Young, límite convencional al 0,2 %, resistencia máxima, resiliencia, tenacidad y alargamiento a rotura; lectura complementaria de dureza Brinell/Vickers/Rockwell sin conversiones universales.
- **Fractografía y análisis de fallos:** morfologías esquemáticas de fractura dúctil, clivaje transgranular, separación intergranular y fatiga; factor de intensidad, crecimiento por ley de Paris en región II y curva conceptual Charpy energía–temperatura.
- **Difusión en sólidos:** primera ley de Fick para flujo estacionario, dependencia térmica de Arrhenius, segunda ley para perfiles no estacionarios y ejercicio conceptual de cementación con mecanismo de vacantes e intersticiales.
- **Endurecimiento y mecanismos de refuerzo:** comparación didáctica del endurecimiento por deformación, solución sólida, afinamiento de grano mediante Hall–Petch y precipitación/dispersión mediante una aproximación de Orowan.

La [guía científica de DRX](docs/xrd-guide.md) está disponible en ES / EN / FR y detalla ecuaciones, fuentes y límites del modelo. La [guía de equilibrio de fases](docs/phase-equilibria-guide.md) explica el ejemplo del hierro y las hipótesis termodinámicas. La [guía de diagramas binarios](docs/binary-phase-guide.md) deriva el modelo ideal A–B, las líneas liquidus/solidus y la regla de la palanca. Los parámetros y fuentes de cada ficha se detallan en [Ejemplos de materiales](docs/material-examples.md). La [guía de dislocaciones y deslizamiento](docs/deformation-guide.md) desarrolla los conceptos y sus límites en ES / EN / FR. La [guía TTT/CCT y tratamientos térmicos](docs/heat-treatment-guide.md) explica la cinética esquemática, Koistinen–Marburger y revenido en ES / EN / FR.
La [guía de propiedades mecánicas](docs/mechanical-properties-guide.md) deriva tensión y deformación ingenieriles, módulo de Young, límite convencional, resiliencia y tenacidad; documenta el carácter esquemático de los perfiles y las cautelas sobre dureza. La [guía de fractografía y fractura](docs/fracture-guide.md) explica las morfologías, LEFM, la ley de Paris, el ensayo Charpy y sus límites. La [guía científica de difusión](docs/diffusion-guide.md) deriva las leyes de Fick, Arrhenius y el perfil semiinfinito de cementación en ES / EN / FR. La [guía de endurecimiento](docs/strengthening-guide.md) explica Hall–Petch, Taylor, solución sólida, Orowan y sus límites.

### Uso en el aula

1. Seleccionar una red y pedir al alumnado que prediga cuántos nodos de red contiene la celda convencional.
2. Modificar un parámetro de red y observar cómo cambia el volumen.
3. Comparar cP, cI y cF: el número de coordinación y el FEA dependen de la geometría de la red.
4. Mostrar planos (100), (110) y (111); cambiar signos y explicar cómo cambia la orientación.
5. Introducir defectos puntuales y dislocaciones; comparar los sistemas de deslizamiento de Cu, α-Fe y Mg.
6. Debatir por qué el esquema de dislocaciones no predice por sí solo la ductilidad ni la fractura.
7. Comparar patrones DRX de Cu, α-Fe y Mg, cambiar λ y resolver una muestra sorpresa por sus reflexiones permitidas.
8. Seguir las regiones α, γ y δ del hierro puro; separar el punto de Curie magnético de las transformaciones estructurales y discutir el criterio de mínimo de Gibbs.
9. Explorar un sistema binario ideal A–B, trazar una línea de enlace y calcular las fracciones molares de líquido y sólido con la regla de la palanca.
10. Comparar un mantenimiento TTT con una trayectoria CCT; cambiar la velocidad de enfriamiento, Ms y α, y discutir por qué el esquema no sustituye datos de una composición real.
11. Modificar fuerza, sección y alargamiento en el ensayo de tracción; distinguir rigidez, límite elástico, resistencia máxima, ductilidad, resiliencia y tenacidad. Debatir por qué los perfiles son arquetipos y por qué las conversiones de dureza son aproximadas.
12. Calcular el flujo estacionario con la primera ley de Fick, variar T en Arrhenius y comparar los perfiles de cementación al cambiar D, tiempo, concentración superficial y concentración objetivo. Identificar qué hipótesis dejan de ser válidas en una pieza real.
13. Activar por separado Hall–Petch, Taylor, solución sólida y Orowan; comparar las tendencias y explicar por qué la suma no es una predicción exacta de una aleación real.

La [guía didáctica ampliada](docs/teaching-guide.md) incluye las 14 redes, ejemplos estructurales documentados, una secuencia docente y fuentes cristalográficas.

**Preguntas para el aula:** ¿qué diferencia hay entre una red y una estructura cristalina? ¿Por qué una vacante no equivale a una dislocación? ¿Qué simplificaciones hacen que un FEA de esferas rígidas sea útil, pero no una predicción de porosidad experimental?

### Modelo matemático

Los parámetros métricos son las longitudes a, b, c y los ángulos interaxiales α = ∠(b,c), β = ∠(c,a), γ = ∠(a,b). Con a orientado sobre el eje x y b sobre el plano xy, una base cartesiana equivalente es:

$$
\mathbf a=(a,0,0),\quad
\mathbf b=(b\cos\gamma,b\sin\gamma,0),
$$
$$
\mathbf c=\left(c\cos\beta,\;c\frac{\cos\alpha-\cos\beta\cos\gamma}{\sin\gamma},\;c_z\right),
$$
$$
c_z=\sqrt{c^2-c_x^2-c_y^2}.
$$

La transformación de coordenadas fraccionarias a cartesianas es:

$$
\mathbf r=x\mathbf a+y\mathbf b+z\mathbf c.
$$

El volumen de la celda convencional es el producto mixto:

$$
V=|\mathbf a\cdot(\mathbf b\times\mathbf c)|
=abc\sqrt{1-\cos^2\alpha-\cos^2\beta-\cos^2\gamma+2\cos\alpha\cos\beta\cos\gamma}.
$$

Para una familia de planos de Miller, en coordenadas fraccionarias:

$$
hx+ky+lz=C.
$$

El visor escoge C para hacer pasar un plano representativo por el centro de la celda. No pretende mostrar todos los planos paralelos ni resolver la densidad planar cristalográfica completa para cualquier motivo químico.

En el modelo de esferas rígidas, el radio se toma como la mitad de la distancia al vecino de red más próximo, $r=d_{\mathrm{nn}}/2$. El factor de empaquetamiento se calcula como:

$$
FEA=\frac{N\,(4\pi r^3/3)}{V},
$$

donde N es el número de nodos de red en la celda convencional. Para las celdas cúbicas ideales se recuperan los valores clásicos: SC = π/6 ≈ 0,524; BCC = √3π/8 ≈ 0,680; FCC = π/(3√2) ≈ 0,740.

### Cinética martensítica (modelo de enseñanza)

Para la austenita que permanece al alcanzar Ms, se muestra la relación empírica de Koistinen–Marburger:

$$
f_M=1-\exp[-\alpha(M_s-T)]\qquad (T\leq M_s).
$$

La fracción se refiere a esa austenita restante, no al volumen total si ya se formaron perlita o bainita. El módulo TTT/CCT usa envolventes esquemáticas y no predice fracciones de productos difusionales ni propiedades mecánicas.

### Propiedades mecánicas (ensayo de tracción)

La tensión y la deformación ingenieriles se calculan con la carga F, el área inicial A₀, el alargamiento ΔL y la longitud calibrada L₀:

$$
\sigma_\mathrm{eng}=\frac{F}{A_0},\qquad \varepsilon_\mathrm{eng}=\frac{\Delta L}{L_0}.
$$

En el tramo elástico lineal, el módulo de Young es la pendiente E = dσ/dε. Para materiales metálicos sin un punto de fluencia nítido, la interfaz muestra el límite convencional al 0,2 % mediante una recta paralela a la pendiente elástica desplazada en ε = 0,002. La resiliencia se estima como el área elástica triangular hasta el inicio plástico, Uᵣ ≈ σᵧ²/(2E); la tenacidad es la integral de la curva tensión–deformación hasta fractura. Como 1 MPa = 1 MJ/m³, estas áreas se muestran en MJ/m³.

### Fractografía, fatiga y fractura

Para modo I idealizado, el módulo muestra $K_I=Y\,\sigma\sqrt{\pi a}$ y estima $a_c=(K_{IC}/(Y\,\sigma_{\max}))^2/\pi$ bajo hipótesis LEFM simplificadas. La propagación por fatiga usa $da/dN=C(\Delta K)^m$ y calcula ciclos por integración numérica entre dos longitudes elegidas. La curva Charpy es una logística ilustrativa. La [guía científica](docs/fracture-guide.md) está disponible en ES / EN / FR.

### Difusión en sólidos y leyes de Fick

Para flujo estacionario unidimensional, la primera ley de Fick es:

$$
J=-D\frac{\partial C}{\partial x}.
$$

El balance local de materia es:

$$
\frac{\partial C}{\partial t}=-\frac{\partial J}{\partial x}.
$$

Para D constante, se obtiene la segunda ley de Fick:

$$
\frac{\partial C}{\partial t}=D\frac{\partial^2 C}{\partial x^2}.
$$

En un sólido semiinfinito inicialmente uniforme, con concentración superficial constante:

$$
\frac{C(x,t)-C_0}{C_s-C_0}=\mathrm{erfc}\left(\frac{x}{2\sqrt{Dt}}\right).
$$

La dependencia térmica de la difusividad se representa mediante Arrhenius:

$$
D=D_0\exp\left(-\frac{Q}{RT}\right).
$$

La interfaz calcula flujo por unidad de área, D(T), perfil y profundidad correspondiente a una concentración objetivo. $\sqrt{Dt}$ es una longitud característica, no el límite de una capa endurecida. El ejemplo de cementación reproduce un problema docente NPTEL; no representa una calidad de acero ni predice dureza. Véase [guía de difusión](docs/diffusion-guide.md).

### Endurecimiento y mecanismos de refuerzo (modelo didáctico)

El módulo compara cuatro contribuciones que dificultan el movimiento de dislocaciones: afinamiento de grano, densidad de dislocaciones, átomos en solución sólida y precipitados no cortables. Las relaciones simplificadas son:

$$
\sigma_y=\sigma_0+k_y d^{-1/2},\qquad \Delta\sigma_\rho=M\alpha G b\sqrt{\rho},
$$
$$
\Delta\sigma_{ss}=k_{ss}\sqrt{c},\qquad
\Delta\sigma_{Or}\approx\frac{M G b}{2\pi\sqrt{1-\nu}\,\lambda_p}\ln\left(\frac{d_p}{b}\right).
$$

El resultado suma las contribuciones activadas como comparación de primer orden, no como una ley exacta de superposición. Los coeficientes son ilustrativos; la guía de [endurecimiento](docs/strengthening-guide.md) detalla unidades, mecanismos y límites.

### Límites del modelo / Epistemological boundaries

Este proyecto es una **idealización geométrica estática**, no una simulación de dinámica molecular ni un cálculo DFT.

- Las posiciones de red se representan sin vibración térmica. A temperaturas superiores a 0 K, los átomos vibran; la descripción cuántica de esas excitaciones requiere fonones y modelos físicos que no están implementados.
- Las esferas rígidas son una convención geométrica: la densidad electrónica no tiene un borde duro. El FEA depende de la hipótesis de esferas idénticas que se tocan a la distancia del vecino más próximo.
- Una red de Bravais es un conjunto periódico de puntos. Una estructura cristalina real necesita además una **base o motivo atómico**. Por ello, el número de nodos de red no debe confundirse automáticamente con el número de átomos de una estructura química.
- HCP (hexagonal compacto) es una estructura con una base de dos átomos sobre una red de Bravais hexagonal; no es una decimoquinta red de Bravais.
- Los defectos introducidos son marcadores esquemáticos. No se calculan energías de formación, relajación atómica, concentraciones de equilibrio, movilidad ni campos elásticos.
- No se representan dislocaciones, superficies, maclas, fronteras de grano ni la microestructura policristalina.
- El corte de Miller es una ayuda de orientación. El visor no calcula aún una densidad planar rigurosa para bases multiatómicas y todas las métricas posibles.
- El módulo termodinámico del hierro usa temperaturas de referencia aproximadas cerca de 1 bar; sus curvas de Gibbs son esquemáticas y adimensionales, no datos CALPHAD.
- El nuevo diagrama binario es un sistema isomorfo ideal: supone soluciones ideales en sólido y líquido, entalpías de fusión constantes y ΔCp de fusión despreciable. No representa eutécticos, peritécticos, compuestos intermetálicos, brechas de miscibilidad ni datos experimentales de una aleación real.
- Las curvas TTT/CCT son esquemáticas, no corresponden a un acero concreto ni a datos dilatométricos. La clasificación de cruces es cualitativa; no calcula fracciones de perlita/bainita, dureza, tensiones ni distorsión. La ecuación de martensita se aplica a la austenita que aún existe en Ms.
- Los perfiles mecánicos son arquetipos matemáticos editables, no datos certificados de grados comerciales. La curva es una construcción fenomenológica por tramos; el marcador F/A₀ y ΔL/L₀ no calibra ni modifica el perfil. No se modelan anisotropía, temperatura, velocidad de deformación, estricción local ni mecánica de fractura. Las conversiones entre escalas de dureza no son universales y no se calculan.
- El módulo de fractura usa morfologías vectoriales abstractas y entradas ilustrativas. La ley de Paris solo modela la región II con amplitud constante y factor geométrico fijo; no incluye iniciación, umbral, cierre, secuencias variables ni inestabilidad. El valor $T_{50}$ de Charpy es el punto medio de una curva logística didáctica, no una DBTT normalizada. Charpy no proporciona $K_{IC}$.
- El módulo de endurecimiento combina Hall–Petch, Taylor, una ley empírica de raíz cuadrada para solución sólida y una aproximación de Orowan para obstáculos no cortables. Los coeficientes son didácticos y la suma no es exacta; no se modelan las interacciones entre mecanismos ni la transición Hall–Petch inversa a escalas nanométricas.
- El módulo de difusión supone transporte 1D, sólido semiinfinito, concentración superficial fija y D constante e isotrópico en Fick II. Arrhenius supone que no cambia la fase ni el mecanismo. No se resuelven D(C), difusión multicomponente acoplada, Kirkendall, caminos rápidos, reacciones superficiales, precipitación ni transformaciones de fase.

Usa el laboratorio para aprender geometría y vocabulario, no como sustituto de difracción, microscopía, cristalografía de refinamiento o simulaciones físicas.

### Ejecución local y pruebas

No necesita servidor de aplicaciones ni gestor de paquetes. Desde la raíz del proyecto:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`.

```bash
node --test tests/*.test.js
python3 -m unittest -v test_lattice.py
```

### Arquitectura

- `index.html`, `app.css`, `app.js`: interfaz y visor Canvas 2D sin dependencias externas.
- `lattice-core.js`: motor geométrico ES module utilizado por la interfaz y tests de Node.
- `materials.js` y `docs/material-examples.md`: presets estructurales documentados y prácticas trilingües.
- `deformation.js` y `docs/deformation-guide.md`: clasificación geométrica de dislocaciones, sistemas de deslizamiento y límites del esquema; explicaciones ES / EN / FR.
- `diffraction.js`, `diffraction-ui.js` y `docs/xrd-guide.md`: ley de Bragg, factor de estructura, patrones geométricos de polvo y límites del modelo DRX.
- `phase-equilibria.js`, `phase-equilibria-ui.js` y `docs/phase-equilibria-guide.md`: secuencia de fases del hierro puro, curvas de Gibbs esquemáticas y calculadora genérica de Clapeyron.
- `binary-phase.js`, `binary-phase-ui.js` y `docs/binary-phase-guide.md`: equilibrio sólido–líquido de un sistema binario ideal, líneas liquidus/solidus, línea de enlace y regla de la palanca.
- `heat-treatment.js`, `heat-treatment-ui.js`, `heat-treatment.css` y `docs/heat-treatment-guide.md`: envolventes TTT/CCT esquemáticas, evaluación cualitativa de trayectorias, Koistinen–Marburger y guía cualitativa del revenido.
- `mechanical-properties.js`, `mechanical-properties-ui.js`, `mechanical-properties.css` y `docs/mechanical-properties-guide.md`: curva tensión–deformación por arquetipos, propiedades derivadas, lectura del ensayo ingenieril y límites de las escalas de dureza.
- `fracture.js`, `fracture-lab-ui.js`, `fracture-lab.css` y `docs/fracture-guide.md`: morfologías fractográficas esquemáticas, mecánica lineal elástica de la fractura, integración de la ley de Paris y curva Charpy conceptual.
- `diffusion.js`, `diffusion-lab-ui.js`, `diffusion-lab.css` y `docs/diffusion-guide.md`: leyes de Fick, relación de Arrhenius, perfil de concentración semiinfinito y ejemplos didácticos de difusión en sólidos.
- `lattice_core.py`: implementación de referencia Python estándar para cálculos y tests científicos básicos.
- `test_lattice.py`: pruebas `unittest`.
- `tests/*.test.js`: pruebas nativas del motor y de integridad del repositorio.
- `.github/workflows/pages.yml`: despliegue automatizado en GitHub Pages después de ejecutar tests.

### Referencias científicas y fuentes

1. Burzlaff, H. & Zimmermann, H. (2006). “Bases, lattices, Bravais lattices and other classifications”. *International Tables for Crystallography*, Vol. A, ch. 9.1, pp. 742–749. DOI: [10.1107/97809553602060000517](https://doi.org/10.1107/97809553602060000517). Fuente de la clasificación de las 14 redes y de las bases convencionales.
2. Koch, E. (2006). “General relations between direct and reciprocal lattices”. *International Tables for Crystallography*, Vol. C, §1.1.1. [IUCr online](https://onlinelibrary.wiley.com/iucr/itc/Cb/ch1o1v0001/sec1o1o1/). Fuente de bases directas y volumen métrico.
3. Authier, A. “The reciprocal lattice”. *IUCr Teaching Pamphlet*. [IUCr](https://www.iucr.org/what-we-do/education/pamphlets/reciprocal-lattice). Explicación de índices de Miller y espacio recíproco.
4. IUCr Online Dictionary of Crystallography. [Miller indices](https://dictionary.iucr.org/Miller_indices) y [centred lattice](https://dictionary.iucr.org/Centred_lattice). Definiciones de planos (hkl), centrados y multiplicidades.
5. Grimmer, H. (2015). “Partial order among the 14 Bravais types of lattices: basics and applications”. *Acta Crystallographica A*, 71, 143–149. DOI: [10.1107/S2053273314027351](https://doi.org/10.1107/S2053273314027351).
6. Benz, K.-W. & Neumann, W. (2014). “Characterization of Crystals”. DOI: [10.1002/9783527689248.ch4](https://doi.org/10.1002/9783527689248.ch4). Contexto de defectos cristalinos.
7. “Crystalline defects”. *Deformation of Earth Materials* (2008), Cambridge University Press. DOI: [10.1017/CBO9780511804892.006](https://doi.org/10.1017/CBO9780511804892.006). Introducción a defectos puntuales, dislocaciones y fronteras de grano.
8. Duke University, “Atomic Packing Factor”, material docente de ingeniería. [PDF](https://materials.duke.edu/XCOURSES/ME83/X_ME83L.pdf). Tabla de referencia para SC, BCC, FCC y HCP ideal.
9. Duke University, “Crystal Structure”, material docente de ingeniería. [PDF](https://materials.duke.edu/XCOURSES/ME83/X04_Crystal_Structure.pdf). Distingue la red hexagonal de Bravais de la estructura HCP con base de dos átomos.
10. DoITPoMS, University of Cambridge. [Introduction to Dislocations](https://www.doitpoms.ac.uk/tlplib/dislocations/printall.php) y [Burgers vector](https://www.doitpoms.ac.uk/tlplib/dislocations/burgers.php). Definiciones de dislocaciones de arista, hélice y mixtas.
11. Hosford, W. F. (2012). “Deformation Mechanisms and Crystallographic Textures”, *Iron and Steel*. DOI: [10.1017/CBO9781139086233.008](https://doi.org/10.1017/CBO9781139086233.008). Sistemas de deslizamiento en hierro BCC.
12. Frydrych, K. et al. (2021). “On the role of slip, twinning and detwinning in magnesium alloy AZ31B sheet”. *Materials Science and Engineering: A*, 813, 141152. DOI: [10.1016/j.msea.2021.141152](https://doi.org/10.1016/j.msea.2021.141152).
13. Sen, D. et al. (2010). “Atomistic Study of Crack-Tip Cleavage to Dislocation Emission Transition in Silicon Single Crystals”. *Physical Review Letters*, 104, 235502. DOI: [10.1103/PhysRevLett.104.235502](https://doi.org/10.1103/PhysRevLett.104.235502).
14. Koistinen, D. P. & Marburger, R. E. (1959). “A general equation prescribing the extent of the austenite-martensite transformation in pure iron-carbon alloys and plain carbon steels”. *Acta Metallurgica*, 7(1), 59–60. DOI: [10.1016/0001-6160(59)90170-1](https://doi.org/10.1016/0001-6160(59)90170-1).
15. Dossett, J. L. (2020). “Hardening and Tempering of Steel”. *Practical Heat Treating: Basic Principles*, ASM International, pp. 163–201. DOI: [10.31399/asm.tb.phtbp.t59310163](https://doi.org/10.31399/asm.tb.phtbp.t59310163).
16. Bhadeshia, H. K. D. H. *Bainite in Steels: Theory and Practice*, 3rd ed., Cambridge University Press. [CCT and bainite reference](https://www.phase-trans.msm.cam.ac.uk/2018/Bainite_3.pdf).
17. U.S. Naval Academy. *Naval Materials Science and Engineering*, course notes, TTT diagrams for iron–carbon systems. [Course notes](https://usna.edu/NAOE/_files/documents/Courses/EN380/Course_Notes/Ch08_Metals_and_Alloys.pdf).
18. Desai, P. D. (1986). “Thermodynamic Properties of Iron and Silicon”. *Journal of Physical and Chemical Reference Data*, 15, 967. DOI: [10.1063/1.555761](https://doi.org/10.1063/1.555761).
19. Laughlin, D. E. (2018). “The β Iron Controversy Revisited”. *Journal of Phase Equilibria and Diffusion*, 39, 274–279. DOI: [10.1007/s11669-018-0638-z](https://doi.org/10.1007/s11669-018-0638-z).
20. Patiño Douce, A. E. (2011). “Phase equilibrium and phase diagrams”. *Thermodynamics of the Earth and Planets*, Cambridge University Press. DOI: [10.1017/CBO9780511974854.007](https://doi.org/10.1017/CBO9780511974854.007).
21. Abe, T. (2026). “CALPHAD”. *Netsu Sokutei*, 53(2), 71–77. DOI: [10.11311/jscta.53.2_71](https://doi.org/10.11311/jscta.53.2_71).
22. Kattner, U. R. (1997). “The thermodynamic modeling of multicomponent phase equilibria”. *JOM*, 49(12), 14–19. DOI: [10.1007/s11837-997-0024-5](https://doi.org/10.1007/s11837-997-0024-5). [NIST record](https://www.metallurgy.nist.gov/phase/papers/jom/thermo_model.html).
23. Kőrösy, G., Roósz, A. & Mende, T. (2024). “The Concept of the Estimation of Phase Diagrams, Part I: Binary Equilibrium Phase Diagrams”. *Metals*, 14(11), 1266. DOI: [10.3390/met14111266](https://doi.org/10.3390/met14111266).
24. Pelton, A. D. (2020). “Temperature–Composition Phase Diagrams”. *Phase Transitions in Materials*, Cambridge University Press, pp. 21–58. DOI: [10.1017/9781108641449.004](https://doi.org/10.1017/9781108641449.004).
25. ASTM International. (2025). *ASTM E8/E8M-25: Standard Test Methods for Tension Testing of Metallic Materials*. [ASTM standard](https://store.astm.org/e0008_e0008m-25.html). Alcance del ensayo de tracción y determinación de límite elástico, resistencia máxima, elongación y reducción de área.
26. ASTM International. *ASTM E140: Standard Hardness Conversion Tables for Metals*. [ASTM standard](https://store.astm.org/standards/e140). Las conversiones entre escalas son aproximadas y dependen del material, estructura y tratamiento.
27. Lund University, Applied Mechanics. *Material properties and the tensile test*. [Teaching resource](https://mechanics.ju.se/SolidMechanics/MaterialProperties.html). Interpretación del módulo, fluencia, resistencia máxima, ductilidad y tenacidad en la curva tensión–deformación.
28. Indian Institute of Technology Kanpur, Virtual Labs. *Tensile test: theory*. [Teaching resource](https://mec-met-iitk.vlabs.ac.in/exp/tensile-test-strain/theory.html). Definiciones de resiliencia, tenacidad y límite convencional.
29. Massachusetts Institute of Technology, 3.091 Introduction to Solid-State Chemistry (2018). *Recitation 26: Steady State Diffusion*. [MIT OpenCourseWare (PDF)](https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/aa1e1cabaa1d4904209040f98b4436a3_MIT3_091F18_REC26.pdf). Primera ley de Fick, flujo estacionario y unidades.
30. Ghosh, R. N., IIT Kharagpur / NPTEL. *Module 37: Surface Hardening, Lecture 37*. [NPTEL (PDF)](https://archive.nptel.ac.in/content/storage2/courses/113105023/Lecture37.pdf), especialmente diapositiva 5. Solución de segunda ley en un sólido semiinfinito y ejemplo académico de cementación.
31. National Institute of Standards and Technology. *Diffusivity and Mobility Data* (2009). [NIST (PDF)](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=854444). Balance de materia, ecuaciones de difusión y coeficientes de movilidad.
32. Cantor, B. (2020). *The Equations of Materials*, cap. 7, “Fick’s Laws: Diffusion”. Oxford University Press. [DOI: 10.1093/oso/9780198851875.003.0007](https://doi.org/10.1093/oso/9780198851875.003.0007). Mecanismos de difusión y dependencia térmica.

33. Kailas, S. V. *Dislocations and Strengthening Mechanisms*. Indian Institute of Science / NPTEL, chapitre 7. [PDF](https://archive.nptel.ac.in/content/storage2/courses/112108150/pdf/Lecture_Notes/MLN_06.pdf). Movimiento de dislocaciones y obstáculos por solutos, partículas y fronteras de grano.
34. Valiev, R. Z., Usmanov, A. V. & Rezyapova, O. A. (2022). “The Superstrength of Nanostructured Metallic Materials: Their Physical Nature and Hardening Mechanisms”. *Physics of Metals and Metallography*. [DOI: 10.1134/S0031918X22601627](https://doi.org/10.1134/S0031918X22601627). Mecanismos combinados y límites del endurecimiento en materiales nanostructurados.
35. Pande, C. S. & Cooper, K. P. (2009). “Nanomechanics of Hall–Petch relationship in nanocrystalline materials”. *Progress in Materials Science*. [DOI: 10.1016/j.pmatsci.2009.03.008](https://doi.org/10.1016/j.pmatsci.2009.03.008). Relación Hall–Petch y desviaciones a tamaños de grano nanométricos.
36. Paa-Rai, C. (2016). *Optimising Precipitate Shape and Habit for Strengthening in Magnesium Alloys*. University of Manchester. [Tesis (PDF)](https://pure.manchester.ac.uk/ws/portalfiles/portal/60826388/FULL_TEXT.PDF). Endurecimiento por precipitación y dependencia de la morfología y distribución de partículas.

### GitHub Pages

El workflow publica desde `main` usando `configure-pages@v5`, `upload-pages-artifact@v3` con `path: "."` y `deploy-pages@v4`. Tras crear el repositorio y habilitar GitHub Pages mediante GitHub Actions, la web estará en:

`https://amurlaniakea.github.io/cristalograf-lab/`

---

## English

### What does it explore?

Crystal-Lattice-Lab is a visual teaching lab linking crystal symmetry to the geometry of materials. It bridges the isolated atom and macroscopic matter by showing how a three-dimensional point lattice repeats and how planes and defects change the geometrical description.

### Features

- **14 Bravais lattices:** only valid crystallographic combinations: aP; mP, mC; oP, oC, oI, oF; tP, tI; hP; hR; cP, cI, cF.
- **Metric parameters:** edit a, b, c and α, β, γ; symmetry constraints are applied in the interface.
- **Custom 3D viewer:** Canvas 2D, orthographic projection, drag rotation, 1×1×1 to 3×3×3 supercells, sphere or wireframe mode.
- **Miller planes:** an illustrative (hkl) cut, negative indices and a dynamic guide to intercepts, the fractional-coordinate equation and reciprocal lattice.
- **Schematic point defects:** vacancy, interstitial and substitutional.
- **Telemetry:** cell volume, lattice points per conventional cell, coordination number, nearest-neighbour distance and hard-sphere atomic packing factor (APF).
- **ES / FR / EN interface**, dark default and light theme.
- **Interactive guide to all 14 lattices:** symmetry, centring, point counts, observations and phase-specific material examples; translated Miller walkthrough.
- **Enhanced 3D exploration:** rotation and tilt controls, zoom and motif-bearing supercells without overlapping sites.
- **Five documented structure cards:** Cu, α-Fe, Mg, Si and NaCl, with space group, basis, coordination and reference conditions.
- **Guided ES / FR / EN practice:** six self-checking questions with explanations, including dislocation character and basal slip in magnesium.
- **Crystal mechanics module:** edge, screw and mixed dislocation schematics; Burgers vector, dislocation line and slip systems in Cu, α-Fe, Mg and Si.
- **X-ray diffraction (XRD):** Bragg law, interplanar spacings, structure factor, systematic absences and ideal patterns for Cu, α-Fe, Mg, Si and NaCl. Includes an FCC / BCC / HCP phase-identification exercise.
- **Phase equilibrium and transformations:** approximate pure-iron sequence near 1 bar (α-BCC → γ-FCC → δ-BCC → liquid), Curie point, Gibbs stability criterion and a generic Clapeyron calculator.
- **Binary A–B phase diagrams:** ideal isomorphous model with liquidus, solidus, tie-line, equilibrium compositions and the lever rule for liquid/solid mole fractions.
- **Steel kinetics and heat treatment:** schematic isothermal TTT and continuous-cooling CCT diagrams, pearlite/bainite envelope reading, Ms and Koistinen–Marburger martensite estimate for remaining austenite; qualitative tempering guide.
- **Mechanical properties and tensile testing:** engineering stress–strain curve, illustrative ductile/brittle profiles, Young’s modulus, 0.2% proof strength, ultimate tensile strength, resilience, toughness and elongation at fracture; Brinell/Vickers/Rockwell hardness overview without universal conversions.
- **Fractography and failure analysis:** schematic ductile, transgranular cleavage, intergranular and fatigue morphologies; stress-intensity factor, Paris-law crack growth in region II, and a conceptual Charpy energy–temperature curve.
- **Diffusion in solids:** Fick’s first law for steady flux, Arrhenius temperature dependence, Fick’s second-law transient profiles and a conceptual carburizing exercise with vacancy and interstitial mechanisms.
- **Strengthening mechanisms:** a teaching comparison of strain hardening, solid-solution strengthening, Hall–Petch grain refinement and precipitation/dispersion using a simplified Orowan estimate.

The [XRD scientific guide](docs/xrd-guide.md) is available in ES / EN / FR and documents equations, sources and model boundaries. The [phase-equilibrium guide](docs/phase-equilibria-guide.md) explains the pure-iron example and its thermodynamic assumptions. The [binary phase-diagram guide](docs/binary-phase-guide.md) derives the ideal A–B model, liquidus/solidus boundaries and lever rule. Reference parameters and sources are listed in [Material examples](docs/material-examples.md). The [Dislocations and slip guide](docs/deformation-guide.md) explains the concepts and model boundaries in ES / EN / FR. The [TTT/CCT and heat-treatment guide](docs/heat-treatment-guide.md) explains the schematic kinetics, Koistinen–Marburger relation and tempering in ES / EN / FR.
The [mechanical-properties guide](docs/mechanical-properties-guide.md) derives engineering stress and strain, Young’s modulus, proof strength, resilience and toughness, and documents the illustrative profiles and hardness-conversion cautions. The [fractography and fracture guide](docs/fracture-guide.md) explains fracture morphologies, LEFM, Paris law, Charpy testing and model boundaries in ES / EN / FR. The [diffusion scientific guide](docs/diffusion-guide.md) derives Fick’s laws, Arrhenius behaviour and the semi-infinite carburizing profile in ES / EN / FR. The [strengthening guide](docs/strengthening-guide.md) explains Hall–Petch, Taylor, solid solution, Orowan and their limitations.

### Classroom sequence

1. Select a Bravais type and ask learners to predict the number of lattice points in its conventional cell.
2. Change a cell parameter and observe the volume.
3. Compare cP, cI and cF: coordination number and APF depend on the point-lattice geometry.
4. Display (100), (110) and (111); change index signs and discuss orientation.
5. Introduce point defects and dislocations; compare the slip systems of Cu, α-Fe and Mg.
6. Discuss why a dislocation schematic alone cannot predict ductility or fracture.
7. Compare XRD patterns for Cu, α-Fe and Mg, change λ and solve a mystery sample from its allowed reflections.
8. Follow the α, γ and δ regions of pure iron; distinguish the magnetic Curie point from structural transformations and discuss the minimum-Gibbs criterion.
9. Explore an ideal binary A–B system, draw a tie-line and calculate liquid/solid mole fractions with the lever rule.
10. Compare an isothermal TTT hold with a CCT path; vary cooling rate, Ms and α, and discuss why the schematic cannot replace data for a real composition.
11. Change force, original area and extension in the tensile-test panel; distinguish stiffness, proof strength, ultimate strength, ductility, resilience and toughness. Discuss why the profiles are archetypes and hardness conversions are approximate.
12. Calculate steady-state flux with Fick’s first law, vary T in the Arrhenius relation, and compare carburizing profiles as D, time, surface concentration and target concentration change. Identify which assumptions fail in a real component.
13. Toggle Hall–Petch, Taylor, solid-solution and Orowan contributions independently; compare their trends and explain why their sum is not an exact prediction for a real alloy.

The [extended teaching guide](docs/teaching-guide.md) contains all 14 lattices, documented structure examples, a classroom sequence and crystallographic sources.

### Mathematical model

The metric parameters are the lengths a, b, c and interaxial angles α = ∠(b,c), β = ∠(c,a), γ = ∠(a,b). With a along x and b in the xy plane:

$$
\mathbf a=(a,0,0),\quad \mathbf b=(b\cos\gamma,b\sin\gamma,0),
$$
$$
\mathbf c=\left(c\cos\beta,\;c\frac{\cos\alpha-\cos\beta\cos\gamma}{\sin\gamma},\;c_z\right),\quad c_z=\sqrt{c^2-c_x^2-c_y^2}.
$$

Fractional-to-Cartesian transformation:

$$
\mathbf r=x\mathbf a+y\mathbf b+z\mathbf c.
$$

Conventional cell volume:

$$
V=|\mathbf a\cdot(\mathbf b\times\mathbf c)|=abc\sqrt{1-\cos^2\alpha-\cos^2\beta-\cos^2\gamma+2\cos\alpha\cos\beta\cos\gamma}.
$$

A Miller family is represented in fractional coordinates by $hx+ky+lz=C$. The viewer chooses C so that one representative plane passes through the cell centre.

For the hard-sphere model, $r=d_{\mathrm{nn}}/2$ and:

$$
APF=\frac{N(4\pi r^3/3)}{V}.
$$

For ideal cubic cells, the engine recovers SC = π/6 ≈ 0.524, BCC = √3π/8 ≈ 0.680 and FCC = π/(3√2) ≈ 0.740.

### Martensite kinetics (teaching model)

For the austenite remaining when Ms is reached, the module displays the empirical Koistinen–Marburger relation:

$$
f_M=1-\exp[-\alpha(M_s-T)]\qquad (T\leq M_s).
$$

This fraction refers to that remaining austenite, not the whole specimen if pearlite or bainite has already formed. The TTT/CCT module uses schematic envelopes and does not predict diffusional-product fractions or mechanical properties.

### Mechanical properties (tensile testing)

Engineering stress and strain are calculated from force F, original area A₀, extension ΔL and original gauge length L₀:

$$
\sigma_\mathrm{eng}=\frac{F}{A_0},\qquad \varepsilon_\mathrm{eng}=\frac{\Delta L}{L_0}.
$$

In the linear elastic region, Young’s modulus E is the slope dσ/dε. For metals without a sharp yield point, the interface shows the 0.2% proof strength using a line parallel to the elastic slope and offset by ε = 0.002. Resilience is estimated as the triangular elastic area to plastic onset, Uᵣ ≈ σᵧ²/(2E); toughness is the integral of the engineering curve to fracture. Since 1 MPa = 1 MJ/m³, these areas are displayed in MJ/m³.

### Fractography, fatigue and fracture

For an idealized Mode I crack, the module shows $K_I=Y\,\sigma\sqrt{\pi a}$ and estimates $a_c=(K_{IC}/(Y\,\sigma_{\max}))^2/\pi$ under simplified LEFM assumptions. Fatigue propagation uses $da/dN=C(\Delta K)^m$ and numerically integrates cycles between two selected crack lengths. The Charpy curve is an illustrative logistic model. See the [scientific guide](docs/fracture-guide.md) for assumptions and standards context.

### Diffusion in solids and Fick’s laws

For one-dimensional steady transport, Fick’s first law is:

$$
J=-D\frac{\partial C}{\partial x}.
$$

Local mass balance is:

$$
\frac{\partial C}{\partial t}=-\frac{\partial J}{\partial x}.
$$

For constant D, this gives Fick’s second law:

$$
\frac{\partial C}{\partial t}=D\frac{\partial^2 C}{\partial x^2}.
$$

For a semi-infinite solid initially at uniform concentration with a constant surface concentration:

$$
\frac{C(x,t)-C_0}{C_s-C_0}=\mathrm{erfc}\left(\frac{x}{2\sqrt{Dt}}\right).
$$

The temperature dependence of diffusivity is represented by Arrhenius:

$$
D=D_0\exp\left(-\frac{Q}{RT}\right).
$$

The interface calculates flux per unit area, D(T), the concentration profile and the depth at a selected target concentration. $\sqrt{Dt}$ is a characteristic length, not a hardened-case boundary. The carburizing example reproduces an NPTEL teaching problem; it does not represent a steel grade or predict hardness. See the [diffusion guide](docs/diffusion-guide.md).

### Strengthening mechanisms (teaching model)

The module compares four contributions that hinder dislocation motion: grain refinement, dislocation density, solute atoms and non-shearable precipitates. Its simplified relations are:

$$
\sigma_y=\sigma_0+k_y d^{-1/2},\qquad \Delta\sigma_\rho=M\alpha G b\sqrt{\rho},
$$
$$
\Delta\sigma_{ss}=k_{ss}\sqrt{c},\qquad
\Delta\sigma_{Or}\approx\frac{M G b}{2\pi\sqrt{1-\nu}\,\lambda_p}\ln\left(\frac{d_p}{b}\right).
$$

Enabled terms are combined as a first-order comparison, not an exact superposition law. Coefficients are illustrative; the [strengthening guide](docs/strengthening-guide.md) documents units, mechanisms and limitations.

### Model boundaries / Epistemological boundaries

This project is a **static geometric idealization**, not molecular dynamics or a DFT calculation.

- Lattice sites do not vibrate in this model. At temperatures above 0 K atoms undergo thermal motion; phonon physics is not implemented.
- Hard spheres are a geometrical convention. Electron density has no hard boundary, and APF relies on identical spheres touching at the nearest-neighbour distance.
- A Bravais lattice is a periodic point set. A real crystal structure also needs an **atomic basis (motif)**; lattice points must not automatically be equated with atoms in a chemical structure.
- HCP is a two-atom-basis structure on a hexagonal Bravais lattice, not a fifteenth Bravais lattice.
- Defects are schematic markers. Formation energies, atomic relaxation, equilibrium concentrations, mobility and elastic fields are not calculated.
- Dislocations, surfaces, twins, grain boundaries and polycrystalline microstructure are not represented.
- The Miller cut is an orientation aid; rigorous planar-density calculation for arbitrary multi-atom bases and metrics is not yet implemented.
- The pure-iron thermodynamics module uses approximate reference temperatures near 1 bar; its Gibbs curves are schematic and dimensionless, not CALPHAD data.
- The binary diagram is an ideal isomorphous system: it assumes ideal solid and liquid solutions, constant fusion enthalpies and negligible fusion ΔCp. It does not represent eutectics, peritectics, intermetallic compounds, miscibility gaps or experimental data for a real alloy.
- TTT/CCT envelopes are schematic and do not belong to a particular steel grade or dilatometry dataset. Cooling-path classification is qualitative; diffusional-product fractions, hardness, stresses and distortion are not calculated. The martensite relation applies only to austenite still present at Ms.
- Mechanical profiles are editable mathematical archetypes, not certified data for commercial grades. The curve is a piecewise phenomenological construction; the F/A₀ and ΔL/L₀ marker does not calibrate or change the profile. Anisotropy, temperature, strain rate, local necking and fracture mechanics are not modelled. Hardness-scale conversions are not universal and are not calculated.
- The fracture module uses abstract vector morphologies and illustrative inputs. Paris law models region II only, with constant amplitude and fixed geometry factor; it excludes initiation, threshold, closure, variable sequences and instability. Charpy $T_{50}$ is the midpoint of a teaching logistic curve, not a standardized DBTT. Charpy does not provide $K_{IC}$.
- The strengthening module combines Hall–Petch, Taylor, an empirical square-root solid-solution term and an Orowan approximation for non-shearable obstacles. Coefficients are illustrative and the sum is not exact; interactions between mechanisms and inverse Hall–Petch behaviour at nanometre scales are not modelled.
- The diffusion module assumes one-dimensional transport, a semi-infinite solid, fixed surface concentration, and constant isotropic D for Fick’s second-law solution. Arrhenius assumes no change of phase or mechanism. It does not solve D(C), coupled multicomponent diffusion, Kirkendall effects, fast paths, surface reactions, precipitation or phase transformations.

Use the lab to learn geometry and vocabulary, not as a substitute for diffraction, microscopy, crystallographic refinement or physical simulation.

### Run and test

```bash
python3 -m http.server 8000
node --test tests/*.test.js
python3 -m unittest -v test_lattice.py
```

Open `http://localhost:8000`. No package manager, runtime library or build step is required.

### Architecture

`index.html`, `app.css`, `app.js` are the interface and Canvas viewer; `lattice-core.js` is the browser/Node geometry engine; `lattice_core.py` is the standard-library Python reference implementation; `materials.js` stores documented material presets and multilingual practice content; `deformation.js` classifies dislocation geometry and contains slip-system teaching data; `docs/material-examples.md` and `docs/deformation-guide.md` record data provenance and model boundaries; `test_lattice.py` and `tests/*.test.js` test the calculations and repository integrity. GitHub Pages deployment is defined in `.github/workflows/pages.yml`.
`diffraction.js` and `diffraction-ui.js` implement the ideal powder-pattern teaching model; `phase-equilibria.js` and `phase-equilibria-ui.js` provide the pure-iron phase sequence, schematic Gibbs curves and generic Clapeyron calculator; `binary-phase.js` and `binary-phase-ui.js` calculate an ideal isomorphous binary diagram and lever-rule fractions; `heat-treatment.js` and `heat-treatment-ui.js` teach TTT/CCT reading, martensite estimation and tempering boundaries. See `docs/xrd-guide.md`, `docs/phase-equilibria-guide.md`, `docs/binary-phase-guide.md` and `docs/heat-treatment-guide.md` for assumptions and limits.
`mechanical-properties.js` and `mechanical-properties-ui.js` calculate specimen engineering stress/strain and render illustrative tensile curves; `fracture.js` and `fracture-lab-ui.js` provide LEFM, Paris-law growth and a conceptual Charpy curve; `diffusion.js` and `diffusion-lab-ui.js` implement Fick’s laws, Arrhenius diffusivity and semi-infinite concentration profiles; `strengthening.js` and `strengthening-lab-ui.js` compare Hall–Petch, Taylor, solid-solution and Orowan contributions. Their stylesheets are `mechanical-properties.css`, `fracture-lab.css`, `diffusion-lab.css` and `strengthening-lab.css`; the corresponding guides are `docs/mechanical-properties-guide.md`, `docs/fracture-guide.md`, `docs/diffusion-guide.md` and `docs/strengthening-guide.md`.

### Scientific references

See the numbered references in the Spanish section. The strengthening module is based on the NPTEL/IISc teaching notes, the review of nanostructured-metal hardening by Valiev et al. (2022), the Hall–Petch review by Pande & Cooper (2009), and the Manchester thesis on precipitate strengthening by Paa-Rai (2016).

---

## Français

### Que permet-il d’explorer ?

Crystal-Lattice-Lab est un laboratoire pédagogique visuel qui relie la symétrie cristalline à la géométrie des matériaux. Il fait le lien entre l’atome isolé et la matière macroscopique en montrant la répétition tridimensionnelle d’un réseau et le rôle des plans et des défauts.

### Fonctionnalités

- **14 réseaux de Bravais :** uniquement les combinaisons cristallographiques valides : aP ; mP, mC ; oP, oC, oI, oF ; tP, tI ; hP ; hR ; cP, cI, cF.
- **Paramètres métriques :** modification de a, b, c et α, β, γ avec contraintes de symétrie.
- **Visualiseur 3D spécifique :** Canvas 2D, projection orthographique, rotation par glissement, supermailles de 1×1×1 à 3×3×3, sphères ou armature.
- **Plans de Miller :** coupe illustrative (hkl), indices négatifs et guide dynamique des intersections, de l’équation fractionnaire et du réseau réciproque.
- **Défauts ponctuels schématiques :** lacune, interstitiel et substitutionnel.
- **Télémétrie :** volume de maille, nœuds du réseau par maille conventionnelle, nombre de coordination, distance au plus proche voisin et facteur de compactage des sphères dures.
- **Interface ES / FR / EN**, thème sombre par défaut et thème clair.
- **Guide interactif des 14 réseaux :** symétrie, centrage, comptage des nœuds, observations et exemples matériels par phase ; guide de Miller traduit.
- **Exploration 3D améliorée :** commandes de rotation et d’inclinaison, zoom et supermailles avec motifs atomiques sans chevauchement.
- **Cinq fiches structurales documentées :** Cu, α-Fe, Mg, Si et NaCl, avec groupe spatial, base, coordination et conditions de référence.
- **Exercices guidés ES / FR / EN :** six questions autocorrigées avec explications, également sur le caractère des dislocations et le glissement basal du magnésium.
- **Module de mécanique cristalline :** schémas de dislocations coin, vis et mixtes ; vecteur de Burgers, ligne de dislocation et systèmes de glissement de Cu, α-Fe, Mg et Si.
- **Diffraction des rayons X (DRX) :** loi de Bragg, distances interréticulaires, facteur de structure, extinctions systématiques et diagrammes idéaux pour Cu, α-Fe, Mg, Si et NaCl. Inclut un exercice d’identification FCC / BCC / HCP.
- **Équilibre et transformations de phase :** séquence allotropique approximative du fer pur près de 1 bar (α-BCC → γ-FCC → δ-BCC → liquide), point de Curie, critère de stabilité de Gibbs et calculateur générique de Clapeyron.
- **Diagrammes binaires A–B :** modèle isomorphe idéal avec liquidus, solidus, ligne de liaison, compositions d’équilibre et règle du levier pour les fractions molaires liquide/solide.
- **Cinétique et traitements thermiques :** diagrammes TTT isothermes et CCT de refroidissement continu schématiques, lecture des domaines perlite/bainite, Ms et estimation Koistinen–Marburger de la martensite dans l’austénite restante ; guide qualitatif du revenu.
- **Propriétés mécaniques et traction :** courbe contrainte–déformation conventionnelle, profils pédagogiques ductiles/fragiles, module de Young, limite conventionnelle à 0,2 %, résistance maximale, résilience, ténacité et allongement à la rupture ; aperçu Brinell/Vickers/Rockwell sans conversion universelle.
- **Fractographie et analyse des défaillances :** morphologies schématiques de rupture ductile, clivage transgranulaire, rupture intergranulaire et fatigue ; facteur d’intensité, propagation par loi de Paris en région II et courbe conceptuelle Charpy énergie–température.
- **Diffusion dans les solides :** première loi de Fick pour le flux stationnaire, dépendance thermique d’Arrhenius, profils transitoires de deuxième loi et exercice conceptuel de cémentation avec mécanismes par lacunes et sites interstitiels.
- **Durcissement et mécanismes de renforcement :** comparaison pédagogique de l’écrouissage, de la solution solide, de l’affinement Hall–Petch et du durcissement par précipitation/dispersoïdes avec une approximation d’Orowan.

Le [guide scientifique DRX](docs/xrd-guide.md) est disponible en ES / EN / FR et décrit les équations, les sources et les limites du modèle. Le [guide d’équilibre des phases](docs/phase-equilibria-guide.md) explique l’exemple du fer pur et les hypothèses thermodynamiques. Le [guide des diagrammes binaires](docs/binary-phase-guide.md) dérive le modèle idéal A–B, les lignes liquidus/solidus et la règle du levier. Les paramètres et les sources sont détaillés dans [Exemples de matériaux](docs/material-examples.md). Le [guide des dislocations et du glissement](docs/deformation-guide.md) présente les concepts et les limites du modèle en ES / EN / FR. Le [guide TTT/CCT et traitements thermiques](docs/heat-treatment-guide.md) explique la cinétique schématique, Koistinen–Marburger et le revenu en ES / EN / FR.
Le [guide des propriétés mécaniques](docs/mechanical-properties-guide.md) dérive la contrainte et la déformation conventionnelles, le module de Young, la limite conventionnelle, la résilience et la ténacité ; il précise le caractère illustratif des profils et les limites des conversions de dureté. Le [guide de fractographie et de rupture](docs/fracture-guide.md) présente les morphologies, la MLER, la loi de Paris, l’essai Charpy et les limites du modèle en ES / EN / FR. Le [guide scientifique de diffusion](docs/diffusion-guide.md) développe les lois de Fick, Arrhenius et le profil semi-infini de cémentation en ES / EN / FR. Le [guide du renforcement](docs/strengthening-guide.md) explique Hall–Petch, Taylor, la solution solide, Orowan et leurs limites.

### Séquence pédagogique

1. Choisir un réseau et demander aux élèves de prédire le nombre de nœuds dans la maille conventionnelle.
2. Modifier un paramètre et observer le volume.
3. Comparer cP, cI et cF : coordination et facteur de compactage dépendent de la géométrie.
4. Afficher (100), (110) et (111), puis changer les signes des indices.
5. Introduire les défauts ponctuels et les dislocations ; comparer les systèmes de glissement de Cu, α-Fe et Mg.
6. Discuter pourquoi un schéma de dislocation ne prédit pas à lui seul la ductilité ou la rupture.
7. Comparer les diagrammes DRX de Cu, α-Fe et Mg, modifier λ et identifier un échantillon mystère à partir de ses réflexions permises.
8. Suivre les domaines α, γ et δ du fer pur ; distinguer le point de Curie magnétique des transformations structurales et discuter le critère du minimum de Gibbs.
9. Explorer un système binaire idéal A–B, tracer une ligne de liaison et calculer les fractions molaires liquide/solide avec la règle du levier.
10. Comparer un maintien TTT à une trajectoire CCT ; modifier la vitesse de refroidissement, Ms et α, puis discuter pourquoi le schéma ne remplace pas des données propres à une composition réelle.
11. Modifier la force, la section initiale et l’allongement dans l’essai de traction ; distinguer rigidité, limite conventionnelle, résistance maximale, ductilité, résilience et ténacité. Discuter le caractère archétypal des profils et les conversions approximatives de dureté.
12. Calculer le flux stationnaire avec la première loi de Fick, faire varier T dans la relation d’Arrhenius et comparer les profils de cémentation en modifiant D, la durée, la concentration de surface et la concentration cible. Identifier les hypothèses qui ne sont plus valables dans une pièce réelle.
13. Activer séparément Hall–Petch, Taylor, solution solide et Orowan ; comparer les tendances et expliquer pourquoi leur somme ne prédit pas exactement un alliage réel.

Le [guide pédagogique étendu](docs/teaching-guide.md) présente les 14 réseaux, des exemples structuraux documentés, une séquence de cours et des sources cristallographiques.

### Modèle mathématique

Les paramètres métriques sont les longueurs a, b, c et les angles α = ∠(b,c), β = ∠(c,a), γ = ∠(a,b). En plaçant a sur x et b dans le plan xy :

$$
\mathbf a=(a,0,0),\quad \mathbf b=(b\cos\gamma,b\sin\gamma,0),
$$
$$
\mathbf c=\left(c\cos\beta,\;c\frac{\cos\alpha-\cos\beta\cos\gamma}{\sin\gamma},\;c_z\right),\quad c_z=\sqrt{c^2-c_x^2-c_y^2}.
$$

Transformation des coordonnées fractionnaires en coordonnées cartésiennes :

$$
\mathbf r=x\mathbf a+y\mathbf b+z\mathbf c.
$$

Volume de la maille conventionnelle :

$$
V=|\mathbf a\cdot(\mathbf b\times\mathbf c)|=abc\sqrt{1-\cos^2\alpha-\cos^2\beta-\cos^2\gamma+2\cos\alpha\cos\beta\cos\gamma}.
$$

Une famille de plans de Miller est représentée en coordonnées fractionnaires par $hx+ky+lz=C$. Le visualiseur choisit C afin qu’un plan représentatif traverse le centre de la maille.

Dans le modèle des sphères dures, $r=d_{\mathrm{nn}}/2$ et :

$$
FEA=\frac{N(4\pi r^3/3)}{V}.
$$

Pour les mailles cubiques idéales, le moteur retrouve SC = π/6 ≈ 0,524, BCC = √3π/8 ≈ 0,680 et FCC = π/(3√2) ≈ 0,740.

### Cinétique martensitique (modèle pédagogique)

Pour l’austénite restante à l’arrivée à Ms, le module présente la relation empirique de Koistinen–Marburger :

$$
f_M=1-\exp[-\alpha(M_s-T)]\qquad (T\leq M_s).
$$

Cette fraction concerne cette austénite restante, et non tout l’échantillon si de la perlite ou de la bainite s’est déjà formée. Le module TTT/CCT utilise des enveloppes schématiques et ne prédit ni fractions de produits diffusifs ni propriétés mécaniques.

### Propriétés mécaniques (essai de traction)

La contrainte et la déformation conventionnelles sont calculées à partir de la force F, de la section initiale A₀, de l’allongement ΔL et de la longueur utile initiale L₀ :

$$
\sigma_\mathrm{eng}=\frac{F}{A_0},\qquad \varepsilon_\mathrm{eng}=\frac{\Delta L}{L_0}.
$$

Dans le domaine élastique linéaire, le module de Young E est la pente dσ/dε. Pour les métaux sans limite d’écoulement nette, l’interface affiche la limite conventionnelle à 0,2 % à l’intersection avec une droite parallèle à la pente élastique et décalée de ε = 0,002. La résilience est estimée par l’aire triangulaire élastique jusqu’au début plastique, Uᵣ ≈ σᵧ²/(2E) ; la ténacité est l’intégrale de la courbe conventionnelle jusqu’à rupture. Comme 1 MPa = 1 MJ/m³, ces aires sont affichées en MJ/m³.

### Fractographie, fatigue et rupture

Pour une fissure idéale en mode I, le module montre $K_I=Y\,\sigma\sqrt{\pi a}$ et estime $a_c=(K_{IC}/(Y\,\sigma_{\max}))^2/\pi$ sous hypothèses simplifiées de MLER. La propagation en fatigue utilise $da/dN=C(\Delta K)^m$ et intègre numériquement les cycles entre deux longueurs choisies. La courbe Charpy est un modèle logistique illustratif. Voir le [guide scientifique](docs/fracture-guide.md) pour les hypothèses et le contexte normatif.

### Diffusion dans les solides et lois de Fick

Pour un transport unidimensionnel stationnaire, la première loi de Fick s’écrit :

$$
J=-D\frac{\partial C}{\partial x}.
$$

Le bilan local de matière est :

$$
\frac{\partial C}{\partial t}=-\frac{\partial J}{\partial x}.
$$

Pour D constant, on obtient la deuxième loi de Fick :

$$
\frac{\partial C}{\partial t}=D\frac{\partial^2 C}{\partial x^2}.
$$

Pour un solide semi-infini initialement uniforme et à concentration superficielle constante :

$$
\frac{C(x,t)-C_0}{C_s-C_0}=\mathrm{erfc}\left(\frac{x}{2\sqrt{Dt}}\right).
$$

La dépendance thermique de la diffusivité est décrite par la relation d’Arrhenius :

$$
D=D_0\exp\left(-\frac{Q}{RT}\right).
$$

L’interface calcule le flux par unité de surface, D(T), le profil de concentration et la profondeur correspondant à une concentration cible. $\sqrt{Dt}$ est une longueur caractéristique, pas la limite d’une couche durcie. L’exemple de cémentation reprend un problème pédagogique NPTEL ; il ne représente aucune nuance d’acier et ne prédit pas la dureté. Voir le [guide de diffusion](docs/diffusion-guide.md).

### Durcissement et mécanismes de renforcement (modèle pédagogique)

Le module compare quatre contributions qui freinent le mouvement des dislocations : affinement des grains, densité de dislocations, atomes en solution solide et précipités non cisaillables. Les relations simplifiées sont :

$$
\sigma_y=\sigma_0+k_y d^{-1/2},\qquad \Delta\sigma_\rho=M\alpha G b\sqrt{\rho},
$$
$$
\Delta\sigma_{ss}=k_{ss}\sqrt{c},\qquad
\Delta\sigma_{Or}\approx\frac{M G b}{2\pi\sqrt{1-\nu}\,\lambda_p}\ln\left(\frac{d_p}{b}\right).
$$

Les termes activés sont combinés en une comparaison de premier ordre, et non en une loi exacte de superposition. Les coefficients sont illustratifs ; le [guide du renforcement](docs/strengthening-guide.md) documente les unités, les mécanismes et les limites.

### Limites du modèle / frontières épistémologiques

Ce projet est une **idéalisation géométrique statique**, et non une dynamique moléculaire ou un calcul DFT.

- Les sites du réseau ne vibrent pas dans ce modèle. Au-dessus de 0 K, les atomes sont en mouvement thermique ; les phonons ne sont pas simulés.
- Les sphères dures sont une convention géométrique. La densité électronique n’a pas de frontière dure ; le FEA suppose des sphères identiques en contact à la distance du plus proche voisin.
- Un réseau de Bravais est un ensemble périodique de points. Une structure cristalline réelle nécessite aussi une **base atomique (motif)** ; les nœuds du réseau ne sont donc pas automatiquement des atomes chimiques.
- HCP est une structure à deux atomes par base sur un réseau de Bravais hexagonal, et non un quinzième réseau de Bravais.
- Les défauts sont des marqueurs schématiques. Les énergies de formation, relaxations atomiques, concentrations d’équilibre, mobilités et champs élastiques ne sont pas calculés.
- Les dislocations, surfaces, macles, joints de grains et microstructures polycristallines ne sont pas représentés.
- La coupe de Miller aide à visualiser l’orientation ; le calcul rigoureux de densité planaire pour toute base multiatomique et toute métrique n’est pas encore implémenté.
- Le module thermodynamique du fer utilise des températures de référence approximatives près de 1 bar ; ses courbes de Gibbs sont schématiques et sans dimension, pas des données CALPHAD.
- Le diagramme binaire est un système isomorphe idéal : solutions idéales solide et liquide, enthalpies de fusion constantes et ΔCp de fusion négligée. Il ne représente ni eutectiques, péritectiques, composés intermétalliques, lacunes de miscibilité ni données expérimentales d’un alliage réel.
- Les enveloppes TTT/CCT sont schématiques et ne correspondent à aucune nuance d’acier ni à des données dilatométriques. Le classement des trajectoires est qualitatif ; les fractions de produits diffusifs, la dureté, les contraintes et la distorsion ne sont pas calculées. La relation martensitique s’applique uniquement à l’austénite encore présente à Ms.
- Les profils mécaniques sont des archétypes mathématiques modifiables, et non des données certifiées de nuances commerciales. La courbe est une construction phénoménologique par morceaux ; le marqueur F/A₀ et ΔL/L₀ ne calibre ni ne modifie le profil. L’anisotropie, la température, la vitesse de déformation, la striction locale et la mécanique de la rupture ne sont pas modélisées. Les conversions entre échelles de dureté ne sont pas universelles et ne sont pas calculées.
- Le module de rupture utilise des morphologies vectorielles abstraites et des entrées illustratives. La loi de Paris ne modélise que la région II, avec amplitude constante et facteur géométrique fixe ; elle exclut l’amorçage, le seuil, la fermeture, les séquences variables et l’instabilité. Le $T_{50}$ de Charpy est le milieu d’une courbe logistique pédagogique, et non une DBTT normalisée. Charpy ne fournit pas $K_{IC}$.
- Le module de renforcement combine Hall–Petch, Taylor, un terme empirique en racine carrée pour la solution solide et une approximation d’Orowan pour des obstacles non cisaillables. Les coefficients sont pédagogiques et la somme n’est pas exacte ; les interactions entre mécanismes et le comportement Hall–Petch inverse aux échelles nanométriques ne sont pas modélisés.
- Le module de diffusion suppose un transport 1D, un solide semi-infini, une concentration superficielle fixe et un D constant isotrope pour la solution de deuxième loi. Arrhenius suppose que la phase et le mécanisme ne changent pas. Le module ne résout pas D(C), la diffusion multicomposante couplée, Kirkendall, les chemins rapides, les réactions de surface, la précipitation ni les transformations de phase.

Utiliser ce laboratoire pour apprendre la géométrie et le vocabulaire, et non comme substitut à la diffraction, la microscopie, l’affinement cristallographique ou la simulation physique.

### Lancement et tests

```bash
python3 -m http.server 8000
node --test tests/*.test.js
python3 -m unittest -v test_lattice.py
```

Ouvrir `http://localhost:8000`. Aucun gestionnaire de paquets ni dépendance d’exécution n’est nécessaire.

### Architecture

`index.html`, `app.css`, `app.js` contiennent l’interface et le visualiseur Canvas ; `lattice-core.js` est le moteur géométrique utilisé par le navigateur et Node ; `lattice_core.py` est l’implémentation Python standard de référence ; `materials.js` contient les exemples structuraux documentés et les exercices trilingues ; `deformation.js` classe la géométrie des dislocations et contient les données pédagogiques de glissement ; `docs/material-examples.md` et `docs/deformation-guide.md` indiquent la provenance des données et les limites du modèle ; `test_lattice.py` et `tests/*.test.js` vérifient les calculs et l’intégrité du dépôt. Le déploiement GitHub Pages est décrit dans `.github/workflows/pages.yml`.
`diffraction.js` et `diffraction-ui.js` fournissent le modèle pédagogique de diagramme de poudre ; `phase-equilibria.js` et `phase-equilibria-ui.js` présentent la séquence du fer pur, des courbes de Gibbs schématiques et le calculateur générique de Clapeyron ; `binary-phase.js` et `binary-phase-ui.js` calculent un diagramme binaire isomorphe idéal et les fractions par la règle du levier ; `heat-treatment.js` et `heat-treatment-ui.js` enseignent la lecture TTT/CCT, l’estimation de martensite et les limites du revenu. Voir `docs/xrd-guide.md`, `docs/phase-equilibria-guide.md`, `docs/binary-phase-guide.md` et `docs/heat-treatment-guide.md` pour les hypothèses et les limites.
`mechanical-properties.js` et `mechanical-properties-ui.js` calculent la contrainte/déformation conventionnelles de l’éprouvette, affichent des courbes de traction illustratives et dérivent les propriétés élastiques, de résistance et d’énergie ; `docs/mechanical-properties-guide.md` décrit les formules, le contexte ASTM et les limites du modèle.
`fracture.js` et `fracture-lab-ui.js` fournissent les morphologies fractographiques schématiques, la MLER, la propagation selon Paris et la courbe Charpy conceptuelle ; `fracture-lab.css` contient les styles ; `docs/fracture-guide.md` décrit les formules, les références normatives et les limites.
`diffusion.js` et `diffusion-lab-ui.js` implémentent les lois de Fick, la diffusivité d’Arrhenius et les profils semi-infinis ; `diffusion-lab.css` contient les styles ; `docs/diffusion-guide.md` présente les équations, les sources et les limites. `strengthening.js` et `strengthening-lab-ui.js` comparent les contributions Hall–Petch, Taylor, solution solide et Orowan ; `strengthening-lab.css` contient les styles et `docs/strengthening-guide.md` développe les hypothèses.

### Références scientifiques

Voir la bibliographie numérotée dans la section espagnole. DOI principaux : Burzlaff & Zimmermann (2006), [10.1107/97809553602060000517](https://doi.org/10.1107/97809553602060000517) ; Grimmer (2015), [10.1107/S2053273314027351](https://doi.org/10.1107/S2053273314027351) ; Benz & Neumann (2014), [10.1002/9783527689248.ch4](https://doi.org/10.1002/9783527689248.ch4) ; Cambridge University Press (2008), [10.1017/CBO9780511804892.006](https://doi.org/10.1017/CBO9780511804892.006).

---

Références ajoutées : DoITPoMS / University of Cambridge, [Introduction to Dislocations](https://www.doitpoms.ac.uk/tlplib/dislocations/printall.php) ; Hosford (2012), DOI [10.1017/CBO9781139086233.008](https://doi.org/10.1017/CBO9781139086233.008) ; Frydrych et al. (2021), DOI [10.1016/j.msea.2021.141152](https://doi.org/10.1016/j.msea.2021.141152) ; Sen et al. (2010), DOI [10.1103/PhysRevLett.104.235502](https://doi.org/10.1103/PhysRevLett.104.235502). Pour le renforcement : Kailas / NPTEL, [Dislocations and Strengthening Mechanisms](https://archive.nptel.ac.in/content/storage2/courses/112108150/pdf/Lecture_Notes/MLN_06.pdf) ; Valiev et al. (2022), DOI [10.1134/S0031918X22601627](https://doi.org/10.1134/S0031918X22601627) ; Pande & Cooper (2009), DOI [10.1016/j.pmatsci.2009.03.008](https://doi.org/10.1016/j.pmatsci.2009.03.008).

## Contribution

Issues and pull requests are welcome. Keep the application dependency-free, document scientific assumptions, and add tests for any new lattice or metric formula.

## License and contact

Copyright (C) 2026 Pedro Sordo Martínez. Distributed under the GNU Affero General Public License v3.0 or later. See [`LICENSE`](LICENSE).

Project: [github.com/amurlaniakea/cristalograf-lab](https://github.com/amurlaniakea/cristalograf-lab) · Blog: [dev.to/magopredator](https://dev.to/magopredator)
