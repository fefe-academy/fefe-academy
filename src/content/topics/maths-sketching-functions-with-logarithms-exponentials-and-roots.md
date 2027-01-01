---
title: "Sketching Functions with Logarithms, Exponentials and Roots"
level: 5
subject: maths
unit: "E"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The same checklist as for polynomials, but with domains that bite, one-sided limits and vertical tangents. Work through five functions from start to finish."
---
A polynomial is an open book. It lives everywhere, and it has no secrets. Functions with logarithms, exponentials and roots are more like cats: they only go where they like, they're completely different on the left and on the right, and sometimes they stop in the middle of the room for no apparent reason. But they, too, can be described with a fixed list of questions. You just have to take the first question a lot more seriously.

## The checklist

1. **Domain**: logarithm of something positive, root of something not negative, denominator not zero.
2. Zeros and sign. Symmetry or period.
3. Limits at **all** the edges of the domain. Asymptotes.
4. $f'$: rising, falling, extremes.
5. $f''$: bends and inflection points.
6. Draw, with the asymptotes first.

After each step, compare with what you already know. If $f$ goes to $+\infty$ on the right and you've just found that it's falling there, stop and look for the mistake.

![A checklist with six questions next to a curve that starts at a gap, climbs to a peak and then follows a dashed line.](/figures/catpath.svg)

## A logarithm of a quotient

**Example 1.** $f(x) = \ln\dfrac{x}{x - 2}$. Inside must be positive: $x < 0$ or $x > 2$. In the middle, there's nothing.

- Zeros: $\frac x{x - 2} = 1$: never.
- Edges: $x \to 0^-$: $\ln0^+ = -\infty$. $x \to 2^+$: $+\infty$. $x \to \pm\infty$: $\ln1 = 0$: $y = 0$.
- $f' = \frac1x - \frac1{x - 2} = \frac{-2}{x(x - 2)} < 0$ on the whole domain: always falling, no extremes.
- $f'' = -\frac1{x^2} + \frac1{(x - 2)^2} = \frac{4x - 4}{x^2(x - 2)^2}$: negative for $x < 0$, positive for $x > 2$. No inflection point, since 1 isn't in the domain.

It's symmetric with respect to the point $(1, 0)$: $f(2 - x) = -f(x)$. If you notice that, half of the work is done.

## An exponential with a quotient

**Example 2.** $f(x) = \dfrac{e^x}{x - 1}$. Domain: $x \ne 1$. No zeros, negative to the left of 1, positive to the right, and $f(0) = -1$.

- $x \to -\infty$: 0, from below. $x \to 1^-$: $-\infty$; $x \to 1^+$: $+\infty$. $x \to +\infty$: $+\infty$, without an asymptote.
- $f' = \dfrac{e^x(x - 2)}{(x - 1)^2}$: falls on $(-\infty, 1)$ and $(1, 2)$, rises after that. Minimum $(2, e^2) = (2, 7.39)$.
- $f'' = \dfrac{e^x(x^2 - 4x + 5)}{(x - 1)^3}$: the quadratic has no zeros, so the sign is that of $x - 1$.

**Example 3.** $f(x) = e^{1/x}$. Domain: $x \ne 0$. $x \to 0^+$: $e^{+\infty} = +\infty$. $x \to 0^-$: $e^{-\infty} = 0$. Two worlds on both sides of zero! $x \to \pm\infty$: 1. $f' = -\frac{e^{1/x}}{x^2} < 0$. $f'' = \frac{e^{1/x}(2x + 1)}{x^4}$: inflection point at $\left(-\frac12, e^{-2}\right) = (-0.5, 0.135)$.

![The curve e to the one over x. Left of zero it dives gently into the origin, right of zero it falls from infinity toward height one.](/figures/oneoverx.svg)

## With a root

**Example 4.** $f(x) = x\sqrt{4 - x^2}$. Domain $[-2, 2]$: closed, so it has ends, and no asymptotes at all. Odd. Zeros: 0 and $\pm2$.

- $f' = \dfrac{4 - 2x^2}{\sqrt{4 - x^2}}$: extremes at $\pm\sqrt2$: $\pm2$.
- At the ends, $f' \to -\infty$: **vertical tangents**. The curve doesn't arrive at the axis with a slant, it dives into it.
- $f'' = \dfrac{2x(x^2 - 6)}{(4 - x^2)^{3/2}}$: inflection point at 0 only.

If you add its mirror image $-f$, you get a lying figure eight, that's why it has become a symbol for infinity.

**Example 5.** $f(x) = \sqrt{x^2 - 2x}$: domain $x \le 0$ or $x \ge 2$. Asymptotes: $y = x - 1$ on the right, $y = -x + 1$ on the left. $f' = \frac{x - 1}{\sqrt{x^2 - 2x}}$: falls on the left, rises on the right, vertical tangents at 0 and 2. The zero of $f'$ would be $x = 1$, which isn't in the domain.

## All of it together

**Example 6.** $f(x) = \dfrac{\ln x}{\sqrt x}$. $x > 0$. Zero: 1. $x \to 0^+$: $-\infty$. $x \to +\infty$: 0. $f' = \dfrac{2 - \ln x}{2x\sqrt x}$: maximum at $e^2 = 7.39$, height $\frac2e = 0.736$. $f'' = \dfrac{3\ln x - 8}{4x^2\sqrt x}$: inflection at $e^{8/3} = 14.4$.

On this curve, the scale is a problem: one thing happens at 1, and the next one at 14. So choose your axes only **after** you've collected all the points.

**Example 7.** $f(x) = x^2\ln x$. $x \to 0^+$: 0. Is there a tangent at the start? $f' = x(2\ln x + 1) \to 0$: the curve starts out horizontally at the origin, with an open circle. Minimum $(0.607, -0.184)$; $f'' = 2\ln x + 3 = 0$: inflection at $e^{-3/2} = 0.223$. Calculate the limit of $f'$ at the edge: it tells you at which angle the curve gets there.

## Typical mistakes

| Mistake | Cure |
| --- | --- |
| an extreme outside the domain | cross out the forbidden region first |
| only one limit at $e^{1/x}$ or $\ln$ | treat left and right separately |
| one asymptote for both sides | do $+\infty$ **and** $-\infty$ |
| connecting the pieces across a gap | draw the vertical asymptotes first |
| forgetting vertical tangents at roots | limit of $f'$ at the edge |

## Your turn

**What's the domain of $\ln(x^2 - 9)$?** $x < -3$ or $x > 3$.

**What does $e^{1/x}$ do on both sides of 0?** From the right it goes to infinity, from the left to 0.

**How do you see a vertical tangent at the end of a curve with a root?** The limit of $f'$ there is infinite.

**A zero of $f'$ lies outside the domain. What do you do?** Ignore it. It isn't a point of the curve.

**Why should you choose the scale of the axes at the end?** Because the interesting points may be far apart, and you only know them all at the end.

## What to take away

Take the domain seriously, calculate the limits at every edge from each side, and check every new result against what you already know.
