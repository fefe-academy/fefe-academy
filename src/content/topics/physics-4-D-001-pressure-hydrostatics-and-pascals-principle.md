---
title: "Pressure, Hydrostatics and Pascal's Principle"
level: 4
subject: physics
unit: "D"
order: 1
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Pressure is not a property of a material. It is what the surrounding material does to a surface, and it grows by ρg for every meter you go down."
---
What is pressure, and how does it act in a fluid at rest? Pressure is force per unit area, and in a fluid at rest it increases with depth. Stand 2 m down in a swimming pool and feel pressure on your ears; fill a bucket under a tap, cover it with a board, and watch the water stay as the tap runs.

Those are the same phenomenon. The reason water can stay in a
bucked that is open at the top is that the atmosphere is pressing down
on it with a force far larger than its weight.

## What is pressure?

**Pressure is the force acting on a unit area, measured in pascals,
where one pascal is one newton per square meter.**


$$
P = \frac{F}{A}
$$


The crucial point about pressure is that it is not a property of the
material. Steel is not "under more pressure" than wood as a material.
Pressure is something the surrounding material does to a surface, and
the same steel experiences wildly different pressures in different
places.

Pressure acts in every direction at once, not just along the
direction of the force. **A pressure acting on a closed surface
produces a net force of zero**, because the pushes from all sides
cancel. That is why a submerged object is not crushed by the
water pressing in on it: the pressure increases with depth, but it
increases on all sides at once.

**The other key property is that pressure in a fluid at rest
increases with depth, at a rate set by the density:**


$$
\frac{\Delta P}{\Delta h} = \rho g
$$


That is the whole hydrostatics. Integrating it from the
surface gives the gauge pressure at depth $h$:


$$
P_{gauge} = \rho g h
$$


The absolute pressure adds the atmospheric pressure on top:


$$
P_{absolute} = P_{atm} + \rho g h
$$


**A worked example.** The average density of seawater is about
1025 kg/m³, and the pressure at the bottom of the Mariana Trench, at a
depth of about 10,900 m, is:


$$
P = 101325 + 1025 \times 9.81 \times 10900 = 110 \text{ MPa}
$$


That is about 1,083 atmospheres, or more than five times the peak
pressure inside a diesel engine's cylinder at full load, and it explains
why the submarine hulls that go there are designed as spheres, because a
sphere has no corners to concentrate the stress.

## What is Pascal's principle?

**Pascal's law, also called the principle of transmission of
fluid-pressure, states that a pressure change applied at any point of a
confined incompressible fluid is transmitted undiminished throughout
the fluid.**

This is the basis of every hydraulic machine, and it is why a
hydraulic press can lift a car.

**The worked example.** A hydraulic lift has a small piston of
area 2.0 cm² and a large piston of area 400 cm². You push down on
the small piston with a force of 300 N.

**Step one, convert the areas to square meters.**


$$
A_{small} = 2.0 \text{ cm}^2 = 2.0 \times 10^{-4} \text{ m}^2
$$



$$
A_{large} = 400 \text{ cm}^2 = 4.0 \times 10^{-2} \text{ m}^2
$$


**Step two, find the pressure in the fluid.**


$$
P = \frac{F}{A} = \frac{300 \text{ N}}{2.0 \times 10^{-4} \text{ m}^2} = 1.5 \times 10^6 \text{ Pa}
$$


**Step three, find the force on the large piston.**


$$
F_{large} = P \times A_{large} = 1.5 \times 10^6 \text{ Pa} \times 4.0 \times 10^{-2} \text{ m}^2 = 6.0 \times 10^4 \text{ N}
$$


**60,000 N, which is the weight of about 6 tonnes.** The
distance moved by the large piston is 200 times less than the
distance moved by the small one, because the volumes must match. 
that is the trade: force multiplied, distance divided.

This is exactly how a workshop car jack works, and how hydraulic
brakes work, and how the wing flaps of a modern airliner are moved.

**The important qualification to Pascal's law is that it holds for
an incompressible fluid.** Water and oil are very nearly
incompressible, so they transmit pressure almost perfectly. Gases
are compressible, which is why pneumatic systems behave differently and
why you cannot build a working pneumatic press on the same principle.

## Does container shape affect fluid pressure at rest?

Because the pressure in a fluid at rest depends only on depth and
not on the shape of the container, all the containers in the world
communicate at the same depth.

**The classic demonstration is the famous Magdeburg hemispheres.**
Sixteen horses could not pull two hemispheres apart, because the
atmospheric pressure holding them together was about 100,000 N per
square meter of contact area. When the air was pumped out from
inside, they came apart easily. Otto von Guericke performed that
demonstration in 1654, in front of the Holy Roman Emperor, and the
Emperor is supposed to have been unimpressed.

The other thing that follows from the pressure rule is that a
fluid cannot sustain a shear stress. **A fluid at rest cannot hold a
shape.** That single fact is the difference between a liquid and a
solid, and it is why liquids flow and solids do not.

## What trade does a hydraulic machine make?

The force is multiplied because the distance is divided:

$$
A_{small} d_{small} = A_{large} d_{large}
$$

That is just the volume of oil staying the same, and it is why a lift gives nothing for free.

### How do you calculate force in a hydraulic lift?

The same lift, raising the car 0.30 m.

*Step one, find the question:* And the question is how far you push the small piston to raise the car 0.30 m.

*Step two, the givens:* And the small piston is 2.0 cm², the large one is 400 cm², the push is 300 N, and the car rises 0.30 m.

*Step three, the equation:* And $d_{small} = (A_{large}/A_{small}) \times d_{large}$.

*Step four, the arithmetic:* And the area ratio is $400 / 2.0 = 200$, so $d_{small} = 200 \times 0.30 = 60$ m.

*Step five, the check:* And the work in is $300 \times 60 = 18,000$ J and the work out is $60,000 \times 0.30 = 18,000$ J, so the two agree.

## What can the pressure rule not tell you?

$\rho g h$ gives the pressure at a depth and nothing about the container's shape, which is why an eardrum and a hull at the same depth feel the same pressure and very different forces.

The rule assumes the fluid is at rest, so moving water needs another argument.

## Your turn

**What is the pressure 30 m below the surface of the sea?**
$P = 101325 + 1025 \times 9.81 \times 30 = 403,000$ Pa, about 4 atm.

**A hydraulic press has piston areas of 5 cm² and 500 cm². What
force is needed on the small piston to lift 10,000 N on the large
one?** The ratio is 100, so the force is $10,000/100 = 100$ N.

**Why does a diver feel pressure on their ears at depth?** Because
the water pressure outside the eardrum exceeds the air pressure inside
it, and the eardrum has to push against that difference.

**A 5 cm cube of steel, density 7850 kg/m³, sits on the sea floor.
What is the pressure on it from the water above?** The pressure at that
depth is the same everywhere, so it does not matter that the block is
there: at 100 m depth it is $101325 + 1025 \times 9.81 \times 100 =
1.11$ MPa.

**Why does a diving bell work at all?** Because the air inside it is
kept at a pressure higher than the surrounding water, and the bell's
open bottom traps that air against the water.

## What to take away

Pressure is force per unit area, and in a fluid at rest it increases
with depth at a rate of $\rho g$, and the pressure acts equally in all
directions. Pascal's law says that a pressure change applied
anywhere in a confined incompressible fluid is transmitted everywhere
undiminished, which is what makes hydraulic lifts, jacks and brakes
work. The trade they make is always the same: force multiplied,
distance divided.
