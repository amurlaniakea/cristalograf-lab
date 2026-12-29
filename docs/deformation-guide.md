<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->

# Defectos lineales, dislocaciones y deslizamiento

## Español

### 1. Qué representa una dislocación

Una dislocación es un defecto lineal de la red. Se caracteriza por la dirección de su línea, `ξ`, y por el vector de Burgers, `b`. El vector de Burgers es el cierre que falta al recorrer un circuito de Burgers alrededor del defecto, o, de forma equivalente, el vector cristalográfico asociado al desplazamiento de red. No es una fuerza ni una velocidad.

La clasificación geométrica ideal depende del ángulo entre ambos vectores:

- **Arista:** `b ⟂ ξ` (90°). Una sección perpendicular a la línea muestra el extremo de un semiplano extra de átomos.
- **Hélice:** `b ∥ ξ` (0°). El desplazamiento alrededor del núcleo tiene carácter helicoidal.
- **Mixta:** el ángulo está entre 0° y 90°; combina componentes de arista y hélice.

### 2. Sistemas de deslizamiento de los materiales del laboratorio

Un sistema de deslizamiento combina un plano y una dirección contenidos en ese plano. La notación `{hkl}⟨uvw⟩` indica familias de planos y direcciones equivalentes.

| Material / estructura | Ejemplo de deslizamiento | Nota importante |
|---|---|---|
| Cobre FCC | `{111}⟨110⟩`, 12 sistemas | Las familias compactas contribuyen a la buena deformabilidad plástica habitual del cobre; no determinan por sí solas todas sus propiedades mecánicas. |
| Hierro α BCC | Direcciones `⟨111⟩`; planos `{110}`, `{112}` y `{123}` pueden intervenir | La actividad depende de temperatura, orientación y velocidad de deformación. `{110}⟨111⟩` es una familia de referencia, no una descripción universal de toda condición. |
| Magnesio HCP | Basal `(0001)⟨11̄20⟩` | A temperatura ambiente suele ser el modo más fácil. Hay tres variantes equivalentes de tipo `⟨a⟩`, pero solo dos direcciones linealmente independientes en el plano basal; pueden intervenir deslizamiento no basal y maclado. |
| Silicio tipo diamante | No se asigna un recuento metálico único | En silicio macroscópico a baja temperatura compite la fractura frágil; la actividad de dislocaciones y la plasticidad cambian con temperatura, geometría y escala. |
| NaCl tipo sal gema | Requiere especificar el sistema del cristal iónico | No debe inferirse el deslizamiento de un sólido iónico únicamente a partir de la etiqueta cF. |

### 3. Cómo se relaciona con la deformación plástica

Cuando una dislocación se desplaza por un plano de deslizamiento, produce un desplazamiento relativo de partes del cristal. Esto permite deformación plástica con tensiones inferiores a las que exigiría desplazar simultáneamente un plano cristalino perfecto. Las interacciones entre dislocaciones pueden dificultar el movimiento posterior y contribuir al endurecimiento por deformación.

La **trepada** (*climb*) de una dislocación de arista implica intercambio de vacantes o átomos y difusión; el **deslizamiento cruzado** (*cross-slip*) corresponde a un segmento de hélice que cambia de plano permitido. En FCC, una dislocación perfecta puede disociarse en parciales separadas por una falla de apilamiento, lo que modifica la posibilidad de deslizamiento cruzado.

### 4. Comparación docente: Cu y Si

El cobre FCC es un ejemplo de metal con sistemas compactos `{111}⟨110⟩` numerosos. El silicio es un sólido covalente que, a baja temperatura y escala macroscópica, suele fallar por fractura frágil; bajo otras temperaturas, tamaños y condiciones de carga puede aparecer plasticidad mediada por dislocaciones. No se debe convertir esta comparación en una regla binaria: composición, defectos previos, textura, tamaño, temperatura y velocidad de deformación importan.

### 5. Límites del visor

La capa visual de dislocaciones es **un esquema geométrico**, no una simulación atomística. El sombreado, la hélice, el semiplano y las flechas de `b` y `ξ` ilustran relaciones topológicas y angulares. No desplaza ni relaja átomos, no resuelve el núcleo, no calcula campos elásticos, energía, tensión crítica, movilidad, cinética, curvas esfuerzo–deformación, maclado ni fractura. El plano coloreado de deslizamiento es una orientación de referencia y no predice qué sistema se activará bajo una carga concreta.

## English

### 1. What a dislocation represents

A dislocation is a line defect. It is described by its line direction, `ξ`, and its Burgers vector, `b`. The Burgers vector is the closure failure of a Burgers circuit around the defect, or equivalently the crystallographic vector associated with lattice displacement. It is not a force or a velocity.

The ideal geometric classification uses the angle between the two vectors:

- **Edge:** `b ⟂ ξ` (90°). A section normal to the line shows the termination of an extra half-plane of atoms.
- **Screw:** `b ∥ ξ` (0°). The displacement around the core has a helical character.
- **Mixed:** the angle lies between 0° and 90° and the defect has both edge and screw components.

### 2. Slip systems in the laboratory materials

A slip system combines a plane and a direction lying in that plane. The notation `{hkl}⟨uvw⟩` denotes families of symmetry-equivalent planes and directions.

| Material / structure | Slip example | Important qualification |
|---|---|---|
| FCC copper | `{111}⟨110⟩`, 12 systems | Close-packed families contribute to copper's usual plastic deformability; they do not alone determine every mechanical property. |
| BCC α-iron | `⟨111⟩` directions; `{110}`, `{112}` and `{123}` planes may operate | Activity depends on temperature, orientation and strain rate. `{110}⟨111⟩` is a reference family, not a universal description for every condition. |
| HCP magnesium | Basal `(0001)⟨11̄20⟩` | At ambient temperature this is usually the easiest mode. There are three equivalent basal `⟨a⟩` variants but only two linearly independent directions in the basal plane; non-basal slip and twinning may also contribute. |
| Diamond-structure silicon | No single metallic slip count is assigned | In bulk silicon at low temperature, brittle fracture competes with dislocation activity; temperature, geometry and length scale can change the response. |
| Rock-salt NaCl | Requires a slip model specific to the ionic crystal | Slip in an ionic solid must not be inferred from the cF label alone. |

### 3. Connection to plastic deformation

As a dislocation moves on a slip plane, it produces relative displacement between parts of a crystal. This allows plastic deformation at stresses below those required to move an entire perfect crystal plane at once. Dislocation interactions can impede subsequent motion and contribute to work hardening.

**Climb** of an edge dislocation involves exchanging vacancies or atoms and therefore diffusion. **Cross-slip** is a change of glide plane by a screw segment. In FCC crystals, a perfect dislocation may dissociate into partials separated by a stacking fault, changing the conditions for cross-slip.

### 4. Teaching comparison: Cu and Si

FCC copper is an example of a metal with numerous close-packed `{111}⟨110⟩` systems. Silicon is a covalent solid that commonly fails by brittle fracture in bulk at low temperature; dislocation-mediated plasticity can emerge under other temperatures, sizes and loading conditions. This is not a binary rule: composition, pre-existing defects, texture, size, temperature and strain rate matter.

### 5. Viewer boundaries

The dislocation layer is a **geometric schematic**, not an atomistic simulation. Shading, the helix, the half-plane and the `b` / `ξ` arrows illustrate topological and angular relationships. No atoms are displaced or relaxed; the model does not resolve a core or calculate elastic fields, energy, critical stress, mobility, kinetics, stress–strain curves, twinning or fracture. The highlighted slip plane is a reference orientation and does not predict which system will activate under a particular load.

## Français

### 1. Ce que représente une dislocation

Une dislocation est un défaut linéaire. Elle est décrite par la direction de sa ligne, `ξ`, et par son vecteur de Burgers, `b`. Le vecteur de Burgers correspond au défaut de fermeture d’un circuit de Burgers autour du défaut, ou au vecteur cristallographique associé au déplacement du réseau. Ce n’est ni une force ni une vitesse.

La classification géométrique idéale dépend de l’angle entre ces deux vecteurs :

- **Coin :** `b ⟂ ξ` (90°). Une section perpendiculaire à la ligne montre l’extrémité d’un demi-plan atomique supplémentaire.
- **Vis :** `b ∥ ξ` (0°). Le déplacement autour du cœur présente un caractère hélicoïdal.
- **Mixte :** l’angle se situe entre 0° et 90° ; le défaut combine des composantes coin et vis.

### 2. Systèmes de glissement des matériaux du laboratoire

Un système de glissement associe un plan et une direction qui appartient à ce plan. La notation `{hkl}⟨uvw⟩` désigne des familles de plans et de directions équivalents par symétrie.

| Matériau / structure | Exemple de glissement | Précaution importante |
|---|---|---|
| Cuivre CFC | `{111}⟨110⟩`, 12 systèmes | Les familles compactes contribuent à la déformabilité plastique habituelle du cuivre, sans déterminer à elles seules toutes ses propriétés mécaniques. |
| Fer α CC | Directions `⟨111⟩` ; plans `{110}`, `{112}` et `{123}` possibles | L’activité dépend de la température, de l’orientation et de la vitesse de déformation. `{110}⟨111⟩` est une famille de référence, non une description universelle. |
| Magnésium HC | Basal `(0001)⟨11̄20⟩` | À température ambiante, c’est généralement le mode le plus facile. Il existe trois variantes basales équivalentes, mais seulement deux directions linéairement indépendantes dans le plan basal ; le glissement non basal et le maclage peuvent aussi intervenir. |
| Silicium structure diamant | Aucun nombre unique de systèmes métalliques n’est attribué | Dans le silicium massif à basse température, la rupture fragile concurrence l’activité des dislocations ; la température, la géométrie et l’échelle modifient la réponse. |
| NaCl type halite | Nécessite un modèle propre au cristal ionique | Le glissement d’un solide ionique ne doit pas être déduit de la seule étiquette cF. |

### 3. Lien avec la déformation plastique

Lorsqu’une dislocation se déplace sur un plan de glissement, elle produit un déplacement relatif de parties du cristal. La déformation plastique devient ainsi possible à des contraintes inférieures à celles nécessaires au déplacement simultané d’un plan cristallin parfait. Les interactions entre dislocations peuvent freiner leur mouvement ultérieur et contribuer à l’écrouissage.

La **montée** (*climb*) d’une dislocation coin implique l’échange de lacunes ou d’atomes et donc la diffusion. Le **glissement dévié** (*cross-slip*) est le changement de plan de glissement par un segment vis. Dans les cristaux CFC, une dislocation parfaite peut se dissocier en dislocations partielles séparées par une faute d’empilement, ce qui modifie les conditions du glissement dévié.

### 4. Comparaison pédagogique : Cu et Si

Le cuivre CFC illustre un métal possédant de nombreux systèmes compacts `{111}⟨110⟩`. Le silicium est un solide covalent qui, massif et à basse température, se rompt souvent de manière fragile ; une plasticité médiée par les dislocations peut apparaître à d’autres températures, tailles et conditions de charge. Il ne faut pas transformer cette comparaison en règle binaire : composition, défauts préexistants, texture, taille, température et vitesse de déformation interviennent.

### 5. Limites du visualiseur

La couche des dislocations est un **schéma géométrique**, pas une simulation atomistique. L’ombrage, l’hélice, le demi-plan et les flèches `b` et `ξ` illustrent des relations topologiques et angulaires. Aucun atome n’est déplacé ou relaxé ; le modèle ne résout pas le cœur et ne calcule ni champs élastiques, ni énergie, ni contrainte critique, ni mobilité, ni cinétique, ni courbes contrainte–déformation, ni maclage, ni rupture. Le plan de glissement coloré est une orientation de référence et ne prédit pas le système qui s’activera sous une charge donnée.

## References / Références

1. DoITPoMS, University of Cambridge. *Introduction to Dislocations*, including the summary and Burgers-vector tutorial. <https://www.doitpoms.ac.uk/tlplib/dislocations/printall.php>.
2. Hosford, W. F. (2012). “Deformation Mechanisms and Crystallographic Textures”, in *Iron and Steel*. Cambridge University Press. DOI: <https://doi.org/10.1017/CBO9781139086233.008>.
3. Frydrych, K. et al. (2021). “On the role of slip, twinning and detwinning in magnesium alloy AZ31B sheet”. *Materials Science and Engineering: A*, 813, 141152. DOI: <https://doi.org/10.1016/j.msea.2021.141152>.
4. Sen, D. et al. (2010). “Atomistic Study of Crack-Tip Cleavage to Dislocation Emission Transition in Silicon Single Crystals”. *Physical Review Letters*, 104, 235502. DOI: <https://doi.org/10.1103/PhysRevLett.104.235502>.
5. Jaya, B. N. et al. (2016). “Microscale Fracture Behavior of Single Crystal Silicon Beams at Elevated Temperatures”. *Nano Letters*, 16(12), 7597–7603. DOI: <https://doi.org/10.1021/acs.nanolett.6b03461>.
6. Dupraz, M. et al. (2015). “Signature of dislocations and stacking faults of face-centred cubic nanocrystals in coherent X-ray diffraction patterns: a numerical study”. *Journal of Applied Crystallography*, 48, 621–644. DOI: <https://doi.org/10.1107/S1600576715005324>.
