---
title: "Inclined Planes"
level: 3
subject: physics
unit: "B"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Turn your axes and a slope becomes easy. Split the weight in two, one part that pulls downhill and another that presses against the surface."
---
Skiers know that on a gentle slope they hardly move, and on a steep one they fly. Their weight is the same on both. What changes is the way in which that weight is shared. One part pushes them against the snow and the other drags them down. A slope is a machine that splits the weight, and the angle decides how much goes to each side.

## Why do you turn the axes?

The object can only move **along** the slope. So put the x-axis parallel to the slope and the y-axis perpendicular to it. Now the acceleration has a single component, and the normal force and the friction already lie on the axes. The only force that has to be split is the weight:

$$
F_{gx} = mg\sin\theta \qquad F_{gy} = mg\cos\theta
$$

![A block on a slope with its weight split into two parts: one along the slope, m g sin theta, and one perpendicular to it, m g cos theta. The normal force is also drawn.](/figures/incline.svg)

### How do you remember which one is which?

Imagine the extreme cases. On flat ground, $\theta = 0$, nothing pulls downhill: $\sin 0° = 0$. On a vertical wall, $\theta = 90°$, all the weight pulls down: $\sin 90° = 1$. So the part along the slope is the sine.

## What happens without friction?

Perpendicular to the slope there is no motion: $F_N = mg\cos\theta$. Along the slope: $mg\sin\theta = ma$. Then

$$
a = g\sin\theta
$$

The mass doesn't appear. A child and an adult on the same slide, without friction, go down together.

**Example 1.** A sled goes down a slope of 20°, 50 m long, without friction. Find its acceleration and its final speed. $a = 9.8\sin 20° = 3.35$ m/s². $v = \sqrt{2 \times 3.35 \times 50} = 18.3$ m/s.

The height of the slope is $50\sin 20° = 17.1$ m, and a stone dropped from there would arrive at $\sqrt{2 \times 9.8 \times 17.1} = 18.3$ m/s. The same speed! The slope changes the time and the direction, but without friction it doesn't change the final speed.

## How do you include friction?

Friction is $f_k = \mu_k F_N = \mu_k mg\cos\theta$, and it points **against the sliding**.

**Going down**, it points uphill:

$$
a = g(\sin\theta - \mu_k\cos\theta)
$$

**Example 2.** The same sled with $\mu_k = 0.1$: $a = 9.8(0.342 - 0.1 \times 0.940) = 2.43$ m/s². $v = \sqrt{2 \times 2.43 \times 50} = 15.6$ m/s.

**Going up**, the object moves uphill and friction points downhill. Now both forces slow it down.

**Example 3.** You throw a block up a slope of 25° at 8 m/s, with $\mu_k = 0.2$. How far does it go? Does it come back?

$|a| = 9.8(\sin 25° + 0.2\cos 25°) = 9.8(0.423 + 0.181) = 5.92$ m/s². $d = \frac{64}{2 \times 5.92} = 5.41$ m.

It comes back if the pull of the weight exceeds the static friction. Suppose that $\mu_s = 0.3$: $\tan 25° = 0.466 > 0.3$, so it comes back. On the way down, $a = 9.8(0.423 - 0.181) = 2.37$ m/s², and $v = \sqrt{2 \times 2.37 \times 5.41} = 5.06$ m/s. It returns slower than it left.

### When does it start to slide?

It stays at rest while $mg\sin\theta \leq \mu_s mg\cos\theta$, or

$$
\tan\theta \leq \mu_s
$$

This gives you an experiment. Put a coin on a book and tilt the book slowly. Measure the angle at which it starts to slide. Its tangent is the coefficient of static friction. The same law decides the shape of a pile of sand: its side can't be steeper than about 34°.

## What if you push it up?

**Example 4.** What force, parallel to the slope, raises a box of 30 kg at constant velocity up a ramp of 15° with $\mu_k = 0.25$?

At constant velocity $a = 0$, so the forces balance:

$$
F = mg(\sin\theta + \mu_k\cos\theta) = 294(0.259 + 0.241) = 147 \text{ N}
$$

Half of the weight. And to hold it still on the ramp? $\tan 15° = 0.268$. If $\mu_s$ is larger than that, you can let go.

## Your turn

**Which component of the weight makes an object go down the slope?** $mg\sin\theta$, the one parallel to the surface. The other presses the object against it.

**How much is the normal force on a slope if nothing else pushes?** $mg\cos\theta$, less than the weight, because the surface only has to balance the perpendicular component.

**Do two objects of different mass go down a slope without friction with the same acceleration?** Yes. Both have $a = g\sin\theta$, and the mass cancels.

**In which direction does friction act when a block slides uphill?** Downhill, against the sliding. It works together with the weight to stop the block.

**How can you measure a coefficient of static friction with a book and a protractor?** Tilt the book until the object starts to slide. The tangent of that angle is $\mu_s$.

## What to take away

On a slope, turn the axes and split only the weight: $mg\sin\theta$ along the surface and $mg\cos\theta$ against it. The second gives the normal force, and with it the friction, which always opposes the sliding. Going down, friction is subtracted, and going up, it is added. The object starts to slide when the tangent of the angle exceeds $\mu_s$.
