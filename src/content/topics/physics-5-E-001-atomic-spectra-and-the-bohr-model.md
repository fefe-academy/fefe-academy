---
title: "Atomic Spectra and the Bohr Model"
level: 5
subject: physics
unit: "E"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Sharp lines at specific wavelengths and nothing in between, which is the first hard evidence that atomic energy comes in discrete amounts."
---
What is an element's signature in light? Every element has a signature in light, and it is a set of sharp lines at specific wavelengths and nothing at all between them. For helium, thallium and cesium, the spectrum was how the element was discovered.

The lines are the direct evidence that the energy inside an atom comes
in discrete amounts.

## What are the two kinds of spectrum?

**A spectral line is a weaker or stronger region in an otherwise uniform
and continuous spectrum, and it may result from either emission or
absorption of light in a narrow frequency range.**

The two kinds are produced by opposite processes. An absorption line
appears when photons from a hot, broad source pass through a cooler
material, and the intensity in a narrow frequency range is reduced
because the material absorbs it and re-emits it in random directions. A
bright emission line appears when a hot, thin gas gives out light of its
own, which raises the intensity in a narrow range.

The mechanism in both cases is the same. A photon with just the
right amount of energy allows a change in the energy state of the system,
and for an atom that usually means an electron changing orbitals. The
energy is absorbed and then spontaneously re-emitted, either as one photon
at the same frequency or in a cascade.

## How do emission and absorption work in practice?

**The emission spectrum of a chemical element or compound is the spectrum
of frequencies of electromagnetic radiation emitted due to electrons making
a transition from a high energy state to a lower energy state, and the
photon energy of the emitted photons is equal to the energy difference
between the two states.**

When the electrons in an atom are excited, for example by heating,
the additional energy pushes them to higher energy orbitals. When they
fall back down, energy is re-emitted as a photon, and the wavelength is
fixed by the difference in energy between the two states:

$$
E_{\text{photon}} = h\nu = \frac{hc}{\lambda}
$$

Because only certain transitions are possible, only certain
frequencies appear. Each element's emission spectrum is unique, which
is why spectroscopy can identify the composition of matter of unknown
content, and why the varied colors in neon signs are what they are.

A practical note. If a single atom of hydrogen were present, only
a single wavelength would be observed at any instant. Several
emissions are seen at once because the sample contains many atoms in
different initial states.

## What is the hydrogen formula?

Anders Ångström measured the visible lines of hydrogen in the 1860s. In
1885 Johann Balmer found a simple formula that matched them, in 1888
Johannes Rydberg made it more general, and in 1908 Walther Ritz extended
the idea to the spectra of other elements. Rydberg expressed his formula
in terms of wave number, which is one over the wavelength, and it is

$$
\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)
$$

$R$ is the Rydberg constant, about $1.097\times10^{7}$ m⁻¹, and $n_i$ and
$n_f$ are integers.

The remarkable thing is that no theory of the atom could reproduce these
simple formulas. They were fits to the data with no explanation for
nearly three decades, until Bohr.

## How did Bohr explain the hydrogen formula?

Niels Bohr put the model together in 1913, and the decisive step was
the quantization of angular momentum:

$$
m_e v r = n\hbar
$$

The allowed orbit radius then comes out as

$$
r_n = n^2 \frac{\hbar^2}{Z k_e e^2 m_e}
$$

The energy of the orbit is

$$
E_n = -\frac{13.6 \text{ eV}}{n^2}
$$

That is for hydrogen, where the nuclear charge is $Z = 1$. For any other
ion with a single electron, multiply the energy by $Z^2$.

### How do you calculate a line of the Lyman series?

Take an electron falling from $n_i = 3$ to $n_f = 1$. The Rydberg
formula gives

$$
\frac{1}{\lambda} = 1.097\times10^{7}\left(1 - \frac{1}{9}\right) = 9.75\times10^{6} \text{ m}^{-1}
$$

$$
\lambda = \frac{1}{9.75\times10^{6}} = 1.03\times10^{-7} \text{ m} = 103 \text{ nm}
$$

103 nm is in the ultraviolet, and it is the second line of the Lyman
series, called Lyman-beta. The Lyman series is the one with $n_f = 1$.
The Balmer series has $n_f = 2$, and its first lines lie in the visible.
The Paschen series has $n_f = 3$ and lies in the infrared.

Bohr's derivation gave not only the form of the Rydberg formula but
the value of the constant:

$$
c R_H = \frac{2\pi^2 m_e k_e^2 e^4}{h^3}
$$

The agreement was so good that the model was accepted almost at once,
and the series that had not yet been observed were predicted before they
were found.

### How do you calculate the energy of a transition?

The energy of the photon emitted in the same transition is the
difference between the two levels:

$$
\Delta E = 13.6\left(1 - \frac{1}{9}\right) = 12.09 \text{ eV}
$$

With $E = hc/\lambda$ and $hc = 1240$ eV·nm, that gives
$\lambda = 1240/12.09 = 103$ nm, the same answer.

## What did the Bohr model get wrong?

The Bohr model was obsolete within fifteen years, and its failures
are instructive.

The first is the ground state. The model gives an orbital angular
momentum of $\hbar$ for the lowest state, and experiment shows that the
angular momentum in the true ground state is zero. In modern quantum
mechanics the electron in hydrogen is a spherical cloud of probability,
not a planet on a track.

The second is the spectra of larger atoms. At best the model can
make predictions about the K-alpha X-ray emission lines for heavy atoms.
The third is fine structure and hyperfine structure, the splitting of
lines that the model has no mechanism for.

The deeper problem is the framework. The model keeps the classical
orbit and bolts a quantum condition onto it.

The model still works. It gives almost exact results for
one-electron systems: hydrogen, singly ionized helium, doubly ionized
lithium, and positronium. The successor keeps the energy levels and
throws away the orbits.

Strong visible lines often have a Fraunhofer designation, such as K
for the line at 393.366 nm emerging from singly ionized calcium. In
other cases the line is designated by the level of ionization with a
Roman numeral: Cu II is copper with a +1 charge, and Fe III is iron with
a +2 charge. The hydrogen lines carry names from their series.

Spectral lines depend on temperature and density as well as on
composition, which is how the conditions in a distant star are worked
out from its light alone.

## Your turn

**Why does an element's spectrum have lines rather than a continuous
rainbow?** Because the electron energy levels are discrete, and only
specific energy differences are available.

**An emission line at 589 nm. What is the energy of the photon?**
$E = hc/\lambda = 1240/589 = 2.11$ eV.

**Which series of hydrogen lines has $n_f = 2$, and where in the
spectrum are its first lines?** The Balmer series, whose first lines are
in the visible.

**Why is the Bohr model wrong for the ground state of hydrogen?**
Because it predicts orbital angular momentum of $\hbar$, where the true
ground state has zero.

**How did the Bohr model earn acceptance so quickly?** Because it
reproduced the Rydberg formula exactly, derived the value of the Rydberg
constant from first principles, and predicted spectral series that had not
yet been observed.

## What to take away

Line spectra are the direct evidence that atomic energy comes in
discrete amounts, and each element's pattern of lines is unique. The
Rydberg formula describes hydrogen's spectrum very closely, and Bohr's
model of 1913 explained why it has that form by quantizing angular
momentum. The model's failures pointed directly at the orbital picture
that replaced it.
