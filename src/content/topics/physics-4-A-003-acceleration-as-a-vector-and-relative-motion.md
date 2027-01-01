---
title: "Acceleration as a Vector: Tangential, Normal and Relative"
level: 4
subject: physics
unit: "A"
order: 12
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A steady speed on a dial hides everything that matters. Acceleration is the change of a vector, and a vector has two ways to change."
---
What does acceleration as a vector mean? Acceleration is the rate of change of velocity, and the whole point of the word "velocity" is that it has a direction as well as a size.

That makes acceleration the awkward quantity in elementary mechanics.
Most of the instruments you meet give you a speed on a dial, and a speed
tells you almost nothing about whether something is accelerating. A
passenger in a car doing 90 km/h in a straight line on a highway feels
nothing at all. The same passenger in a car doing 90 km/h around a circle
feels thrown sideways.

## What does acceleration actually measure?

**Acceleration is the rate at which the velocity vector changes, and
it is measured in meters per second squared.**

The average form is the familiar one:

$$
\vec{a}_{\text{avg}} = \frac{\Delta \vec{v}}{\Delta t}
$$

The instantaneous form is the same thing with the limit taken:

$$
\vec{a} = \frac{d\vec{v}}{dt}
$$

The reason this matters is that a change of velocity has two
independent parts, and they can happen separately. The velocity can
grow. The velocity can turn. When both happen at once, the
acceleration has a part that does each job.

**In circular motion the turning part is always there.** Even at a
perfectly steady 60 km/h around a roundabout, the velocity direction
changes continuously, so there is an acceleration. It is just not
visible on the speedometer.

## What are the two perpendicular pieces?

For motion along a curved path, the acceleration splits cleanly
into two components that are always at right angles to each other.

**The tangential component $a_t$ is the one that changes the speed.**
It is the ordinary acceleration of straight-line motion:

$$
a_t = \frac{dv}{dt}
$$

**The normal component $a_n$, also called the centripetal
component, is the one that changes the direction.** It always points
inward, toward the center of curvature:

$$
a_n = \frac{v^2}{r}
$$

Because the two are perpendicular, the magnitude of the total
acceleration is just the Pythagorean theorem applied to them:

$$
a = \sqrt{a_t^2 + a_n^2}
$$

In uniform circular motion $a_t$ is zero, and everything is $a_n$. In
straight-line motion $a_n$ is zero, and any acceleration is all $a_t$.
In between, both are present.

## How does a car accelerate when it speeds up on a bend?

Now some numbers. A car goes around a roundabout of radius 50 m and
accelerates from 10 m/s to 20 m/s over 5 seconds.

**Step one, the tangential component, which is the same at every point
on the roundabout.**

$$
a_t = \frac{\Delta v}{\Delta t} = \frac{20 - 10}{5} = 2.0 \text{ m/s}^2
$$

**Step two, the normal component, which grows as the car gets faster.
At the end of the acceleration, when $v = 20$ m/s:**

$$
a_n = \frac{v^2}{r} = \frac{(20 \text{ m/s})^2}{50 \text{ m}} = 8.0 \text{ m/s}^2
$$

**Step three, the total acceleration at that instant.**

$$
a = \sqrt{(2.0)^2 + (8.0)^2} = \sqrt{68} = 8.25 \text{ m/s}^2
$$

**The direction matters as much as the size.** The normal piece
points inward and the tangential piece points along the road, so the
total acceleration leans away from the purely inward direction:

$$
\phi = \tan^{-1}\left(\frac{a_t}{a_n}\right) = \tan^{-1}\left(\frac{2.0}{8.0}\right) = 14.0^\circ
$$

That 14 degrees is what makes a car that is both speeding up and
turning feel different from a car that is only doing one of the two.

## Does acceleration belong to a frame?

There is one more piece of care needed, and it trips people up
regularly.

**Velocity is relative to the observer, and acceleration is not, as long
as the observers move steadily in straight lines.** Put one observer on
a platform in London and another in a train passing at constant
velocity, and both measure exactly the same acceleration for a falling
ball. They disagree completely about its velocity. That is why
acceleration is the quantity that Newton's first law picks out: an
object with zero acceleration moves in a straight line at constant speed
in every one of those frames, even though each frame gives it a
different velocity.

**Once the frame itself starts rotating, extra terms appear.** A frame
turning at rate $\Omega$ picks up centrifugal and Coriolis acceleration
terms, and that is not a flaw in the physics but a real effect of using
a rotating coordinate system. This is why winds curve to the right in
the northern hemisphere and to the left in the southern, and why
something dropped down a deep mine shaft lands slightly to the east.

## How is relative velocity written down?

The sentence about frames becomes an equation when you write the two velocities side by side:

$$
\vec{v}_{A/B} = \vec{v}_A - \vec{v}_B
$$

The accelerations subtract the same way, and the second observer's velocity is constant, so its derivative is zero:

$$
\vec{a}_{A/B} = \vec{a}_A - \vec{a}_B
$$

### How do you work through a relative velocity example?

A van pulls out beside a train.

*Step one, find the question:* the velocity of the van as the train's
driver sees it, and the acceleration the driver measures.

*Step two, the givens:* the train runs at a constant 20 m/s, the van starts
from rest and accelerates at 1.5 m/s², and ten seconds go by.

*Step three, the equation:* $\vec{v}_{A/B} = \vec{v}_A - \vec{v}_B$,
with the van as $A$ and the train as $B$.

*Step four, the arithmetic:* the van reaches $1.5 \times 10 = 15$ m/s,
so the relative velocity is $15 - 20 = -5$ m/s. The relative
acceleration is $1.5 - 0 = 1.5$ m/s².

*Step five, the check:* the van started 20 m/s behind and gained 15 m/s,
so 5 m/s behind is right, and the minus sign says that. The driver
measures the same 1.5 m/s² as the van's driver.

## What can the split not tell you?

The tangential and normal pieces describe the path, and say nothing about what is pushing. A car around a bend at a steady speed has a normal acceleration of $v^2/r$ whatever the engine does, because the road's geometry fixes it.

The formula cannot tell you what a passenger feels, because a passenger feels the force.

## Your turn

**A speedometer reads a constant 60 km/h on a straight road. Is the
car accelerating?** Not from the speedometer's evidence. If the speed
is steady and the road is straight, then the velocity is not changing
and the acceleration is zero.

**The same speedometer reads a constant 60 km/h around a bend. Is
the car accelerating?** Yes, inward, at $v^2/r$, because the
direction of the velocity is changing even though the size is not.

**Give the two perpendicular components of acceleration in curved
motion.** The tangential component $dv/dt$, which changes the speed,
and the normal component $v^2/r$, which changes the direction.

**A body travels around a circle of radius 10 m at 5 m/s. What is the
inward acceleration?** $v^2/r = 25/10 = 2.5$ m/s².

**A train travels at a steady 60 m/s, and the cars on the road beside it
at a steady 55 m/s. What is the acceleration of the train?** Zero. The
speeds are constant and the track is straight, so the velocities are
constant, and the acceleration is zero however large the difference
between them.

## What to take away

Acceleration measures the change of velocity, and a velocity has a
direction, so acceleration comes in two perpendicular pieces: one that
changes the speed and one that changes the direction. That second
piece is why a steady speed on a dial tells you nothing at all about
whether the vehicle is accelerating. Because both pieces are real
at once in any corner, the total acceleration is their Pythagorean
combination, and its direction leans between them.
