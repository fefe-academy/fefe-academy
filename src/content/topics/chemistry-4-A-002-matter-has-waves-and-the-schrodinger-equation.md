---
title: "Matter Has Waves: De Broglie and the Schrödinger Equation"
level: 4
subject: chemistry
unit: "A"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Electrons are not little planets circling a nucleus. They are standing waves, and the equation that describes them is one line long."
---
If light can behave like a stream of particles, can a particle behave
like a wave? Louis de Broglie said yes in 1924, and within three years
experiments with electrons had proved him right.

That idea turned a pile of experimental rules about atoms into a theory.

## What idea started the wave theory of matter?

**It began with a symmetry argument, made by Louis de Broglie in
1924.** If light, which is a wave, can also behave as particles, why not
the other way around? Why should a particle not have a wavelength?

**The de Broglie wavelength is the wavelength, $\lambda$, associated
with a particle with momentum $p$ through the Planck constant, $h$:**

$$
\lambda = \frac{h}{p}
$$

**Wave-like behavior of matter has been experimentally demonstrated,
first for electrons in 1927, independently by Davisson and Germer and by
George Thomson.** Both groups showed that a beam of electrons scattered
off a crystal produced a diffraction pattern, which is exactly what a
wave does and exactly what a stream of particles does not.

## Which equation replaced the orbit?

**For a single particle in one dimension it looks like this:**

$$
i\hbar\frac{\partial \Psi}{\partial t} = \left[-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2} + V(x,t)\right]\Psi(x,t)
$$

**Every symbol in that line means something.**

- **$\Psi(x,t)$ is the wave function, a function that assigns a complex
  number to each point $x$ at each time $t$.**
- **$m$ is the mass of the particle.**
- **$V(x,t)$ is the potential energy function that represents the
  environment in which the particle exists.**
- **$i$ is the imaginary unit, and $\hbar$ is the reduced Planck
  constant, which has units of action, energy multiplied by time.**

**Erwin Schrödinger published the equation in 1926, building on de Broglie's
idea that all matter has an associated wave.** The
payoff was immediate: the equation predicted bound states of the atom in
agreement with experimental observations.

## What is an orbital actually?

An orbital is not a path. An electron does not whiz around the nucleus like a planet.

**In quantum mechanics, an atomic orbital is a function describing the
location and wave-like behavior of an electron in an atom. This function
describes an electron's charge distribution around the atom's nucleus, and
can be used to calculate the probability of finding an electron in a
specific region around the nucleus.**

**The physical content of $\Psi$ is a probability, through the square
of its magnitude.** The Born rule says the probability of finding the
electron in a small region of space is proportional to $|\Psi|^2$ times the
size of that region. The electron's charge acts like it is smeared out
in space in a continuous distribution, proportional at any point to the
squared magnitude of the electron's wave function.

## Why are energy levels quantized?

An electron bound to a nucleus is a standing wave, like a vibrating string with fixed ends. A string that is fixed at both ends can only vibrate at frequencies that are whole multiples of a fundamental, and no others. The lowest possible energy an electron can take is similar to the fundamental frequency of a wave on a string, and higher energy states are similar to harmonics of that fundamental frequency.

**That is where quantization comes from, and it comes from the wave
character rather than being imposed on it.** It is why the hydrogen
atom has a set of allowed energies rather than a continuum, and why the
spectrum of hydrogen is a set of sharp lines rather than a smear.

**The levels are labeled by $n$, the principal quantum number, and
the number of electrons a subshell can hold is $2(2\ell + 1)$, giving 2,
6, 10 and 14 for the s, p, d and f subshells.** The number of
electrons in a whole shell is $2n^2$.

**The repeating periodicity of blocks of 2, 6, 10 and 14 elements
within sections of the periodic table arises naturally from the total
number of electrons that occupy a complete set of s, p, d and f orbitals
respectively.** The shape of the periodic table is not a convention. It is
the shape of the quantum states.

## How do you calculate a de Broglie wavelength?

**Question: what is the wavelength of an electron that has been
accelerated through 54 volts, as in Davisson and Germer's experiment?**

**Step one, the momentum.** The electron's kinetic energy is 54 eV,
which is $8.65 \times 10^{-18}$ J, and momentum follows from
$p = \sqrt{2mE_k}$ with $m = 9.109 \times 10^{-31}$ kg:

$$
p = \sqrt{2(9.109 \times 10^{-31})(8.65 \times 10^{-18})} = 3.97 \times 10^{-24}\ \text{kg m s}^{-1}
$$

**Step two, the wavelength.**

$$
\lambda = \frac{h}{p} = \frac{6.626 \times 10^{-34}}{3.97 \times 10^{-24}} = 1.67 \times 10^{-10}\ \text{m} = 0.167\ \text{nm}
$$

**That is close to the spacing between neighboring atoms in a
metal, 0.25 nm in nickel,** which is why a crystal of nickel could diffract the beam.

## How do you calculate the light a hydrogen atom emits?

The energy of the $n$th level of the hydrogen atom is:

$$
E_n = -\frac{13.6}{n^2}\ \text{eV}
$$

**Question: what is the energy of a photon emitted when an electron in
hydrogen drops from $n = 3$ to $n = 2$, and what is its wavelength?**

**Step one, the two level energies.**

$$
E_3 = -\frac{13.6}{9} = -1.511\ \text{eV}, \qquad E_2 = -\frac{13.6}{4} = -3.400\ \text{eV}
$$

**Step two, the energy released.** The photon carries the difference:

$$
E_{\text{photon}} = E_3 - E_2 = -1.511 - (-3.400) = 1.889\ \text{eV}
$$

**Step three, the wavelength.** Use $E = hc/\lambda$ with $E$ in joules:
$1.889\ \text{eV} \times 1.602 \times 10^{-19}\ \text{J/eV} = 3.026 \times
10^{-19}$ J. $hc = 1.986 \times 10^{-25}$ J·m:

$$
\lambda = \frac{1.986 \times 10^{-25}}{3.026 \times 10^{-19}} = 6.56 \times 10^{-7}\ \text{m} = 656\ \text{nm}
$$

**That is the red line at 656 nm, the famous H-alpha line of hydrogen's
visible spectrum.** That line was known from the laboratory long
before Schrödinger wrote the equation down. The same arithmetic for
the $n = 2$ to $n = 1$ drop gives 121.6 nm, in the ultraviolet, which is
exactly where the Lyman series sits.

## Your turn

**What does the Schrödinger equation give you, and what does it not?**
It gives the wave function, and from the wave function the probability of
finding the electron in any region. It does not give a path.

**Why does an electron in an atom have only certain allowed energies?**
Because it is a standing wave held around the nucleus, and only certain
standing waves fit, just as a string fixed at both ends can sound only
certain notes.

**Which three quantum numbers describe an orbital, and what do they
mean?** $n$, $\ell$ and $m_\ell$, corresponding to the electron's
energy, its orbital angular momentum, and that angular momentum
projected along a chosen axis.

**How many electrons can an orbital hold, and why?** Two, because two
electrons in the same orbital must have opposite spins, and the Pauli
exclusion principle forbids more.

**An electron drops from $n = 4$ to $n = 1$ in hydrogen. What is the
photon energy?** $13.6(1 - 1/16) = 12.75$ eV, which is in the far
ultraviolet, in the Lyman series.

## What to take away

Matter has a wavelength, $\lambda = h/p$, and the electron in an atom is
a standing wave rather than a particle on a track. The Schrödinger equation
describes that wave, and the square of its magnitude gives the
probability of finding the electron anywhere in space. Because standing
waves have only discrete frequencies, the allowed energies are quantized,
and the shape of the periodic table is the direct consequence of how many
electrons each kind of orbital holds.
