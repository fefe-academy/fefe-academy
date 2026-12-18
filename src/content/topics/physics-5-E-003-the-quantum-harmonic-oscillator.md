---
title: "The Quantum Harmonic Oscillator"
level: 5
subject: physics
unit: "E"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Almost every potential looks like a spring near equilibrium, which is why one exactly solvable system describes molecules, crystals and nuclei alike."
---
The spring on the kitchen scales is a classical harmonic oscillator, and so is
the pendulum in a clock. And both of them, when you apply quantum mechanics
to them, turn into something with a ladder of energy levels, a ground state
that is not at rest, and a set of wavefunctions with names.

And the quantum harmonic oscillator is the one quantum system whose exact
solution is known in closed form. And for that reason it is where most
people meet quantum mechanics properly.

## Why it is the important model

**The quantum harmonic oscillator is the quantum-mechanical analog of the
classical harmonic oscillator, and because an arbitrary smooth potential
can usually be approximated as a harmonic potential near a stable
equilibrium point, it is one of the most important model systems in
quantum mechanics.**

And that last clause is the deep one. And it means that almost every
quantum system, at small enough amplitude, behaves like this one.

## The Hamiltonian

And the classical oscillator has a Hamiltonian

$$
H = \frac{p^2}{2m} + \frac{1}{2}kx^2 = \frac{p^2}{2m} + \frac{1}{2}m\omega^2 x^2
$$

And the quantum version replaces the classical position and momentum with
operators, and $\hat{p} = -i\hbar \frac{\partial}{\partial x}$, and asks
for the states that are eigenstates of $H$:

$$
\hat{H}|\psi\rangle = E|\psi\rangle
$$

And the solutions turn out to be Hermite functions, and the corresponding
energy levels are

$$
E_n = \hbar\omega\left(n + \frac{1}{2}\right), \quad n = 0, 1, 2, \dots
$$

And that single formula contains four of the strangest results in quantum
mechanics.

## Four things the spectrum tells you

And the first is that the energies are quantized. And only
integer-plus-half multiples of $\hbar\omega$ are allowed, and this is a
general feature of any quantum system in which a particle is confined.

And the second is that the levels are equally spaced, by exactly
$\hbar\omega$. And this is unlike the Bohr model of the atom, where the
levels crowd together at high $n$, and unlike a particle in a box, where
they get further apart.

And the third is the zero-point energy. And the lowest achievable energy,
that of the $n = 0$ state, is not the minimum of the potential well. And it
sits $\hbar\omega/2$ above it. And this is called zero-point energy, and it
means the oscillator in its ground state is never at rest at the bottom of
the well.

And the reason is the uncertainty principle. And the position and
momentum uncertainties satisfy

$$
\Delta x \Delta p = \frac{\hbar}{2}
$$

And the general formulas, from the wavefunction, are

$$
\langle x^2 \rangle = \frac{(2n+1)\hbar^2}{2m\omega}, \qquad \langle p^2 \rangle = \frac{(2n+1)m\hbar\omega}{2}
$$

And they grow with $n$, so higher levels are more spread out. And note that $\langle x \rangle = 0$ and
$\langle p \rangle = 0$ for every level, by the symmetry of the problem.

And the fourth is that the levels are nondegenerate, so every eigenvalue
is associated with exactly one state.

### Worked calculation: the spacing of a molecular vibration

And the stretching vibration of an H-H bond in a hydrogen molecule is
approximately a harmonic oscillator with a force constant of about 575 N/m
and a reduced mass of $8.4\times10^{-28}$ kg.

And the angular frequency is

$$
\omega = \sqrt{\frac{k}{\mu}} = \sqrt{\frac{575}{8.4\times10^{-28}}} = \sqrt{6.85\times10^{30}} = 2.62\times10^{15} \text{ rad/s}
$$

And the spacing between adjacent levels is $\hbar\omega$, and with
$\hbar = 1.055\times10^{-34}$ J·s:

$$
\hbar\omega = (1.055\times10^{-34})(2.62\times10^{15}) = 2.76\times10^{-19} \text{ J}
$$

And dividing by the electronvolt, at $1.602\times10^{-19}$ J per eV, gives

$$
\hbar\omega = 1.72 \text{ eV}
$$

And that number is a real experimental measurement. And the infrared
absorption spectrum of hydrogen molecules shows lines separated by exactly
1.72 eV, and the same number comes out of the model.

### Worked calculation: the ground state of a simple oscillator

And take an oscillator with $m = 0.50$ kg and $k = 200$ N/m, the same
spring from before. And $\omega = \sqrt{200/0.50} = 20$ rad/s.

And the zero-point energy is

$$
E_0 = \frac{1}{2}\hbar\omega = \frac{1}{2}(1.055\times10^{-34})(20) = 1.06\times10^{-33} \text{ J}
$$

And that is about $6.6\times10^{-15}$ eV, which is absurdly small, and it
is the correct answer. And a macroscopic object at absolute zero is still
not at rest.

And the position uncertainty in the ground state is

$$
\Delta x = \sqrt{\frac{\langle x^2\rangle}{1}} = \sqrt{\frac{\hbar}{2m\omega}} = \sqrt{\frac{1.055\times10^{-34}}{2(0.50)(20)}} = \sqrt{5.28\times10^{-36}} = 2.3\times10^{-18} \text{ m}
$$

And that is far smaller than a nucleus, and that is why the classical world
looks classical.

## The ladder operator method

And there is a shortcut, and it was developed by Paul Dirac. And instead of
solving the differential equation, you define two operators, $\hat{a}$ and
its adjoint $\hat{a}^\dagger$, which act as a ladder. And $\hat{a}$ on a
state lowers the quantum number by one and annihilates the ground state,
and $\hat{a}^\dagger$ raises it by one.

And the Hamiltonian becomes

$$
\hat{H} = \hbar\omega\left(\hat{a}^\dagger\hat{a} + \frac{1}{2}\right)
$$

And the energies follow immediately, with no differential equation at all.
And this is the method that gave Dirac the ladder picture of the
hydrogen atom, and later the creation and annihilation operators of quantum
field theory.

## Where the classical world comes back

And the last piece is the correspondence principle. And in the ground state,
the probability density is concentrated at the origin, so the particle
spends most of its time at the bottom of the well. And as the energy
increases, the probability density peaks at the classical turning points,
where the state's energy coincides with the potential energy.

And that is exactly what a classical oscillator does, because it spends
more time near the turning points where it moves most slowly. And so the
quantum oscillator becomes the classical one in the limit of large quantum
number.

And there are special states that oscillate classically even at low
energy. And they are called coherent states, and they are non-dispersive
wave packets with minimum uncertainty.

## Your turn

**What is the energy of the third excited state of an oscillator with
$\omega = 20$ rad/s?** $E_3 = \hbar\omega(3 + 1/2) = 1.055\times10^{-34}
\times 20 \times 3.5 = 7.4\times10^{-33}$ J.

**Why is the ground state energy not zero?** Because of the
uncertainty principle: the particle cannot have both zero position
uncertainty and zero momentum uncertainty.

**What is the energy spacing between adjacent levels?** Exactly
$\hbar\omega$, the same for every pair.

**How does the classical limit come about?** For large $n$ the
probability density develops two peaks at the classical turning points,
which is where a classical oscillator spends most of its time.

**What does the ladder operator $\hat{a}^\dagger$ do?** It raises the
quantum number by one, so it takes the $n$ state to the $n+1$ state.

## What to take away

The quantum harmonic oscillator has an exact solution, and its spectrum
$E_n = \hbar\omega(n + 1/2)$ contains quantization, equally spaced levels,
a zero-point energy of $\hbar\omega/2$ and nondegeneracy all at once. And
because almost any potential looks harmonic near a stable equilibrium
point, this one system is the model for molecules, crystals and nuclei
alike. And the ladder operator method gets the answer without solving a
differential equation, and it is the ancestor of the creation and
annihilation operators used in quantum field theory.