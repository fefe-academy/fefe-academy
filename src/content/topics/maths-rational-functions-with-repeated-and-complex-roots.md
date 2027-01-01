---
title: "Rational Functions with Repeated and Complex Roots"
level: 5
subject: maths
unit: "F"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Divide, factor the denominator, and split the fraction into simple pieces. Learn what the pieces look like when a root is repeated or when a quadratic has no real roots."
---
A chord on the piano is one sound. But if you've got a trained ear, you hear the three notes in it. A complicated fraction is a chord, too: it's made of simple fractions that somebody has added together. If you can hear the single notes again, each of them is easy to integrate. What you need is the trained ear, and that's pure technique.

## Before you start

If the degree on top is **not smaller** than the degree below, divide first.

**Example 1.** $\displaystyle\int\frac{x^3 + 2x}{x^2 - 1}\,dx = \int\left(x + \frac{3x}{x^2 - 1}\right)dx = \frac{x^2}2 + \frac32\ln|x^2 - 1| + C$. And look: after the division, no splitting was needed at all, because the top's the derivative of the bottom, up to a number. Always check that first.

## What the pieces look like

Factor the denominator. Each kind of factor brings its own pieces:

| Factor | Pieces |
| --- | --- |
| $(x - a)$, once | $\dfrac A{x - a}$ |
| $(x - a)^2$ | $\dfrac A{x - a} + \dfrac B{(x - a)^2}$ |
| $(x - a)^3$ | $\dfrac A{x - a} + \dfrac B{(x - a)^2} + \dfrac C{(x - a)^3}$ |
| $x^2 + bx + c$ without real roots | $\dfrac{Mx + N}{x^2 + bx + c}$ |

The number of unknowns always equals the **degree** of the denominator. That's a good check before you start.

## Different real roots

**Example 2.** $\displaystyle\int\frac{5x - 1}{x^2 - x - 2}\,dx$. $(x - 2)(x + 1)$: $5x - 1 = A(x + 1) + B(x - 2)$. Put in the roots: $x = 2$: $9 = 3A$, $A = 3$. $x = -1$: $-6 = -3B$, $B = 2$. Result: $3\ln|x - 2| + 2\ln|x + 1| + C$.

## A repeated root

**Example 3.** $\displaystyle\int\frac{2x + 1}{(x - 1)^2}\,dx$. $2x + 1 = A(x - 1) + B$. $x = 1$: $B = 3$. Compare the $x$ terms: $A = 2$. $\displaystyle\int\left(\frac2{x - 1} + \frac3{(x - 1)^2}\right)dx = 2\ln|x - 1| - \frac3{x - 1} + C$.

The second piece is **not** a logarithm! It's the power $(x - 1)^{-2}$. Only the first power in the denominator gives a logarithm.

**Example 4.** $\displaystyle\int\frac{x^2 + 3x - 2}{x(x - 1)^2}\,dx$. $x^2 + 3x - 2 = A(x - 1)^2 + Bx(x - 1) + Cx$. $x = 0$: $A = -2$. $x = 1$: $C = 2$. The $x^2$ terms: $A + B = 1$, $B = 3$.

$$
-2\ln|x| + 3\ln|x - 1| - \frac2{x - 1} + C
$$

Roots give you most of the unknowns as a gift. For the rest, compare the highest power or put in any other easy number.

![A complicated fraction drawn as a chord of three notes. Arrows lead to three simple fractions, each on its own staff line.](/figures/chordnotes.svg)

## No real roots

**Example 5.** $\displaystyle\int\frac{dx}{x^2 + 4x + 13}$. $\Delta = 16 - 52 < 0$. **Complete the square**: $(x + 2)^2 + 9$. So $\frac13\arctan\frac{x + 2}3 + C$.

**Example 6.** $\displaystyle\int\frac{2x + 7}{x^2 + 4x + 13}\,dx$. First, build the derivative of the bottom on top: $2x + 7 = (2x + 4) + 3$. $\ln(x^2 + 4x + 13) + 3\cdot\frac13\arctan\frac{x + 2}3 = \ln(x^2 + 4x + 13) + \arctan\frac{x + 2}3 + C$.

**A logarithm and an arctangent**: that's what such a fraction nearly always gives.

**Example 7.** $\displaystyle\int\frac{x^2 + 2x + 3}{x(x^2 + 1)}\,dx$. $x^2 + 2x + 3 = A(x^2 + 1) + (Mx + N)x$. $x = 0$: $A = 3$. $x^2$: $A + M = 1$, $M = -2$. $x$: $N = 2$. $\displaystyle\int\left(\frac3x - \frac{2x}{x^2 + 1} + \frac2{x^2 + 1}\right)dx = 3\ln|x| - \ln(x^2 + 1) + 2\arctan x + C$.

If you leave out the $M$ and only write $\frac N{x^2 + 1}$, you'll get three equations with two unknowns and a contradiction. So above a quadratic, there's always $Mx + N$.

## Three cases for one denominator

**Example 8.** $\displaystyle\int\frac{dx}{x^2 + 2x + c}$ for different $c$:

| $c$ | Denominator | Result |
| --- | --- | --- |
| $-3$ | $(x + 3)(x - 1)$ | $\frac14\ln\left\lvert\frac{x - 1}{x + 3}\right\rvert$ |
| $1$ | $(x + 1)^2$ | $-\frac1{x + 1}$ |
| $5$ | $(x + 1)^2 + 4$ | $\frac12\arctan\frac{x + 1}2$ |

Three worlds, and only one number has changed. So **the discriminant comes first**.

![Three parabolas: one crossing the axis twice, one touching it and one floating above it. Under each of them is the kind of integral it leads to.](/figures/threeworlds.svg)

**Example 9.** All of it: $\displaystyle\int\frac{x^4 + 1}{x^3 - x^2}\,dx$. Division: $x + 1 + \frac{x^2 + 1}{x^2(x - 1)}$. Pieces: $x^2 + 1 = Ax(x - 1) + B(x - 1) + Cx^2$: $B = -1$, $C = 2$, $A = -1$. $\frac{x^2}2 + x - \ln|x| + \frac1x + 2\ln|x - 1| + C$.

**Example 10.** With limits: $\displaystyle\int_2^3\frac{dx}{x^2 - x} = \left[\ln\frac{x - 1}x\right]_2^3 = \ln\frac23 - \ln\frac12 = \ln\frac43 = 0.288$. Put the logarithms together before you calculate. It saves typing, and the answer looks nicer.

## The order of work

1. Is the top the derivative of the bottom? Then you're done.
2. Is the degree on top too high? Divide.
3. Factor the bottom.
4. Write the pieces, and count the unknowns.
5. Put in the roots, then compare coefficients.
6. Integrate each piece: logarithm, power or arctangent.
7. Test the splitting with one number, **before** you integrate.

## Your turn

**Which pieces does $\frac{1}{x^2 (x + 3)}$ have?** $\frac{A}{x} + \frac{B}{x^2} + \frac{C}{x + 3}$.

**What's $\int \frac{dx}{(x - 5)^2}$?** $-\frac{1}{x - 5} + C$, a power and not a logarithm.

**What do you write above $x^2 + x + 1$?** $Mx + N$, since it has no real roots.

**How do you integrate $\frac{1}{x^2 + 6x + 10}$?** Complete the square: $(x + 3)^2 + 1$, so $\arctan (x + 3) + C$.

**When do you have to divide first?** When the degree of the numerator is at least as large as that of the denominator.

## What to take away

Divide, factor, split, integrate. Simple roots give logarithms, repeated ones also powers, and quadratics without roots give a logarithm and an arctangent.
