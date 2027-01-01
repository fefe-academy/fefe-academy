---
title: "Inclined Planes with Friction"
level: 4
subject: physics
unit: "B"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Horizontal pushes on a slope, blocks that go up and come back down, ramps that end in a wall. The complete set of slope problems, solved on the board."
---
A truck is parked on a slope with a heavy box in its open back. During the night it snows. In the morning the box is in the street. Nobody has touched it. Its weight is the same as yesterday, and so is the slope. The only thing that changed was a number without units, $\mu_s$. In this lesson we study everything that this number can decide on an inclined plane.

## What do you always do first?

Axes along the slope and perpendicular to it. The weight splits into $mg\sin\theta$ and $mg\cos\theta$. Then follow the plan: is the static friction enough?

$$
\tan\theta \leq \mu_s \quad \Rightarrow \quad \text{it stays}
$$

If it slides or you make it slide:

$$
\text{down: } a = g(\sin\theta - \mu_k\cos\theta) \qquad \text{up: } |a| = g(\sin\theta + \mu_k\cos\theta)
$$

These formulas are valid only if the block moves **freely**. If another force pushes it, go back to the diagram.

## Problem 1. A horizontal push

*You push a box of 20 kg up a slope of 30° with a **horizontal** force of 300 N. $\mu_k = 0.25$. Find its acceleration.*

![A block on a slope and a horizontal arrow that pushes it. The push is split into one part along the slope and another that presses the block against it.](/figures/incline-push.svg)

The push isn't parallel to the slope, so it has to be split too. Along the slope: $300\cos 30° = 259.8$ N. Against the slope: $300\sin 30° = 150$ N.

- Perpendicular: $F_N = mg\cos 30° + 150 = 169.7 + 150 = 319.7$ N.
- Friction: $0.25 \times 319.7 = 79.9$ N, downhill.
- Along: $259.8 - 98 - 79.9 = 20a$, so $a = 4.09$ m/s².

If you forget the 150 N, you get 5.97 m/s². The normal force is the place where these problems are won or lost.

## Problem 2. Up and back

*A block is launched up a slope of 35° at 10 m/s. $\mu_s = 0.4$ and $\mu_k = 0.3$. How far does it go? Does it come back? With what speed? How long does it take in all?*

**Up.** $|a_1| = 9.8(0.5736 + 0.3 \times 0.8192) = 8.03$ m/s². $d = \frac{100}{16.06} = 6.23$ m. $t_1 = \frac{10}{8.03} = 1.25$ s.

**At the top.** $\tan 35° = 0.70 > 0.4$, so it doesn't stay.

**Down.** $a_2 = 9.8(0.5736 - 0.2457) = 3.21$ m/s². $v = \sqrt{2 \times 3.21 \times 6.23} = 6.33$ m/s. $t_2 = \frac{6.33}{3.21} = 1.97$ s. The total is 3.22 s.

Check with energy. The friction does the work $-2 \times \mu_k mg\cos\theta\,d$ between going and coming: $\frac{1}{2}(10^2 - v^2) = 2 \times 0.3 \times 9.8 \times 0.8192 \times 6.23 = 30.0$, so $v = 6.32$ m/s.

### Why is the way down slower?

Going up, gravity and friction act together. Coming down, they are opposed. The motion isn't symmetric anymore, and you can't use the trick of doubling the time.

## Problem 3. Slope, floor and wall

*A box starts from rest at a height of 3 m on a slope of 40°, with $\mu_k = 0.2$, and continues on a horizontal floor with the same $\mu_k$. At what distance from the foot of the slope does it stop?*

With energy, you don't need the speeds in between. All the initial energy goes to friction:

$$
mgh = \mu_k mg\cos\theta \cdot \frac{h}{\sin\theta} + \mu_k mg \cdot d
$$

Divide by $mg$: $h = \mu_k\left(\frac{h}{\tan\theta} + d\right)$. Notice that $\frac{h}{\tan\theta}$ is the **horizontal** length of the slope. So the total horizontal distance from the starting point is

$$
D = \frac{h}{\mu_k}
$$

$D = 15$ m, of which $\frac{3}{\tan 40°} = 3.58$ m belong to the slope. It stops 11.4 m from the foot. The angle doesn't matter for $D$. With a steeper slope, the box goes farther along the floor, but it started closer.

## Problem 4. The minimum force

*A block of 12 kg is on a slope of 50° with $\mu_s = 0.35$. With what horizontal force, at least, must you push it so that it doesn't slide down?*

It is about to slide **down**, so friction points **uphill**.

- Perpendicular: $F_N = mg\cos\theta + F\sin\theta$.
- Along: $F\cos\theta + \mu_s F_N = mg\sin\theta$.

$$
F = mg\,\frac{\sin\theta - \mu_s\cos\theta}{\cos\theta + \mu_s\sin\theta} = 117.6 \times \frac{0.766 - 0.225}{0.643 + 0.268} = 69.9 \text{ N}
$$

If you push much harder, the block will be about to go **up**. Then friction changes direction, and in the formula both signs of $\mu_s$ change: $F = 117.6 \times \frac{0.991}{0.375} = 311$ N. Between 70 and 311 N, it stays still.

## Your turn

**What is the first question in any problem with a block on a slope?** Whether static friction is enough to hold it, which happens if $\tan\theta \leq \mu_s$ and nothing else pushes.

**Why does a horizontal push increase the friction on a slope?** Part of it presses the block against the surface, so the normal force grows.

**A block goes up a slope and comes back. Why does it return slower than it left?** Friction takes away mechanical energy both on the way up and on the way down.

**What must you change in the equations when the block turns around?** The sign of the friction, because it always points against the sliding.

**Two boxes slide from the same height down different slopes with the same $\mu_k$ and continue on the flat. What do they have in common?** They stop at the same horizontal distance from the starting point, $\frac{h}{\mu_k}$.

## What to take away

On a slope with friction, first decide whether the block stays, and in which direction it tends to slide, since friction points the other way. Split every force that isn't parallel to an axis, including horizontal pushes, and calculate the normal force with all of them. A block that goes up brakes harder than it accelerates when it comes back. To relate heights and distances with friction, energy is the shortest way.
