---
title: "Reducing Any Angle to the First Quadrant"
level: 4
subject: maths
unit: "C"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The sine of 1,000 degrees or of minus 150: with symmetry, every angle has a partner between 0 and 90. Learn to find it from the picture."
---
Somebody has painted only a quarter of a butterfly, half of the right wing. Can you finish it? Of course. You fold the paper once, then again, and there's the whole animal. The unit circle is like that, too. Whoever knows the first quarter knows everything, because the other three are only reflections of it. In the tables that sailors used to carry on board, there weren't any angles above 90 at all.

## Four partners

![The unit circle with four points at the same height above or below the axis: at α, 180° minus α, 180° plus α and minus α. They form a rectangle.](/figures/refangle.svg)

The four points form a rectangle. So their coordinates are the same, except for the signs.

| Angle | Sine | Cosine | Tangent |
| --- | --- | --- | --- |
| $180° - \alpha$ | $\sin\alpha$ | $-\cos\alpha$ | $-\tan\alpha$ |
| $180° + \alpha$ | $-\sin\alpha$ | $-\cos\alpha$ | $\tan\alpha$ |
| $-\alpha$ or $360° - \alpha$ | $-\sin\alpha$ | $\cos\alpha$ | $-\tan\alpha$ |

Don't learn this table by heart. Draw a small circle, and you'll see it.

## Three steps

1. Is it larger than 360° or negative? Take away or add full turns.
2. Find the **reference angle**: the sharp angle to the horizontal axis.
3. Take the value from the first quadrant, and give it the sign of its quadrant.

**Example 1.** $\sin 150°$: second quadrant, 30° away from the axis: $+\sin 30° = \frac 12$.

**Example 2.** $\cos 225°$: third quadrant, 45° away: $-\frac{\sqrt 2}{2}$.

**Example 3.** $\tan 300°$: fourth quadrant, 60° away: $-\sqrt 3$.

**Example 4.** $\sin 1000°$: $1000 - 2 \cdot 360 = 280$: fourth quadrant, 80° away: $-\sin 80° = -0.985$.

**Example 5.** $\cos(-870°)$: $-870 + 3 \cdot 360 = 210$: $-\cos 30° = -\frac{\sqrt 3}{2}$.

**Example 6.** In radians: $\sin\frac{4\pi}{3} = \sin\left(\pi + \frac\pi 3\right) = -\frac{\sqrt 3}{2}$. And $\cos\frac{11\pi}{6} = \cos\left(2\pi - \frac\pi 6\right) = \frac{\sqrt 3}{2}$. Take the closest multiple of $\pi$. The rest is the reference angle.

The reference angle always goes to the **horizontal** axis, never to the vertical one. For 100°, it's 80°, and not 10°.

## Sine and cosine swap

If you reflect at the diagonal $y = x$, then height and width change places:

$$
\sin(90° - \alpha) = \cos\alpha \qquad \cos(90° - \alpha) = \sin\alpha \qquad \tan(90° - \alpha) = \frac{1}{\tan\alpha}
$$

![The unit circle with the diagonal. A point at α and its mirror image at 90° minus α have their coordinates swapped.](/figures/swapdiag.svg)

**Example 7.** $\sin 70° = \cos 20°$. And for $90° + \alpha$, a quarter turn: $\sin(90° + \alpha) = \cos\alpha$, $\cos(90° + \alpha) = -\sin\alpha$.

**Example 8.** Simplify $\frac{\sin(180° - x) \cdot \cos(90° - x)}{\cos(180° + x) \cdot \sin(-x)}$: $\frac{\sin x \cdot \sin x}{(-\cos x)(-\sin x)} = \tan x$.

## The way back

Your calculator only gives **one** angle for $\sin\alpha = 0.4$: 23.6°. But at the same height, there's a second point on the circle: $180° - 23.6° = 156.4°$.

| Equation | Solutions in a full turn |
| --- | --- |
| $\sin\alpha = k$ | $\alpha_0$ and $180° - \alpha_0$ |
| $\cos\alpha = k$ | $\alpha_0$ and $-\alpha_0$ |
| $\tan\alpha = k$ | $\alpha_0$ and $180° + \alpha_0$ |

**Example 9.** $\cos\alpha = -0.3$: $\alpha_0 = 107.5°$, and $-107.5° = 252.5°$. And $\sin\alpha = -0.5$: the calculator says $-30°$, which is 330°, and the other one's 210°.

**Example 10.** $\sin\alpha = 0.28$ and $\cos\alpha = -0.96$. Which angle? Sine: 16.3° or 163.7°. Cosine negative: second quadrant: 163.7°. Two pieces of information, and there's only one answer.

**Example 11.** Exact values by adding quadrants: $\sin^2 10° + \sin^2 80° = \sin^2 10° + \cos^2 10° = 1$. So $\sin^2 10° + \sin^2 20° + \dots + \sin^2 80° = 4$: always pair one from the front with one from the back.

**Example 12.** In a triangle, $\alpha + \beta + \gamma = 180°$. So $\sin(\alpha + \beta) = \sin(180° - \gamma) = \sin\gamma$, and $\cos(\alpha + \beta) = -\cos\gamma$. You'll be needing it soon.

**Example 13.** $\tan\alpha = \frac 34$, third quadrant. The reference angle has the sine $\frac 35$ and the cosine $\frac 45$, as in the triangle 3, 4, 5. In the third quadrant, both are negative: $\sin\alpha = -\frac 35$, $\cos\alpha = -\frac 45$. So you can use a right triangle for any angle, if you take the sizes from the triangle and the signs from the quadrant.

Two typical mistakes at the end. The first is to take the angle to the vertical axis as a reference. Then the sine and the cosine get swapped, and the result has the wrong size. The second is to forget the sign, because the calculator has been so friendly with the number. Draw the small circle, put a dot into the right quadrant, and look at it for two seconds.

## Your turn

**What's $\sin(180° - \alpha)$?** $\sin\alpha$. Both points are at the same height.

**What's the reference angle of 250°?** 70°.

**What's $\cos(-60°)$?** $\frac 12$, the same as $\cos 60°$.

**Which second angle has the same cosine as 75°?** 285°, or $-75°$.

**What's $\cos 35°$ as a sine?** $\sin 55°$.

## What to take away

Take away full turns, find the angle to the horizontal axis, and add the sign of the quadrant. Going back, there are always two angles in a full turn, and your calculator only tells you one of them.
