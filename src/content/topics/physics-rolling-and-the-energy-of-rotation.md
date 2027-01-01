---
title: "Rolling and the Energy of Rotation"
level: 4
subject: physics
unit: "D"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A ball, a disk and a ring roll down the same slope. The ball always wins, whatever its size or its mass, because of a single fraction."
---
Put a marble, a coin and a ring at the top of a tilted board, hold them back with a ruler and let them all go together. The marble wins. Try it with a bowling ball instead of the marble, and with a tiny coin against a wagon wheel. It makes no difference. Ball first, coin second, ring last, every single time. A race whose result doesn't depend on weight or size must have a very simple reason.

## What does rolling mean?

When a wheel rolls without slipping, it moves forward by exactly as much as its rim unrolls. In one turn it covers $2\pi R$. So its speed and its angular speed are tied together:

$$
v = \omega R
$$

This has a strange consequence. The center moves forward at $v$. The top of the wheel moves at $2v$. And the point that touches the road is **at rest**. Each bit of a tire stands still for an instant before it's lifted up again. That's why the tracks of a tire in the snow are sharp and not smeared, and why a rolling wheel is gripped by **static** friction.

![A rolling wheel with velocity arrows at four points: zero where it touches the road, v at the center and twice v at the top.](/figures/rolling-wheel.svg)

If a car brakes so hard that the wheels lock, the rubber slides, and it's only kinetic friction, which is smaller. The electronics in your car let go of the wheels for an instant, again and again, so that they keep rolling.

## Energy in two portions

A rolling body moves forward **and** turns, so it has two kinds of kinetic energy:

$$
K = \tfrac{1}{2}mv^2 + \tfrac{1}{2}I\omega^2
$$

Write the moment of inertia as $I = c\,mR^2$, where $c$ is the fraction for that shape: 1 for a ring, $\frac{1}{2}$ for a disk, $\frac{2}{5}$ for a ball. With $\omega = \frac{v}{R}$, the radius cancels:

$$
K = \tfrac{1}{2}mv^2\,(1 + c)
$$

So a ring has as much energy in its rotation as in its motion. For a ball, it's only two fifths as much.

## The race

Does friction take energy here? It doesn't, because the point where it acts isn't moving, so it does no work. Then the energy is conserved, and from a height $h$

$$
mgh = \tfrac{1}{2}mv^2(1 + c) \quad\Rightarrow\quad v = \sqrt{\frac{2gh}{1 + c}}
$$

There it is. $m$ and $R$ are gone. Only $c$ is left, and the smaller it is, the faster the body.

**Example 1.** From $h = 0.50$ m:

| Body | $c$ | $v$ (m/s) |
|---|---|---|
| block sliding without friction | 0 | 3.13 |
| solid ball | 0.4 | 2.65 |
| disk or coin | 0.5 | 2.56 |
| hollow ball | 0.667 | 2.42 |
| ring | 1 | 2.21 |

![A tilted board with a ball, a disk and a ring that started together. The ball is ahead, then comes the disk, and the ring is last, with bars that split the energy of each into moving and turning.](/figures/rolling-race.svg)

With this you can tell a hollow ball from a solid one without opening it. You could also tell a gold ring from a gold-plated coin, but there are easier ways.

## The same thing with forces

**Example 2.** What's the acceleration of a ball on a slope of 30°, and how much friction does it need?
- Along the slope: $mg\sin\theta - f = ma$
- Around the center: $fR = I\alpha = c\,mR^2\,\frac{a}{R}$, so $f = c\,ma$

Together, $a = \frac{g\sin\theta}{1 + c} = \frac{4.9}{1.4} = 3.5$ m/s². The friction is $f = 0.4 \times m \times 3.5 = 1.4m$. It can be at most $\mu_smg\cos\theta$, so you need $\mu_s \geq \frac{1.4}{8.49} = 0.165$. On ice, the ball would slide and turn too slowly.

In general, the steepest slope for rolling is given by $\tan\theta = \mu_s\,\frac{1 + c}{c}$. For a ball, that's three and a half times what a block could take.

## A yo-yo, and what happens at the start

A yo-yo is a body that rolls down a string. Its axle has a small radius $r$, but its mass is far out at $R$. Here $a = \frac{g}{1 + \frac{I}{mr^2}}$, and since $r$ is small, the fraction is huge.

**Example 3.** A yo-yo with $R = 3.0$ cm, treated as a disk, and an axle of $r = 0.50$ cm: $\frac{I}{mr^2} = \frac{1}{2}\left(\frac{3.0}{0.50}\right)^2 = 18$, so $a = \frac{9.8}{19} = 0.52$ m/s². It sinks slowly and turns faster and faster, and 95% of its energy goes into spinning. At the bottom there's nowhere left to go, but it still turns, so it climbs up again.

## Your turn

**In a rolling wheel, which point is at rest?** The one that touches the ground, at that instant.

**Why doesn't friction take energy from a body that rolls without slipping?** Because the point where it acts doesn't move, so it does no work.

**A small marble and a large glass ball roll down the same board. Which one is faster?** Neither. Both have $c = \frac{2}{5}$, and the mass and the radius cancel.

**Why does a ring lose against a disk?** More of its energy goes into turning, since all its mass is at the rim. So less is left for moving forward.

**A ball slides down an icy slope without turning. Is it faster or slower than one that rolls?** Faster. It doesn't have to share its energy with a rotation.

## What to take away

In rolling without slipping, $v = \omega R$, and the point of contact is at rest. The kinetic energy has a part for moving and a part for turning, together $\frac{1}{2}mv^2(1 + c)$, where $c = \frac{I}{mR^2}$. Down a slope, the body with the smallest $c$ wins, and its mass and size don't matter. Static friction makes the body turn, but it takes no energy.
