---
title: "Archimedes' Principle, Buoyancy and Surface Tension"
level: 4
subject: physics
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The upward force on a submerged body equals the weight of the water pushed aside. It is not magic; it is an imbalance of pressures."
---
Every ship ever built floats because of a force that pushes up on it
from below. And the reason that force is exactly predictable, and
exactly equal to the weight of the water pushed aside, was worked out
more than two thousand years ago by a man who was, according to the
story, taking a bath.

## The principle

**Archimedes' principle states that the upward buoyant force exerted on
a body immersed in a fluid, whether fully or partially, is equal to
the weight of the fluid that the body displaces.**


$$
F_b = \rho_{fluid} \, V_{displaced} \, g
$$


And the equivalent statement, which is the one you actually measure in
a laboratory, is that the body appears to lose exactly that much
weight when it is submerged. And that is called the upthrust.

And the consequence is immediate and useful. **The body floats if the
buoyant force is greater than its weight, sinks if it is less, and
stays where it is, neutrally buoyant, if they are equal.**

And that comparison is really a comparison of densities. And since the
weights both scale with $g$, the $g$ cancels:


$$
\text{It floats if} \quad \rho_{body} < \rho_{fluid}
$$


## Deriving the principle

And the derivation is the part that makes this satisfying, because it
does not need any new physics at all.

**And the derivation starts with hydrostatics.** Take a submerged body
and imagine replacing it with a block of fluid of exactly the same
shape and size, occupying exactly the same position.

That block of fluid is in equilibrium, so the forces on it balance.
Its own weight is balanced by the pressure forces from the fluid
around it: the pressure pushes down on its top face, up on its bottom
face, and in every other direction on its sides.

And the upward push on the bottom face is bigger than the downward push
on the top face, because the bottom face is deeper and the pressure
there is higher. And the excess is exactly what balances the weight of
the block.

And now swap the fluid block for the real body. **The pressure forces
on the body are exactly the same, because they depend only on the
shape and the depth.** And so the net upward force on the body must be
exactly equal to the weight of the fluid block, which is the weight of
the displaced fluid.

**And that is the whole derivation.** The buoyant force is nothing
mysterious. It is the imbalance of the pressure forces that the
surrounding fluid exerts, and that imbalance is precisely the weight of
the fluid that was in the way.

## A worked example: the floating block

And now some numbers. A wooden block of dimensions 0.20 m by 0.10 m
by 0.05 m floats in water. And the density of the wood is 600 kg/m³ and
the density of water is 1000 kg/m³.

**Step one, the volume of the block.**


$$
V = 0.20 \times 0.10 \times 0.05 = 1.0 \times 10^{-3} \text{ m}^3
$$


**Step two, the mass of the block.**


$$
m = \rho_{wood} V = 600 \times 1.0 \times 10^{-3} = 0.60 \text{ kg}
$$


**Step three, the weight of the block.**


$$
W = mg = 0.60 \times 9.81 = 5.9 \text{ N}
$$


**Step four, the buoyant force when fully submerged.**


$$
F_b = \rho_{water} V g = 1000 \times 1.0 \times 10^{-3} \times 9.81 = 9.81 \text{ N}
$$


And since 9.81 N is greater than 5.9 N, the block floats. And the
fraction submerged is:


$$
\frac{F_b}{F_{b,full}} = \frac{5.9}{9.81} = 0.60
$$


**And so 60% of the block is below the surface.** And of course that
is just the density ratio, 600 over 1000. And that is the general
result for a floating object:


$$
V_{submerged} = V_{total} \frac{\rho_{body}}{\rho_{fluid}}
$$


## A second worked example: the ship

And now something on a larger scale. A cargo ship of mass
$2.0 \times 10^7$ kg floats in seawater of density 1025 kg/m³.

**Step one, the displaced volume.** The buoyant force must equal the
weight, so $\rho_{seawater} V g = mg$, and $g$ cancels:


$$
V = \frac{2.0 \times 10^7}{1025} = 19512 \text{ m}^3
$$


**And that is about 19,500 cubic meters of seawater pushed aside.** And
it does not matter how the ship is shaped, or how deep it sits, or
what the weather is doing. The ship displaces its own weight in
seawater, and it floats.

And that is why an enormous ship floats so easily. **And it is also
why a submarine is hard to manage.** A submarine has to change its
displaced volume to change its buoyancy, and it does that by taking
water into and out of ballast tanks. And to dive, it takes water in.

## Surface tension

And there is one more force that fluids exert, and it is easy to
overlook because it acts over a surface rather than through a volume.

**Surface tension is the tendency of a liquid surface to minimize its
own area, and it arises because molecules at the surface have fewer
neighbors than molecules inside the liquid.**

And for water, the molecules attract each other through a network of
hydrogen bonds, and that gives water a surface tension of 72.8
millinewtons per meter at 20 °C, which is higher than almost any other
liquid.

And that is why a water strider can stand on the surface of a pond, and
why a razor blade can be floated on water, and why a needle will sit on
the surface of a bowl of water.

**And here is a worked example.** A steel needle of length 5.0 cm
floats on water. And the surface tension force acts along the contact
line on both sides, so the total upward force is twice $\gamma$ times
the contact length:


$$
F = 2 \gamma L = 2 \times 0.0728 \text{ N/m} \times 0.050 \text{ m} = 7.3 \times 10^{-3} \text{ N}
$$


And the weight of a typical needle is around $7.5 \times 10^{-3}$ N, so
it just about balances, and the needle floats. And push it down gently
and it will sink, because the surface film breaks and the energy cost
of making a hole in the surface is what was holding it up.

**And the same argument explains why a water droplet is a sphere.** A
sphere has the smallest surface area for a given volume, so a drop
forms as a sphere, and in free fall a drop is nearly spherical.
And a soap bubble needs twice the surface of a water drop, because it
has two surfaces, an inner and an outer one, and that is why the
pressure inside a soap bubble is $4\gamma/r$ while the pressure inside
a water drop is only $2\gamma/r$.

## Your turn

**An object of density 800 kg/m³ floats in water. What fraction of
its volume is submerged?** $800/1000 = 0.80$, so 80%.

**An object of density 1200 kg/m³ is placed in water. What
happens?** It sinks, because $1200 > 1000$, so the buoyant force is
less than its weight.

**A 2.0 kg object of volume 5.0 × 10⁻⁴ m³ is lowered into water.
What is the buoyant force on it?** $F_b = 1000 \times 5.0 \times 10^{-4}
\times 9.81 = 4.9$ N.

**A ship doubles its cargo. What happens to the depth it sits at?**
It sits deeper, because it must displace more seawater to support the
extra weight.

**Why does a drop of water on a waxed surface stay spherical while
water on clean glass spreads out?** The wax makes the surface tension
at the edge weak enough that the drop is not pulled out flat.

## What to take away

The buoyant force on a submerged body equals the weight of the fluid it
displaces, and the derivation is just the imbalance of pressure forces
between the deeper bottom face and the shallower top face. And because
it equals the weight of displaced fluid, whether a body floats is
decided by a comparison of densities. And at the surface of the liquid
there is an extra force altogether, the surface tension, and that is
why water striders walk on ponds and droplets come out spherical.
