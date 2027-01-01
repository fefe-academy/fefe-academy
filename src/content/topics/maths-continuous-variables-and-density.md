---
title: "Continuous Variables and Density"
level: 4
subject: maths
unit: "L"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The probability of being exactly 170 cm tall is zero. So how do you calculate with heights, times and weights? With areas under a curve."
---
How tall are you? "170 cm." Exactly? With a better ruler, it's 170.3. With a laser, 170.28413. Nobody in the world is exactly 170.000000… cm tall. So the probability of that is zero, for this number and for every other one. But you **are** some height or other! How can it be that something happens whose probability was zero? The way out of this riddle is a picture, and in it, there's an area.

## From bars to a curve

![A histogram of heights with wide bars, next to it one with narrower bars, and then the smooth curve that they approach.](/figures/histcurve.svg)

Draw a histogram with the **area** of the bars as the relative frequency. Take more and more people and narrower and narrower bars. The steps disappear, and a curve remains: the **density** $f(x)$.

$$
P(a \le X \le b) = \int_a^b f(x)\,dx
$$

**The probability is the area under the curve.** So:
1. $f(x) \ge 0$
2. The whole area's 1: $\int_{-\infty}^{\infty}f(x)\,dx = 1$
3. $P(X = a) = 0$. A line has no area.
4. Therefore $P(X \le a) = P(X < a)$. The ends don't matter.

And $f(x)$ itself isn't a probability! It can even be larger than 1. Only the area counts.

## The simplest: all equally likely

**Example 1.** The bus comes every 12 minutes, and you get to the stop at a random moment. Waiting time $X$ from 0 to 12: $f(x) = \frac{1}{12}$. $P(X < 5) = \frac{5}{12}$. $P(3 \le X \le 7) = \frac 13$. You only need the area of a rectangle. This is the **uniform** distribution: $f(x) = \frac{1}{b - a}$.

![A rectangle over the interval from 0 to 12 with the height one twelfth. The part from 3 to 7 is shaded.](/figures/bususe.svg)

**Example 2.** You've been waiting for 4 minutes already. What's the probability that it comes within the next 3? $P(X \le 7 \mid X > 4) = \frac{3/12}{8/12} = \frac 38$.

## Triangles

**Example 3.** $f(x) = kx$ for $0 \le x \le 4$. Area: $\frac 12 \cdot 4 \cdot 4k = 8k = 1$: $k = \frac 18$. $P(X \le 2) = \frac 12 \cdot 2 \cdot \frac 28 = \frac 14$. In the first half, there's only a quarter. And $P(X > 3) = 1 - \frac 12 \cdot 3 \cdot \frac 38 = \frac{7}{16}$.

**Example 4.** The median: $\frac{m^2}{16} = \frac 12$: $m = 2.83$. To the left and the right of it, there's half the area.

## With integrals

**Example 5.** $f(x) = \frac{3}{32}(4 - x^2)$ for $-2 \le x \le 2$. Is it a density? $\frac{3}{32}\left[4x - \frac{x^3}{3}\right]_{-2}^{2} = \frac{3}{32} \cdot \frac{32}{3} = 1$. Yes. $P(0 \le X \le 1) = \frac{3}{32}\left(4 - \frac 13\right) = 0.344$.

## Mean and standard deviation

Where there used to be a sum, there's an integral now:

| | Discrete | Continuous |
| --- | --- | --- |
| total | $\sum p_i = 1$ | $\int f(x)\,dx = 1$ |
| mean | $\sum x_ip_i$ | $\int x\,f(x)\,dx$ |
| variance | $\sum x_i^2p_i - \mu^2$ | $\int x^2f(x)\,dx - \mu^2$ |

**Example 6.** $f(x) = \frac x8$ on $[0, 4]$: $\mu = \int_0^4\frac{x^2}{8}\,dx = \frac{64}{24} = 2.67$. $\int_0^4\frac{x^3}{8}\,dx = 8$: $\sigma^2 = 8 - 7.11 = 0.89$, $\sigma = 0.94$. The mean's where the triangle would balance, at two thirds.

**Example 7.** The bus: $\mu = 6$ minutes, clearly. $\sigma^2 = \frac{144}{12} = 12$, $\sigma = 3.46$. In general: $\sigma^2 = \frac{(b - a)^2}{12}$.

## Adding it up: the distribution function

$F(x) = P(X \le x)$ is the area up to $x$. It rises from 0 to 1, and $F' = f$. With it, $P(a \le X \le b) = F(b) - F(a)$, and you never have to integrate again.

**Example 8.** For $f(x) = \frac x8$: $F(x) = \frac{x^2}{16}$. $P(1 \le X \le 3) = \frac{9 - 1}{16} = \frac 12$.

## Waiting

**Example 9.** How long does a light bulb last, if it doesn't age but dies by chance? $f(x) = \lambda e^{-\lambda x}$. With a mean of 1,000 hours, $\lambda = 0.001$. $P(X > 1000) = e^{-1} = 36.8\%$. So fewer than half of them reach the mean! And $P(X > 2000 \mid X > 1000) = \frac{e^{-2}}{e^{-1}} = 36.8\%$: a bulb that's already burned for 1,000 hours is as good as new. It doesn't remember. Radioactive atoms are like that, too.

![A falling exponential density. The area to the right of the mean is shaded and labeled 37 percent.](/figures/expdens.svg)

**Example 10.** Now the riddle from the beginning. Nobody asks about "exactly 170". When you say 170, you mean from 169.5 to 170.5, and that strip has an area. Every measurement is an interval in disguise. So the zero was only the answer to a question that nobody can ask in reality.

## Your turn

**What's a probability for a continuous variable?** An area under the density curve.

**What's $P(X = 3)$ for a continuous variable?** 0.

**What are the two conditions for a density?** It's never negative, and its total area is 1.

**A variable is uniform on $[0, 20]$. What's $P(X > 15)$?** $\frac 14$.

**How do you calculate the mean?** Integrate $x \cdot f(x)$.

## What to take away

For continuous variables, only areas count: the probability is the area under the density, the whole area is 1, and a single value has probability zero. Sums turn into integrals, and that's the only difference.
