---
title: "Crystals, Band Structure and Semiconductors"
level: 5
subject: physics
unit: "F"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Why a trace of arsenic in germanium changes its conductivity by a factor of ten thousand, and how a whole class of materials gets its properties from one graph."
---
A copper wire conducts electricity perfectly well and a piece of the same
copper, doped with a trace of arsenic, conducts a thousand times better or
a million times worse depending on the direction of the current. And
neither fact has anything to do with copper.

And the reason is that a solid does not contain isolated atoms. And it
contains bands of energy states, and gaps between them, and where an
electron sits in that structure decides everything about how the material
behaves.

## The repeating pattern

**Crystal structure is a description of the ordered arrangement of atoms,
ions, or molecules in a crystalline material, and the smallest group of
particles that constitutes the repeating pattern is the unit cell.**

And the unit cell completely reflects the symmetry and structure of the
entire crystal, which is built by repetitive translation of the cell along
its principal axes. And the lengths of the cell edges $a$, $b$, $c$ and
the angles between them are the lattice constants, also called cell
parameters.

And all possible symmetric arrangements of particles in three-dimensional
space are described by 230 space groups.

And the symmetry matters because it determines physical properties such as
cleavage, band structure and optical transparency.

## Why bands form

And here is the key idea, and it takes two complementary models to see it.

And the first is the nearly free electron model, in which the electrons
move almost freely, so the states resemble free electron plane waves only
slightly perturbed by the crystal lattice.

And the second starts from the opposite limit, in which the electrons are
tightly bound to individual atoms and occupy atomic orbitals with discrete
energy levels. And when two atoms come close enough that their orbitals
overlap, the electrons can tunnel between them, and this hybridizes the
atomic orbitals into molecular orbitals with different energies.

And now put a large number $N$ of identical atoms together. And each
discrete atomic energy level splits into $N$ levels, each with a different
energy. And since a macroscopic piece of solid contains on the order of
$10^{22}$ atoms, the adjacent levels are spaced about $10^{-22}$ eV apart,
so they form a continuum: an energy band.

And band gaps are the leftover ranges of energy not covered by any band,
which is a result of the finite widths of the bands. And the core bands
are extremely narrow because the overlap between adjacent atoms is small,
so there are large gaps between them, while higher bands involve larger
orbitals with more overlap and become progressively wider, so there are no
band gaps at the top.

## The Fermi level and the metals

And the states in a band are filled from the bottom up, and the highest
occupied state at absolute zero is the Fermi level.

And a material with a partially filled band is a conductor, because the
electrons near the Fermi level have empty states of the same energy
available right next to them, and that is a metal. And an insulator has a
full valence band, a large band gap above it and an empty conduction
band.

And a semiconductor is the interesting middle case, with a band gap of the
order of 1 eV, small enough that thermal energy at room temperature
excites a few electrons across it.

## Doping and the numbers

And the conductivity of a semiconductor can be changed by introducing
impurities into its crystal lattice, and this process is called doping.
And the amount of impurity added to an intrinsic, pure, semiconductor
varies its level of conductivity, and by factors of thousands or millions.

And the numbers are worth having. And a 1 cm³ specimen of a metal has on
the order of $10^{22}$ atoms, each donating at least one free electron. And
a 1 cm³ sample of pure germanium at 20 °C contains about
$4.2\times10^{22}$ atoms, but only $2.5\times10^{13}$ free electrons and
$2.5\times10^{13}$ holes.

And now add arsenic at a concentration of 0.001% to that same sample. And
each arsenic atom donates an extra free electron, giving $10^{17}$ of
them in the same volume, and the conductivity increases by a factor of
10,000.

And the reason is the chemistry of the bonding. And pure silicon has four
valence electrons, each bonding its atom to its neighbors. And group V
elements like arsenic have five valence electrons, so when one replaces a
silicon atom it gives the extra electron away to the lattice, becoming a
positively charged donor ion, and the released electron is free to move,
and the material is called n-type.

And group III elements like boron have three valence electrons, so they
accept an electron from the lattice, leaving a mobile hole, and the
material is p-type.

### Worked calculation: the Fermi level position

And the Fermi level in a semiconductor sits near the middle of the band
gap at absolute zero, because there are no thermally excited carriers at
all. And at room temperature $kT = 0.026$ eV, and the Fermi level moves
toward the conduction band in n-type material and toward the valence band
in p-type material.

And the number of thermally generated carriers follows from

$$
n_i^2 = N_C N_V e^{-E_g/kT}
$$

And for silicon at 300 K, $E_g = 1.12$ eV, $N_C \approx 2.8\times10^{19}$
cm⁻³ and $N_V \approx 1.04\times10^{19}$ cm⁻³. And so

$$
n_i^2 = (2.8\times10^{19})(1.04\times10^{19})e^{-1.12/0.026}
$$

And the exponent is $-43.1$, and $e^{-43.1} = 1.9\times10^{-19}$, and so
$n_i^2 = 2.91\times10^{38} \times 1.9\times10^{-19} = 5.5\times10^{19}$, and
$n_i = 7.4\times10^{9}$ cm⁻³.

And that is the number of electron-hole pairs per cubic centimeter in pure
silicon at room temperature, and doping raises it by many orders of
magnitude, and that is what makes transistors possible.

## What band theory assumes

And band theory is an approximation, and it is worth knowing its limits.

And it needs an infinite-size system, because the bands are only continuous
for a very large number of atoms, which is not a serious restriction since
band theory even applies to microscopic transistors. And it needs a
homogeneous system, with the chemical makeup uniform throughout the piece.
And it needs non-interactivity, because the band structure describes single
electron states in a static potential without dynamically interacting with
lattice vibrations, other electrons or photons.

## Your turn

**Why do core bands have large gaps above them?** Because the core
orbitals barely overlap between neighboring atoms, so the bands stay
narrow.

**Why is a partially filled band a conductor?** Because the electrons
at the Fermi level have empty states of the same energy immediately
available.

**How many free electrons are there in 1 cm³ of pure germanium at
20 °C?** About $2.5\times10^{13}$, against about $4.2\times10^{22}$ atoms.

**What happens when arsenic is added to silicon?** Each arsenic atom
donates a free electron, so the material becomes n-type and its
conductivity rises by a factor of about 10,000.

**Why does the number of thermally generated carriers in a semiconductor
fall so fast with temperature?** Because $n_i$ depends on
$e^{-E_g/kT}$, and $E_g/kT$ is a big number.

## What to take away

A solid is not a collection of isolated atoms. And when atoms crowd
together, each atomic energy level splits into a band of closely spaced
states, and the leftovers are the band gaps. And metals have a partly
filled band, insulators have a full band and a large gap, and
semiconductors have a small gap that doping and temperature can cross. And
that structure is the foundation of every solid-state device there is.