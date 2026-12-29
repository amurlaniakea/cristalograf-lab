<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->
# TTT, CCT and steel heat treatment / ES · EN · FR

## Español

### Qué se representa

El módulo compara dos experimentos distintos. Un diagrama **TTT** (*time–temperature–transformation*, también llamado IT) describe una muestra austenizada que se enfría rápidamente hasta una temperatura elegida y se mantiene allí. Un diagrama **CCT** (*continuous-cooling-transformation*) describe una trayectoria en la que la temperatura sigue disminuyendo. No se debe superponer una trayectoria de enfriamiento continuo sobre un TTT como si ambos experimentos fueran equivalentes.

Las curvas de inicio y fin delimitan ventanas cinéticas para productos difusionales esquemáticos (perlita y bainita). En una pieza real pueden aparecer ferrita proeutectoide, perlita, bainita, martensita y austenita retenida en proporciones que dependen de la composición, austenización, tamaño de grano de austenita previa, geometría y trayectoria térmica. El diagrama de un acero no es transferible sin más a otro acero.

### Martensita

El módulo usa la forma de Koistinen–Marburger para estimar la fracción de la austenita que queda al alcanzar Ms y que se transforma al seguir enfriando:

$$
f_M = 1-\exp[-\alpha(M_s-T)]\qquad (T\leq M_s)
$$

La austenita retenida dentro de esa misma población es:

$$
f_{\gamma,\mathrm{ret}}=\exp[-\alpha(M_s-T)]
$$

El valor inicial α = 0,011 °C⁻¹ es una referencia empírica habitual, no una constante universal. Ms y α son parámetros modificables. Si ya se formaron productos difusionales, el resultado de esta ecuación se refiere solo a la austenita que todavía existe al cruzar Ms; no es una fracción del volumen total de la muestra.

### Revenido

El revenido se realiza después del temple para modificar la martensita sobresaturada. Las reacciones pueden incluir redistribución de carbono, precipitación de carburos de transición o cementita, descomposición de austenita retenida, recuperación y crecimiento de carburos. Las etapas pueden solaparse y dependen de la química del acero, de la temperatura y del tiempo. El control de un único valor de temperatura no predice dureza ni tenacidad.

### Qué calcula el programa

- Interpola en escala logarítmica el tiempo de inicio y fin en las curvas TTT/CCT **esquemáticas** incluidas en `heat-treatment.js`.
- Para un mantenimiento isotérmico, clasifica cada transformación como anterior al inicio, en curso o completada.
- Para un enfriamiento con velocidad media constante, comprueba de forma cualitativa si la trayectoria entra en las envolventes CCT.
- Calcula la estimación Koistinen–Marburger de martensita y austenita retenida dentro de la austenita presente en Ms.
- Presenta una interpretación cualitativa del revenido; no calcula carburos ni propiedades mecánicas.

### Límites del modelo

Las envolventes TTT y CCT son dibujos de enseñanza construidos para demostrar la lectura de diagramas; **no representan una composición, grado de acero ni datos de dilatometría publicados**. La clasificación de intersecciones no es una integración de cinética de transformación ni calcula fracciones de ferrita, perlita o bainita. El enfriamiento continuo se aproxima mediante una velocidad media constante, mientras que la velocidad real depende de la posición, la geometría, el medio y la transferencia de calor. No se predicen gradientes térmicos, tensiones, distorsión, grietas, templabilidad Jominy, tamaño de grano, composición de carburos, dureza o tenacidad.

No utilices el esquema para elegir parámetros de un tratamiento industrial. Para ello se necesitan datos TTT/CCT medidos o validados para la composición, austenización y condición de partida concretas, además de la historia térmica real de la pieza.

### Secuencia breve para el aula

1. En TTT, seleccionar una temperatura en la región perlítica y comparar el tiempo de mantenimiento con las curvas de inicio y fin.
2. Cambiar a una temperatura más baja y discutir la ventana bainítica, sin interpretar la envolvente como una fracción medida.
3. Cambiar a CCT y variar la velocidad media de enfriamiento; observar si la trayectoria entra en las regiones esquemáticas.
4. Variar Ms o α y comprobar cómo cambia la estimación de martensita de la austenita restante.
5. Mantener el producto templado y explorar cualitativamente el efecto del revenido; discutir por qué no se deduce una dureza única.

### Referencias

1. U.S. Naval Academy, *Naval Materials Science and Engineering*, course notes, section on TTT diagrams for iron–carbon systems: https://usna.edu/NAOE/_files/documents/Courses/EN380/Course_Notes/Ch08_Metals_and_Alloys.pdf.
2. Bhadeshia, H. K. D. H., *Bainite in Steels: Theory and Practice*, 3rd ed., Cambridge University Press. Chapter on continuous cooling and the specificity of CCT diagrams: https://www.phase-trans.msm.cam.ac.uk/2018/Bainite_3.pdf.
3. COMSOL, *Transformation Diagram Computation*, documentation describing the difference between isothermal TTT and continuous-cooling CCT diagrams: https://doc.comsol.com/6.4/doc/com.comsol.help.models.metproc.transformation_diagram_computation/transformation_diagram_computation.html.
4. Koistinen, D. P. & Marburger, R. E. (1959). “A general equation prescribing the extent of the austenite-martensite transformation in pure iron-carbon alloys and plain carbon steels”. *Acta Metallurgica*, 7(1), 59–60. DOI: https://doi.org/10.1016/0001-6160(59)90170-1.
5. Dossett, J. L. (2020). “Hardening and Tempering of Steel”. In *Practical Heat Treating: Basic Principles*, ASM International, pp. 163–201. DOI: https://doi.org/10.31399/asm.tb.phtbp.t59310163.
6. Bhadeshia, H. K. D. H. (2004), *Tempered Martensite*, University of Cambridge: https://www.phase-trans.msm.cam.ac.uk/2004/Tempered.Martensite/tempered.martensite.html.

---

## English

### What is represented

The module compares two different experiments. A **TTT** (*time–temperature–transformation*, also called isothermal transformation) diagram describes an austenitized specimen rapidly brought to a selected temperature and held there. A **CCT** (*continuous-cooling-transformation*) diagram describes a path in which temperature keeps decreasing. A continuous-cooling path must not be read on a TTT diagram as though the experiments were equivalent.

Start and finish curves delimit schematic kinetic windows for diffusional products (pearlite and bainite). In real steel, proeutectoid ferrite, pearlite, bainite, martensite and retained austenite may occur in proportions depending on composition, austenitization, prior-austenite grain size, geometry and thermal path. A diagram for one steel cannot automatically be transferred to another.

### Martensite

The module uses the Koistinen–Marburger form to estimate the fraction of austenite remaining when Ms is reached that transforms during further cooling:

$$
f_M = 1-\exp[-\alpha(M_s-T)]\qquad (T\leq M_s)
$$

The retained austenite within that same population is:

$$
f_{\gamma,\mathrm{ret}}=\exp[-\alpha(M_s-T)]
$$

The default α = 0.011 °C⁻¹ is a commonly used empirical reference, not a universal constant. Ms and α are editable. If diffusional products have already formed, this equation applies only to austenite still present when Ms is crossed; it is not a fraction of the whole specimen.

### Tempering

Tempering follows quenching and modifies supersaturated martensite. Reactions can include carbon redistribution, transition-carbide or cementite precipitation, retained-austenite decomposition, recovery and carbide coarsening. Stages can overlap and depend on steel chemistry, temperature and time. A single temperature does not predict hardness or toughness.

### What the program calculates

- Log-time interpolation of start and finish times in the **schematic** TTT/CCT curves stored in `heat-treatment.js`.
- For an isothermal hold, classification of each transformation as before start, ongoing or complete.
- For a constant-average-rate cooling path, a qualitative check of whether the path enters the CCT envelopes.
- Koistinen–Marburger estimates of martensite and retained austenite within the austenite present at Ms.
- Qualitative tempering guidance; no carbide or mechanical-property calculation.

### Model boundaries

The TTT and CCT envelopes are teaching sketches designed to demonstrate diagram reading; **they do not represent a steel composition, grade or published dilatometry dataset**. Intersection classification is not a transformation-kinetics integration and does not calculate ferrite, pearlite or bainite fractions. Continuous cooling is approximated by a constant average rate, whereas actual cooling varies with position, geometry, medium and heat transfer. Thermal gradients, stresses, distortion, cracking, Jominy hardenability, grain size, carbide chemistry, hardness and toughness are not predicted.

Do not use this schematic to select an industrial heat-treatment schedule. That requires measured or validated TTT/CCT data for the exact composition, austenitization and starting condition, together with the actual thermal history of the component.

### Short classroom sequence

1. In TTT mode, choose a temperature in the pearlite region and compare holding time with start and finish curves.
2. Move to a lower temperature and discuss the bainite window without treating the envelope as a measured fraction.
3. Switch to CCT and vary the average cooling rate; observe whether the path enters the schematic regions.
4. Change Ms or α and see how the martensite estimate for the remaining austenite changes.
5. Hold the quenched product and explore tempering qualitatively; discuss why no unique hardness follows.

### References

1. U.S. Naval Academy, *Naval Materials Science and Engineering*, course notes, TTT diagrams for iron–carbon systems: https://usna.edu/NAOE/_files/documents/Courses/EN380/Course_Notes/Ch08_Metals_and_Alloys.pdf.
2. Bhadeshia, H. K. D. H., *Bainite in Steels: Theory and Practice*, 3rd ed., Cambridge University Press: https://www.phase-trans.msm.cam.ac.uk/2018/Bainite_3.pdf.
3. COMSOL, *Transformation Diagram Computation*: https://doc.comsol.com/6.4/doc/com.comsol.help.models.metproc.transformation_diagram_computation/transformation_diagram_computation.html.
4. Koistinen, D. P. & Marburger, R. E. (1959). *Acta Metallurgica*, 7(1), 59–60. DOI: https://doi.org/10.1016/0001-6160(59)90170-1.
5. Dossett, J. L. (2020). “Hardening and Tempering of Steel”. ASM International. DOI: https://doi.org/10.31399/asm.tb.phtbp.t59310163.
6. Bhadeshia, H. K. D. H. (2004), *Tempered Martensite*: https://www.phase-trans.msm.cam.ac.uk/2004/Tempered.Martensite/tempered.martensite.html.

---

## Français

### Ce qui est représenté

Le module compare deux expériences différentes. Un diagramme **TTT** (*time–temperature–transformation*, ou transformation isotherme) décrit un échantillon austénitisé, refroidi rapidement jusqu’à une température choisie puis maintenu à cette température. Un diagramme **CCT** (*continuous-cooling-transformation*) décrit une trajectoire où la température continue de diminuer. Une trajectoire de refroidissement continu ne doit pas être interprétée sur un diagramme TTT comme si les deux expériences étaient équivalentes.

Les courbes de début et de fin délimitent des fenêtres cinétiques schématiques pour les produits diffusifs (perlite et bainite). Dans un acier réel, ferrite proeutectoïde, perlite, bainite, martensite et austénite retenue peuvent apparaître dans des proportions qui dépendent de la composition, de l’austénitisation, de la taille des grains d’austénite antérieure, de la géométrie et du parcours thermique. Un diagramme propre à un acier ne se transfère pas automatiquement à un autre.

### Martensite

Le module utilise la forme de Koistinen–Marburger pour estimer la fraction de l’austénite restante à l’arrivée à Ms qui se transforme pendant le refroidissement ultérieur :

$$
f_M = 1-\exp[-\alpha(M_s-T)]\qquad (T\leq M_s)
$$

L’austénite retenue dans cette même population est :

$$
f_{\gamma,\mathrm{ret}}=\exp[-\alpha(M_s-T)]
$$

La valeur initiale α = 0,011 °C⁻¹ est une référence empirique courante, et non une constante universelle. Ms et α sont modifiables. Si des produits diffusifs se sont déjà formés, l’équation ne s’applique qu’à l’austénite encore présente au passage de Ms ; elle ne représente pas une fraction de tout l’échantillon.

### Revenu

Le revenu suit la trempe et modifie la martensite sursaturée. Les réactions peuvent inclure la redistribution du carbone, la précipitation de carbures de transition ou de cémentite, la décomposition de l’austénite retenue, la restauration et le grossissement des carbures. Les étapes peuvent se chevaucher et dépendent de la chimie de l’acier, de la température et du temps. Une température seule ne prédit ni dureté ni ténacité.

### Calculs du programme

- Interpolation logarithmique des temps de début et de fin dans les courbes TTT/CCT **schématiques** de `heat-treatment.js`.
- En maintien isotherme, classement de chaque transformation comme avant le début, en cours ou terminée.
- Pour un refroidissement à vitesse moyenne constante, vérification qualitative de l’entrée de la trajectoire dans les enveloppes CCT.
- Estimations de Koistinen–Marburger pour la martensite et l’austénite retenue au sein de l’austénite présente à Ms.
- Guide qualitatif du revenu ; aucun calcul de carbures ou de propriétés mécaniques.

### Limites du modèle

Les enveloppes TTT et CCT sont des schémas pédagogiques destinés à apprendre la lecture des diagrammes ; **elles ne représentent ni une composition, ni une nuance d’acier, ni des données dilatométriques publiées**. Le classement des intersections n’intègre pas une cinétique de transformation et ne calcule pas les fractions de ferrite, perlite ou bainite. Le refroidissement continu est approximé par une vitesse moyenne constante, alors que le refroidissement réel varie selon la position, la géométrie, le milieu et le transfert thermique. Les gradients thermiques, contraintes, déformations, fissures, trempabilité Jominy, taille des grains, chimie des carbures, dureté et ténacité ne sont pas prédits.

N’utilisez pas ce schéma pour choisir un traitement thermique industriel. Il faut des données TTT/CCT mesurées ou validées pour la composition, l’austénitisation et l’état initial précis, ainsi que l’histoire thermique réelle de la pièce.

### Courte séquence pédagogique

1. En mode TTT, choisir une température dans le domaine perlitique et comparer la durée du maintien aux courbes de début et de fin.
2. Passer à une température plus basse et discuter de la fenêtre bainitique sans interpréter l’enveloppe comme une fraction mesurée.
3. Passer en mode CCT et faire varier la vitesse moyenne de refroidissement ; observer si la trajectoire entre dans les domaines schématiques.
4. Modifier Ms ou α et observer l’évolution de l’estimation de martensite pour l’austénite restante.
5. Maintenir le produit trempé et explorer qualitativement le revenu ; discuter pourquoi aucune dureté unique n’en découle.

### Références

1. U.S. Naval Academy, *Naval Materials Science and Engineering*, notes de cours sur les diagrammes TTT des systèmes fer-carbone : https://usna.edu/NAOE/_files/documents/Courses/EN380/Course_Notes/Ch08_Metals_and_Alloys.pdf.
2. Bhadeshia, H. K. D. H., *Bainite in Steels: Theory and Practice*, 3e éd., Cambridge University Press : https://www.phase-trans.msm.cam.ac.uk/2018/Bainite_3.pdf.
3. COMSOL, *Transformation Diagram Computation* : https://doc.comsol.com/6.4/doc/com.comsol.help.models.metproc.transformation_diagram_computation/transformation_diagram_computation.html.
4. Koistinen, D. P. & Marburger, R. E. (1959). *Acta Metallurgica*, 7(1), 59–60. DOI : https://doi.org/10.1016/0001-6160(59)90170-1.
5. Dossett, J. L. (2020). « Hardening and Tempering of Steel ». ASM International. DOI : https://doi.org/10.31399/asm.tb.phtbp.t59310163.
6. Bhadeshia, H. K. D. H. (2004), *Tempered Martensite* : https://www.phase-trans.msm.cam.ac.uk/2004/Tempered.Martensite/tempered.martensite.html.
