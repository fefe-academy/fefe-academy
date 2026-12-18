---
title: "Relativistic Momentum and Energy"
level: 5
subject: physics
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Near the speed of light, mass is a measure of energy and energy is a measure of mass, and the conversion factor is c squared."
---
Newton's second law, $F = ma$, works because the mass of an object does not
change when it moves faster. And that assumption fails completely near the
speed of light. And the fix is not a small correction to the force law: it
changes what momentum is, what energy is, and what mass means.

And the payoff is the most famous equation in physics, $E = mc^2$, which
turns mass into energy and energy into mass with a conversion factor of
$c^2 = 9.0\times10^{16}$ joules per kilogram.

## Momentum has to change

And the problem starts with Newton's second law. And in special relativity
the equations of motion must be invariant under the Lorentz
transformations, and the form $F = ma$ with a constant mass is not.

And it can be made invariant by letting the inertial mass depend on
velocity:

$$
m = \gamma m_0
$$

And $m_0$ is the invariant mass, the mass the object has in its own rest
frame. And the modified momentum is

$$
\mathbf{p} = \gamma m_0 \mathbf{v}
$$

And this obeys Newton's second law in the familiar form:

$$
\mathbf{F} = \frac{d\mathbf{p}}{dt}
$$

And at low velocity $\gamma m_0 v$ is very close to $m_0 v$, the Newtonian
expression, so the old law survives as an approximation.

And the momentum of a photon is the clearest case. And a photon has zero
rest mass, so it has no intrinsic energy, and all of its energy comes from
its momentum:

$$
E = hf, \qquad p = \frac{E}{c} = \frac{hf}{c}
$$

And that is what Compton's experiments from 1922 to 1924 measured directly,
when he scattered X-rays off electrons and found the shift in wavelength
matched a collision in which the photon transferred momentum like a
particle.

## Energy and the invariant mass

And the energy of a particle is

$$
E = \gamma m_0 c^2
$$

And this expression has three parts, and each one means something. And
$\gamma m_0 c^2$ is the total energy. And the part $\gamma m_0 c^2 - m_0c^2$
is the kinetic energy. And the part $m_0 c^2$ is the rest energy, the
energy the object has simply by existing.

And the two energies combine into a single relation that holds for
everything, including photons:

$$
E^2 = p^2c^2 + m_0^2c^4
$$

And this is the invariant form. And it says that the combination
$E^2 - p^2c^2$ is the same for every observer, and equals
$m_0^2c^4$, and $m_0$ is therefore called the invariant mass or rest mass.

And the four-momentum packages this up. And writing the energy component
in units of length by multiplying by $c$:

$$
P^\mu = \left(\frac{E}{c}, p_x, p_y, p_z\right)
$$

And $P^\mu$ transforms exactly like a spacetime coordinate under the
Lorentz transformations, and its Minkowski inner product is the
invariant.

### Worked calculation: a proton at 0.99c

And take a proton, with rest mass $m_0 = 938$ MeV/$c^2$, accelerated to
$0.99c$.

And the Lorentz factor is

$$
\gamma = \frac{1}{\sqrt{1 - 0.99^2}} = \frac{1}{\sqrt{0.0199}} = 7.09
$$

And the total energy is

$$
E = \gamma m_0 c^2 = 7.09 \times 938 = 6650 \text{ MeV}
$$

And the momentum is

$$
p = \gamma m_0 v = 7.09 \times 938 \times 0.99 = 6585 \text{ MeV}/c
$$

And you can check the invariant: $E^2 - p^2c^2 = (6650)^2 - (6585)^2 \times 1
= 44.22\times10^6 - 43.36\times10^6 = 0.86\times10^6$ MeV², and
$m_0^2c^4 = 938^2 = 0.88\times10^6$ MeV². And they agree to within the
rounding of the numbers.

And the kinetic energy alone is $6650 - 938 = 5712$ MeV, which is six
times the rest energy. And a particle accelerator has to supply that much
energy every time it fires one.

## What $E = mc^2$ actually says

And the formula usually gets stated as if mass is a substance that can be
converted into energy, like a lump of coal. And that is misleading. And the
precise statement is this: **mass is a measure of the total energy
contained in a system, measured in the frame where that system is at
rest.**

And the consequences are enormous and quiet. And the rest energy of a
single kilogram is

$$
E = mc^2 = 1 \times (2.998\times10^8)^2 = 8.99\times10^{16} \text{ J}
$$

And that is the energy released by a large bomb. And a 21.5 kiloton nuclear
weapon, which releases about $9\times10^{13}$ joules, converts about one
gram of its mass into energy. And if it were detonated inside an ideal
sealed box of infinite strength, the box and its contents would still weigh
exactly the same, because the heat and radiation would still be inside. And
only if you let the radiation escape through a window would the box
eventually weigh a gram less.

And the everyday version of the same fact is chemical. And a water molecule
weighs slightly less than two free hydrogen atoms and an oxygen atom, and
the difference is the energy released when the molecule formed, divided by
$c^2$. And a stick of dynamite weighs slightly more than its fragments
after the explosion.

## Mass is not conserved

And this is the consequence that unsettles people. And classical physics
conserves mass. And relativity does not, in the sense that the mass of a
system changes when energy leaves it.

And what is conserved is the total energy, and the total momentum. And
modern physics has discarded the phrase "conservation of mass" entirely,
reserving mass for rest mass. And in a closed box the total mass is
constant, because the energy cannot get out.

And the mass of an object is not the sum of the masses of its parts.
And the rest mass of a composite object is the total energy of all the
parts as observed from the center-of-momentum frame, including kinetic
energy and potential energy. And the masses add up only if the constituents
are at rest in that frame and neither attract nor repel.

## Four-vectors and the conservation laws

And the cleanest statement of all uses the four-momentum. And in any
reaction, the total four-momentum is conserved:

$$
P^\mu_{before} = P^\mu_{after}
$$

And that single equation gives you the conservation of energy (the time
component) and the conservation of momentum (the three space components)
at once. And it is exactly Lorentz invariant, which the separate Newtonian
statements are not.

And for a particle in a field, the momentum density of the field itself has
to be included, and then the total is still conserved. And in
electromagnetics this is the Poynting vector, the energy flux of the field.

## Your turn

**How much rest energy does an electron carry, and how does that compare with a proton's?** $m_0c^2 = 0.511$ MeV for the electron, and $938$ MeV for a proton, which is 1,836 times as much. And the ratio is just the ratio of the masses, because the same $c^2$ multiplies both.

**An electron is accelerated to 0.8c. What is its gamma factor?** $\gamma = 1/\sqrt{1-0.64} = 1/0.6 = 1.667$.

**How much more energy does a proton at 0.99c have than at rest?** Its total energy is 7.09 times the rest energy, so the kinetic energy is 6.09 times the rest energy.

**Why does a sealed box keep the same mass after a nuclear explosion?** Because the energy cannot escape, and the total energy inside is unchanged, and the mass is just the total energy over $c^2$.

**What is the rest energy of 1 kg of matter in megajoules?** $8.99\times 10^{16}$ J, which is $8.99\times10^{10}$ MJ.

## What to take away

Relativistic momentum is $p = \gamma m_0 v$ and relativistic energy is
$E = \gamma m_0 c^2$, and both follow from making the equations of motion
Lorentz invariant. The invariant relation $E^2 = p^2c^2 + m_0^2c^4$ is
the one that holds for every observer and every particle, photons included.
And mass is not a substance that gets burned: it is the total energy of a
system divided by $c^2$, which is why a nuclear reaction can release
energy while losing mass, and why mass conservation is the wrong way to
state the law.