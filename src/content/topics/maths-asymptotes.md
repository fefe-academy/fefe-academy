---
title: "Asymptotes"
level: 4
subject: maths
unit: "H"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Three kinds of straight lines guide a curve as it goes to infinity. Find them with limits, and see on which side the curve approaches them."
---
Imagine that you follow a curve forever, off the edge of the paper. Some curves wander off in their own way, but others settle down next to a straight line, closer and closer. Those lines are the **asymptotes**, and once you have drawn them the rest of the graph has little choice. There are three kinds, and a limit finds each of them.

## How do you find vertical asymptotes?

The line $x = a$ is a vertical asymptote if the function goes to infinity as $x$ approaches $a$, on at least one side:

$$
\lim_{x \to a}f(x) = \pm\infty
$$

Candidates are the zeros of a denominator, and the points where the content of a logarithm is zero. But a zero of the denominator isn't enough.

Take $f(x) = \dfrac{x^2 - 1}{x^2 - 3x + 2}$. The denominator is zero at 1 and at 2.

- At 2: $\frac{3}{0}$, so there is an asymptote, $x = 2$. From the left it goes to $-\infty$ and from the right to $+\infty$.
- At 1: $\frac{0}{0}$. Factor: $\dfrac{(x - 1)(x + 1)}{(x - 1)(x - 2)} \to \dfrac{2}{-1} = -2$. The limit is finite, so there is **no** asymptote, only a hole at $(1, -2)$.

Always calculate the limit. A canceled factor leaves a hole instead of an asymptote.

## How do you find horizontal asymptotes?

The line $y = L$ is a horizontal asymptote if

$$
\lim_{x \to \pm\infty}f(x) = L
$$

In the example, the degrees are equal and $L = 1$, so $y = 1$ is one. Study both ends, because they may be different. For $f(x) = \dfrac{\sqrt{x^2 + 1}}{x}$ the limits are 1 on the right and $-1$ on the left. For $f(x) = e^x$ there is an asymptote $y = 0$ only on the left.

### On which side does the curve approach?

Calculate the sign of $f(x) - L$. Here $\dfrac{x + 1}{x - 2} - 1 = \dfrac{3}{x - 2}$. For large positive $x$ it is positive, so the curve comes from above. For large negative $x$ it is negative, and the curve comes from below.

A curve may **cross** a horizontal asymptote. $\dfrac{\sin x}{x}$ crosses $y = 0$ infinitely many times. What counts is the distance far away, not the behavior in the middle.

## How do you find slant asymptotes?

If the function goes to infinity but looks more and more like a line $y = mx + n$, that line is a **slant asymptote**. Find $m$ first and then $n$:

$$
m = \lim_{x \to \infty}\frac{f(x)}{x} \qquad\qquad n = \lim_{x \to \infty}\left(f(x) - mx\right)
$$

Take $f(x) = \dfrac{2x^2 + x - 1}{x - 3}$.

$$
m = \lim_{x \to \infty}\frac{2x^2 + x - 1}{x^2 - 3x} = 2
$$

$$
n = \lim_{x \to \infty}\left(\frac{2x^2 + x - 1}{x - 3} - 2x\right) = \lim_{x \to \infty}\frac{7x - 1}{x - 3} = 7
$$

The asymptote is $y = 2x + 7$.

![The graph of 2x squared plus x minus 1, over x minus 3, with its vertical asymptote at x equals 3 and its slant asymptote y equals 2x plus 7.](/figures/slant-asymptote.svg)

### Is there a shortcut for quotients of polynomials?

Divide. $2x^2 + x - 1 = (x - 3)(2x + 7) + 20$, so $f(x) = 2x + 7 + \dfrac{20}{x - 3}$. The quotient is the asymptote, and the rest fades away. Its sign tells you that the curve is above the line on the right and below it on the left.

A quotient of polynomials has a slant asymptote exactly when the top is **one** degree higher than the bottom. And on each side, a function can't have a horizontal and a slant asymptote at the same time, because it can't follow two different lines.

## What is the full routine?

1. Find the domain. Its gaps and ends are the candidates for vertical asymptotes.
2. Calculate the limit on both sides of each candidate.
3. Calculate the limits at $+\infty$ and $-\infty$.
4. If one of them is infinite, look for a slant asymptote on that side.
5. Find the sides from which the curve approaches.

### Does it work beyond polynomials?

Take $f(x) = xe^{1/x}$. At $0^+$ the exponential explodes, so $x = 0$ is a vertical asymptote. From the left, $e^{1/x} \to 0$ and the function goes to 0, without an asymptote on that side. At infinity, $m = \lim e^{1/x} = 1$, and $n = \lim x(e^{1/x} - 1) = 1$, because for a small $h$ the difference $e^h - 1$ behaves like $h$. The slant asymptote is $y = x + 1$.

## Your turn

**Does every zero of the denominator give a vertical asymptote?** It doesn't. If the numerator is zero there as well, the limit may be finite, and the graph has only a hole.

**Can a graph cross its horizontal asymptote?** Yes, even many times. An asymptote describes only the behavior far away, where the distance between the curve and the line goes to zero.

**When does a quotient of polynomials have a slant asymptote?** When the degree of the numerator is exactly one more than that of the denominator. The quotient of the division is the asymptote.

**What are the asymptotes of $f(x) = \ln x$?** Only the vertical one, $x = 0$, from the right. The function grows without limit, and more slowly than any line with a slope, so there is no other.

**Why do you study both infinities separately?** Because the behavior can be different at each end, as with $e^x$, which goes to 0 on the left and to infinity on the right.

## What to take away

A vertical asymptote appears where the function goes to infinity at a point, a horizontal one where it settles at infinity, and a slant one where it follows a line $y = mx + n$. Calculate each limit instead of trusting the zeros of the denominator. Find the sign of the difference between the curve and the line to know on which side to draw it.
