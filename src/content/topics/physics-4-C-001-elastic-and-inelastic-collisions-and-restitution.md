---
title: "Elastic and Inelastic Collisions: The Coefficient of Restitution"
level: 4
subject: physics
unit: "C"
order: 1
status: "available"
video: null
duration: null
cover: "Momentum always survives a collision. Kinetic energy often does not, and the number that tells you which is which is the coefficient of restitution."
---
Two carts collide on a frictionless track, and afterwards one of them
is moving faster than either was before, and the other is moving
backwards, and together they have less kinetic energy than they
started with.

Nothing has been destroyed. And that apparent contradiction is the
whole subject of this lesson.

## Two kinds of collision

**A collision is elastic if the total kinetic energy before it equals
the total kinetic energy after it, and inelastic if it does not.**

And momentum is conserved in both cases, provided the system is
isolated. And that is what makes collisions such a good laboratory
for conservation laws: you get a "before" and an "after" and one
number has to match.

And the two extremes are worth naming.

**A perfectly elastic collision is one in which the objects rebound with
no loss of kinetic energy but in the opposite directions, and its
coefficient of restitution is exactly 1.**

**And a perfectly inelastic collision is one in which the objects stick
together and move off with a common velocity, and its coefficient of
restitution is exactly 0.**

And in real life almost nothing is at either extreme. A superball
bounces back at nearly the speed it arrived at, so it has a
coefficient of restitution close to 1. A ball of plasticine hitting
the floor does not bounce at all, so it has a coefficient of restitution
close to 0.

## The coefficient of restitution

**Newton's law of restitution states that the relative speed of
separation of two surfaces immediately after a collision is directly
proportional to the relative speed of approach immediately before it,
and the constant of proportionality is called the coefficient of
restitution.**

In symbols, for a one-dimensional collision between objects A and B:


$$
e = \frac{|v_b - v_a|}{|u_a - u_b|}
$$


where $u_a$ and $u_b$ are the velocities before the collision and
$v_a$ and $v_b$ are the velocities after it. And $e$ is a dimensionless
number, and it is a property of the pair of surfaces, not of one
object.

And there is a second way to measure it, which is very useful in the
laboratory. **If an object is dropped from rest onto a horizontal
surface and bounces back to a height $h$, having fallen from a height
$H$, then:**


$$
e = \sqrt{\frac{h}{H}}
$$


And that follows from the same physics: the fall converts height to
speed, the bounce converts speed back to height, and if the bounce is
elastic then $h = H$.

## A worked example: a billiard ball and a block

And now some numbers. A 2.0 kg ball moving at 3.0 m/s hits a 1.0 kg
block at rest on a frictionless table, and the coefficient of
restitution between the two is 0.60. And we want the velocities
afterwards.

**Step one, write down momentum conservation.** Taking the original
direction as positive:


$$
2.0 \times 3.0 + 1.0 \times 0 = 2.0 v_a + 1.0 v_b
$$



$$
6.0 = 2.0 v_a + v_b
$$


**Step two, write down the restitution equation.**


$$
0.60 = \frac{|v_b - v_a|}{|3.0 - 0|} = \frac{|v_b - v_a|}{3.0}
$$


**And that gives $|v_b - v_a| = 1.8$ m/s.** And now there are two
possible signs, and you have to pick the physical one: the ball must
separate from the block, so $v_b$ must be greater than $v_a$.


$$
v_b - v_a = 1.8
$$


**Step three, substitute that into the momentum equation.**


$$
6.0 = 2.0 v_a + (v_a + 1.8)
$$



$$
4.2 = 3.0 v_a
$$



$$
v_a = 1.4 \text{ m/s} \qquad v_b = 3.2 \text{ m/s}
$$


**And both objects are moving in the original direction.** And that is
not what most people expect, but it is right: a 2 kg ball at 3 m/s has
twice the momentum of a 1 kg block at rest, so there is plenty of
momentum to share, and the block, being lighter, ends up moving faster
than the ball did.

**Step four, check the energy.** Before the collision:


$$
K_{before} = \frac{1}{2} \times 2.0 \times 3.0^2 = 9.0 \text{ J}
$$


After the collision:


$$
K_{after} = \frac{1}{2} \times 2.0 \times 1.4^2 + \frac{1}{2} \times 1.0 \times 3.2^2 = 1.96 + 5.12 = 7.08 \text{ J}
$$


**And 1.92 J has gone missing.** And it has not been destroyed. It
has been converted into internal energy: the block and the ball are
warmer, they are deformed, and some of it left as sound. The
coefficient of restitution of 0.60 predicts exactly this, because the
kinetic energy lost in the collision is $(1 - e^2)$ of the kinetic
energy available in the center-of-mass frame.

## The two special cases

And it is worth solving the general problem in the center-of-mass
frame, because then the algebra collapses.

**In the center-of-mass frame the total momentum is zero, and the two
objects must therefore rebound with equal and opposite velocities.**
And if the collision is elastic, they also keep the same speeds, which
means they simply reverse direction there.

And working back to the laboratory frame gives two clean results that
cover most textbook problems.

**For a one-dimensional elastic collision:**


$$
v_a = \frac{m_a - m_b}{m_a + m_b} u_a + \frac{2m_b}{m_a + m_b} u_b
$$



$$
v_b = \frac{2m_a}{m_a + m_b} u_a + \frac{m_b - m_a}{m_a + m_b} u_b
$$


**And for a one-dimensional perfectly inelastic collision**, the two
objects end up with a common velocity, which is found by dividing the
total momentum by the total mass:


$$
v = \frac{m_a u_a + m_b u_b}{m_a + m_b}
$$


And that common velocity is just the velocity of the center of mass,
which is why the center of mass is the natural place to do any
collision calculation.

## Your turn

**A: a rubber ball is dropped from 2.0 m and bounces back to 0.50 m.
What is its coefficient of restitution?** $e = \sqrt{0.50/2.0} = 0.50$.

**A: in a perfectly elastic collision between two equal masses, one
moving at 3 m/s and one at rest, what happens?** The moving one stops
dead and the stationary one takes off at 3 m/s. The velocity is simply
exchanged.

**A: a 3 kg trolley at 4 m/s hits a 1 kg trolley at rest and they stick
together. What is their common speed?** $v = (3 \times 4 + 1 \times
0)/(3 + 1) = 3$ m/s.

**A: why is the coefficient of restitution a property of the pair of
surfaces rather than of one object?** Because what is being measured is
how much energy survives a particular collision, and that depends on
both materials together.

**A: a ball dropped from 3.0 m rebounds to 1.2 m. What fraction of the
impact energy was kept?** The rebound height ratio is $1.2/3.0 = 0.40$,
so $e = \sqrt{0.40} = 0.63$, and the kinetic energy kept is
$e^2 = 0.40$, that is 40%.

## What to take away

Momentum is conserved in every isolated collision, but kinetic energy
is conserved only in the elastic ones, and the coefficient of
restitution is the number that says which kind you have. And the
missing kinetic energy in an inelastic collision is not missing at all:
it is heat, sound and deformation, and the energy simply changed form.
