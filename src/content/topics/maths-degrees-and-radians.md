---
title: "Degrees and Radians"
level: 3
subject: maths
unit: "F"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Degrees come from ancient astronomers. Radians come from the circle itself, and with them the formulas for arcs and sectors become as simple as possible."
---
Why does a full turn have 360 degrees? Nobody forced us. Some four thousand years ago, people in Babylon liked the number 60, and a year has about 360 days. If they'd liked another number, we'd be using that now. So isn't there an angle that the circle would choose by itself?

## Lay the radius along the edge

Take a piece of string as long as the radius. Lay it along the edge of the circle. The angle that belongs to this arc is called **1 radian**.

![A circle with two radii. The arc between them is exactly as long as the radius, and the angle is labeled 1 radian, about 57.3 degrees.](/figures/oneradian.svg)

How many times does the string fit around the whole circle? The edge is $2\pi r$ long. So it fits $2\pi$ times, about 6.28. That doesn't depend on the size of the circle. So

$$
360° = 2\pi \text{ rad} \qquad 180° = \pi \text{ rad} \qquad 1 \text{ rad} = \frac{180°}{\pi} \approx 57.3°
$$

Remember only the one in the middle, $180° = \pi$. Everything else follows.

| Degrees | 30° | 45° | 60° | 90° | 120° | 180° | 270° | 360° |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Radians | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |

## Back and forth

Degrees to radians: times $\frac{\pi}{180}$. Radians to degrees: times $\frac{180}{\pi}$.

**Example 1.** $75° = 75 \cdot \frac{\pi}{180} = \frac{5\pi}{12} \approx 1.309$.

**Example 2.** $\frac{7\pi}{6}$: put 180° where the $\pi$ is. $\frac{7 \cdot 180°}{6} = 210°$.

**Example 3.** 2 rad, without any $\pi$: $2 \cdot 57.3° = 114.6°$. An angle in radians doesn't need to have a $\pi$ in it. It's a perfectly ordinary number.

A radian is a length divided by a length. So it doesn't really have a unit, and that's why you usually leave out the "rad". If you see an angle without a degree sign, it's in radians.

## The reward: simple formulas

With degrees, an arc is $\frac{\alpha}{360°} \cdot 2\pi r$. With radians, it's

$$
L = \alpha \cdot r \qquad A = \frac 12 \alpha r^2
$$

An angle of 3 rad has an arc that's three times as long as the radius. There's nothing more to know.

**Example 4.** A swing with a chain of 2.5 m goes through an angle of 80°. How far does the seat travel? $80° = 1.396$, $L = 1.396 \cdot 2.5 = 3.49$ m.

**Example 5.** A slice of watermelon with a radius of 15 cm has an arc of 12 cm. The angle's $\frac{12}{15} = 0.8$, which is 45.8°. Its area's $\frac 12 \cdot 0.8 \cdot 225 = 90$ cm². You didn't need $\pi$ anywhere.

**Example 6.** The earth's radius is 6,370 km. Two cities on the same meridian have latitudes that differ by 10°. They're $\frac{\pi}{18} \cdot 6370 = 1112$ km apart. And for one minute of arc, $\frac{1}{60}$ of a degree, it's 1.85 km. That's exactly what sailors call a **nautical mile**.

## Degrees have their own small change

A degree has 60 **minutes** ($'$), and a minute has 60 **seconds** ($''$). $23.45° = 23° 27'$, because $0.45 \cdot 60 = 27$. And $12° 15' 36'' = 12 + \frac{15}{60} + \frac{36}{3600} = 12.26°$.

## The trap in the calculator

**Example 7.** Your calculator has two settings, DEG and RAD. $\sin 30$ with DEG is 0.5. With RAD, it's $-0.988$, because 30 radians are almost five full turns. So whenever a result looks crazy, look at the top of the display first. A quick test: type $\sin 90$. If it isn't 1, you're in the wrong mode.

**Example 8.** For very small angles, something beautiful happens. In radians, $\sin 0.1 = 0.0998$. Sine and angle are nearly the same, because a tiny arc's almost straight. In degrees, that isn't true at all. This is why radians are used in all of higher mathematics.

**Example 9.** How fast does something turn? A vinyl record makes $33\frac 13$ turns a minute. That's $33.3 \cdot 2\pi = 209$ radians a minute, or 3.49 per second. A point 14 cm from the center then moves at $3.49 \cdot 14 = 48.9$ cm/s. At the inner edge, 6 cm from the center, it's only 20.9 cm/s. The angle's the same for both, and the radius does the rest. That's $L = \alpha r$ again, only with a clock next to it.

There's one more unit that you may find on your calculator, the **gradian**. It divides a right angle into 100 parts. It was invented in France, together with the meter, and today hardly anybody uses it except for some surveyors. If your results are a little bit off, and not completely crazy, maybe somebody has switched to GRAD.

## Your turn

**How many radians is 90°?** $\frac{\pi}{2}$, half of a straight angle.

**What's $\frac{\pi}{5}$ in degrees?** $\frac{180°}{5} = 36°$.

**A circle has a radius of 4. How long's the arc for an angle of 1.5 rad?** $1.5 \cdot 4 = 6$.

**Roughly how many degrees is one radian?** About 57°, a bit less than in an equilateral triangle.

**Your calculator says that $\sin 90 = 0.894$. What's wrong?** It's set to radians.

## What to take away

One radian is the angle whose arc is as long as the radius, and π radians are 180°. Then an arc is simply L = αr, and a sector A = ½αr².
