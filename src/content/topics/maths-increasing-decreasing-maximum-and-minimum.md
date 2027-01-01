---
title: "Increasing, Decreasing, Maximum and Minimum"
level: 4
subject: maths
unit: "I"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The sign of the derivative tells you where a function climbs and falls. Use it to find peaks, valleys and the best possible design."
---
A mountain road climbs, reaches a pass and goes down. At the pass, for an instant, it is flat. If you could only feel the slope under your feet with your eyes closed, you would still know when you had reached the top: the slope was positive, became zero and turned negative. A derivative gives you those feet.

## What does the sign of $f'$ mean?

- $f'(x) > 0$ on an interval: $f$ **increases** there.
- $f'(x) < 0$ on an interval: $f$ **decreases** there.

The places where the sign may change are the **critical points**: where $f'(x) = 0$ and where $f$ or $f'$ doesn't exist.

## How do you find the intervals?

1. Find the domain.
2. Differentiate and factor.
3. Solve $f'(x) = 0$.
4. Study the sign of $f'$ between the critical points.

**Example.** $f(x) = x^3 - 6x^2 + 9x + 1$.

$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$. The critical points are 1 and 3.

| | $(-\infty, 1)$ | $(1, 3)$ | $(3, \infty)$ |
| --- | --- | --- | --- |
| test value | 0 | 2 | 4 |
| $f'$ | $+9$ | $-3$ | $+9$ |
| $f$ | increases | decreases | increases |

At $x = 1$ the function stops climbing and begins to fall, so (1, 5) is a **relative maximum**. At $x = 3$ it is the other way around: (3, 1) is a **relative minimum**.

"Relative" means compared with the points nearby. This function goes up to infinity, so 5 isn't its largest value of all.

### Does $f'(x) = 0$ always mean a maximum or a minimum?

It doesn't. For $f(x) = x^3$, $f'(x) = 3x^2$ is zero at 0, but it is positive on both sides. The function pauses and keeps climbing. What matters is the **change of sign**.

And there can be a minimum without a zero derivative. $|x|$ has one at 0, where it isn't differentiable.

## Can the second derivative decide?

Yes, often faster. The second derivative $f''$ is the derivative of $f'$. If $f'(a) = 0$:

- $f''(a) < 0$: maximum. The slope is decreasing, from positive to negative.
- $f''(a) > 0$: minimum.
- $f''(a) = 0$: no conclusion, so return to the table of signs.

In the example, $f''(x) = 6x - 12$, with $f''(1) = -6$ and $f''(3) = 6$. The result is the same.

## What about functions with gaps?

For $f(x) = \dfrac{x^2}{x - 2}$, $f'(x) = \dfrac{x^2 - 4x}{(x - 2)^2}$. The zeros are 0 and 4, and the function doesn't exist at 2. All three divide the line. The signs are $+$ up to 0, $-$ from 0 to 2, $-$ from 2 to 4, and $+$ after 4.

There is a maximum at (0, 0) and a minimum at (4, 8). The minimum is higher than the maximum, which is possible because they are on different branches. Write the decreasing intervals separately, $(0, 2)$ and $(2, 4)$, because the function jumps at the gap.

## How do you find the best solution to a real problem?

These are **optimization** problems. The method is always the same:

1. Draw and name the unknowns.
2. Write the quantity you want to make as large or small as possible.
3. Use the condition of the problem to leave a **single** variable.
4. Find the domain, differentiate and solve $f'(x) = 0$.
5. Prove that it is a maximum or a minimum, and answer the question.

**Example.** A can must hold 500 cm³. Which dimensions need the least metal?

The surface is $A = 2\pi r^2 + 2\pi rh$, and the condition is $\pi r^2 h = 500$, so $h = \dfrac{500}{\pi r^2}$. With one variable:

$$
A(r) = 2\pi r^2 + \frac{1{,}000}{r} \quad \Rightarrow \quad A'(r) = 4\pi r - \frac{1{,}000}{r^2} = 0 \quad \Rightarrow \quad r^3 = \frac{250}{\pi}
$$

So $r = 4.30$ cm and $h = 8.60$ cm. The second derivative, $4\pi + \frac{2{,}000}{r^3}$, is positive, so it is a minimum. The best can is as tall as it is wide.

### What if the domain is a closed interval?

The largest value may be at an end, where the derivative isn't zero. To find the **absolute** maximum of $x^3 - 6x^2 + 9x + 1$ on $[0, 5]$, compare the critical points and the ends: $f(0) = 1$, $f(1) = 5$, $f(3) = 1$, $f(5) = 21$. It is 21, at the end.

## Your turn

**What do you know about a function if its derivative is negative on $(2, 6)$?** It decreases on all of that interval, since the slope of its graph is negative at every point.

**Why isn't $f'(a) = 0$ enough to have a maximum or a minimum?** The derivative may keep the same sign on both sides, as in $x^3$ at 0. There has to be a change of sign.

**What does a positive second derivative tell you at a critical point?** The slope is growing, so it goes from negative to positive, and the point is a minimum.

**Why do you include the points where the function doesn't exist in the table of signs?** The derivative can change its sign from one side of a gap to the other, so the gap also separates intervals.

**In an optimization problem, why do you need the extra condition?** The quantity usually depends on two variables. The condition lets you write one in terms of the other and leaves a function you can differentiate.

## What to take away

The function increases where $f'$ is positive and decreases where it is negative. A maximum or a minimum needs a change of sign, or a second derivative that isn't zero. To optimize, write the quantity with one variable, find the critical points inside the domain, and compare with the ends when the interval is closed. Finish by answering in words what the problem asked.
