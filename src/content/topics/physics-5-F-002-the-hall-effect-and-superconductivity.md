---
title: "The Hall Effect and Superconductivity"
level: 5
subject: physics
unit: "F"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A voltage that appears across a conductor for no reason other than a magnetic field, and the matter that loses its resistance entirely below 4.2 kelvin."
---
Run a current along a piece of metal and put a magnetic field across it, and a
voltage appears across the metal in the direction perpendicular to both. And
that voltage was found in 1879 by a graduate student named Edwin Hall, who
was working on the electromagnetic theory of James Clerk Maxwell, and his
measurements were an experimental tour de force, published under the name
"On a New Action of the Magnet on Electric Currents".

And eighteen years before the electron was discovered.

## The effect

**The Hall effect is the production of a potential difference across an
electrical conductor that is transverse to an electric current in the
conductor and to an applied magnetic field perpendicular to the current.**

And that potential difference is the Hall voltage, and the Hall
coefficient is the ratio of the induced electric field to the product of
the current density and the applied magnetic field, and it depends on the
type, number and properties of the charge carriers that carry the
current.

And the mechanism is the Lorentz force. And current consists of the
movement of many small charge carriers, typically electrons, holes or
ions. And with no magnetic field the charges follow approximately straight
paths between collisions with impurities and phonons. And when a
perpendicular magnetic field is applied, their paths between collisions
are curved, and moving charges accumulate on one face of the material,
leaving equal and opposite charges exposed on the other.

And that separated charge establishes an electric field that opposes
further migration, so a steady potential is established as long as the
charge flows.

## The derivation

And the charges feel the Lorentz force

$$
\mathbf{F}_L = q(\mathbf{v} \times \mathbf{B})
$$

And with the field in the $z$ direction and the current in the $x$
direction, the force has a component only in $y$, and in steady state it
balances the electric force:

$$
q(E_y - v_x B_z) = 0
$$

And the current density is $\mathbf{j} = nq\mathbf{v}$, with $n$ the
carrier density, and substituting gives

$$
E_y = \frac{j_x}{nq} B_z
$$

And the Hall coefficient $R_H$ is defined by $E_y = R_H j_x B_z$, and for
a single carrier type

$$
R_H = \frac{1}{nq}
$$

And the Hall voltage across a sample of width $w$ is $V_H = E_y w$, so

$$
V_H = \frac{R_H I B}{t}
$$

And the sign of the Hall coefficient tells you the sign of the charge
carriers: negative means electrons carry the current, positive means
holes.

### Worked calculation: the carrier density

And a copper sample carries 5.0 A in a magnetic field of 0.80 T, and the
Hall voltage across it is 0.62 mV, and the sample is 1.0 mm thick.

And the Hall coefficient is

$$
R_H = \frac{V_H t}{I B} = \frac{(0.62\times10^{-3})(1.0\times10^{-3})}{(5.0)(0.80)} = \frac{6.2\times10^{-7}}{4.0} = 1.55\times10^{-7} \text{ m}^3/\text{C}
$$

And then the carrier density is

$$
n = \frac{1}{e|R_H|} = \frac{1}{(1.602\times10^{-19})(1.55\times10^{-7})} = \frac{1}{2.48\times10^{-26}} = 4.0\times10^{25} \text{ m}^{-3}
$$

And copper has one free electron per atom, and with about
$8.5\times10^{28}$ atoms per cubic meter, this gives a measured density
that is a small fraction of the atomic density, and that gap is the
interesting part. And only about one electron in every two thousand is
free to conduct, because the others are bound into the filled core bands.

And Hall sensors use the effect for position sensing in machinery, for
current sensing in power distribution, and as switches in keyboards. And
the sign of the Hall voltage in a semiconductor tells you which type of
doping you have.

## Superconductivity

And there is a state of matter in which the resistance simply vanishes.

**Superconductivity is the loss of electrical resistance in a material below
a critical temperature, together with the expulsion of magnetic fields from
its interior.**

And it was discovered in solid mercury on April 8, 1911, by Heike
Kamerlingh Onnes, studying the resistance of mercury at cryogenic
temperatures using the recently produced liquid helium. And at 4.2 K he
observed that the resistance abruptly disappeared. And in
the same experiment he also observed the superfluid transition of helium
at 2.2 K, without recognizing its significance.

And in subsequent decades it was observed in several other materials: tin
and lead at 3.8 K and 7 K in 1913, and niobium nitride at 16 K in 1941.

## The Meissner effect and the critical temperature

And formulating a theory of superconductivity was one of the hardest
problems in physics during the 20th century. And the breakthrough came
from an experiment by Meissner and Ochsenfeld in 1933, who discovered that
superconductors exponentially expelled all internal magnetic fields as
they crossed the superconducting threshold, and this has come to be known
as the Meissner effect.

And this is the crucial distinction. And a perfect conductor with zero
resistance would let an existing magnetic field inside it stay there, while
a superconductor expels it. And so superconductivity is a distinct
thermodynamic state, not merely a perfect conductor.

And a superconductor is generally considered high-temperature if it
reaches a superconducting state above 30 K, as in the initial discovery by
Georg Bednorz and K. Alex Müller. And it may also reference materials that
transition when cooled using liquid nitrogen, at only $T_c > 77$ K. And
that 77 K matters commercially, because liquid nitrogen boils at 77 K and
is far cheaper and easier to handle than liquid helium.

## What it is used for

And superconducting magnets are some of the most powerful electromagnets
known. And they are used in MRI and NMR machines, in mass spectrometers, in
accelerator magnets and in the plasma confining magnets of some
tokamaks. And they can also be used for magnetic separation, where weakly
magnetic particles are extracted from a background of less or non-magnetic
particles, and in large wind turbines, with an industrial grade 3.6
megawatt superconducting windmill generator tested successfully in
Denmark.

And in the 1950s and 1960s superconductors were used to build experimental
digital computers using cryotron switches, and more recently to make
rapid single flux quantum circuits and radio-frequency filters for mobile
phone base stations.

## Your turn

**What does a negative Hall coefficient tell you?** That the charge
carriers are electrons, since $R_H = 1/(nq)$ is negative for negative
charge.

**Why does the Hall voltage depend on the thickness of the sample?**
Because $V_H = R_H I B/t$, and the current density $j_x = I/(wt)$ falls as
the sample gets thicker while the Hall field stays the same for a given
carrier density.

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
charge carriers in a material. And superconductivity is the extreme case,
where the resistance vanishes and the Meissner effect expels magnetic
fields entirely. And the practical threshold is the 77 K of liquid
nitrogen, which makes superconducting magnets and SQUID sensors
engineering rather than physics.