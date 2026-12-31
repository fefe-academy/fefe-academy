---
title: "Crystals, Band Structure and Semiconductors"
level: 5
subject: physics
unit: "M"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Why a trace of arsenic in germanium changes its conductivity by a factor of ten thousand, and how a whole class of materials gets its properties from one graph."
---
Why can a trace of arsenic change how well germanium conducts
electricity by a factor of ten thousand? Put one arsenic atom among
every hundred thousand atoms of germanium, and a poor conductor becomes
a useful one. Do the same to copper and almost nothing happens.

The reason is that a solid does not contain isolated atoms. It
contains bands of energy states, and gaps between them, and where an
electron sits in that structure decides everything about how the material
behaves.

## What is the repeating pattern?

**Crystal structure is a description of the ordered arrangement of atoms,
ions, or molecules in a crystalline material, and the smallest group of
particles that constitutes the repeating pattern is the unit cell.**

The unit cell completely reflects the symmetry and structure of the
entire crystal, which is built by repetitive translation of the cell along
its principal axes. The lengths of the cell edges $a$, $b$, $c$ and
the angles between them are the lattice constants, also called cell
parameters.

All possible symmetric arrangements of particles in three-dimensional
space are described by 230 space groups.

The symmetry matters because it determines physical properties such as
cleavage, band structure and optical transparency.

## Why do energy bands form?

There are two ways to see why bands form. One starts from electrons that
move almost freely, so their states resemble plane waves that the
crystal lattice disturbs only slightly. This is called the nearly free
electron model.

The other starts from the opposite limit, in which the electrons are
tightly bound to individual atoms and occupy atomic orbitals with
discrete energy levels. When two atoms come close enough that their
orbitals overlap, the electrons can tunnel between them, and this
hybridizes the atomic orbitals into molecular orbitals with different
energies.

Now put a large number $N$ of identical atoms together. Each
discrete atomic energy level splits into $N$ levels, each with a different
energy. Since a macroscopic piece of solid contains on the order of
$10^{22}$ atoms, the adjacent levels are spaced about $10^{-22}$ eV apart,
so they form a continuum: an energy band.

Band gaps are the leftover ranges of energy not covered by any band,
which is a result of the finite widths of the bands. The core bands
are extremely narrow because the overlap between adjacent atoms is small,
so there are large gaps between them, while higher bands involve larger
orbitals with more overlap and become progressively wider, so there are no
band gaps at the top.

## What does the Fermi level mean for metals?

The states in a band are filled from the bottom up. In a metal, the
highest occupied state at absolute zero is the Fermi level.

A material with a partially filled band is a conductor, because the
electrons near the Fermi level have empty states of almost the same
energy available right next to them, and that is a metal. An insulator
has a full valence band, a large band gap above it and an empty
conduction band.

A semiconductor is the interesting middle case, with a band gap of the
order of 1 eV, small enough that thermal energy at room temperature
excites a few electrons across it.

## What is doping, and what are the numbers?

The conductivity of a semiconductor can be changed by introducing
impurities into its crystal lattice, and this process is called doping.
The amount of impurity added to an intrinsic, pure, semiconductor
varies its level of conductivity, and by factors of thousands or millions.

The numbers are worth having. A 1 cm³ specimen of a metal has on the
order of $10^{22}$ atoms, each donating at least one free electron. A 1
cm³ sample of pure germanium at 20 °C contains about $4.2\times10^{22}$
atoms, but only $2.5\times10^{13}$ free electrons and $2.5\times10^{13}$
holes.

Now add arsenic at a concentration of 0.001% to that same sample. Each
arsenic atom donates an extra free electron, giving about
$4\times10^{17}$ of them in the same volume, and the conductivity
increases by a factor of about 10,000.

The reason is the chemistry of the bonding. An atom of silicon or
germanium has four valence electrons, and each one bonds it to a
neighbor. Group V elements like arsenic have five valence electrons, so
when an arsenic atom replaces one of them it gives the extra electron
away to the lattice, becoming a positively charged donor ion. The released
electron is free to move, and the material is called n-type.

Group III elements like boron have three valence electrons, so they
accept an electron from the lattice, leaving a mobile hole, and the
material is p-type.

### How many free electrons does pure silicon have?

In a pure semiconductor the Fermi level sits near the middle of the band
gap. Doping moves it, toward the conduction band in n-type material and
toward the valence band in p-type material. As the material warms up,
more and more of its carriers are freed by heat, and the level drifts
back toward the middle. At room temperature $kT = 0.026$ eV.

The number of thermally generated carriers follows from

$$
n_i^2 = N_C N_V e^{-E_g/kT}
$$

For silicon at 300 K, $E_g = 1.12$ eV, $N_C \approx 2.8\times10^{19}$
cm⁻³ and $N_V \approx 1.04\times10^{19}$ cm⁻³.

$$
n_i^2 = (2.8\times10^{19})(1.04\times10^{19})e^{-1.12/0.026}
$$

The exponent is $-43.1$, and $e^{-43.1} = 1.9\times10^{-19}$. That makes
$n_i^2 = 2.91\times10^{38} \times 1.9\times10^{-19} = 5.5\times10^{19}$, so $n_i = 7.4\times10^{9}$ cm⁻³.

That is the number of electron-hole pairs per cubic centimeter in pure
silicon at room temperature, and the measured value, about $10^{10}$, is
close to it. Doping raises the number of carriers by many orders of
magnitude, and that is what makes transistors possible.

## What does band theory assume?

Band theory is an approximation, and it is worth knowing its limits.

It needs an infinite-size system, because the bands are only continuous
for a very large number of atoms, which is not a serious restriction since
band theory even applies to microscopic transistors. It needs a
homogeneous system, with the chemical makeup uniform throughout the piece.
It needs non-interactivity, because the band structure describes single
electron states in a static potential without dynamically interacting with
lattice vibrations, other electrons or photons.

## Your turn

**Why do core bands have large gaps above them?** Because the core
orbitals barely overlap between neighboring atoms, so the bands stay
narrow.

**Why is a partially filled band a conductor?** Because the electrons at
the Fermi level have empty states of almost the same energy immediately
available.

**How many free electrons are there in 1 cm³ of pure germanium at
20 °C?** About $2.5\times10^{13}$, against about $4.2\times10^{22}$ atoms.

**What happens when arsenic is added to silicon?** Each arsenic atom
donates a free electron, so the material becomes n-type, and even a
trace of arsenic makes it conduct thousands of times better.

**Why does the number of thermally generated carriers in a semiconductor
fall so fast as it cools?** Because $n_i$ depends on $e^{-E_g/2kT}$, and
for silicon at room temperature $E_g/2kT$ is already more than 20, so a
small drop in temperature makes a large difference.

## What to take away

A solid is not a collection of isolated atoms. When atoms crowd
together, each atomic energy level splits into a band of closely spaced
states, and the leftovers are the band gaps. Metals have a partly filled
band, insulators have a full band and a large gap, and semiconductors
have a small gap that doping and temperature can cross. That structure
is the foundation of every solid-state device there is.
