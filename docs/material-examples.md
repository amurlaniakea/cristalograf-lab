<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->

# Material examples / Ejemplos de materiales / Exemples de matériaux

This catalogue documents the five selectable material presets in the interactive lab. Values are reference inputs for an educational geometric model, not universal constants or a refinement of a particular specimen. Lattice constants vary with temperature, pressure, composition, defects and measurement method.

## Reference data

| Preset | Conventional Bravais lattice | Space group | Cell parameters used (Å, degrees) | Atoms / ions per conventional cell | Local coordination |
|---|---|---|---|---:|---:|
| Copper (Cu) | cF (FCC) | Fm-3m (225) | a = b = c = 3.6149; α = β = γ = 90 | 4 Cu | 12 |
| α-Iron (α-Fe) | cI (BCC) | Im-3m (229) | a = b = c = 2.8665; α = β = γ = 90 | 2 Fe | 8 |
| Magnesium (Mg) | hP | P6₃/mmc (194) | a = b = 3.2094; c = 5.2108; α = β = 90; γ = 120 | 2 Mg | 12 (nearest-shell grouping) |
| Silicon (Si) | cF (FCC lattice + diamond basis) | Fd-3m (227) | a = b = c = 5.4309; α = β = γ = 90 | 8 Si | 4 |
| Sodium chloride (NaCl) | cF (FCC lattice + ionic basis) | Fm-3m (225) | a = b = c = 5.640; α = β = γ = 90 | 4 Na + 4 Cl | 6 |

### Atomic bases used by the viewer

Coordinates below are fractional coordinates in the conventional cell and are repeated by the Bravais centring translations.

- **Cu:** one Cu site at (0, 0, 0) on cF.
- **α-Fe:** one Fe site at (0, 0, 0) on cI; I centring supplies the body-centred site.
- **Mg:** Wyckoff site 2c at (1/3, 2/3, 1/4) and its symmetry mate (2/3, 1/3, 3/4) on hP.
- **Si:** two equivalent Si sites at (0, 0, 0) and (1/4, 1/4, 1/4) on cF; the conventional cell contains eight atoms.
- **NaCl:** Na at (0, 0, 0) and Cl at (1/2, 1/2, 1/2) on cF; the conventional cell contains four formula units (eight ions).

The Bravais lattice and basis are separate pieces of the structure description. For example, silicon and copper both use an underlying cF lattice, but their bases and local coordination are different.

## Sources and conditions

1. **Copper:** WebElements lists Fm-3m (No. 225), cubic close-packed, a = 361.49 pm. The original structural reference listed there is M. E. Straumanis and L. S. Yu, *Acta Crystallographica*, 1969, 25A, 676. See [WebElements: copper crystal structure](https://webelements.com/copper/crystal_structure.html). Materials Project data for Cu provide an additional DOI record: [10.17188/1204433](https://doi.org/10.17188/1204433).
2. **α-Iron:** Crystallography Open Database record [COD 9008536](https://www.crystallography.net/cod/9008536.html) records Fe, Im-3m, a = 2.8665 Å, at 298 K; the entry cites R. W. G. Wyckoff, *Crystal Structures*, 2nd ed. (1963), 1, 7–83. The preset is specifically α-Fe at the stated condition, not a generic iron structure at every temperature.
3. **Magnesium:** WebElements lists HCP, P6₃/mmc (No. 194), a = b = 320.94 pm, c = 521.08 pm, α = β = 90°, γ = 120°. The listed reference is C. B. Walker and M. Marezio, *Acta Metallurgica*, 1959, 7, 769. See [WebElements: magnesium crystal structure](https://webelements.com/magnesium/crystal_structure.html) for the lattice parameters and the [MSIT supplementary crystallography material](https://www.msiport.com/fileadmin/content/communities/msit/meeting/MSIT_2021/Romaka_Supplementary_materials_for_the_Crystallography.pdf#page=3) for the Mg 2c Wyckoff coordinate.
4. **Silicon:** WebElements lists diamond, Fd-3m (No. 227), a = b = c = 543.09 pm. The listed reference is C. R. Hubbard, H. E. Swanson and F. A. Mauer, *Journal of Applied Crystallography*, 1975, 8, 45. See [WebElements: silicon crystal structure](https://webelements.com/silicon/crystal_structure.html).
5. **Sodium chloride:** AIST's Crystal Structure Gallery gives the rock-salt structure at 25 °C, a = 5.640(8) Å, Fm-3m (No. 225), Z = 4, Na at 4a (0, 0, 0) and Cl at 4b (1/2, 1/2, 1/2). Its listed reference is J. E. Nickels, M. A. Fineman and W. E. Wallace, *Journal of Physical Chemistry*, 1949, 53, 625. See [AIST: NaCl crystal structure](https://unit.aist.go.jp/mmri/ja/organization/db-nomura/common/struc-coord/NaCl-c.html).

## What the computed indicators mean

- The displayed **atom / ion count** is the number of unique basis sites after the conventional-cell centring translations have been applied. It is not the Bravais lattice-point count alone.
- **Coordination** is calculated geometrically from the nearest-neighbour shell around the first basis site. For the listed prototypes, that matches the conventional local coordination indicated above. The Mg preset groups the slightly split nearest distances using a 1% shell tolerance because its experimental c/a ratio differs slightly from the ideal HCP ratio.
- **Nearest-neighbour distance** is computed from the loaded lattice parameters and basis, then changes if the user edits a parameter.
- **Atomic packing factor (APF)** is shown only for a one-species basis using one identical hard-sphere radius inferred as half the nearest-neighbour distance. It is intentionally suppressed for mixed-species NaCl: a single identical sphere radius is not a suitable model for both ionic species.
- Sphere sizes and colours in the viewport are visual encodings, not measured ionic/covalent radii or electron-density surfaces.

The application does not fetch external data at runtime. The references are provided so learners can inspect the provenance and conditions of each preset.
