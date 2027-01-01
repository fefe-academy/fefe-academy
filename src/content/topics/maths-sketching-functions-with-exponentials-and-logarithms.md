---
title: "Sketching Functions with Exponentials and Logarithms"
level: 4
subject: maths
unit: "I"
order: 12
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A medicine in your blood, a bell, a dying vibration: how to draw functions with e and ln, from the domain to the last inflection point."
---
You swallow a pill. For a while, nothing happens. Then the amount in your blood rises, fast at first. After an hour and a half, it's at the top. And then it falls, slowly, with a long tail until the next morning. If you wanted to draw that without a single number, what would it look like? A steep climb, a round peak, and a long slide. There's a formula with exactly this shape, and it only has one $x$ and one $e$.

## The program

1. Domain, and symmetry
2. Zeros and the $y$-intercept
3. Limits at the edges: asymptotes
4. $f' = 0$: maximums, minimums, where it rises and falls
5. $f'' = 0$: inflection points
6. Draw

Two things help enormously: $e^x$ is **never zero** and always positive, and in limits, the exponential **beats** every power, while the logarithm **loses** to every power:

$$
\lim_{x \to \infty}\frac{x^n}{e^x} = 0 \qquad \lim_{x \to \infty}\frac{\ln x}{x} = 0 \qquad \lim_{x \to 0^+}x\ln x = 0
$$

## The pill

**Example 1.** $f(x) = xe^{-x}$.
- Domain $\mathbb R$. Zero: only $x = 0$.
- $x \to +\infty$: $\frac{x}{e^x} \to 0$: asymptote $y = 0$. $x \to -\infty$: $-\infty$.
- $f'(x) = e^{-x}(1 - x)$: zero at $x = 1$; positive before, negative after: maximum $\left(1, \frac 1e\right) = (1, 0.37)$.
- $f''(x) = e^{-x}(x - 2)$: inflection at $\left(2, \frac{2}{e^2}\right) = (2, 0.27)$.

![The graph of x times e to the minus x: it rises steeply from the origin, has its peak at 1, an inflection point at 2, and a long tail.](/figures/pillcurve.svg)

Did you notice it? Factor out the exponential, and only the parenthesis decides.

## The bell

**Example 2.** $f(x) = e^{-x^2}$. Even, always positive, $f(0) = 1$, asymptote $y = 0$ on both sides. $f' = -2xe^{-x^2}$: maximum at 0. $f'' = e^{-x^2}(4x^2 - 2)$: inflection at $x = \pm\frac{1}{\sqrt 2} = \pm 0.71$, at the height $e^{-1/2} = 0.61$. This is Gauss's curve, and half of statistics lives under it.

**Example 3.** $f(x) = (x^2 - 3)e^x$. Zeros $\pm\sqrt 3$. $f' = (x^2 + 2x - 3)e^x = (x + 3)(x - 1)e^x$: maximum at $-3$: $\frac{6}{e^3} = 0.30$; minimum at 1: $-2e = -5.4$. Left asymptote $y = 0$, right $+\infty$.

| $x$ | $-\infty$ | | $-3$ | | 1 | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f'$ | | + | 0 | − | 0 | + | |
| $f$ | 0 | rises | 0.30 | falls | $-5.4$ | rises | $+\infty$ |

Make a table like this one. It turns calculations into a picture.

## With logarithms

**Example 4.** $f(x) = x\ln x$. Domain $x > 0$. At the edge: $x\ln x \to 0$. So it doesn't run down the wall, it ends at the origin. Zero: $x = 1$. $f' = \ln x + 1 = 0$: $x = \frac 1e$: minimum $-\frac 1e$. $f'' = \frac 1x > 0$: always curved upward.

**Example 5.** $f(x) = \frac{\ln x}{x}$. Domain $x > 0$. $x \to 0^+$: $\frac{-\infty}{0^+} = -\infty$: vertical asymptote. $x \to \infty$: 0. Zero: 1. $f' = \frac{1 - \ln x}{x^2}$: maximum at $x = e$: $\frac 1e$. $f'' = \frac{2\ln x - 3}{x^3}$: inflection at $e^{3/2} = 4.48$.

![The graph of the logarithm of x divided by x: it comes from minus infinity, crosses the axis at 1, has its peak at e, and then falls very slowly toward zero.](/figures/lnoverx.svg)

With this curve, you can settle an old argument: is $e^\pi$ larger, or $\pi^e$? Since the peak's at $e$, $\frac{\ln e}{e} > \frac{\ln\pi}{\pi}$, so $\pi > e\ln\pi$, and $e^\pi > \pi^e$.

**Example 6.** $f(x) = \ln(x^2 + 1)$. Domain $\mathbb R$, even, minimum $(0, 0)$. $f' = \frac{2x}{x^2 + 1}$, $f'' = \frac{2 - 2x^2}{(x^2 + 1)^2}$: inflections at $\pm 1$, at the height $\ln 2$. For a large $x$, it's nearly $2\ln|x|$, so it has no asymptote.

**Example 7.** $f(x) = \ln\frac{x - 1}{x + 1}$: the inside has to be positive: $x < -1$ or $x > 1$. Vertical asymptotes at both, and $y = \ln 1 = 0$ far outside. Between $-1$ and 1, there's nothing. Whoever begins without the domain draws a curve where there isn't any.

## Vibrations

**Example 8.** $f(x) = e^{-0.2x}\cos(2x)$, $x \ge 0$. The cosine swings, and the exponential holds it between $e^{-0.2x}$ and $-e^{-0.2x}$. Draw these two as dashed lines first, and then the wave between them. It touches the upper one where the cosine's 1: at $0, \pi, 2\pi$. After one period, there's $e^{-0.2\pi} = 53\%$ left.

**Example 9.** The concentration of a real drug: $C(t) = 20\left(e^{-0.2t} - e^{-1.4t}\right)$ (mg/L, hours). $C' = 0$: $0.2e^{-0.2t} = 1.4e^{-1.4t}$: $e^{1.2t} = 7$: $t = 1.62$ h. $C = 12.4$ mg/L.

## Your turn

**What's $\lim_{x \to \infty}x^5e^{-x}$?** 0. The exponential beats every power.

**Where's the maximum of $xe^{-x}$?** At $x = 1$.

**What has to be checked first for a function with a logarithm?** Where the inside's positive, so the domain.

**Can $e^x(x - 3)$ be zero?** Only at $x = 3$, because $e^x$ is never zero.

**What's $\lim_{x \to 0^+}x\ln x$?** 0.

## What to take away

Domain first, then the limits at the edges, then f′ and f″ with the exponential factored out. Exponentials win against powers, logarithms lose, and a table of signs turns it all into a drawing.
