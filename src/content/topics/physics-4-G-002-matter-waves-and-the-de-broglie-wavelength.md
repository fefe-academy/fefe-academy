---
title: "Matter Waves and the de Broglie Wavelength"
level: 4
subject: physics
unit: "G"
order: 2
status: "available"
video: null
duration: null
cover: "Every particle has a wavelength, and for a fast electron it is a hundred picometres across. That single line of algebra gave us electron microscopes."
---
In 1924 a doctoral student at the University of Paris proposed that
electrons, and atoms, and everything else, might have a wavelength
associated with them, and could be diffracted like light.

Four years later, in 1927, two independent experiments confirmed it.

## de Broglie's proposal

**The de Broglie wavelength is the wavelength associated with a particle
of momentum $p$, and it is related to the momentum by the Planck
constant:**


$$
\lambda = \frac{h}{p}
$$


And that is the whole idea, and it came from combining two pieces of
physics that had nothing to do with each other.

**The first piece is that light is a wave with a wavelength**
$\lambda = h/p$, if the photon picture is right, because a photon
with energy $E = h\nu$ and momentum $p = E/c$ has
$\lambda = c/\nu = hc/E = h/p$.

**And the second piece is that if light can be particles, then particles
might be waves.** And de Broglie's thesis ran to the idea that the wave
associated with a particle would have a frequency given by the Planck
relation $E = h\nu$, so that the phase velocity of it is:


$$
v_{phase} = \frac{\nu}{\lambda} \cdot \lambda = \frac{E}{h} \cdot \frac{h}{p} = \frac{E}{p}
$$


And for a non-relativistic particle, $E = p^2/(2m)$, so $v_{phase} =
p/(2m)$, which is exactly half the particle's velocity. And the
correct wave velocity is the group velocity:


$$
v_{group} = \frac{dE}{d\omega} = \frac{d(p^2/2m)}{d(p/\hbar)} = \frac{p}{m} = v
$$


And so the group velocity is the particle's real velocity, which is
what convinced de Broglie that the wave was physical.

And for a relativistic particle the same relation holds with the
relativistic energy $E = \gamma mc^2$, giving:


$$
\lambda = \frac{h}{\gamma m_0 v} = \frac{h}{m_0 v} \sqrt{1 - \frac{v^2}{c^2}}
$$


## A worked calculation

And now some numbers, and the numbers here are the point, because a
matter wavelength is an astonishingly small number.

**An electron is accelerated through a potential difference of 150 V.**
And the electric field does work on the electron, and that work
becomes kinetic energy:


$$
K = eV = 150 \text{ eV} = 150 \times 1.602 \times 10^{-19} = 2.403 \times 10^{-17} \text{ J}
$$


**And for a non-relativistic particle, $K = p^2/(2m)$, so the momentum
is:**


$$
p = \sqrt{2mK} = \sqrt{2 \times 9.109 \times 10^{-31} \text{ kg} \times 2.403 \times 10^{-17} \text{ J}} = 6.62 \times 10^{-24} \text{ kg·m/s}
$$


**And the wavelength is:**


$$
\lambda = \frac{h}{p} = \frac{6.62607015 \times 10^{-34}}{6.62 \times 10^{-24}} = 1.00 \times 10^{-10} \text{ m} = 100 \text{ pm}
$$


**And that is 100 picometres, which is about the size of an atom.**
And that is the whole reason electron microscopes work. A light
microscope is limited by the wavelength of visible light, about 500 nm,
so it cannot resolve anything smaller than a few hundred nanometres. An
electron microscope uses electrons with a much shorter wavelength, and
at 20,000 V that is 8.7 pm, at the scale of atomic nuclei.

And the numbers run in the right direction. **A thermal neutron in a
reactor has a de Broglie wavelength of about 180 pm**, which matches
interatomic spacing, and that is exactly why neutrons diffract off
crystal planes and map the structures of proteins and DNA.

## The experimental confirmation

And two experiments settled it in 1927, independently and in different
countries.

**And the Davisson-Germer experiment** at Bell Labs scattered a beam
of electrons off a nickel crystal, and found that the scattered electrons
showed a diffraction pattern, obeying the same Bragg relationship that
X-ray diffraction from a crystal obeys. And the measured wavelength
matched the value de Broglie had predicted.

**And George Thomson**, in England, did the same with a thin metal
foil, passing electrons through it and finding rings on a
photographic plate, the Debye-Scherrer rings, with the same spacing
as the de Broglie wavelength.

And then the experiments went further.

**Interference of atom matter waves was first observed in 1930** by
Immanuel Estermann and Otto Stern, with a sodium beam diffracted off
sodium chloride.

**And the double-slit experiment on atoms was performed in 1991** by
Christian Carnal and Jürg Mlynek, with metastable helium atoms
passing through micrometer-scale slits in gold foil.

**And in 1999** a research team in Vienna demonstrated diffraction for
molecules as large as fullerenes, calculating a de Broglie wavelength of
2.5 pm for the most probable velocity of the $C_{60}$ molecule. And
more recent experiments have shown the quantum nature of molecules of
810 atoms.

And all of this came from a single line of algebra written by a
student who was, at the time, working on a problem about gas
statistics and had no apparatus of his own.

## What a matter wave is

And it is worth being clear about what de Broglie waves actually are,
because they are not sound waves in the material.

**A matter wave is a wavefunction, and its square gives the
probability of finding the particle at a given place at a given time.**
And that is the Born rule, and it is what turns the wave into
something you can measure.

And this is why the double-slit experiment with electrons is so
striking. **A single electron going through one slit or the other
would produce a smear on the screen.** And a single electron going
through two slits produces an interference pattern, one dot at a time,
and the dots build up into the fringe pattern of a wave. And the
electron is not split. It goes through both, in the sense that it is
described by a wavefunction that passes through both slits.

And this is why the double-slit experiment is the sharpest test in all
of physics. And the reason it unsettles people who have been told it is
"just" interference is that they have been taught that a particle is a
thing with a definite path.

## Your turn

**A: an electron is accelerated through 100 V. What is its
de Broglie wavelength?** $K = 100$ eV, $p = \sqrt{2mK} = 5.69 \times
10^{-24}$ kg·m/s, so $\lambda = h/p = 1.16 \times 10^{-10}$ m, or 116
pm.

**A: why is a heavier particle at the same momentum harder to
resolve?** Its de Broglie wavelength is $h/p$, and at the same momentum
that is the same for both. The practical difference is that heavier
particles at the same energy have a longer wavelength, since
$p = \sqrt{2mK}$ grows with the square root of the mass.

**A: why can an electron microscope see atoms?** Because the
de Broglie wavelength of a fast electron is far shorter than an atom.
At 20,000 V it is 8.7 pm.

**A: a neutron in a reactor has a wavelength of 180 pm. What can it
diffract off?** Crystal planes, because the spacing between atoms in a
crystal is of the same order. And that is how the structures of
biological molecules are mapped.

**A: why does an electron make a diffraction pattern but a thrown ball
does not?** The electron's de Broglie wavelength is comparable to the
spacing of the atoms in the crystal, while the wavelength associated
with a thrown ball is absurdly small by comparison.

**A: de Broglie showed that the group velocity of the matter wave
equals the particle's velocity. Why does that matter?** Because it
identifies the wave as describing the particle's actual motion rather
than some unrelated mathematical construct.

## What to take away

Every particle has a de Broglie wavelength, $\lambda = h/p$, and the
group velocity of the corresponding wave is the particle's own velocity.
And because the wavelength of a fast electron is a hundred picometres
or less, electrons diffract and interfere, which is what makes the
electron microscope possible. And what the interference pattern
measures is not the path of the particle but the shape of its
wavefunction.
