---
title: "Quantum Numbers and Orbitals"
level: 5
subject: physics
unit: "E"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Four integers decide which orbital an electron is in, and the rule for filling them is why the periodic table looks the way it does."
---
The word orbital entered physics in 1932, when Robert S. Mulliken coined it as a
short form for one-electron orbital wave function. And the word marks the
distance physics had traveled. And Bohr had described electrons revolving
in circles, and the modern word describes a shape of wavefunction, which is
not a circle at all.

And four numbers, each with a restricted set of allowed values, decide
which orbital an electron is in. And those four numbers are why the
periodic table has the shape it has.

## Four quantum numbers

**Atomic orbitals can be uniquely defined by a set of integers known as
quantum numbers, and these quantum numbers occur only in certain
combinations of values.**

And the first is the principal quantum number $n$, which describes the
electron shell. And its values run $n = 1, 2, 3, \dots$, and the average
distance between the electron and the nucleus increases with $n$. And in
cesium the outermost valence electron is in the shell with energy level
6, so an electron in cesium can have an $n$ value from 1 to 6.

And the second is the azimuthal quantum number $\ell$, also called the
orbital angular momentum quantum number, which describes the subshell and
gives the magnitude of the orbital angular momentum:

$$
L^2 = \hbar^2 \ell(\ell+1)
$$

And its values run $\ell = 0, 1, 2, \dots, n-1$. And $\ell = 0$ is called
an s orbital, $\ell = 1$ a p orbital, $\ell = 2$ a d orbital and $\ell = 3$
an f orbital. And so the first p orbital appears in the second shell, the
first d orbital in the third, and so on. And $\ell$ also counts the
angular nodes in the orbital, so a p orbital with $\ell = 1$ has one.

And the third is the magnetic quantum number $m_\ell$, which selects the
specific orbital within the subshell and gives the projection of the
angular momentum along a chosen axis:

$$
L_z = m_\ell \hbar
$$

And $m_\ell$ runs from $-\ell$ to $+\ell$ in steps of one. And so the s
subshell, with $\ell = 0$, contains only one orbital, and the p subshell,
with $\ell = 1$, contains three, and the d subshell, with $\ell = 2$,
contains five.

And the fourth is the spin quantum number $m_s$, which is $+1/2$ or
$-1/2$.

### Worked calculation: counting the orbitals

And how many orbitals are available in the third shell? And $\ell$ runs
from 0 to $n-1 = 2$, so there are three subshells. And each has $2\ell + 1$
orbitals:

$$
\text{orbitals in shell } n = n^2
$$

And for $n = 3$ that gives 9 orbitals. And with two electrons in each, a
shell can hold $2n^2 = 18$ electrons. And the first shell holds 2, the
second 8, the third 18, and the fourth 32.

And for the subshells: an s subshell holds 2 electrons, a p subshell 6, a
d subshell 10 and an f subshell 14, and the formula for that is
$2(2\ell+1)$.

## Filling the atom

And the Aufbau principle says it plainly: **in the ground state of an atom
or ion, electrons first fill subshells of the lowest available energy,
then fill subshells of higher energy.**

And two other rules complete it. And Hund's rule asserts that if multiple
orbitals of the same energy are available, electrons will occupy different
orbitals singly and with the same spin before any is occupied doubly. And
the Pauli exclusion principle requires that two electrons in the same
orbital must have opposite spins.

And the order of filling is set by the Madelung rule, also called the
$n + \ell$ rule. And subshells are filled in order of increasing $n +
\ell$, and where two subshells have the same $n + \ell$, the one with the
lower $n$ goes first. And the resulting sequence is

$$
1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p,\ 5s,\ 4d,\ 5p,\ 6s,\ 4f,\ 5d,\ 6p,\ 7s
$$

And the zinc atom, with 30 electrons, has the ground-state configuration
$1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^{10}$, which is usually abbreviated to
$[\text{Ar}]\,4s^2 3d^{10}$.

### Worked calculation: a full shell

And consider chlorine, with 17 electrons. And filling in the Madelung order,
the 1s takes 2, the 2s takes 2, the 2p takes 6, the 3s takes 2, and the
3p takes 6, which is 18 in total. And so chlorine, with one electron
short, has the configuration $1s^2 2s^2 2p^6 3s^2 3p^5$, or $[\text{Ne}]\,3s^2
3p^5$. And that one missing electron in the outer p subshell is why
chlorine wants one more electron so badly, and why it forms salts.

## The shapes

And the quantum numbers fix the shape of the orbital, and the shape fixes
the chemistry.

And an s orbital, $\ell = 0$, is spherically symmetric, and the electron
density is zero at the nucleus and rises to a maximum at a radius equal to
the Bohr radius for a hydrogen ground state. And a p orbital, $\ell = 1$,
has a nodal plane through the nucleus and two lobes on opposite sides, and
there are three of them, oriented along x, y and z.

And a d orbital, $\ell = 2$, has two nodal planes and four lobes, and there
are five of them. And the lobes of d orbitals point between the axes
rather than along them, which is why d orbitals overlap sideways with
other d orbitals and form the kind of bonds that metals make.

And the shapes are not decoration. And the azimuthal quantum number
specifies the shape of an atomic orbital and strongly influences chemical
bonds and bond angles.

## A quantum number and its meaning

And there is a way to state what the four numbers do in one line each. And
$n$ sets the size of the orbital, and $\ell$ sets its shape, and $m_\ell$
sets its orientation, and $m_s$ sets its spin.

And that is the whole of the shell model of the atom in one sentence. And
it is also the whole of the shell model of the nucleus, because the
nuclear shell model is used to predict the configuration of protons and
neutrons in an atomic nucleus, and the same rules apply.

## Your turn

**How many electrons can the fourth shell hold?** $2n^2 = 2 \times 16 =
32$.

**How many orbitals does the f subshell have?** $\ell = 3$, so $2\ell + 1
= 7$, and each holds 2 electrons, so 14.

**Why are there three p orbitals but only one s orbital?** Because
$\ell = 1$ gives $m_\ell = -1, 0, +1$, while $\ell = 0$ gives only
$m_\ell = 0$.

**In which subshell does the first d orbital appear?** The third shell,
because $\ell = 2$ requires $n \geq 3$.

**What determines the order in which subshells fill?** The $n + \ell$
rule: lower $n + \ell$ first, and lower $n$ first where those tie.

## What to take away

Four quantum numbers, each with restricted allowed values, describe every
orbital in every atom: $n$ for size, $\ell$ for shape, $m_\ell$ for
orientation and $m_s$ for spin. The Aufbau principle, Hund's rule and the
Pauli exclusion principle say how the electrons are distributed among
them, and the $n + \ell$ rule sets the filling order. And that filling
order is the reason the periodic table has the shape it has, because the
valence electrons of an atom are the ones in its outermost subshell.