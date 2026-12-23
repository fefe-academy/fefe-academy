---
title: "The Hall Effect and Superconductivity"
level: 5
subject: physics
unit: "F"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A voltage that appears across a conductor for no reason other than a magnetic field, and a metal that loses its resistance entirely below 4.2 kelvin."
---
What happens when you run a current along a piece of metal and put a
magnetic field across it? A voltage appears across the metal in the
direction perpendicular to both. That voltage was found in 1879 by a
young American physicist named Edwin Hall, who was working on the
electromagnetic theory of James Clerk Maxwell. The voltage is tiny, so
measuring it at all was a feat, and he published it under the name "On a
New Action of the Magnet on Electric Currents".

The discovery came eighteen years before anyone knew that electrons
exist.

## What is the Hall effect?

**The Hall effect is the production of a potential difference across an
electrical conductor that is transverse to an electric current in the
conductor and to an applied magnetic field perpendicular to the current.**

That potential difference is the Hall voltage. The Hall coefficient
is the ratio of the induced electric field to the product of the current density and the applied magnetic field. It depends on the
type, number and properties of the charge carriers that carry the
current.

The mechanism is the Lorentz force. Current consists of the
movement of many small charge carriers, typically electrons, holes or
ions. With no magnetic field the charges follow approximately straight
paths between collisions with impurities and phonons. When a
perpendicular magnetic field is applied, their paths between collisions
are curved, and moving charges accumulate on one face of the material,
leaving equal and opposite charges exposed on the other.

That separated charge establishes an electric field that opposes
further migration, so a steady potential is established as long as the
charge flows.

## What is the derivation of the Hall effect?

The charges feel the Lorentz force

$$
\mathbf{F}_L = q(\mathbf{v} \times \mathbf{B})
$$

With the field in the $z$ direction and the current in the $x$
direction, the force has a component only in $y$, and in steady state it
balances the electric force:

$$
q(E_y - v_x B_z) = 0
$$

The current density is $\mathbf{j} = nq\mathbf{v}$, with $n$ the
carrier density, and substituting gives

$$
E_y = \frac{j_x}{nq} B_z
$$

The Hall coefficient $R_H$ is defined by $E_y = R_H j_x B_z$, and for
a single carrier type

$$
R_H = \frac{1}{nq}
$$

A sample of width $w$ and thickness $t$ that carries a current $I$ has a
current density $j_x = I/(wt)$. The Hall voltage across its width is
$V_H = E_y w$, so

$$
V_H = \frac{R_H I B}{t}
$$

The sign of the Hall coefficient tells you the sign of the charge
carriers: negative means electrons carry the current, positive means
holes.

### How do you calculate the carrier density?

A copper strip 0.10 mm thick carries 5.0 A in a magnetic field of 0.80
T, and the Hall voltage across it is 2.2 μV.

The Hall coefficient is

$$
R_H = \frac{V_H t}{I B} = \frac{(2.2\times10^{-6})(1.0\times10^{-4})}{(5.0)(0.80)} = \frac{2.2\times10^{-10}}{4.0} = 5.5\times10^{-11} \text{ m}^3/\text{C}
$$

Then the carrier density is

$$
n = \frac{1}{e|R_H|} = \frac{1}{(1.602\times10^{-19})(5.5\times10^{-11})} = \frac{1}{8.8\times10^{-30}} = 1.1\times10^{29} \text{ m}^{-3}
$$

Copper has about $8.5\times10^{28}$ atoms per cubic meter, so the
measurement says that each atom gives up roughly one electron to carry
the current. Nobody can see those electrons or count them one by one. A
magnet and a sensitive voltmeter do the counting.

Hall sensors use the effect for position sensing in machinery, for
current sensing in power distribution, and as switches in keyboards. The
sign of the Hall voltage in a semiconductor tells you which type of
doping you have.

## What is meant by superconductivity?

There is a state of matter in which the resistance simply vanishes.

**Superconductivity is the loss of electrical resistance in a material below
a critical temperature, together with the expulsion of magnetic fields from
its interior.**

Heike Kamerlingh Onnes discovered it in Leiden on April 8, 1911, while
he was measuring the resistance of solid mercury cooled with liquid
helium, which he had learned to make three years earlier. His notebook
for that day records the resistance as practically zero at about 3 K,
and later experiments that year showed that it vanishes suddenly at
about 4.2 K. The same notebook entry describes a change in the liquid
helium itself, near 2.2 K, which was the superfluid transition. He did
not recognize its significance.

In the following decades it was observed in several other materials: tin
at 3.7 K and lead at 7 K by 1913, and niobium nitride at 16 K in 1941.

## What are the Meissner effect and critical temperature?

Formulating a theory of superconductivity was one of the hardest
problems in physics during the 20th century. A breakthrough came from an
experiment by Meissner and Ochsenfeld in 1933, who discovered that a
superconductor pushes magnetic fields out of its interior as it crosses
the superconducting threshold. This has come to be known as the Meissner
effect.

This is the crucial distinction. A perfect conductor with zero
resistance would let an existing magnetic field inside it stay there, while
a superconductor expels it. Superconductivity is a distinct
thermodynamic state, not merely a perfect conductor.

A superconductor is generally considered high-temperature if it reaches
a superconducting state above 30 K, as in the initial discovery by Georg
Bednorz and K. Alex Müller. The name is also used for materials that
superconduct above 77 K. That temperature matters commercially, because
liquid nitrogen boils at 77 K and is far cheaper and easier to handle
than liquid helium.

## What are superconductors used for?

Superconducting magnets are some of the most powerful electromagnets
known. They are used in MRI and NMR machines, in mass spectrometers, in
accelerator magnets and in the plasma confining magnets of some
tokamaks. They can also be used for magnetic separation, where weakly
magnetic particles are extracted from a background of less magnetic or
non-magnetic ones. A 3.6 megawatt wind turbine with a superconducting generator has been tested successfully in Denmark.

In the 1950s and 1960s superconductors were used to build experimental
digital computers using cryotron switches, and more recently to make
rapid single flux quantum circuits and radio-frequency filters for cell
phone base stations.

## Your turn

**What does a negative Hall coefficient tell you?** That the charge
carriers are electrons, since $R_H = 1/(nq)$ is negative for negative
charge.

**Why does the Hall voltage depend on the thickness of the sample?**
Because the same current spread through a thicker sample means a lower
current density. The carriers drift more slowly, the magnetic force on
them is smaller, and so is the voltage. That is the $t$ in
$V_H = R_H I B/t$.

**What distinguishes a superconductor from a perfect conductor?** The
Meissner effect: a superconductor expels magnetic fields from its interior,
which a merely perfect conductor would not do.

**Why is liquid nitrogen important for high-temperature
superconductors?** Because it boils at 77 K, and any material with $T_c >
77$ K can be cooled with it.

**What is the critical temperature of the material in which
superconductivity was first discovered?** 4.2 K, in solid mercury.

## What to take away

The Hall effect turns a magnetic field and a current into a voltage, and
the size and sign of that voltage give the density and the sign of the
charge carriers in a material. Superconductivity is the extreme case,
where the resistance vanishes and the Meissner effect expels magnetic
fields entirely. The practical threshold is 77 K, because a material
that superconducts above it can be cooled with liquid nitrogen instead
of liquid helium.
