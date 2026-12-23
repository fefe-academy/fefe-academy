---
title: "Matter Waves and the de Broglie Wavelength"
level: 4
subject: physics
unit: "G"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Every particle has a wavelength, and for an electron in a microscope it is far smaller than an atom. That single line of algebra gave us the electron microscope."
---
Can electrons, atoms and everything else have a wavelength and be
diffracted like light? In 1924 Louis de Broglie, a young physicist in
Paris, proposed that they might.

Three years later, in 1927, two independent experiments confirmed it.

## What did de Broglie propose?

**The de Broglie wavelength is the wavelength associated with a particle
of momentum $p$, and it is related to the momentum by the Planck
constant:**

$$
\lambda = \frac{h}{p}
$$

That is the whole idea, and it came from combining two pieces of physics
that nobody had put together.

**The first piece is that light is a wave with a wavelength**
$\lambda = h/p$, if the photon picture is right, because a photon
with energy $E = h\nu$ and momentum $p = E/c$ has
$\lambda = c/\nu = hc/E = h/p$.

**The second piece is that if light can behave like particles, then
particles might behave like waves.** De Broglie gave the wave of a
particle a frequency from the same Planck relation, $E = h\nu$, so its
phase velocity is:

$$
v_{\text{phase}} = \nu\lambda = \frac{E}{h} \cdot \frac{h}{p} = \frac{E}{p}
$$

For a non-relativistic particle, $E = p^2/(2m)$, so
$v_{\text{phase}} = p/(2m)$, which is exactly half the particle's velocity. A
particle is a packet of such waves, though, and the packet as a whole
moves at the group velocity:

$$
v_{\text{group}} = \frac{d\omega}{dk} = \frac{dE}{dp} = \frac{d}{dp}\left(\frac{p^2}{2m}\right) = \frac{p}{m} = v
$$

The group velocity is the particle's real velocity, which is
what convinced de Broglie that the wave was physical.

For a particle close to the speed of light the same relation holds with
the relativistic momentum $p = \gamma m_0 v$, giving:

$$
\lambda = \frac{h}{\gamma m_0 v} = \frac{h}{m_0 v} \sqrt{1 - \frac{v^2}{c^2}}
$$

## How do you calculate an electron's wavelength?

Now some numbers. They show how astonishingly small a matter wavelength
is.

**An electron is accelerated through a potential difference of 150 V.**
The electric field does work on the electron, and that work
becomes kinetic energy:

$$
K = eV = 150 \text{ eV} = 150 \times 1.602 \times 10^{-19} = 2.403 \times 10^{-17} \text{ J}
$$

**For a non-relativistic particle, $K = p^2/(2m)$, so the momentum
is:**

$$
p = \sqrt{2mK} = \sqrt{2 \times 9.109 \times 10^{-31} \text{ kg} \times 2.403 \times 10^{-17} \text{ J}} = 6.62 \times 10^{-24} \text{ kg·m/s}
$$

**The wavelength is:**

$$
\lambda = \frac{h}{p} = \frac{6.62607015 \times 10^{-34}}{6.62 \times 10^{-24}} = 1.00 \times 10^{-10} \text{ m} = 100 \text{ pm}
$$

**That is 100 picometers, which is about the size of an atom.** That is
the whole reason electron microscopes work. A light microscope is
limited by the wavelength of visible light, about 500 nm, so it cannot
resolve anything smaller than a few hundred nanometers. An electron
microscope uses electrons with a much shorter wavelength. At 20,000 V it
is about 8.6 pm, less than a tenth of the width of an atom, and the
magnetic lenses blur the picture long before the wavelength does.

Heavier particles work too. **A thermal neutron in a reactor has a de
Broglie wavelength of about 180 pm**, which matches the spacing between
atoms, and that is exactly why neutrons diffract off crystal planes and
can show where the hydrogen atoms sit in a protein.

## Which experiments confirmed matter waves?

Two experiments settled it in 1927, independently and in different
countries.

**The Davisson-Germer experiment** at Bell Labs scattered a beam
of electrons off a nickel crystal, and found that the scattered electrons
showed a diffraction pattern, obeying the same Bragg relationship that
X-ray diffraction from a crystal obeys. The measured wavelength
matched the value de Broglie had predicted.

**George Thomson** did the same at the University of Aberdeen in
Scotland, working with Alexander Reid. They sent electrons through very
thin films of celluloid and metal and found rings on a photographic
plate, spaced just as the de Broglie wavelength predicts.

Then the experiments went further.

**Diffraction of whole atoms was first seen in 1930** by Immanuel
Estermann and Otto Stern, who bounced beams of helium and hydrogen off a
crystal of lithium fluoride.

**The double-slit experiment on atoms was performed in 1991** by
Christian Carnal and Jürg Mlynek, with metastable helium atoms
passing through micrometer-scale slits in gold foil.

**In 1999** a research team in Vienna demonstrated diffraction for
molecules as large as fullerenes, calculating a de Broglie wavelength of
2.5 pm for the most probable velocity of the $C_{60}$ molecule. In 2019
physicists in Vienna did it with molecules of up to 2,000 atoms, and
later with clumps of sodium containing more than 5,000 atoms.

All of this grew out of a single line of algebra in a doctoral thesis.
De Broglie worked it out in Paris, where his older brother Maurice
studied X-rays in a private laboratory and talked with him about the
puzzles they raised.

## What is a matter wave?

A de Broglie wave has no material in it, so what is it that waves?

**A matter wave is a wavefunction, and the square of its size gives the
probability of finding the particle at a given place at a given time.**
That is the Born rule, and it is what turns the wave into something you
can measure.

This is why the double-slit experiment with electrons is so striking.
**If every electron went through one slit or the other, the dots on the
screen would pile up into two smeared bands.** With both slits open, the
electrons land one dot at a time, and the dots build up into the fringe
pattern of a wave. No electron splits in two. Each one is described by a
wavefunction that passes through both slits.

Richard Feynman chose this experiment to introduce quantum physics,
because he thought it held the heart of the whole subject. It unsettles
anyone who has been taught that a particle always follows one definite
path.

## Your turn

**An electron is accelerated through 100 V. What is its de Broglie
wavelength?** $K = 100$ eV, $p = \sqrt{2mK} = 5.40 \times 10^{-24}$
kg·m/s, so $\lambda = h/p = 1.23 \times 10^{-10}$ m, or 123 pm.

**A proton and an electron have the same kinetic energy. Which has the
longer wavelength?** The electron. The momentum is $p = \sqrt{2mK}$, so
the heavier proton has more of it, and $\lambda = h/p$ makes the
proton's wavelength shorter.

**Why can an electron microscope see atoms?** Because the de Broglie
wavelength of a fast electron is far shorter than an atom. At 20,000 V
it is about 8.6 pm.

**A neutron in a reactor has a wavelength of 180 pm. What can it
diffract off?** Crystal planes, because the spacing between atoms in a
crystal is of the same order. That is one of the ways the structures of
biological molecules are mapped.

**Why does an electron make a diffraction pattern but a thrown ball
does not?** The electron's de Broglie wavelength is comparable to the
spacing of the atoms in the crystal, while the wavelength associated
with a thrown ball is absurdly small by comparison.

## What to take away

Every particle has a de Broglie wavelength, $\lambda = h/p$, and the
group velocity of the corresponding wave is the particle's own velocity.
The wavelength of a fast electron is far smaller than an atom, which is
why an electron microscope can show detail that a light microscope
cannot. The fringes in an interference pattern show the shape of the
wavefunction, and every dot in them is one whole particle.
