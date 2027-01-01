---
title: "Magnetic Field Problems"
level: 5
subject: physics
unit: "C"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Wires, loops and flying charges in one place. Every problem starts with two questions: who makes the field, and who feels it?"
---
In December 2010, on a test range in Virginia, a block of metal weighing ten kilograms left a pair of copper rails at seven times the speed of sound. No powder had been burned. There were just two rails, a sliding piece of metal between them and a current of millions of amperes that lasted a hundredth of a second. The wires made a magnetic field, and the same current felt it. If you can calculate that, you can calculate anything in this unit.

## The two questions

In every problem about magnetism, there's a **source** and a **victim**. Mix them up, and you'll use the wrong formula. So write it down first.

| Who makes the field? | |
|---|---|
| a long straight wire | $B = \frac{\mu_0I}{2\pi r}$, in circles around it |
| a loop, at its center | $B = \frac{\mu_0I}{2R}$ |
| a long coil, inside | $B = \mu_0\frac{N}{L}I$ |

| Who feels it? | |
|---|---|
| a moving charge | $\vec{F} = q\,\vec{v}\times\vec{B}$ |
| a wire with a current | $\vec{F} = I\,\vec{L}\times\vec{B}$ |
| a loop with a current | $\tau = NIAB\sin\theta$ |

with $\mu_0 = 4\pi \times 10^{-7}$ T·m/A. **A current never feels its own field as a whole.** It feels the one that others make.

Then draw. A dot is an arrow that comes out of the page, and a cross is one that goes in. For the directions you need two rules with your right hand: thumb along the current and the fingers show the field around it, and for the force, $\vec{v}$ (or $\vec{L}$) into $\vec{B}$, and the thumb shows $\vec{F}$. For a negative charge, turn the result around.

## Adding fields

**Example 1.** Two long parallel wires are 10 cm apart. One carries 6.0 A, and the other 8.0 A, both out of the page. What's the field at a point P that's 6.0 cm from the first and 8.0 cm from the second?

Since $6^2 + 8^2 = 10^2$, the lines from P to the two wires meet at a right angle. And so do the two fields, each of them perpendicular to its line.
- $B_1 = \frac{2 \times 10^{-7} \times 6.0}{0.060} = 2.0 \times 10^{-5}$ T
- $B_2 = \frac{2 \times 10^{-7} \times 8.0}{0.080} = 2.0 \times 10^{-5}$ T
- $B = \sqrt{B_1^2 + B_2^2} = 2.8 \times 10^{-5}$ T

It's half as strong as the field of the Earth.

![Two wires seen from the end with a right triangle that joins them to the point P. At P two field arrows of equal length are drawn, each perpendicular to the line to its wire, and their sum.](/figures/two-wires-point.svg)

And where's the field zero? On the line between them, where the two fields point in opposite directions: $\frac{6.0}{x} = \frac{8.0}{10 - x}$, so $x = 4.3$ cm from the first. If the currents ran in opposite directions, the point would be **outside**, beyond the weaker wire.

## A loop next to a wire

**Example 2.** A long wire carries 20 A. Beside it, in the same plane, lies a rectangular loop, 30 cm long and 10 cm wide, with 5.0 A. Its near side is 5.0 cm from the wire, with its current in the same direction. What's the net force on the loop?

The field of the wire isn't the same everywhere, so do it side by side.
- Near side: $B = \frac{2 \times 10^{-7} \times 20}{0.050} = 8.0 \times 10^{-5}$ T, $F = 5.0 \times 0.30 \times 8.0 \times 10^{-5} = 1.2 \times 10^{-4}$ N, toward the wire.
- Far side, at 15 cm: a third of the field, $4.0 \times 10^{-5}$ N, away from it.
- The two short sides feel equal and opposite forces that cancel.

The net force is $8.0 \times 10^{-5}$ N toward the wire. In a uniform field it would have been zero. A magnet can pull on a loop only if its field gets weaker with distance.

![A long wire and beside it a rectangular loop with its current. The force on the near side is a long arrow toward the wire, the one on the far side a short arrow away from it.](/figures/loop-by-wire.svg)

## The rail gun

**Example 3.** Two rails are 15 cm apart, and a sliding piece of 3.2 kg closes the circuit. The current is $1.5 \times 10^6$ A, and the rails make an average field of 4.0 T at the piece. Force: $F = ILB = 1.5 \times 10^6 \times 0.15 \times 4.0 = 9.0 \times 10^5$ N. Over 10 m, it does 9.0 MJ of work: $v = \sqrt{\frac{2 \times 9.0 \times 10^6}{3.2}} = 2{,}370$ m/s. That's seven times the speed of sound.

Now look at the field itself. It's made by the same current, so $B$ is proportional to $I$, and the force goes with $I^2$. If you turn the current around, the force still points **outward**. Every closed circuit tries to get larger. And in this one, the rails push each other apart so hard that they wear out after a few shots.

## A helix

**Example 4.** A proton flies at $3.0 \times 10^5$ m/s into a field of 0.10 T, at 60° to the field. Split the velocity:
- Across, $v\sin 60° = 2.6 \times 10^5$ m/s makes a circle: $r = \frac{mv_\perp}{qB} = 2.7$ cm.
- Along, $v\cos 60° = 1.5 \times 10^5$ m/s isn't changed at all.

Together it's a screw line around the field. One turn takes $T = \frac{2\pi m}{qB} = 6.6 \times 10^{-7}$ s, and in that time it moves 9.8 cm along. That's how the particles of the solar wind travel along the Earth's field to the poles, where they make the northern lights.

## Your turn

**What are the two questions at the start of every magnetism problem?** Who makes the field, and who feels it.

**Two parallel wires have currents in the same direction. Where between them is the field zero?** At a point nearer to the weaker current, where the two fields are equal and opposite.

**Why is the net force on a loop in a uniform field zero?** Opposite sides feel equal and opposite forces. What can remain is a torque.

**A charge flies at an angle to a magnetic field. What's its path?** A helix: a circle across the field and a uniform motion along it.

**Does a magnetic field change the speed of a charge?** No. Its force is always perpendicular to the velocity, so it does no work.

## What to take away

Decide first which current makes the field and which charge or current feels it, and use one formula for each. Draw dots and crosses, and add fields as vectors. In a field that isn't uniform, take the sides of a loop one by one. Split the velocity of a charge into the part along the field, which doesn't change, and the part across it, which goes around in a circle.
