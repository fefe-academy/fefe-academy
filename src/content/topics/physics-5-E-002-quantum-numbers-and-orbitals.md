---
title: "Quantum Numbers and Orbitals"
level: 5
subject: physics
unit: "E"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Four numbers describe every electron in an atom, and the rule for filling the orbitals is why the periodic table looks the way it does."
---
What is an orbital? It is the wavefunction of a single electron in an
atom, and it tells you where that electron is likely to be found. The
word entered physics in 1932, when Robert S. Mulliken coined it as a
short form for one-electron orbital wave function. It marks the distance
physics had traveled. Bohr had described electrons revolving in circles,
and the modern word describes the shape of a wavefunction, which is not
a circle at all.

Four numbers, each with a restricted set of allowed values, describe an
electron in an atom. Three of them pick out the orbital, and the fourth
is the electron's spin. Those four numbers are why the periodic table
has the shape it has.

## What are the four quantum numbers?

**Atomic orbitals can be uniquely defined by a set of integers known as
quantum numbers, and these quantum numbers occur only in certain
combinations of values.**

The first is the principal quantum number $n$, which describes the
electron shell. Its values run $n = 1, 2, 3, \dots$, and the average
distance between the electron and the nucleus increases with $n$. In
cesium the outermost valence electron is in the shell with energy level
6, so an electron in cesium can have an $n$ value from 1 to 6.

The second is the azimuthal quantum number $\ell$, also called the
orbital angular momentum quantum number, which describes the subshell and
gives the magnitude of the orbital angular momentum:

$$
L^2 = \hbar^2 \ell(\ell+1)
$$

Its values run $\ell = 0, 1, 2, \dots, n-1$. $\ell = 0$ is called
an s orbital, $\ell = 1$ a p orbital, $\ell = 2$ a d orbital and $\ell = 3$
an f orbital. The first p orbital appears in the second shell, the
first d orbital in the third, and so on. $\ell$ also counts the
angular nodes in the orbital, so a p orbital with $\ell = 1$ has one.

The third is the magnetic quantum number $m_\ell$, which selects the
specific orbital within the subshell and gives the projection of the
angular momentum along a chosen axis:

$$
L_z = m_\ell \hbar
$$

$m_\ell$ runs from $-\ell$ to $+\ell$ in steps of one. The s
subshell, with $\ell = 0$, contains only one orbital, the p subshell, with
$\ell = 1$, contains three, and the d subshell, with $\ell = 2$, contains five.

The fourth is the spin quantum number $m_s$, which is $+1/2$ or
$-1/2$.

### How do you count the orbitals in a shell?

How many orbitals are available in the third shell? $\ell$ runs from 0
to $n-1 = 2$, so there are three subshells. Each has $2\ell + 1$
orbitals, and adding them up gives

$$
\text{orbitals in shell } n = n^2
$$

For $n = 3$ that gives 9 orbitals. With two electrons in each, a
shell can hold $2n^2 = 18$ electrons. The first shell holds 2, the
second 8, the third 18, and the fourth 32.

For the subshells: an s subshell holds 2 electrons, a p subshell 6, a
d subshell 10 and an f subshell 14, and the formula for that is
$2(2\ell+1)$.

## How do electrons fill an atom?

The Aufbau principle says it plainly: **in the ground state of an atom
or ion, electrons first fill subshells of the lowest available energy,
then fill subshells of higher energy.**

Two other rules complete it. Hund's rule asserts that if multiple
orbitals of the same energy are available, electrons will occupy
different orbitals singly and with the same spin before any is occupied
doubly. The Pauli exclusion principle requires that two electrons in the
same orbital must have opposite spins.

The order of filling is set by the Madelung rule, also called the
$n + \ell$ rule. Subshells are filled in order of increasing $n +
\ell$, and where two subshells have the same $n + \ell$, the one with the
lower $n$ goes first. The resulting sequence is

$$
1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p,\ 5s,\ 4d,\ 5p,\ 6s,\ 4f,\ 5d,\ 6p,\ 7s
$$

The zinc atom, with 30 electrons, has the ground-state configuration
$1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^{10}$, which is usually abbreviated to
$[\text{Ar}]\,4s^2 3d^{10}$.

### How do you calculate electrons in a full shell?

Consider chlorine, with 17 electrons. Filling in the Madelung order, the
1s takes 2, the 2s takes 2, the 2p takes 6, the 3s takes 2, and the 3p
can take 6, which is 18 in total. Chlorine is one electron short of
that, so its configuration is $1s^2 2s^2 2p^6 3s^2 3p^5$, or
$[\text{Ne}]\,3s^2 3p^5$. That one missing electron in the outer p
subshell is why chlorine wants one more electron so badly, and why it
forms salts.

## What shapes do orbitals have?

The quantum numbers fix the shape of the orbital, and the shape fixes
the chemistry.

An s orbital, $\ell = 0$, is spherically symmetric. In the ground state
of hydrogen the electron density is highest at the nucleus itself. There
is very little room close to the nucleus, though, so the distance at
which you are most likely to find the electron is one Bohr radius, about
53 pm. A p orbital, $\ell = 1$, has a nodal plane through the nucleus
and two lobes on opposite sides, and there are three of them, oriented
along x, y and z.

There are five d orbitals, with $\ell = 2$. Four of them have four lobes
each, and the fifth has two lobes along the z axis with a ring around
its middle. Three of the five point between the axes and two point along
them. In many metals, the d orbitals of neighboring atoms overlap, and
that helps to hold the metal together.

The shapes are not decoration. The azimuthal quantum number
specifies the shape of an atomic orbital and strongly influences chemical
bonds and bond angles.

## What does a quantum number mean?

There is a way to state what the four numbers do in one line each. 
$n$ sets the size of the orbital, $\ell$ sets its shape, $m_\ell$ sets its
orientation, and $m_s$ gives the spin of the electron.

That is the shell model of the atom in one sentence. Protons and
neutrons fill shells inside the nucleus too, but the forces in there are
different, so the nuclear shells close at numbers of their own: 2, 8,
20, 28, 50, 82 and 126.

## Your turn

**How many electrons can the fourth shell hold?** $2n^2 = 2 \times 16 =
32$.

**How many orbitals does the f subshell have?** $\ell = 3$, so there are
$2\ell + 1 = 7$. Each holds 2 electrons, so the subshell holds 14.

**Why are there three p orbitals but only one s orbital?** Because
$\ell = 1$ gives $m_\ell = -1, 0, +1$, while $\ell = 0$ gives only
$m_\ell = 0$.

**In which shell does the first d orbital appear?** The third shell,
because $\ell = 2$ requires $n \geq 3$.

**What determines the order in which subshells fill?** The $n + \ell$
rule: lower $n + \ell$ first, and lower $n$ first where those tie.

## What to take away

Four quantum numbers, each with restricted allowed values, describe
every electron in an atom: $n$ for size, $\ell$ for shape, $m_\ell$ for
orientation and $m_s$ for spin. The Aufbau principle, Hund's rule and
the Pauli exclusion principle say how the electrons are distributed
among them, and the $n + \ell$ rule sets the filling order. That filling
order is the reason the periodic table has the shape it has, because the
valence electrons of an atom are the ones in its outermost subshell.
