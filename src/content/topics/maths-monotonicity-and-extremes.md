---
title: "Monotonicity and Extremes"
level: 5
subject: maths
unit: "E"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The sign of the derivative says where a function rises and falls, and every change of sign is a peak or a valley. Learn the careful version, with domains, corners and ends."
---
Your phone records a hike: up, down, up again. If you only look at whether the slope is positive or negative, you can say exactly where the passes and the valleys were, without knowing a single height. With functions, it's the same, and everybody's done it before. But there are traps: a place where the slope is zero and nothing happens, a peak where there's no slope at all, and a gap in the path that you walk right across if you aren't careful.

## The sign of the derivative

- $f' > 0$ on an interval: $f$ is increasing there.
- $f' < 0$ on an interval: $f$ is decreasing there.

Why? By the **mean value theorem**, $f(b) - f(a) = f'(c)(b - a)$ for some $c$ in between. If $f'$ is always positive, then $f(b) > f(a)$. That's a proof, and not just a picture.

**The method:** find the domain, the zeros of $f'$ and the places where $f'$ doesn't exist. They cut the line into pieces. Test the sign on each piece.

**Example 1.** $f(x) = x^4 - 8x^2 + 3$. $f' = 4x(x - 2)(x + 2)$.

| | $(-\infty, -2)$ | $(-2, 0)$ | $(0, 2)$ | $(2, \infty)$ |
| --- | --- | --- | --- | --- |
| $f'$ | $-$ | $+$ | $-$ | $+$ |
| $f$ | falls | rises | falls | rises |

Minima at $(\pm2, -13)$, a maximum at $(0, 3)$.

![A hiking profile with rising and falling pieces. Below it, a strip shows plus where the path rises and minus where it falls.](/figures/signtrail.svg)

## Peaks and valleys

A **local maximum** is a point that's at least as high as everything close by. If $f$ has a derivative there, it must be zero (Fermat). But the other way around, it isn't true.

**Example 2.** $f(x) = x^3$: $f'(0) = 0$, and the curve rises before and after. No extreme. What counts is the **change of sign** of $f'$.

| $f'$ changes | You've got |
| --- | --- |
| $+ \to -$ | a local maximum |
| $- \to +$ | a local minimum |
| no change | nothing, or a flat spot |

The **second derivative test** is often quicker: $f'(a) = 0$ and $f''(a) < 0$: maximum; $f''(a) > 0$: minimum; $f''(a) = 0$: **it says nothing**.

**Example 3.** $f(x) = x^4$: $f''(0) = 0$, and there's a minimum. $f(x) = -x^4$: a maximum. $f(x) = x^3$: neither. So if the second derivative is zero, go back to the signs of $f'$. Or go on: the first derivative that isn't zero decides. If its order is even, it's an extreme; if it's odd, it's an inflection point.

## Where the domain bites

**Example 4.** $f(x) = \dfrac{x^2}{x - 1}$. $f' = \dfrac{x(x - 2)}{(x - 1)^2}$. The points are 0, **1** and 2. The sign: $+$, $-$, $-$, $+$. Maximum $(0, 0)$, minimum $(2, 4)$. Notice: the maximum is **lower** than the minimum! That's possible because there's a gap between them.

And don't write "decreasing on $(0, 2)$". It falls on $(0, 1)$ and on $(1, 2)$, but $f(0.5) = -0.5$ and $f(1.5) = 4.5$. Across the gap, it has gone up. List the intervals separately.

**Example 5.** $f(x) = \ln x - x$: only for $x > 0$. $f' = \frac{1 - x}x$: maximum $(1, -1)$. So $\ln x \le x - 1$ for all $x > 0$. An extreme just gave you an inequality for free.

**Example 6.** $f(x) = x^2\ln x$: $f' = x(2\ln x + 1) = 0$: $x = e^{-1/2} = 0.607$: minimum $-\frac1{2e} = -0.184$. The factor $x$ gives 0, but that isn't in the domain.

## Without a derivative

**Example 7.** $f(x) = \sqrt[3]{x^2}$: $f' = \frac2{3\sqrt[3]x}$. At 0, it doesn't exist, but the sign changes from $-$ to $+$: a minimum, with a sharp tip.

**Example 8.** $f(x) = |x^2 - 2x - 3|$. The parabola has its zeros at $-1$ and 3 and its vertex at $(1, -4)$. Folded up: minima $(-1, 0)$ and $(3, 0)$, where there's a corner, and a maximum $(1, 4)$. If you only look for $f' = 0$, you'll miss two of the three.

![Three curves side by side: a smooth hill with a horizontal tangent, a sharp tip without a tangent, and a flat spot where the curve keeps rising.](/figures/cornerpeaks.svg)

## Local and absolute

On a closed interval, compare all the candidates and the ends. On an open one, look at the limits at the ends.

**Example 9.** $f(x) = x\,e^{-x^2}$ on all of $\mathbb R$. $f' = (1 - 2x^2)e^{-x^2}$: $x = \pm\frac1{\sqrt2}$, $f = \pm0.429$. At both ends, it goes to 0. So these are even the absolute extremes.

**Example 10.** $f(x) = x^3 - 3x$: a local maximum 2, but $f(x) \to +\infty$. So there's no absolute one.

## With parameters

**Example 11.** For which $a$ is $f(x) = x^3 + ax^2 + 3x$ increasing everywhere? $f' = 3x^2 + 2ax + 3 \ge 0$ for all $x$: $4a^2 - 36 \le 0$: $-3 \le a \le 3$. At $a = 3$, $f' = 3(x + 1)^2$: there's one flat spot, and it still rises.

**Example 12.** $f(x) = ax + \frac bx$ has a minimum at $(2, 8)$. $2a + \frac b2 = 8$, $a - \frac b4 = 0$: $a = 2$, $b = 8$. Check: $f'' = \frac{16}{x^3} > 0$ at 2 ✓. Always check the kind. The equations only say that the slope's zero, and it could just as well have been a maximum.

## Your turn

**$f'(3) = 0$. Is there an extreme at 3?** Not necessarily. $f'$ has to change its sign there.

**Can there be an extreme where $f'$ doesn't exist?** Yes, at a corner or a sharp tip, if the function's defined there and the sign of $f'$ changes.

**$f'(a) = 0$ and $f''(a) = 0$. What now?** Look at the sign of $f'$ on both sides, or at the next derivatives.

**Can a local minimum be higher than a local maximum?** Yes. It happens easily if there's a gap in the domain, as with $\frac{x^2}{x - 1}$.

**Why do you list the intervals of decrease separately?** Because between them there may be a gap, and across it the function isn't decreasing.

## What to take away

Domain, zeros of f', places without f'. Test the sign of each piece. A change of sign is a peak or a valley, and no change is nothing.
