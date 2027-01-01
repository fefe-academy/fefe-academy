---
title: "Momentum and Impulse"
level: 4
subject: physics
unit: "C"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Why do you bend your knees when you land, and why does an egg survive a fall onto a pillow? Force and time are two sides of the same bill."
---
Drop an egg on the floor and drop another, from the same height, on a pillow. Both arrive with the same speed and both end up at rest. The floor breaks one and the pillow saves the other. What is the difference? It isn't the energy, or the change of speed. It is how long the stop lasts. Behind that idea are airbags, helmets, climbing ropes and the way in which you catch a ball.

## What is momentum?

It is the product of mass and velocity:

$$
\vec{p} = m\vec{v}
$$

It measures how hard it is to stop something. A truck of 10,000 kg at 2 m/s and a car of 1,000 kg at 20 m/s have the same momentum, 20,000 kg·m/s. It is a **vector**. A ball that bounces back with the same speed has changed its momentum, and by a lot, since its direction is the opposite.

## What is an impulse?

Newton wrote his second law with momentum. The net force is how fast the momentum changes:

$$
\sum\vec{F} = \frac{d\vec{p}}{dt}
$$

If the mass is constant, $\frac{d(mv)}{dt} = m\frac{dv}{dt} = ma$, the usual form. But this one also works if the mass changes, as in a rocket.

Multiply by the time and you get the **impulse**, $\vec{J}$:

$$
\vec{J} = \int \vec{F}\,dt = \vec{F}_{\text{avg}}\,\Delta t = \Delta\vec{p}
$$

The impulse is the change of momentum. In a graph of force against time, it is the **area**.

![Two graphs of force against time with the same area. One is tall and narrow, a blow against the floor. The other is low and wide, a landing on a pillow.](/figures/impulse.svg)

**Problem 1. The egg.** An egg of 60 g falls from 1.5 m. Find the average force of the stop (a) on the floor, in 2 ms, (b) on a pillow, in 0.1 s.

It arrives at $v = \sqrt{2 \times 9.8 \times 1.5} = 5.42$ m/s, so $\Delta p = 0.06 \times 5.42 = 0.325$ kg·m/s.

(a) $\frac{0.325}{0.002} = 163$ N. (b) $\frac{0.325}{0.1} = 3.25$ N.

The change of momentum is the same. With fifty times as much time, the force is fifty times smaller. (That is the net force. You have to add the weight, 0.6 N, to find the force of the pillow.)

### Where do you use this?

| Situation | What gets longer |
| --- | --- |
| you bend your knees when you land | the time of the stop |
| airbag and seat belt | from 5 ms to about 80 ms |
| you pull your hands back with the ball | the time of the catch |
| a climber's rope stretches | the time of the fall's end |

Sometimes you want the contrary, a large force in a short time. A hammer is hard and heavy for that reason.

**Problem 2. The bounce.** A tennis ball of 58 g arrives at 30 m/s and returns at 40 m/s in the opposite direction. The contact lasts 5 ms. Find the average force.

Take the return as positive. $\Delta p = 0.058(40 - (-30)) = 4.06$ kg·m/s. $F = \frac{4.06}{0.005} = 812$ N, the weight of 83 kg, for a very short time.

If you forget that it is a vector and subtract $40 - 30$, you get seven times less. That sign is the most common mistake in the whole topic.

**Problem 3. In two dimensions.** A ball of 0.4 kg hits a wall at 15 m/s, at 40° to the wall, and bounces with the same speed and the same angle. Find the impulse.

Along the wall the component doesn't change. Perpendicular to it, it goes from $-15\sin 40°$ to $+15\sin 40°$: $J = 2 \times 0.4 \times 15\sin 40° = 7.71$ N·s, perpendicular to the wall.

## How does a stream push?

When something flows, use the mass per second: $F = \frac{\Delta m}{\Delta t}\,\Delta v$.

**Problem 4. The fire hose.** A hose throws 15 kg of water per second at 30 m/s. The water starts almost from rest, so the firefighters have to hold $15 \times 30 = 450$ N. If the jet hits a wall and falls without bouncing, it pushes the wall with the same 450 N. If it bounced straight back, it would push with 900 N.

A rocket does the same with gas. The Saturn V expelled about 13,000 kg every second at 2,600 m/s in its first stage: $3.4 \times 10^7$ N. It didn't lean on the air or on the ground. It pushed its own gases, and they pushed it.

## Your turn

**What does the area under a graph of force against time represent?** The impulse, which equals the change of momentum of the object.

**Why does an airbag reduce injuries?** It makes the stop last much longer. The change of momentum is the same, so the average force is much smaller.

**A ball bounces off a wall with the same speed. Has its momentum changed?** It has, by $2mv$, because momentum is a vector and its direction has been reversed.

**What is the unit of impulse, and to which other unit is it equivalent?** The newton-second, which is the same as kg·m/s, the unit of momentum.

**What does a rocket push against in empty space?** Against its own gases. It throws them backward, and they push it forward with an equal force.

## What to take away

Momentum is $m\vec{v}$, a vector, and the net force tells you how fast it changes. The impulse, force times time, equals the change of momentum and is the area under the graph of the force. For the same change, a longer time means a smaller force. Mind the signs when something bounces, and work by components in two dimensions. For a stream, use the mass that passes per second.
