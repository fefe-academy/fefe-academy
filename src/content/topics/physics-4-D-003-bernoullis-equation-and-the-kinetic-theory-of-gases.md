---
title: "Bernoulli's Equation and the Kinetic Theory of Gases"
level: 4
subject: physics
unit: "F"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Water speeds up in a narrow pipe and the pressure there drops. That one fact helps to explain the carburetor, the wing and the curveball."
---
Why does water lose pressure when it speeds up? Push water through a
pipe that gets narrower and it moves faster in the narrow part, and the
pressure in the narrow part goes down. Most people guess the opposite.

The same rule is at work in the spray from a perfume bottle, over the
wing of an airplane and in the path of a curveball.

## What is the continuity equation?

The first piece of the puzzle is about how much water goes past a
point per second.

**The continuity equation states that for an incompressible fluid in
steady flow, the volume flow rate is constant along a pipe, so
$A_1 v_1 = A_2 v_2$.**

It is simply a statement of conservation of mass applied to the
fluid. It means that wherever the pipe narrows, the water must
speed up to get through. That is the whole reason the next law
matters, because faster flow comes with lower pressure.

## What is Bernoulli's principle?

**Bernoulli's principle states that for a steady flow of an
incompressible, non-viscous fluid along a streamline, the sum of the
pressure, the kinetic energy per unit volume and the potential energy
per unit volume is constant.**

Written out:

$$
P + \frac{1}{2}\rho v^2 + \rho g h = \text{constant}
$$

**A worked example.** This one is worth doing properly because
it shows all three terms at once. Consider water flowing through a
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
P_2 = 101{,}325 + \frac{1}{2} \times 1000 \times (1.0^2 - 4.0^2)
$$

$$
P_2 = 101{,}325 + 500 \times (1 - 16) = 101{,}325 - 7500 = 93{,}825 \text{ Pa}
$$

**The pressure has dropped by 7500 Pa, which is about 7.5 kPa.**
A drop of 7.5 kPa in pressure is enough to lift water 0.76 m
up a tube, because $h = \Delta P / (\rho g) = 7500 / (1000 \times 9.81)
= 0.76$ m.

**That is exactly how a Venturi meter measures the flow rate in a
pipe**, how a carburetor works, and how an atomizer sprays.

## Where does Bernoulli's principle show up?

The three applications are worth separating, because they look
quite different and are the same physics.

**The first is the Venturi effect**, and we have just calculated it.
Where the pipe narrows, the flow speeds up and the pressure falls. A
Venturi meter exploits that to measure the volume flow rate in a pipe,
and the same principle lets a carburetor draw fuel into the airstream.

**The second is the airplane wing.** You will often hear that the air
over the top of a wing has further to go, so it has to hurry to meet the
air that went underneath. Nothing makes the two streams meet again, and
in fact the air over the top reaches the back edge first. What really
happens is that the shape of the wing and its angle to the wind turn the
whole flow downward, and the air above the wing moves much faster than
the air below. Apply Bernoulli's equation along each stream, and the
pressure comes out lower above the wing than below it. That pressure
difference is the lift.

**The third is the curveball.** This one is about spin rather than
about the shape of a pipe. The spinning ball drags a thin
layer of air around with it, so that on one side of the ball the air is moving faster than on the other. The faster side has the lower pressure, and the ball
accelerates toward that lower pressure. That is the Magnus effect,
and it is the same effect that makes a spinning cylinder curve.

## What is the kinetic theory of gases?

The last topic here is the microscopic explanation of the same
things, because a gas is a swarm of moving particles and everything
about its behavior comes from that.

**The central result of the kinetic theory is that the pressure of
a gas is explained by the collisions of its particles with the walls of
their container.** That leads to the equation that connects the
microscopic and the macroscopic:

$$
P = \frac{1}{3}\frac{N}{V} m \overline{u^2}
$$

With equipartition giving $\frac{1}{2}m\overline{u^2} = \frac{3}{2}kT$, the mean square speed is fixed by the temperature alone:

$$
\overline{u^2} = \frac{3kT}{m}
$$

That is a remarkably strong statement. **It means that the average
kinetic energy of a gas particle depends only on the temperature, and
not on what the particle is.** That is why helium atoms at room
temperature move about 2.6 times faster than nitrogen molecules do: they
have a seventh of the mass, and the same average kinetic energy.

**Here is a worked example.** The root-mean-square speed of
the molecules in a gas is:

$$
v_{\text{rms}} = \sqrt{\overline{u^2}} = \sqrt{\frac{3kT}{m}}
$$

For nitrogen, $m = 28.0$ u $= 4.65 \times 10^{-26}$ kg, at a
temperature of 300 K:

$$
v_{\text{rms}} = \sqrt{\frac{3 \times 1.380649 \times 10^{-23} \times 300}{4.65 \times 10^{-26}}} = \sqrt{2.67 \times 10^5} = 517 \text{ m/s}
$$

**The speed of sound in nitrogen at that temperature is about 353 m/s,
roughly two thirds of the speed of its molecules.** The speed of sound
in a gas is $\sqrt{\gamma kT/m}$, where $\gamma$ is the ratio of
specific heats, which is 1.4 for a diatomic gas like nitrogen.

That is the connection between the two halves of this lesson.
**The speed of sound in a gas is set by how fast its molecules are
moving, and the momentum of those molecules is what the walls feel as
pressure.**

## Your turn

**A pipe of area 0.02 m² narrows to 0.005 m². If the water flows
at 2.0 m/s in the wide section, how fast is it in the narrow one?**
By continuity, $v_2 = v_1 A_1/A_2 = 2.0 \times 4 = 8.0$ m/s.

**Water flows at 3.0 m/s through a horizontal pipe where the pressure
is 150,000 Pa. What is the pressure where the water is moving at
5.0 m/s?** $P_2 = 150{,}000 + 500 \times (9 - 25) = 150{,}000 - 8000 =
142{,}000$ Pa.

**Why does the pressure drop as the pipe narrows?** Because the
water has to speed up to get through, and the kinetic energy it gains
comes out of the pressure energy.

**Helium atoms and nitrogen molecules are at the same temperature.
Which moves faster?** The helium, by about a factor of $\sqrt{28/4} =
2.6$, because at the same temperature they have the same average
kinetic energy, and the helium atoms are far lighter.

**A baseball thrown with spin curves to one side. Why?** The spinning
ball drags a boundary layer of air around with it, making the airflow
faster on one side, and the lower pressure on that side accelerates the
ball toward it. That is the Magnus effect.

## What to take away

For steady flow of an incompressible fluid, the volume flow rate is
constant, so a narrowing pipe means a faster flow, and Bernoulli's
equation says that a faster flow means a lower pressure. That one
relationship explains the Venturi meter, the carburetor, the wing and
the curveball. At the level of single molecules, the kinetic theory of
gases explains pressure as the push of colliding particles, and
temperature as a measure of their average kinetic energy.
