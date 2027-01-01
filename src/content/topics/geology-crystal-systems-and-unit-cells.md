---
title: "Crystal Systems and Unit Cells"
level: 5
subject: geology
unit: "C"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One morning in 1982, a man saw a pattern in his microscope that couldn't exist. Learn why crystals have only seven kinds of boxes, and how to weigh a mineral with nothing but a ruler for atoms."
---
On April 8, 1982, Dan Shechtman was looking at a piece of aluminum and manganese in an electron microscope near Washington, D.C. He saw a pattern of bright dots, ten of them in a circle. He counted them again. Then he went out into the corridor to tell somebody, but there was nobody there. A crystal with five- or tenfold symmetry was impossible, every textbook said so. The head of his group gave him one of those textbooks to read and later asked him to leave. In 2011, Shechtman was given the Nobel Prize. To understand why everybody had been so sure, you have to know the boxes that crystals are made of.

## The smallest box

Take the smallest box from which you can build the whole crystal, just by pushing it along, without turning it. That's the **unit cell**. Three edges $a$, $b$, $c$ and three angles α, β, γ describe it.

![Seven boxes with their edges and angles: cubic, tetragonal, orthorhombic, hexagonal, trigonal, monoclinic and triclinic.](/figures/seven-boxes.svg)

| System | Edges | Angles | Minerals |
| --- | --- | --- | --- |
| Cubic | a = b = c | all 90° | halite, pyrite, garnet, diamond |
| Tetragonal | a = b ≠ c | all 90° | zircon |
| Orthorhombic | all different | all 90° | olivine, topaz |
| Hexagonal | a = b ≠ c | 90°, 90°, 120° | beryl, apatite |
| Trigonal | a = b = c | all equal, not 90° | calcite, quartz |
| Monoclinic | all different | one of them not 90° | gypsum, mica, orthoclase |
| Triclinic | all different | none 90° | plagioclase, kyanite |

What about fivefold symmetry? Try covering a floor with regular pentagons. Each corner has 108°, and $\frac{360}{108} = 3.33$ of them would have to meet at one point. There's always a gap. Shechtman's alloy gets around it by never repeating exactly. It has order but no unit cell. In 2009, a natural one was even found, in a piece of a meteorite.

## Counting atoms in the box

An atom may belong to several boxes at once:

- At a **corner**: shared by 8 boxes, so it counts ⅛.
- On an **edge**: ¼.
- On a **face**: ½.
- **Inside**: 1.

**Example 1. Halite, NaCl.** Chloride sits at the 8 corners and on the 6 faces: $8\cdot\frac18+6\cdot\frac12 = 4$. Sodium sits on the 12 edges and in the middle: $12\cdot\frac14+1 = 4$. So there are $Z = 4$ units of NaCl in every box.

![The unit cell of halite, a cube with chloride at the corners and faces, sodium on the edges and in the center.](/figures/halite-cell.svg)

## Density from the box

Volumes: cubic $a^3$, orthorhombic $abc$, hexagonal (and quartz) $a^2c\cdot\sin 60°$, monoclinic $abc\cdot\sin\beta$. Lengths are given in picometers; 100 pm = 10⁻⁸ cm.

**Example 2. Halite.** $a = 564$ pm: $V = (5.64\cdot 10^{-8})^3 = 1.794\cdot 10^{-22}$ cm³. $\rho = \frac{4\cdot 58.44}{6.022\cdot 10^{23}\cdot 1.794\cdot 10^{-22}} = 2.16$ g/cm³. Weigh a cube of salt, and that's what you get.

**Example 3. Quartz.** $a = 491$ pm, $c = 541$ pm, $Z = 3$, $M = 60.08$: $V = 4.91^2\cdot 5.41\cdot 0.866\cdot 10^{-24} = 1.130\cdot 10^{-22}$ cm³. ρ = 2.65 g/cm³.

**Example 4. Backward.** Pyrite has 5.01 g/cm³, $a = 542$ pm and $M = 120.0$. How many FeS₂ are in the cell? $Z = \frac{\rho N_A V}{M} = \frac{5.01\cdot 6.022\cdot 10^{23}\cdot 1.592\cdot 10^{-22}}{120.0} = 4.0$.

## Naming a face

Faces get three small numbers, the **Miller indices** $(hkl)$. Look at where the face cuts the three axes, in units of the edges, take the reciprocals and get rid of the fractions.

**Example 5.** A face cuts the axes at $2a$, $3b$ and $6c$. Reciprocals: $\frac12,\frac13,\frac16$, times 6: **(321)**. A face that runs parallel to an axis cuts it at infinity, so it gets a 0. The faces of a cube are (100), (010) and (001), and those of an octahedron (111).

## Measuring it with X-rays

Planes of atoms reflect X-rays, but only at certain angles, where all the reflections add up:

**Example 6.** With λ = 154 pm, halite reflects most strongly at θ = 15.85°. $d = \frac{154}{2\cdot\sin 15.85°} = 282$ pm. These are the (200) planes, so $a = 2\cdot 282 = 564$ pm. In 1913, that was how the first crystal in history was decoded, by a father and his son.

## Your turn

**What's a unit cell?** The smallest box from which you can build the whole crystal by shifting it.

**How much of an atom at a corner belongs to one cell?** One eighth.

**Which crystal system has three equal edges and three right angles?** The cubic one.

**Why can't a crystal have pentagons as its boxes?** They leave gaps.

**What do you get from Bragg's law?** The distance between the planes of atoms.

## What to take away

Every crystal is built from one of seven kinds of boxes. Atoms at corners count ⅛, on edges ¼, on faces ½. From the number of units Z, the molar mass and the volume of the cell, you get the density: ρ = ZM/(N_A V). Faces are named with Miller indices, and X-rays measure the spacing of the planes with nλ = 2d sin θ.
