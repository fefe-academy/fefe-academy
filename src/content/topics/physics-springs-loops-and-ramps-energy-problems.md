---
title: "Springs, Loops and Ramps: Energy Problems"
level: 4
subject: physics
unit: "E"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Six situations that would take pages with forces and need only a few lines with energy. You compare two moments and skip everything in between."
---
In 1895, a roller coaster with a loop was opened on Coney Island. The loop was perfectly round, and people came mostly to watch, because few of them wanted to ride twice. At the entrance to the circle, the riders were pressed down with twelve times their weight. Necks got hurt. Modern loops are shaped like a teardrop, tight at the top and wide at the bottom. To see why, you don't have to follow the car around. It's enough to compare the bottom with the top.

## The plan

Energy problems are bookkeeping. You don't ask what happens on the way, only what's there at the beginning and at the end.

1. Choose **two moments**: one where you know everything, and one with the unknown.
2. Write down what there is in each: kinetic, gravitational and elastic energy. Choose where $h = 0$.
3. If there's friction or a motor, add its work.

$$
K_1 + U_1 + W_{\text{nc}} = K_2 + U_2 \qquad\text{with}\qquad U = mgh + \tfrac{1}{2}kx^2
$$

And know what energy **can't** tell you. It doesn't know directions, it doesn't know times, and it doesn't know the normal force or the tension. If one of those is asked for, you need Newton as well.

## Springs that throw and catch

**Example 1.** A spring with $k = 800$ N/m is compressed by 15 cm and shoots a ball of 0.10 kg straight up. How high does it fly, measured from the compressed position?

$$
\tfrac{1}{2}kx^2 = mgh \quad\Rightarrow\quad h = \frac{0.5 \times 800 \times 0.0225}{0.10 \times 9.8} = 9.2 \text{ m}
$$

We never asked how fast it left the spring.

**Example 2.** A 2.0 kg book falls from 0.60 m onto a vertical spring with $k = 1{,}000$ N/m. How far does it press the spring down? Here's the trap: while it's pressing, it goes on falling. So the height it loses is $0.60 + x$:

$$
mg(0.60 + x) = \tfrac{1}{2}kx^2 \quad\Rightarrow\quad 500x^2 - 19.6x - 11.76 = 0 \quad\Rightarrow\quad x = 0.174 \text{ m}
$$

If you forget the $x$, you get 0.153 m. And notice that the spring is pushing with 174 N at that point, nine times the weight. That's why falling onto something hurts so much more than lying on it.

![A book above a vertical spring, and the same book at its lowest point with the spring compressed by x. The total drop is marked as the height plus x.](/figures/book-spring.svg)

## Around the loop

**Example 3.** A car starts from rest at a height $h$ and goes through a loop with the radius $R$. What's the least $h$?

First Newton, at the top: if it's only just enough, the track doesn't push at all, so gravity alone keeps it on the circle: $mg = \frac{mv^2}{R}$, and $v^2 = gR$. Then energy, from the start to the top:

$$
mgh = mg(2R) + \tfrac{1}{2}m\,gR \quad\Rightarrow\quad h = \tfrac{5}{2}R
$$

And at the bottom? $\frac{1}{2}mv^2 = mgh = \frac{5}{2}mgR$, so $v^2 = 5gR$, and the track has to push with $F_N = mg + \frac{mv^2}{R} = 6mg$. Six times your weight, in the best case, and it doesn't depend on the radius. If the car enters with more speed, it's even more. There's only one way out: make the radius large where the car is fast and small where it's slow. That's the teardrop.

![A perfectly round loop and a teardrop loop side by side. Arrows show the push of the track at the bottom and at the top, and the curve of the teardrop is wide below and tight above.](/figures/loop-teardrop.svg)

## Leaving the track

**Example 4.** A skier starts from rest at the top of a smooth, snow-covered dome with a radius of 20 m. At what point do they lift off?

Let $\theta$ be the angle from the vertical. Energy: they've come down by $R(1 - \cos\theta)$, so $v^2 = 2gR(1 - \cos\theta)$. Newton, toward the center: $mg\cos\theta - F_N = \frac{mv^2}{R}$. They lift off when $F_N = 0$:

$$
g\cos\theta = 2g(1 - \cos\theta) \quad\Rightarrow\quad \cos\theta = \tfrac{2}{3} \quad\Rightarrow\quad \theta = 48°
$$

That's one third of the radius below the top, at 11.4 m/s. Neither the mass, nor the size of the dome, nor even $g$ matters for the angle. It'd be the same on the Moon.

## With friction

**Example 5.** A box of 4.0 kg slides down a ramp 3.0 m long and 1.2 m high and then along the floor. $\mu_k = 0.20$ everywhere. How far does it get on the floor?

Compare the beginning and the **end**, where it's at rest again both times. Everything it had is eaten by friction. On the ramp, $F_N = mg\cos\theta$ with $\cos\theta = \frac{\sqrt{9 - 1.44}}{3.0} = 0.917$:

$$
mgh = \mu mg\cos\theta\;L + \mu mg\,d \quad\Rightarrow\quad d = \frac{h}{\mu} - L\cos\theta = 6.0 - 2.75 = 3.25 \text{ m}
$$

$L\cos\theta$ is the horizontal length of the ramp. So measured on the ground, the box always ends up at $\frac{h}{\mu}$ from the starting point, here 6.0 m, whether the ramp is steep or gentle. I find that beautiful, and it's useful too: with a ramp and a tape measure, you can find a coefficient of friction.

## Your turn

**What can't you find with energy alone?** Times, directions and forces such as a tension or the normal force.

**A body falls onto a spring. Why is the height it loses more than the height it fell before touching it?** Because it keeps going down while it compresses the spring.

**From what height must a car start to get through a loop of radius $R$ without friction?** From $\frac{5}{2}R$ at least, measured from the lowest point.

**What condition tells you that a body is leaving the surface it slides on?** The normal force becomes zero.

**How do you include friction in the balance?** As negative work, equal to the force of friction times the distance along the path.

## What to take away

Compare two moments and write the energies there, with gravity, springs and the work of friction or motors. What happens in between doesn't matter. When a problem asks for a force, or for the point where something lifts off or falls, combine the energy with Newton's second law toward the center. For a loop you need a starting height of $\frac{5}{2}R$, and the track pushes with at least six times the weight at the bottom.
