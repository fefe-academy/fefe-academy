---
title: "Barrow's Rule and the Properties of the Integral"
level: 5
subject: maths
unit: "G"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The definite integral as a signed area, its rules, and the shortcut that makes it easy to calculate. Learn to use symmetry, to split at the corners and to avoid the classic traps."
---
Isaac Barrow was a professor in Cambridge who knew that finding tangents and finding areas were two sides of the same coin. In 1669, he gave up his chair, and a 26-year-old was allowed to sit on it. The young man's name was Newton. Today, hardly anyone knows Barrow. But in many countries, his name is on the one rule that saves everybody from adding up a million thin strips.

## What it is

$\displaystyle\int_a^bf(x)\,dx$ is the limit of thin rectangles between the curve and the axis, and areas **below** the axis count as negative. It's a number, not a function.

**Barrow's rule:** if $F' = f$ and $f$ is continuous on $[a, b]$,

$$
\int_a^bf(x)\,dx = F(b) - F(a) = \Big[F(x)\Big]_a^b
$$

**Example 1.** $\displaystyle\int_1^4\left(\sqrt x - \frac2x\right)dx = \left[\frac23x\sqrt x - 2\ln x\right]_1^4 = \frac{16}3 - 2\ln4 - \frac23 = \frac{14}3 - 4\ln2 = 1.89$.

You don't need the $+\,C$: it would be there twice and cancel. And put the second value in **brackets**. $F(b) - F(a)$ with a negative $F(a)$ is where most of the sign errors happen.

![Three pictures of the area under a curve: with five broad rectangles, with twenty thin ones, and completely filled.](/figures/striplimit.svg)

## The rules

| Rule | |
| --- | --- |
| swapping the limits | $\int_b^af = -\int_a^bf$ |
| equal limits | $\int_a^af = 0$ |
| cutting into pieces | $\int_a^bf + \int_b^cf = \int_a^cf$ |
| sums and numbers | $\int_a^b(kf + g) = k\int_a^bf + \int_a^bg$ |
| comparing | $f \le g \Rightarrow \int_a^bf \le \int_a^bg$ |
| bounds | $m(b - a) \le \int_a^bf \le M(b - a)$ |

**Example 2.** $\int_0^5f = 7$, $\int_0^2f = 3$, $\int_0^5g = -1$. Then $\int_2^5f = 7 - 3 = 4$, and $\int_0^5(2f - 3g) = 14 + 3 = 17$. And $\int_5^2f = -4$. You know nothing about $f$ itself, and it still works.

What isn't allowed: $\int fg \ne \int f\cdot\int g$. Test it with $f = g = x$ on $[0, 1]$: $\frac13$ and $\frac14$.

**Example 3.** Without calculating: $\displaystyle\int_0^1e^{-x^2}\,dx$ lies between $e^{-1} = 0.37$ and 1, since that's the smallest and the largest height, and the width is 1. The real value's 0.747. When an integral can't be solved, you can still put it in a cage.

## Symmetry does the work

- $f$ **odd**: $\displaystyle\int_{-a}^af = 0$.
- $f$ **even**: $\displaystyle\int_{-a}^af = 2\int_0^af$.
- $f$ has the **period** $T$: the integral over a whole period is the same wherever you start.

**Example 4.** $\displaystyle\int_{-3}^3\left(x^5\cos x + 2x^2\right)dx$. The first part is odd: zero. The second: $4\int_0^3x^2\,dx = 36$. If you begin with parts here, you'll be busy for five rounds and then find out that it's zero.

**Example 5.** $\displaystyle\int_0^{2\pi}\sin^2x\,dx = \int_0^{2\pi}\cos^2x\,dx$, since it's the same curve, only shifted. Together they give $\int1 = 2\pi$. So each of them is $\pi$. Done, without any antiderivative.

![On the left an odd curve: its area on one side of zero is red, on the other side blue, and they cancel. On the right an even curve with two equal blue areas.](/figures/oddeven.svg)

## In pieces

**Example 6.** $\displaystyle\int_0^3|x^2 - 2x|\,dx$. Inside, the sign changes at 2. $\displaystyle\int_0^2(2x - x^2)\,dx + \int_2^3(x^2 - 2x)\,dx = \frac43 + \frac43 = \frac83$. Without the absolute value, it's 0.

**Example 7.** $f(x) = x^2$ for $x \le 1$ and $2 - x$ for $x > 1$: $\displaystyle\int_0^2f = \frac13 + \frac12 = \frac56$. The seam is a limit for both pieces. A jump at the seam wouldn't matter either, because a single line has no area.

## The trap

**Example 8.** $\displaystyle\int_{-1}^1\frac{dx}{x^2} = \left[-\frac1x\right]_{-1}^1 = -1 - 1 = -2$. Negative? The function is positive everywhere! What went wrong? At 0, the function isn't continuous, it isn't even bounded. So Barrow's rule **may not be used**. Always look first if there's a hole between the limits.

**Example 9.** $\displaystyle\int_2^5\frac{dx}{x - 1} = \ln4$ is fine. $\displaystyle\int_0^5\frac{dx}{x - 1}$ isn't.

## With substitution and parts

**Example 10.** $\displaystyle\int_0^{\pi/2}\frac{\cos x}{1 + \sin x}\,dx = \left[\ln(1 + \sin x)\right]_0^{\pi/2} = \ln2$. 

**Example 11.** $\displaystyle\int_0^1xe^{2x}\,dx = \left[\frac x2e^{2x}\right]_0^1 - \int_0^1\frac12e^{2x}\,dx = \frac{e^2}2 - \frac{e^2 - 1}4 = \frac{e^2 + 1}4 = 2.10$.

## Finding an unknown

**Example 12.** For which $a > 0$ is $\displaystyle\int_0^a(2x - 3)\,dx = 4$? $a^2 - 3a - 4 = 0$: $a = 4$. ($a = -1$ isn't allowed.)

**Example 13.** Find a parabola $f(x) = ax^2 + bx$ with $f(1) = 5$ and $\int_0^1f = 2$. $a + b = 5$, $\frac a3 + \frac b2 = 2$: $2a + 3b = 12$: $b = 2$, $a = 3$.

**In physics,** the integral of a rate gives the total change. The integral of the velocity is the change of position. If a velocity is $v(t) = 6t - t^2$ m/s, then from 0 to 9 s, the change of position is $\left[3t^2 - \frac{t^3}3\right]_0^9 = 243 - 243 = 0$. The thing is back where it started. But it has traveled $36 + 36 = 72$ m. The signed area and the total area answer two different questions.

## Your turn

**What do you need before you may use Barrow's rule?** The function has to be continuous on the whole closed interval.

**What's $\int_{-5}^{5} \sin^3 x \, dx$?** 0, because the function is odd.

**$\int_1^4 f = 6$ and $\int_3^4 f = 8$. What's $\int_1^3 f$?** $6 - 8 = -2$.

**Why don't you need the constant $C$?** It appears in $F(b)$ and in $F(a)$, and it cancels.

**How do you integrate $|f|$?** Find the zeros of $f$, cut there, and change the sign of the negative pieces.

## What to take away

Antiderivative at the top minus antiderivative at the bottom, but only if there's no hole in between. Use symmetry first, and cut at corners and absolute values.
