---
title: "Momentum: Why the Conservation Law Is the Cleaner One"
level: 2
subject: physics
unit: "D"
order: 2
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Momentum is conserved; acceleration is not. That is why collisions are solved with momentum and not with Newton's second law."
---
Why is momentum conservation the cleaner way to think about mechanics? Here is a strange fact about mechanics: **A moving object's acceleration can change for all sorts of reasons. its momentum, in a closed system, cannot.**

**A moving object's acceleration can change for all sorts of reasons. 
its momentum, in a closed system, cannot.**

This lesson is about momentum, and about why it is often the better way
to think about a problem.

## What is momentum?

**In Newtonian mechanics, momentum is the product of the mass and
velocity of an object. It is a vector quantity, possessing a magnitude
and a direction.**


$$
p = m v
$$


**The name comes from the Latin *pellere*, "push, drive".**

**In the International System of Units (SI), the unit of measurement
of momentum is the kilogram meter per second (kg·m/s), which is
dimensionally equivalent to the newton-second.**

**The vector nature is worth being careful about.** A 2 kg object
moving right at 10 m/s and the same object moving left at 10 m/s have
the same momentum magnitude and opposite momentum. **That single
fact is what makes a collision calculation work.**

## Why is momentum conserved?

**Newton's second law of motion states that the rate of change of a body's
momentum is equal to the net force acting on it.**


$$
F = \frac{dp}{dt}
$$


**That is the second law in the form it was written in, and the units
take care of themselves, because momentum in kilogram meters per second
divided by time in seconds leaves newtons.**

**Momentum is conserved exactly when the net force is zero.**

**Momentum depends on the frame of reference, but in any inertial frame
of reference, it is a conserved quantity, meaning that if a closed system
is not affected by external forces, its total momentum does not change.**

**This is where momentum is easier than force.**

**The second law is about rates of change, which means it is about what
happens over a moment — and integrating it is messy. Momentum is a
bookkeeping device that lets you skip the integration entirely.**

**In a collision, you do not follow what each car did in detail. You
look at the system before and the system after, and require the totals to
match.**

## What is the deeper reason for momentum conservation?

**The reason momentum is conserved is not that Newton said so. It is
symmetry.**

**Momentum is also conserved in special relativity (with a modified
formula) and, in a modified form, in electrodynamics, quantum mechanics,
quantum field theory, and general relativity.**

**It is an expression of one of the fundamental symmetries of space
and time: translational symmetry.**

**Here is what that means. The laws of physics look the same wherever
you do the experiment.** If you set up the same collision in a laboratory
in Madrid and in one in Oslo, you get the same answer.

**That symmetry forces momentum conservation.** There is a theorem
that connects the two: **Noether's theorem**, which says that every
continuous symmetry of the laws of motion gives rise to a conserved
quantity. **Translational symmetry gives linear momentum. Rotational
symmetry gives angular momentum. Time-translation symmetry gives
energy.**

**That is why the same three laws of physics hold everywhere and
always, and why energy is conserved too.**

## What is the distinction that matters?

**There is a subtlety at this level that is worth knowing.**

**Advanced formulations of classical mechanics, Lagrangian and
Hamiltonian mechanics, allow one to choose coordinate systems that
incorporate symmetries and constraints. In these systems the conserved
quantity is generalized momentum, and in general this is different from
the kinetic momentum defined above.**

**The distinction matters in systems with constraints.** A ball
rolling down a track, or a pendulum, has a conserved quantity that
combines the motion with the constraint. **The concept of
generalized momentum is carried over into quantum mechanics, where it
becomes an operator on a wave function. The momentum and position
operators are related by the Heisenberg uncertainty principle.**

**Which is a nice closing of a circle: the momentum you met here as
$m v$ becomes, at the smallest scale, an operator that cannot even be
measured at the same time as position.**

## How do you work through a collision?

**Two identical carts, each 2 kg, roll towards each other. One moves
right at 3 m/s and the other left at 1 m/s. They stick together. What
speed do they move at?**

**Step one, take right as positive and write the total momentum before.**


$$
p_{before} = (2)(+3) + (2)(-1) = 6 - 2 = 4 	ext{ kg·m/s}
$$


**Step two, the momentum is conserved and they stick together, so the
combined mass is 4 kg.**


$$
p_{after} = (m_{total})(v) = 4v
$$


**Step three, set them equal.**


$$
4 = 4v \quad\Rightarrow\quad v = 1 	ext{ m/s}
$$


**They move to the right at 1 m/s.**

**Notice what did not happen: we never needed to know how long the
collision took, or how strong the forces inside the carts were.** That is
the payoff of momentum.

## How do you work through a recoil?

The same bookkeeping settles a recoil, and it starts from a total of
zero.

A 70 kg student stands on a 150 kg boat, and both are at rest. The
student jumps off horizontally at 3.0 m/s, and the boat moves the other
way at a speed that momentum fixes.

*Step one, find the question:* the velocity of the boat after the jump, in meters per second, taking the direction of the jump as positive.

*Step two, the givens:* the student is 70 kg and leaves at 3.0 m/s, the boat is 150 kg, and the total momentum before the jump is zero because nothing was moving.

*Step three, the equation:* momentum is conserved, so $p_{\text{before}} = p_{\text{after}}$, and that is $0 = (70)(3.0) + (150)v$.

*Step four, the arithmetic:* $210 + 150v = 0$, so $150v = -210$, and $v = -1.4$ m/s.

*Step five, the check:* the boat is a little more than twice the mass of the student, so it should move at a little under half the speed, and 1.4 m/s against 3.0 m/s is exactly that ratio. That is a walking pace, which is a plausible drift for a boat.

## What can the law not tell you?

The conservation law fixes the total, and it says nothing about how that
total was shared out. It cannot tell you how much energy was lost, and
two carts that stick together keep every bit of their momentum and lose most
of their kinetic energy. A separate energy calculation is the only way
to find that loss.

## Your turn

**A 2 kg object moves at 5 m/s. What is its momentum?** 10 kg·m/s.

**The momentum of a system is conserved. What does that tell you
about the net force?** That it is zero, by Newton's second law.

**Why is momentum conserved when the system is at rest?** The
translational symmetry is just as exact when nothing is moving. The
symmetry is about where the experiment is, not what is happening.

**A ball bounces off a wall and reverses. Its momentum changes. Is
momentum conserved?** For the ball alone, no. For ball plus wall plus
Earth, yes.

**Why can momentum not be conserved in an inertial frame if there is
a net force?** Because a net force is exactly a change of momentum, by
the second law.

## What to take away

Momentum is mass times velocity, a vector, and it is conserved in any
closed system with no external force. It is conserved because the laws
of physics do not depend on where you are — the translational symmetry
that Noether's theorem ties to it. Because it is a total before and
after, it turns collisions into one equation instead of a difficult
integration.
