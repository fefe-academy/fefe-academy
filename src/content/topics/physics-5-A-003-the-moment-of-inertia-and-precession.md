---
title: "The Moment of Inertia and Precession"
level: 5
subject: physics
unit: "A"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Why a hoop is harder to spin than a disk of the same mass, and why a spinning wheel walks its axis around instead of falling over."
---
Why is mass not enough to describe rotation, and what number captures the difference? Mass alone cannot describe rotating objects: a solid cylinder and a hoop of the same mass and the same radius behave very differently when you try to spin them, and the number that captures the difference is called the moment of inertia.

The gyroscope, built on the same mathematics, does something that looks
impossible: it refuses to fall over, and instead walks its axis around in a
slow circle.

## Why is mass not enough for rotation?

Imagine a rigid body as a set of point masses $m_i$, each at a
perpendicular distance $r_i$ from the axis about which it turns. Each
one moves with speed $\omega r_i$, so the kinetic energy of the whole
assembly is

$$
E_k = \sum_i \frac{1}{2}m_i(\omega r_i)^2 = \frac{1}{2}\omega^2 \sum_i m_i r_i^2
$$

The sum on the right is a property of the body and the axis, and it is
called the moment of inertia:

$$
I = \sum_i m_i r_i^2
$$

For a continuous body the sum becomes an integral, $I = \int \rho r^2
dV$. The moment of inertia plays the role for rotation that mass plays
for translation, and it is the second moment of mass, weighted by
distance.

### Which standard shapes have known moments of inertia?

A handful of results covers most practical work. A uniform rod of mass
$M$ and length $L$ pivoted about one end has

$$
I = \frac{1}{3}ML^2
$$

About its center it has

$$
I = \frac{1}{12}ML^2
$$

A solid disk or cylinder of mass $M$ and radius $R$ about its symmetry
axis has

$$
I = \frac{1}{2}MR^2
$$

A solid sphere about a diameter has $I = \frac{2}{5}MR^2$, and a thin
hoop about its axis has $I = MR^2$.

## What does the parallel axis theorem tell us?

The moment of inertia depends on where you put the axis, and there is a
rule for shifting it sideways. If you move it to a parallel axis a
distance $d$ from the center of mass, then

$$
I = I_{\text{cm}} + Md^2
$$

Moving the axis adds $d^2$ to every particle's distance squared, plus a
term that is positive on one side of the center of mass and negative on
the other, and those extra terms cancel over the whole body. The theorem
lets you add up the moment of inertia of something built from several
parts, such as a wheel with heavy spokes or a skater with outstretched
arms.

### How do you calculate a rod's moment of inertia?

A uniform rod of mass 2.0 kg and length 1.20 m is pivoted about one
end. Its moment of inertia about the pivot is

$$
I = \frac{1}{3}ML^2 = \frac{1}{3} \times 2.0 \times (1.20)^2 = 0.96 \text{ kg·m}^2
$$

About its center it would be

$$
I_{\text{cm}} = \frac{1}{12} \times 2.0 \times (1.20)^2 = 0.24 \text{ kg·m}^2
$$

The parallel axis theorem gives the same answer for the pivot:
$0.24 + 2.0 \times (0.60)^2 = 0.24 + 0.72 = 0.96$ kg·m².

## How is angular momentum defined for rotation?

The angular momentum of a rigid body rotating about a fixed axis is

$$
L = I\omega
$$

It obeys a version of Newton's second law,

$$
\tau = I\alpha = \frac{dL}{dt}
$$

With no external torque, $L$ is conserved, and because $L = I\omega$,
shrinking $I$ speeds the rotation up. That is exactly what a skater
does, and what a diver does tucking in mid-flight.

For a body that is not symmetric about its axis of rotation, the angular
momentum and the angular velocity point in different directions, and
that mismatch makes a body wobble even when nothing is pushing on it.

## What are gyroscopes, and what does precession mean?

A gyroscope is a wheel on an axis that is free to turn, and when you
spin the wheel it holds its direction stubbornly, whatever you do to the
frame around it. That rigidity in space is why gyroscopes are used in
aircraft heading indicators and in the gyrocompass, which detects the
Earth's rotation and seeks true north rather than magnetic north.

Now rest one end of the gyroscope's axle on a pivot and let gravity pull
the wheel down. You might expect it to topple. Instead, its axis swings
sideways around the pivot. That motion is called precession, and it
happens because the torque from gravity changes the direction of the
angular momentum rather than its size.

The precession rate for a fast-spinning gyroscope is

$$
\Omega = \frac{\tau}{I\omega}
$$

The striking thing about this formula is that a faster spin gives a
slower precession. Spin the gyroscope harder and its axis wanders more
slowly.

### How do you find a gyroscope's precession rate?

A gyroscope wheel has a moment of inertia of 0.010 kg·m² about its spin
axis and is spinning at 300 rad/s, and a torque of 0.060 N·m acts on it.

*Step one, find the question:* the time for one circuit of the axis.

*Step two, the givens:* the wheel's moment of inertia, spin and torque, as
stated above.

*Step three, the equation:* $L = I\omega$, then $\Omega = \tau/L$, then
$T = 2\pi/\Omega$.

*Step four, the arithmetic:* its angular momentum is

$$
L = I\omega = 0.010 \times 300 = 3.0 \text{ kg·m}^2/\text{s}
$$

The precession rate is

$$
\Omega = \frac{\tau}{L} = \frac{0.060}{3.0} = 0.020 \text{ rad/s}
$$

The time for one full circuit of the axis is

$$
T = \frac{2\pi}{\Omega} = \frac{6.283}{0.020} = 314 \text{ s} \approx 5.2 \text{ min}
$$

*Step five, the check:* spin the same wheel twice as fast and the angular
momentum doubles, so the same torque precesses it at half the rate, and one
circuit takes 628 s, about 10.5 minutes.

There is a second kind of precession, which needs no external torque at
all. When a body is not spinning exactly about its axis of symmetry, the
angular momentum stays fixed in space while the body's axis wobbles
around it. The Earth does this very slightly: the Chandler wobble moves
its poles by a few meters about every 433 days. The precession of the
equinoxes is much larger, and it is the first kind. The Sun and the Moon
pull on the bulge around the Earth's equator, and that torque swings the
Earth's axis around once in about 25,800 years.

A top that is not spinning fast enough will nutate as well as precess,
meaning the axis nods up and down as it circles.

## Why do skaters spin faster with arms in?

Conservation is easier to use with both states on one line.

$$
I_1\omega_1 = I_2\omega_2
$$

The subscripts 1 and 2 mark the moment of inertia and the spin rate
before and after the change. The equation says nothing about how long
the change takes, and it only holds while no external torque acts.

## Why does a gyroscope's axis move in a circle?

The torque from gravity acts at right angles to the angular momentum,
because the weight pulls down at a point displaced along the axis. A
torque at right angles to $L$ turns $L$ without changing its size, so the
axis sweeps around rather than dropping, and a wheel that is not spinning
simply falls.

## Your turn

**A solid disk and a hoop have the same mass and radius. Which spins up
faster under the same torque?** The disk, because its moment of inertia is
$\frac{1}{2}MR^2$ against $MR^2$ for the hoop.

**Why can a figure skater spin faster with her arms in?** Angular
momentum is conserved, so reducing $I$ forces $\omega$ to rise.

**A 2.0 kg rod has a moment of inertia of 0.24 kg·m² about its center.
What is it about an end, 0.60 m away?**
$I_{\text{cm}} + Md^2 = 0.24 + 2.0 \times 0.60^2 = 0.96$ kg·m².

**A gyroscope precesses at 0.020 rad/s. How long does one circuit of
the axis take?** $2\pi/0.020 = 314$ s, about 5.2 minutes.

**What is torque-free precession?** Precession with no external torque,
where the angular momentum stays fixed while the body's axis wobbles
around it.

## What to take away

Rotating systems are described by the moment of inertia rather than by
mass alone, and the parallel axis theorem $I = I_{\text{cm}} + Md^2$ tells you
what happens when the axis moves. Angular momentum $L = I\omega$ is
conserved without external torque, which is why a skater speeds up when
she pulls her arms in. A spinning wheel under a sideways torque
precesses at a rate $\Omega = \tau/(I\omega)$, which is why a gyroscope
walks its axis around instead of falling over.
