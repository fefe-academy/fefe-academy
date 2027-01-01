---
title: "Radians, Arcs and the Unit Circle"
level: 4
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Degrees were invented by people, radians by the circle itself. Learn to measure angles with arcs, and to read sine and cosine off a circle of radius 1."
---
Why does a full turn have 360 degrees? Nobody knows for certain. Probably because people in Babylon liked the number 60, and because a year has about 365 days. So it's only a habit. If we ever meet beings from another planet, they won't know degrees. But there's one way to measure angles that they'd have as well, because you don't need anything for it but the circle: how many radii fit along the arc?

## The radian

Take a piece of string as long as the radius, and lay it along the circle. The angle you get is **1 radian**. In general,

$$
\alpha = \frac{\text{arc}}{\text{radius}} \qquad \Rightarrow \qquad s = r\alpha
$$

![A circle with an arc that is as long as the radius. The angle at the center is marked as 1 radian.](/figures/radiandef.svg)

The whole circle has the length $2\pi r$, so it's $2\pi$ radians: $360° = 2\pi$, $180° = \pi$.

$$
1\ \text{rad} = \frac{180°}{\pi} = 57.3°
$$

| Degrees | 30 | 45 | 60 | 90 | 120 | 180 | 270 | 360 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Radians | $\frac\pi 6$ | $\frac\pi 4$ | $\frac\pi 3$ | $\frac\pi 2$ | $\frac{2\pi}{3}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |

**Example 1.** $150° = 150 \cdot \frac{\pi}{180} = \frac{5\pi}{6}$. And $\frac{7\pi}{4} = 7 \cdot 45° = 315°$. For the nice ones, just replace $\pi$ by 180°.

**Example 2.** 2.5 rad are $143.2°$. If there's no degree sign, it means radians, and $\sin 30$ isn't $\frac 12$ then, but $-0.988$. Look at the setting of your calculator, every single time.

## Arcs and sectors

$$
s = r\alpha \qquad A = \frac 12r^2\alpha
$$

With degrees, both of them would need a clumsy $\frac{\pi}{180}$. 

**Example 3.** A pendulum of 80 cm swings through 0.35 rad. The tip moves $0.8 \cdot 0.35 = 0.28$ m.

**Example 4.** A piece of pizza with the radius 15 cm and an arc of 12 cm: $\alpha = 0.8$ rad, $A = \frac 12 \cdot 225 \cdot 0.8 = 90$ cm². That's also $\frac 12 \cdot r \cdot s$, as if it were a triangle.

**Example 5.** Two cities are on the same meridian, 9° of latitude apart. $9° = 0.157$ rad: $6371 \cdot 0.157 = 1{,}001$ km.

**Example 6.** A segment of a circle is a sector without its triangle: $A = \frac 12r^2(\alpha - \sin\alpha)$. With $r = 10$ and $\alpha = \frac\pi 3$: $50(1.0472 - 0.8660) = 9.06$.

## The unit circle

Put a circle with radius 1 around the origin, and turn through $\alpha$ from the positive $x$-axis, counterclockwise. You arrive at the point

$$
P = (\cos\alpha, \sin\alpha)
$$

![The unit circle with a point in the second quadrant. Its horizontal coordinate is the cosine, its height is the sine, and the signs of both are written in each quadrant.](/figures/unitall.svg)

So sine is the height, and cosine is what's to the side. That's true for **every** angle, even for 200° or for $-5$ rad, where no right triangle would fit.

- $\sin^2\alpha + \cos^2\alpha = 1$, because $P$ is on the circle.
- $-1 \le \sin\alpha \le 1$.
- $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$ is the slope of the line through $P$.

| Quadrant | sin | cos | tan |
| --- | --- | --- | --- |
| I | + | + | + |
| II | + | − | − |
| III | − | − | + |
| IV | − | + | − |

**Example 7.** $\sin\alpha = 0.6$ and $\alpha$ is in the second quadrant. $\cos^2\alpha = 0.64$, and there, it's negative: $\cos\alpha = -0.8$, $\tan\alpha = -0.75$.

**Example 8.** After a full turn, you're back: $\sin(\alpha + 2\pi) = \sin\alpha$. So $\sin\frac{25\pi}{6} = \sin\left(4\pi + \frac\pi 6\right) = \frac 12$.

## Why the radian is the natural one

**Example 9.** For small angles, $\sin x \approx x$, if it's in radians: $\sin 0.1 = 0.0998$. In the picture, the height and the arc are nearly the same length. In degrees, this would be wrong. And that's the reason why the derivative of the sine will be the cosine, without any factor in front.

**Example 10.** A full moon is 3,474 km wide and 384,400 km away. So it looks $\frac{3474}{384400} = 0.00904$ rad $= 0.52°$ wide. Your thumb at arm's length is four times as wide.

**Example 11.** Something that turns: $\omega = \frac{\alpha}{t}$. A wheel with $r = 0.35$ m that makes 3 turns per second has $\omega = 6\pi = 18.85$ rad/s, and the bicycle goes $v = \omega r = 6.6$ m/s. In physics, this formula only works with radians.

**Example 12.** The Earth goes once around the Sun in 365.25 days, so $\omega = \frac{2\pi}{365.25} = 0.0172$ rad a day, which is nearly exactly 1°. At a distance of 150 million km, that's an arc of 2.6 million km each day. You're sitting quietly on your chair while it happens.

## Your turn

**How many radians are 180°?** $\pi$.

**What is 1 radian?** The angle whose arc is as long as the radius, about 57.3°.

**What's the arc of 1.2 rad in a circle of radius 5 cm?** 6 cm.

**Which coordinate of the point on the unit circle is the sine?** The second one, its height.

**Where are the sine and the cosine both negative?** In the third quadrant.

## What to take away

An angle in radians is arc divided by radius, so s = rα. On the unit circle, every angle has a point, and its coordinates are the cosine and the sine.
