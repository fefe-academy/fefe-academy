---
title: "The Quantum Harmonic Oscillator"
level: 5
subject: physics
unit: "L"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Almost every potential looks like a spring near equilibrium, which is why one exactly solvable system describes molecules, crystals and nuclei alike."
---
What happens when you apply quantum mechanics to a classical harmonic oscillator? The spring in a kitchen scale is one, and so is the pendulum in a clock. In quantum mechanics both turn into something with a ladder of energy levels, a ground state that is not at rest, and a set of wavefunctions with names.

The quantum harmonic oscillator is one of the few quantum systems that
can be solved exactly, along with the particle in a box and the hydrogen
atom. For that reason it is where many people meet quantum mechanics
properly.

## Why is it the important model?

**The quantum harmonic oscillator is the quantum-mechanical analog of the
classical harmonic oscillator, and because an arbitrary smooth potential
can usually be approximated as a harmonic potential near a stable
equilibrium point, it is one of the most important model systems in
quantum mechanics.**

That last clause is the deep one. It means that almost every
quantum system, at small enough amplitude, behaves like this one.

## What is the Hamiltonian?

The classical oscillator has a Hamiltonian

$$
H = \frac{p^2}{2m} + \frac{1}{2}kx^2 = \frac{p^2}{2m} + \frac{1}{2}m\omega^2 x^2
$$

The quantum version replaces the classical position and momentum with
operators, where $\hat{p} = -i\hbar \frac{\partial}{\partial x}$, and
asks for the states that are eigenstates of $\hat{H}$:

$$
\hat{H}|\psi\rangle = E|\psi\rangle
$$

The solutions turn out to be Hermite functions, and the corresponding
energy levels are

$$
E_n = \hbar\omega\left(n + \frac{1}{2}\right), \quad n = 0, 1, 2, \dots
$$

That single formula contains four of the strangest results in quantum
mechanics.

## What four things does the spectrum tell you?

The first is that the energies are quantized. Only integer-plus-half
multiples of $\hbar\omega$ are allowed. Discrete energies are a general
feature of any quantum system in which a particle is confined.

The second is that the levels are equally spaced, by exactly
$\hbar\omega$. This is unlike the Bohr model of the atom, where the
levels crowd together at high $n$, and unlike a particle in a box, where
they get further apart.

The third is the zero-point energy. The lowest achievable energy,
that of the $n = 0$ state, is not the minimum of the potential well. It
sits $\hbar\omega/2$ above it. This is called zero-point energy, and it
means the oscillator in its ground state is never at rest at the bottom of
the well.

The reason is the uncertainty principle, which sets a least possible
value for the product of the position and momentum uncertainties:

$$
\Delta x \Delta p \geq \frac{\hbar}{2}
$$

The general formulas, from the wavefunction, are

$$
\langle x^2 \rangle = \frac{(2n+1)\hbar}{2m\omega}, \qquad \langle p^2 \rangle = \frac{(2n+1)m\hbar\omega}{2}
$$

They grow with $n$, so higher levels are more spread out. Together they
give $\Delta x \Delta p = (n + \frac{1}{2})\hbar$, so only the ground
state reaches the least possible value. Note that
$\langle x \rangle = 0$ and $\langle p \rangle = 0$ for every level, by
the symmetry of the problem.

The fourth is that the levels are nondegenerate, so every eigenvalue
is associated with exactly one state.

### How do you calculate a molecular vibration's spacing?

The stretching vibration of an H-H bond in a hydrogen molecule is
approximately a harmonic oscillator with a force constant of about 575 N/m
and a reduced mass of $8.4\times10^{-28}$ kg.

The angular frequency is

$$
\omega = \sqrt{\frac{k}{\mu}} = \sqrt{\frac{575}{8.4\times10^{-28}}} = \sqrt{6.85\times10^{29}} = 8.27\times10^{14} \text{ rad/s}
$$

The spacing between adjacent levels is $\hbar\omega$, and with
$\hbar = 1.055\times10^{-34}$ J·s:

$$
\hbar\omega = (1.055\times10^{-34})(8.27\times10^{14}) = 8.72\times10^{-20} \text{ J}
$$

Dividing by the electronvolt, at $1.602\times10^{-19}$ J per eV, gives

$$
\hbar\omega = 0.54 \text{ eV}
$$

Measurements come close to that. When hydrogen molecules scatter light,
some of the light loses exactly one step of vibration, and that step is
0.52 eV. The steps get slightly smaller higher up the ladder, because a
real bond is not a perfect spring.

### How do you calculate a simple oscillator's ground state?

Take an ordinary mass on a spring, with $m = 0.50$ kg and $k = 200$ N/m.
Then $\omega = \sqrt{200/0.50} = 20$ rad/s.

The zero-point energy is

$$
E_0 = \frac{1}{2}\hbar\omega = \frac{1}{2}(1.055\times10^{-34})(20) = 1.06\times10^{-33} \text{ J}
$$

That is about $6.6\times10^{-15}$ eV, which is absurdly small, and it
is the correct answer. A macroscopic object at absolute zero is still
not at rest.

The position uncertainty in the ground state is

$$
\Delta x = \sqrt{\langle x^2\rangle} = \sqrt{\frac{\hbar}{2m\omega}} = \sqrt{\frac{1.055\times10^{-34}}{2(0.50)(20)}} = \sqrt{5.28\times10^{-36}} = 2.3\times10^{-18} \text{ m}
$$

That is far smaller than a nucleus, and that is why the classical world
looks classical.

## How does the ladder operator method work?

There is a shortcut, and it was developed by Paul Dirac. Instead of
solving the differential equation, you define two operators, $\hat{a}$
and its adjoint $\hat{a}^\dagger$, which act as a ladder. $\hat{a}$
lowers the quantum number by one and gives zero when it acts on the
ground state, and $\hat{a}^\dagger$ raises it by one.

The Hamiltonian becomes

$$
\hat{H} = \hbar\omega\left(\hat{a}^\dagger\hat{a} + \frac{1}{2}\right)
$$

The energies follow immediately, with no differential equation at all.
The same two operators later became the creation and annihilation
operators of quantum field theory, where one step up the ladder adds one
particle, such as a photon.

## Where does the classical world come back?

The last piece is the correspondence principle. In the ground state,
the probability density is concentrated at the origin, so the particle
spends most of its time at the bottom of the well. As the energy
increases, the probability density peaks at the classical turning points,
where the state's energy coincides with the potential energy.

That is exactly what a classical oscillator does, because it spends
more time near the turning points where it moves most slowly. The
quantum oscillator becomes the classical one in the limit of large quantum
number.

There are special states that oscillate classically even at low
energy. They are called coherent states, and they are non-dispersive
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
$E_n = \hbar\omega(n + 1/2)$ contains quantization, equally spaced
levels, a zero-point energy of $\hbar\omega/2$ and nondegeneracy all at
once. Because almost any potential looks harmonic near a stable
equilibrium point, this one system is the model for molecules, crystals
and nuclei alike. The ladder operator method gets the answer without
solving a differential equation, and it is the ancestor of the creation
and annihilation operators used in quantum field theory.
