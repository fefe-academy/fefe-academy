---
title: "Trigonometric Ratios of Any Angle"
level: 3
subject: maths
unit: "F"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Leave the right triangle behind. On a circle of radius 1, sine and cosine become coordinates, and every angle gets its ratios, even 200 or minus 45 degrees."
---
What is the sine of 150°? A right triangle can't have such an angle, so "opposite over hypotenuse" is of no use. But a crane, a robot arm or a wheel turns through angles of any size. You need a definition that covers all of them, and a circle provides it.

## What is the unit circle?

Draw a circle with a radius of 1 around the origin. Start at the point (1, 0) and turn counterclockwise by an angle $\theta$. You arrive at a point $P(x, y)$. By definition,

$$
\cos\theta = x \qquad \sin\theta = y \qquad \tan\theta = \frac{y}{x}
$$

If the angle is acute, nothing has changed. The point is the corner of a right triangle whose hypotenuse is 1, so the opposite side is the sine and the adjacent one is the cosine. For other angles the coordinates still exist, and they may be negative.

![A circle of radius 1 with a point P at an angle theta. The horizontal coordinate of P is the cosine and the vertical one is the sine.](/figures/unit-circle.svg)

The point lies on the circle, so $x^2 + y^2 = 1$. The fundamental identity holds for every angle:

$$
\sin^2\theta + \cos^2\theta = 1
$$

Neither the sine nor the cosine can go beyond 1 or $-1$. The tangent can be as large as you like, and it doesn't exist at 90° or 270°, where $x = 0$.

## Which signs do the ratios have?

| Quadrant | Angles | $\sin$ | $\cos$ | $\tan$ |
| --- | --- | --- | --- | --- |
| I | 0° to 90° | $+$ | $+$ | $+$ |
| II | 90° to 180° | $+$ | $-$ | $-$ |
| III | 180° to 270° | $-$ | $-$ | $+$ |
| IV | 270° to 360° | $-$ | $+$ | $-$ |

There is no need to memorize this. The sine is a height, and it is positive in the upper half. The cosine is a horizontal position, and it is positive on the right.

## How do you reduce an angle to the first quadrant?

Every angle has a **reference angle**, the acute angle between its radius and the x-axis. Its ratios are the same except for the sign.

- **Quadrant II:** the reference is $180° - \theta$. For 150° it is 30°, so $\sin 150° = \frac{1}{2}$ and $\cos 150° = -\frac{\sqrt{3}}{2}$.
- **Quadrant III:** it is $\theta - 180°$. For 225° it is 45°, so $\sin 225° = -\frac{\sqrt{2}}{2}$ and $\tan 225° = 1$.
- **Quadrant IV:** it is $360° - \theta$. For 300° it is 60°, so $\cos 300° = \frac{1}{2}$ and $\sin 300° = -\frac{\sqrt{3}}{2}$.

### What about angles larger than 360° or negative ones?

A full turn brings you back to the same point, so take away as many turns as you can. $1{,}110° = 3 \times 360° + 30°$, and its sine is $\frac{1}{2}$.

A negative angle turns clockwise. The point for $-\theta$ is the mirror image across the x-axis, so $\cos(-\theta) = \cos\theta$ and $\sin(-\theta) = -\sin\theta$.

### Which other relations can you read from the circle?

- **Supplementary angles:** $\sin(180° - \theta) = \sin\theta$ and $\cos(180° - \theta) = -\cos\theta$.
- **Complementary angles:** $\sin(90° - \theta) = \cos\theta$.
- **Opposite points:** adding 180° changes the sign of both.

## How do you find the other ratios from one?

An angle in the second quadrant has $\sin\theta = \frac{3}{5}$. Find its cosine and its tangent.

$$
\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25} \quad \Rightarrow \quad \cos\theta = -\frac{4}{5}
$$

The square root gives two signs, and the quadrant chooses the negative one. Then $\tan\theta = \frac{3/5}{-4/5} = -\frac{3}{4}$.

If you know the tangent, divide the fundamental identity by $\cos^2\theta$ and you get $1 + \tan^2\theta = \frac{1}{\cos^2\theta}$.

## How do you find the angle from a ratio?

Your calculator gives only one angle, but between 0° and 360° there are usually two. For $\sin\theta = 0.4$ it shows 23.6°. The height 0.4 is reached at another point of the circle too, at $180° - 23.6° = 156.4°$.

For $\cos\theta = 0.4$ the two angles are 66.4° and $360° - 66.4° = 293.6°$. For $\tan\theta = 2$, they are 63.4° and $63.4° + 180° = 243.4°$. Adding full turns to any of them gives infinitely many more.

## Your turn

**Why is the sine of 200° negative?** Its point on the unit circle lies 20° past the half turn, below the x-axis. The sine is the height of that point, so it is negative.

**What is $\cos 120°$?** The reference angle is 60°, and the cosine is negative in the second quadrant, so it is $-\frac{1}{2}$.

**For which angles does the tangent not exist?** For 90°, 270° and all the angles that differ from them by full turns. There the cosine is zero, and the tangent would divide by it.

**Two angles between 0° and 360° have a sine of $\frac{1}{2}$. Which ones?** They are 30° and $180° - 30° = 150°$, since both points have the same height on the circle.

**Can the sine of an angle be 1.2?** It can't. The sine is a coordinate of a point on a circle with a radius of 1, so it always lies between $-1$ and 1.

## What to take away

On the unit circle, the cosine is the horizontal coordinate and the sine is the vertical one. That definition works for any angle, and it shows the signs in each quadrant. To find the ratios of a large angle, use the acute reference angle and add the sign. When you go from a ratio back to the angle, look for the two solutions in each turn.
