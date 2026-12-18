---
title: "Bernoulli's Equation and the Kinetic Theory of Gases"
level: 4
subject: physics
unit: "D"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Water speeds up in a narrow pipe and the pressure there drops. That one fact explains the carburetor, the wing, the curveball and the speed of sound."
---
Water flows downhill. And yet, if you push water through a narrow
pipe, it speeds up, and the pressure where it speeds up goes down. And
if you hold a spoon over a fast stream of water, the water bends
around it.

And a jet of water from a hose rises up into the air, and a curveball
does something stranger still.

## The continuity equation

And the first piece of the puzzle is about how much water goes past a
point per second.

**The continuity equation states that for an incompressible fluid in
steady flow, the volume flow rate is constant along a pipe, so
$A_1 v_1 = A_2 v_2$.**

And it is simply a statement of conservation of mass applied to the
fluid. And it means that wherever the pipe narrows, the water must
speed up to get through. And that is the whole reason the next law
matters, because faster flow comes with lower pressure.

## Bernoulli's principle

**Bernoulli's principle states that for a steady flow of an
incompressible, non-viscous fluid along a streamline, the sum of the
pressure, the kinetic energy per unit volume and the potential energy
per unit volume is constant.**

Written out:


$$
P + \frac{1}{2}\rho v^2 + \rho g h = \text{constant}
$$


**And a worked example.** And this one is worth doing properly because
it shows all three terms at once. And consider water flowing through a
horizontal pipe which narrows from a cross-section of 0.010 m² to
0.0025 m², and let the pressure in the wide section be 101,325 Pa with
the water moving at 1.0 m/s.

**Step one, find the speed in the narrow section, using continuity.**


$$
A_1 v_1 = A_2 v_2
$$



$$
0.010 \times 1.0 = 0.0025 \times v_2
$$



$$
v_2 = 4.0 \text{ m/s}
$$


**Step two, apply Bernoulli.** The pipe is horizontal, so $h$ is the
same at both ends and the potential term cancels:


$$
P_1 + \frac{1}{2}\rho v_1^2 = P_2 + \frac{1}{2}\rho v_2^2
$$


**Step three, solve for the pressure in the narrow section.**


$$
P_2 = P_1 + \frac{1}{2}\rho(v_1^2 - v_2^2)
$$



$$
P_2 = 101325 + \frac{1}{2} \times 1000 \times (1.0^2 - 4.0^2)
$$



$$
P_2 = 101325 + 500 \times (1 - 16) = 101325 - 7500 = 93825 \text{ Pa}
$$


**And the pressure has dropped by 7500 Pa, which is about 7.5 kPa.**
And a drop of 7.5 kPa in pressure is enough to lift water 0.76 m
up a tube, because $h = \Delta P / (\rho g) = 7500 / (1000 \times 9.81)
= 0.76$ m.

**And that is exactly how a Venturi meter measures the flow rate in a
pipe**, and how a carburetor works, and how an atomizer sprays.

## Where Bernoulli shows up

And the three applications are worth separating, because they look
quite different and are the same physics.

**The first is the Venturi effect**, and we have just calculated it.
Where the pipe narrows, the flow speeds up and the pressure falls. And
a Venturi meter exploits that to measure the volume flow rate in a
pipe, and the same principle lets a carburetor draw fuel into the
airstream.

**The second is the airplane wing.** And the standard explanation is
that the air over the top of a wing must travel further and therefore
faster, so the pressure above the wing is lower, and the wing is
lifted. And that explanation is incomplete, because it compares the
airflow over the wing with the airflow beside it, which is not what
Bernoulli's equation says. The correct comparison is between the air
above and the air below, along the same streamline, and the real story
involves the wing's angle of attack and the downwash it produces. What
is not in doubt is the outcome, which is that a wing produces lift,
and that lift is a pressure difference.

**The third is the curveball.** And this one is about spin rather than
about the shape of a pipe. And the boundary layer of air dragged
around by the spinning ball is dragged in the direction of the spin, so
that on one side of the ball the air is moving faster than on the
other. And the faster side has the lower pressure, and the ball
accelerates toward that lower pressure. And that is the Magnus effect,
and it is the same effect that makes a spinning cylinder curve.

And the same effect explains why a submarine's propeller makes it move
faster than the hull alone would.

## The kinetic theory of gases

And the last topic here is the microscopic explanation of the same
things, because a gas is a swarm of moving particles and everything
about its behavior comes from that.

**And the central result of the kinetic theory is that the pressure of
a gas is explained by the collisions of its particles with the walls of
their container.** And that leads to the equation that connects the
microscopic and the macroscopic:


$$
P = \frac{1}{3}\frac{N}{V} m \overline{u^2}
$$


And with equipartition giving $\frac{1}{2}m\overline{u^2} = \frac{3}{2}kT$, the mean square speed is fixed by the temperature alone:


$$
\overline{u^2} = \frac{3kT}{m}
$$


And that is a remarkably strong statement. **It means that the average
kinetic energy of a gas particle depends only on the temperature, and
not on what the particle is.** And that is why helium atoms at room
temperature move about four times faster than nitrogen molecules do:
they have a quarter of the mass, and the same average kinetic energy.

**And here is a worked example.** And the root-mean-square speed of
the molecules in a gas is:


$$
v_{rms} = \sqrt{\overline{u^2}} = \sqrt{\frac{3kT}{m}}
$$


And for nitrogen, $m = 28.0$ u $= 4.65 \times 10^{-26}$ kg, at a
temperature of 300 K:


$$
v_{rms} = \sqrt{\frac{3 \times 1.380649 \times 10^{-23} \times 300}{4.65 \times 10^{-26}}} = \sqrt{2.67 \times 10^5} = 517 \text{ m/s}
$$


**And that is the speed of sound in nitrogen, to within a factor of
about $\sqrt{\gamma}$**, because the speed of sound in a gas is
$\sqrt{\gamma kT/m}$ where $\gamma$ is the ratio of specific heats,
which is 1.4 for a diatomic gas like nitrogen.

And that is the connection between the two halves of this lesson.
**The speed of sound in a gas is set by how fast its molecules are
moving, and the momentum of those molecules is what the walls feel as
pressure.**

## Your turn

**A pipe of area 0.02 m² narrows to 0.005 m². If the water flows
at 2.0 m/s in the wide section, how fast is it in the narrow one?**
By continuity, $v_2 = v_1 A_1/A_2 = 2.0 \times 4 = 8.0$ m/s.

**Water flows at 3.0 m/s through a horizontal pipe where the pressure
is 150,000 Pa. What is the pressure where the water is moving at
5.0 m/s?** $P_2 = 150000 + 500 \times (9 - 25) = 150000 - 8000 =
142,000$ Pa.

**Why does the pressure drop as the pipe narrows?** Because the
water has to speed up to get through, and the kinetic energy it gains
comes out of the pressure energy.

**Helium atoms and nitrogen molecules are at the same temperature.
Which moves faster?** The helium, by about a factor of $\sqrt{28/4} =
2.6$, because at the same temperature they have the same average
kinetic energy, and the helium atoms are far lighter.

**A cricket ball thrown with a spin curves in the direction of the
spin. Why?** The spinning ball drags a boundary layer of air around
with it, making the airflow faster on one side, and the lower pressure
on that side accelerates the ball toward it. That is the Magnus
effect.

## What to take away

For steady flow of an incompressible fluid, the volume flow rate is
constant, so a narrowing pipe means a faster flow, and Bernoulli's
equation says that a faster flow means a lower pressure. And that one
relationship explains the Venturi meter, the carburetor, the wing and
the curveball. And at the microscopic level the same conservation of
momentum shows up as the kinetic theory of gases, where pressure is
the momentum of colliding particles and temperature is their average
kinetic energy.
