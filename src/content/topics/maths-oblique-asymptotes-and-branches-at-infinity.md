---
title: "Oblique Asymptotes and Branches at Infinity"
level: 5
subject: maths
unit: "E"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Far away from the origin, many curves turn into straight lines. Learn to find slanted asymptotes, to say on which side the curve runs, and what happens when there's no line at all."
---
When an airplane is still far from the airport, it gets in line with the runway and glides along a slanted path toward the ground. Seen from a distance, its path and that line can hardly be told apart. Curves do this, too. Near the origin, they twist and turn, and far out, they calm down and follow a line. If you know that line, you know half of the picture before you've calculated a single point.

## Three kinds

| Asymptote | Where it comes from |
| --- | --- |
| vertical $x = a$ | $\displaystyle\lim_{x\to a}f(x) = \pm\infty$ |
| horizontal $y = k$ | $\displaystyle\lim_{x\to\pm\infty}f(x) = k$ |
| oblique $y = mx + n$ | $m = \displaystyle\lim_{x\to\pm\infty}\frac{f(x)}x$, $\quad n = \displaystyle\lim_{x\to\pm\infty}\left(f(x) - mx\right)$ |

For the oblique one, **both** limits have to exist, and $m$ mustn't be zero. If $m = 0$, it's horizontal, or there's none. On one side, there can't be a horizontal and an oblique one at the same time. But the two sides are independent of each other.

**Example 1.** $f(x) = \dfrac{2x^2 + 3x - 1}{x + 1}$. $m = \lim\frac{2x^2 + \dots}{x^2 + x} = 2$. $n = \lim\left(\frac{2x^2 + 3x - 1}{x + 1} - 2x\right) = \lim\frac{x - 1}{x + 1} = 1$. So $y = 2x + 1$.

![A curve with a vertical dashed line and a slanted dashed line. Far out on both sides, the curve hugs the slanted one.](/figures/slantline.svg)

## With a division, it's faster

For a quotient of polynomials, divide. The quotient is the asymptote, and the remainder tells you the side.

**Example 2.** $\dfrac{2x^2 + 3x - 1}{x + 1} = 2x + 1 - \dfrac2{x + 1}$. The line is $2x + 1$. The rest is negative for large $x$: the curve runs **below** the line on the right. On the left, the rest is positive: **above**.

When does a rational function have an oblique asymptote? When the degree on top is **exactly one more** than the degree below. If they're equal, it's horizontal. If the top's degree is higher by 2, then the curve follows a parabola.

**Example 3.** $\dfrac{x^3 + 1}x = x^2 + \dfrac1x$: no straight asymptote, but far out, it's $y = x^2$. That's called a **parabolic branch**, and close to zero it's a hyperbola.

**Example 4.** $f(x) = \dfrac{x^3}{x^2 - 4} = x + \dfrac{4x}{x^2 - 4}$: oblique $y = x$; vertical $x = \pm2$. Does the curve cut its asymptote? $\frac{4x}{x^2 - 4} = 0$: at $x = 0$. Yes! An asymptote only says something about far away. In the middle, the curve may cross it as often as it likes.

## Roots

**Example 5.** $f(x) = \sqrt{x^2 + 4x}$. To the right: $m = \lim\frac{\sqrt{x^2 + 4x}}x = 1$, $n = \lim(\sqrt{x^2 + 4x} - x) = 2$: $y = x + 2$. To the left: $m = -1$ (because $\sqrt{x^2} = -x$), $n = \lim(\sqrt{x^2 + 4x} + x) = -2$: $y = -x - 2$. Two different asymptotes. Always do both sides with roots and exponentials!

**Example 6.** $y = \sqrt{x^2 + 4x}$ squared is $y^2 = (x + 2)^2 - 4$, so it's half a hyperbola. Of course it has two slanted asymptotes. It was one all along.

**Example 7.** $f(x) = \sqrt x$: $m = \lim\frac{\sqrt x}x = 0$, but $n = \lim\sqrt x = \infty$. So there's no asymptote. The curve gets flatter and flatter, and still it never settles at a height. $\ln x$ does the same.

## Exponentials and logarithms

**Example 8.** $f(x) = x + e^{-x}$. Right: $f(x) - x = e^{-x} \to 0$: $y = x$. Left: $\frac{f(x)}x \to -\infty$: none. The curve always runs above the line.

**Example 9.** $f(x) = xe^{1/x}$. $m = \lim e^{1/x} = 1$. $n = \lim x\left(e^{1/x} - 1\right) = 1$. So $y = x + 1$ on both sides. And at 0: from the right $+\infty$, from the left 0. So there's a vertical asymptote on one side only.

**Example 10.** $f(x) = \ln(1 + e^x)$. Left: $\ln1 = 0$, so $y = 0$. Right: $\ln(1 + e^x) = \ln\left(e^x(1 + e^{-x})\right) = x + \ln(1 + e^{-x})$: $y = x$. A gentle bend from one line to the other. Artificial brains use this curve as a switch.

**Example 11.** $f(x) = x\arctan x$. Right: $m = \frac\pi2$; $n = \lim x\left(\arctan x - \frac\pi2\right) = \lim-x\arctan\frac1x = -1$: $y = \frac\pi2x - 1$. Left, by symmetry: $y = -\frac\pi2x - 1$.

![Four curves far to the right: one flattening toward a horizontal line, one following a slanted line, one like a root that flattens without a line, and one racing upward.](/figures/branches.svg)

## What if there's no line?

| For $x \to +\infty$ | The branch |
| --- | --- |
| $f \to k$ | horizontal asymptote |
| $f \to \infty$, $\frac fx \to m \ne 0$, $f - mx \to n$ | oblique asymptote |
| $f \to \infty$, $\frac fx \to 0$ | flattens, like $\sqrt x$ or $\ln x$ |
| $f \to \infty$, $\frac fx \to \infty$ | gets steeper, like $x^2$ or $e^x$ |
| $f \to \infty$, $\frac fx \to m$, $f - mx \to \infty$ | the direction's fixed, but there's no line, like $x + \ln x$ |

**Example 12.** $f(x) = x + \ln x$: $m = 1 + \lim\frac{\ln x}x = 1$, but $n = \lim\ln x = \infty$. It has the direction of $y = x$, but it drifts away from each such line, slower and slower. So $m$ alone isn't enough.

## With parameters

**Example 13.** Find $a$ and $b$ so that $f(x) = \dfrac{ax^2 + bx + 1}{x - 2}$ has the asymptote $y = 3x + 5$. Multiply back: $(3x + 5)(x - 2) + r = 3x^2 - x - 10 + r$: $a = 3$, $b = -1$, $r = 11$.

To write it up: first the domain, then the limits at the edges of the domain, then both infinities, and in each case say on which side the curve runs. Later, when you draw, that's the information you'll actually need.

## Your turn

**How do you find the slope of an oblique asymptote?** $m = \lim \frac{f(x)}{x}$ for $x \to \pm\infty$.

**When does a quotient of polynomials have an oblique asymptote?** When the degree of the numerator is exactly one more than that of the denominator.

**Can a curve cross its oblique asymptote?** Yes. The asymptote only describes what happens far away.

**Why do you treat both sides separately with $\sqrt{x^2 + 1}$?** Because $\sqrt{x^2}$ is $x$ on the right and $-x$ on the left, so the slopes are 1 and $-1$.

**$\frac{f(x)}{x} \to 1$ and $f(x) - x \to \infty$. Is there an asymptote?** No. The direction is fixed, but there's no line.

## What to take away

m is the limit of f(x)/x and n is the limit of f(x) − mx. Do both sides, divide polynomials, and use the sign of the rest to see whether the curve is above or below.
