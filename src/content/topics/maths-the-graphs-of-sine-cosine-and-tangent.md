---
title: "The Graphs of Sine, Cosine and Tangent"
level: 3
subject: maths
unit: "H"
order: 11
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Unroll the unit circle and you get a wave. Learn to read and to write its height, its length and its starting point."
---
Record the height of a rider on a Ferris wheel for ten minutes and plot it against time. You get a smooth curve that rises, falls and repeats. The same curve describes tides, musical notes, alternating current and the length of the day through the year. It is the graph of the **sine**, and three numbers are enough to fit it to any of those cases.

## Why do we measure angles in radians here?

On the x-axis you need a number, and there is a natural one. The **radian** measures an angle by the length of the arc it cuts off on a circle of radius 1. A full turn is the whole circumference, $2\pi$, so

$$
180° = \pi \text{ rad}
$$

Then $90° = \frac{\pi}{2}$, $60° = \frac{\pi}{3}$ and $45° = \frac{\pi}{4}$. One radian is about 57.3°. Set your calculator to RAD when you use these functions.

## What does the graph of the sine look like?

As the angle grows from 0, the height of the point on the unit circle rises to 1 at $\frac{\pi}{2}$, returns to 0 at $\pi$, falls to $-1$ at $\frac{3\pi}{2}$ and is back at 0 at $2\pi$. Then everything starts again.

![The graphs of sine and cosine from 0 to 4 pi. Both waves go from minus 1 to 1 and repeat every 2 pi, and the cosine is a quarter of a period ahead.](/figures/sine-cosine.svg)

| $x$ | 0 | $\frac{\pi}{2}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |
| --- | --- | --- | --- | --- | --- |
| $\sin x$ | 0 | 1 | 0 | $-1$ | 0 |
| $\cos x$ | 1 | 0 | $-1$ | 0 | 1 |

The **cosine** is the same wave, shifted by a quarter of a turn: $\cos x = \sin\left(x + \frac{\pi}{2}\right)$. Both have all the reals as their domain, $[-1, 1]$ as their range and a period of $2\pi$. The sine is odd and the cosine is even.

### Why does the tangent look so different?

The tangent is $\frac{\sin x}{\cos x}$. Where the cosine is zero, at $\frac{\pi}{2}$, $\frac{3\pi}{2}$ and so on, it doesn't exist, and the graph shoots up along a vertical asymptote. Between two of them it climbs from $-\infty$ to $\infty$. It repeats every $\pi$, twice as often as the others.

## How do you change the wave?

$$
y = A\sin(Bx + C) + D
$$

- **$A$, the amplitude**, stretches the wave vertically. It goes from $D - |A|$ to $D + |A|$.
- **$B$** squeezes it horizontally. The period is $T = \frac{2\pi}{B}$.
- **$C$** shifts it. The wave starts at $x = -\frac{C}{B}$.
- **$D$** raises the middle line.

Take $y = 3\sin(2x) + 1$. Its amplitude is 3, so it moves between $-2$ and 4. Its period is $\pi$, so it completes two waves where $\sin x$ completes one. A larger $B$ makes the wave **shorter**, and this is where most mistakes happen.

### In what order should you draw it?

Draw the middle line, mark the top and the bottom, mark one period, and divide it into four equal parts. The wave passes through the middle, the top, the middle, the bottom and the middle.

## How do you find the formula from data?

In a harbor, the water is 9 m deep at high tide and 3 m at low tide. High tide comes every 12 hours, and there is one at midnight.

- The middle line is the average: $D = \frac{9 + 3}{2} = 6$.
- The amplitude is half of the difference: $A = \frac{9 - 3}{2} = 3$.
- The period is 12 h, so $B = \frac{2\pi}{12} = \frac{\pi}{6}$.
- It starts at the top, and the cosine does too. Use it and you need no shift.

$$
h(t) = 6 + 3\cos\left(\frac{\pi}{6}t\right)
$$

A ship needs 4.5 m of water. When must it leave? Solve $6 + 3\cos\left(\frac{\pi}{6}t\right) = 4.5$, so the cosine is $-\frac{1}{2}$. The first angle is $\frac{2\pi}{3}$, and $t = 4$. The water is deep enough until 4 in the morning. By symmetry around low tide at 6, it is deep enough again from 8.

## Your turn

**What is the period of $y = \sin(4x)$?** It is $\frac{2\pi}{4} = \frac{\pi}{2}$. The factor 4 makes the wave repeat four times as often.

**How many degrees are $\frac{5\pi}{6}$ radians?** Replace $\pi$ with 180°: $\frac{5 \times 180}{6} = 150$ degrees.

**What are the largest and the smallest values of $y = 5 - 2\cos x$?** The cosine goes from $-1$ to 1, so the largest is $5 + 2 = 7$ and the smallest is $5 - 2 = 3$.

**Why does the graph of the tangent have asymptotes?** The tangent divides by the cosine. Near the angles where the cosine is zero the quotient grows without limit, and at those angles it doesn't exist.

**When should you choose a cosine instead of a sine to describe data?** When the data start at their highest or lowest value. The cosine begins at the top of its wave, so you need no horizontal shift.

## What to take away

The sine and the cosine are waves between $-1$ and 1 that repeat every $2\pi$, and the tangent repeats every $\pi$ with vertical asymptotes. In $y = A\sin(Bx + C) + D$, the amplitude is $A$, the period is $2\pi / B$, and $D$ is the middle line. To fit a wave to data, take half of the difference between the extremes, their average, and the time it takes to repeat.
