---
title: "Relativistic Momentum and Energy"
level: 5
subject: physics
unit: "D"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Mass is a measure of energy and energy is a measure of mass, and the conversion factor is the speed of light squared."
---
Why does Newton's second law fail near the speed of light? In the form
$F = ma$ it takes momentum to be mass times velocity, and near the speed
of light that is no longer true. Fixing it changes what momentum is,
what energy is, and what mass means.

The payoff is the most famous equation in physics, $E = mc^2$, which
says how much energy a mass is worth, with a conversion factor of
$c^2 = 9.0\times10^{16}$ joules per kilogram.

## Why does momentum have to change?

The problem starts in collisions. If momentum were simply $m\mathbf{v}$,
two observers moving past each other would not agree on whether it was
conserved, and the form $F = ma$ would not survive a Lorentz
transformation.

The cure is the Lorentz factor:

$$
\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}
$$

With $m_0$ the mass the object has in its own rest frame, called the
invariant mass, the momentum is

$$
\mathbf{p} = \gamma m_0 \mathbf{v}
$$

With that definition, Newton's second law keeps a familiar form:

$$
\mathbf{F} = \frac{d\mathbf{p}}{dt}
$$

At low velocity $\gamma m_0 v$ is very close to $m_0 v$, the Newtonian
expression, so the old law survives as an approximation. Older books
fold the $\gamma$ into the mass and say that mass grows with speed.
Physicists today keep a single mass, $m_0$, and let the momentum and the
energy do the growing.

The momentum of a photon is the clearest case. A photon has zero rest
mass, so it has no rest energy, and all of its energy comes from its
momentum:

$$
E = hf, \qquad p = \frac{E}{c} = \frac{hf}{c}
$$

That is what Compton's experiments from 1922 to 1924 measured directly,
when he scattered X-rays off electrons and found the shift in wavelength
matched a collision in which the photon transferred momentum like a
particle.

## What are energy and the invariant mass?

The energy of a particle is

$$
E = \gamma m_0 c^2
$$

This expression has three parts, and each one means something. 
$\gamma m_0 c^2$ is the total energy. The part $\gamma m_0 c^2 - m_0c^2$
is the kinetic energy. The part $m_0 c^2$ is the rest energy, the
energy the object has simply by existing.

Energy and momentum combine into a single relation that holds for
everything, including photons:

$$
E^2 = p^2c^2 + m_0^2c^4
$$

This is the invariant form. It says that the combination
$E^2 - p^2c^2$ is the same for every observer and equals
$m_0^2c^4$. That is why $m_0$ is called the invariant mass or rest mass.

The four-momentum packages this up. Dividing the energy by $c$ gives it
the units of momentum, so the four numbers can sit side by side:

$$
P^\mu = \left(\frac{E}{c}, p_x, p_y, p_z\right)
$$

$P^\mu$ transforms exactly like a spacetime coordinate under the Lorentz
transformations. The square of its length in spacetime, $E^2/c^2 - p^2$,
is the invariant, and it equals $m_0^2c^2$.

### How do you calculate a proton at 0.99c?

Take a proton, with rest mass $m_0 = 938$ MeV/$c^2$, accelerated to
$0.99c$.

The Lorentz factor is

$$
\gamma = \frac{1}{\sqrt{1 - 0.99^2}} = \frac{1}{\sqrt{0.0199}} = 7.09
$$

The total energy is

$$
E = \gamma m_0 c^2 = 7.09 \times 938 = 6650 \text{ MeV}
$$

The momentum is

$$
p = \gamma m_0 v = 7.09 \times 938 \times 0.99 = 6584 \text{ MeV}/c
$$

You can check the invariant:
$E^2 - p^2c^2 = (6650)^2 - (6584)^2 = 44.22\times10^6 - 43.35\times10^6 = 0.87\times10^6$
MeV², and $m_0^2c^4 = 938^2 = 0.88\times10^6$ MeV². They agree to within
the rounding of the numbers.

The kinetic energy alone is $6650 - 938 = 5712$ MeV, which is six times
the rest energy. A particle accelerator has to supply that much energy
to every proton it brings to that speed.

## What does $E = mc^2$ actually say?

The formula usually gets stated as if mass is a substance that can be
converted into energy, like a lump of coal. That is misleading. The
precise statement is this: **mass is a measure of the total energy
contained in a system, measured in the frame where that system is at
rest.**

The consequences are enormous and quiet. The rest energy of a
single kilogram is

$$
E = mc^2 = 1 \times (2.998\times10^8)^2 = 8.99\times10^{16} \text{ J}
$$

A large nuclear reactor gives a feel for how much that is. In a year at
full power it loses about one kilogram of mass, out of the many metric
tons of fuel in its core, and all of its electricity and all of its waste
heat come from that kilogram. Imagine sealing the reactor inside a
perfect box that lets nothing out, not even heat. At the end of the year
the box would weigh exactly the same, because the energy would still be
inside. Only when the heat gets out does the mass go with it.

The everyday version of the same fact is chemical. A water molecule
weighs slightly less than two free hydrogen atoms and an oxygen atom,
and the difference is the energy released when the molecule formed,
divided by $c^2$. A log and the oxygen it burns weigh very slightly more
than the smoke, gas and ash that are left once everything has cooled.

## Is mass still conserved?

This is the consequence that unsettles people. Classical physics says
that the masses of the parts always add up to the same total. In
relativity they do not have to. When particles react, the sum of their
rest masses can change, and when energy leaves a system, the mass of the
system falls.

For an isolated system, the total energy, the total momentum and the
mass of the system as a whole all stay the same. In chemistry, the
energy that leaves carries away less than one part in a billion of the
mass, far too little for a balance to notice, which is why conservation
of mass still works there.

The mass of an object is not the sum of the masses of its parts. The
rest mass of a composite object is the total energy of all the parts
divided by $c^2$, as observed from the center-of-momentum frame,
including kinetic energy and potential energy. The masses add up only if
the constituents are at rest in that frame and neither attract nor
repel.

## What are four-vectors and the conservation laws?

The cleanest statement of all uses the four-momentum. In any
reaction, the total four-momentum is conserved:

$$
P^\mu_{\text{before}} = P^\mu_{\text{after}}
$$

That single equation gives you the conservation of energy (the time
component) and the conservation of momentum (the three space components)
at once. It has the same form for every observer, which the separate
Newtonian statements do not.

For a particle in a field, the momentum of the field itself has to be
included, and then the total is still conserved. In electromagnetism the
momentum density of the field is the Poynting vector, the energy flux of
the field, divided by $c^2$.

## Your turn

**How much rest energy does an electron carry, and how does that compare with a proton's?** $m_0c^2 = 0.511$ MeV for the electron, and $938$ MeV for a proton, which is 1,836 times as much. The ratio is just the ratio of the masses, because the same $c^2$ multiplies both.

**An electron is accelerated to 0.8c. What is its gamma factor?** $\gamma = 1/\sqrt{1-0.64} = 1/0.6 = 1.667$.

**How much more energy does a proton at 0.99c have than at rest?** Its total energy is 7.09 times the rest energy, so the kinetic energy is 6.09 times the rest energy.

**Nuclear fuel reacts inside a perfect box that lets nothing out, not
even heat. Why does the box keep the same mass?** Because the energy
cannot escape. The total energy inside is unchanged, and the mass is
just that total energy over $c^2$.

**What is the rest energy of 1 kg of matter in megajoules?** $8.99\times 10^{16}$ J, which is $8.99\times10^{10}$ MJ.

## What to take away

Relativistic momentum is $p = \gamma m_0 v$ and relativistic energy is
$E = \gamma m_0 c^2$, and both follow from making the equations of
motion Lorentz invariant. The invariant relation
$E^2 = p^2c^2 + m_0^2c^4$ is the one that holds for every observer and
every particle, photons included. The mass of a system is its total
energy at rest divided by $c^2$, which is why a nuclear reaction that
gives off energy leaves less mass behind, and why the masses of the
parts do not have to add up to the mass of the whole.
