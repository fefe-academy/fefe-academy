---
title: "Integrals of Rational Functions"
level: 5
subject: maths
unit: "E"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Divide if you must, factor the denominator and split the fraction. Every quotient of polynomials ends in powers, logarithms and inverse tangents."
---
How do you integrate $\dfrac{5x - 1}{x^2 - x - 2}$? It isn't in the table, and no substitution helps. But this fraction is really $\dfrac{2}{x + 1} + \dfrac{3}{x - 2}$ in disguise, and each of those is a logarithm. The whole method consists of taking off the disguise.

## What do you do first?

**Compare the degrees.** If the top has the same degree as the bottom or a higher one, divide:

$$
\frac{P(x)}{Q(x)} = \text{quotient} + \frac{\text{remainder}}{Q(x)}
$$

$$
\int \frac{x^2 + 3}{x - 1}\,dx = \int\left(x + 1 + \frac{4}{x - 1}\right)dx = \frac{x^2}{2} + x + 4\ln|x - 1| + C
$$

**Look for something immediate.** $\displaystyle\int\frac{2x - 1}{x^2 - x - 2}\,dx = \ln|x^2 - x - 2| + C$, because the top is the derivative of the bottom. No splitting needed.

## How do you split the fraction?

Factor the denominator. The kind of roots tells you which pieces to write.

| Roots of the denominator | Pieces |
| --- | --- |
| real and simple, $(x - a)(x - b)$ | $\dfrac{A}{x - a} + \dfrac{B}{x - b}$ |
| real and repeated, $(x - a)^2$ | $\dfrac{A}{x - a} + \dfrac{B}{(x - a)^2}$ |
| not real, $x^2 + px + q$ | $\dfrac{Mx + N}{x^2 + px + q}$ |

### Simple roots

$\displaystyle\int\frac{x + 7}{x^2 - x - 6}\,dx$. The denominator is $(x - 3)(x + 2)$:

$$
x + 7 = A(x + 2) + B(x - 3)
$$

Give $x$ the value of each root. With $x = 3$: $10 = 5A$, $A = 2$. With $x = -2$: $5 = -5B$, $B = -1$.

$$
= 2\ln|x - 3| - \ln|x + 2| + C
$$

### A repeated root

$\displaystyle\int\frac{3x + 1}{(x - 1)^2}\,dx$. Here $3x + 1 = A(x - 1) + B$. With $x = 1$, $B = 4$. With $x = 0$, $1 = -A + 4$ and $A = 3$.

$$
= \int\left(\frac{3}{x - 1} + \frac{4}{(x - 1)^2}\right)dx = 3\ln|x - 1| - \frac{4}{x - 1} + C
$$

The second piece is a **power**, $(x - 1)^{-2}$, and not a logarithm. And you need a term for each power up to the multiplicity. With only $\frac{B}{(x-1)^2}$ you couldn't match the $3x$.

## What if the denominator has no real roots?

You get a logarithm and an inverse tangent. First build the derivative of the bottom on the top, and then complete the square with what is left.

$\displaystyle\int\frac{x + 5}{x^2 + 2x + 5}\,dx$. The discriminant is $4 - 20 < 0$. The derivative of the bottom is $2x + 2$:

$$
x + 5 = \frac{1}{2}(2x + 2) + 4
$$

$$
= \frac{1}{2}\int\frac{2x + 2}{x^2 + 2x + 5}\,dx + \int\frac{4}{(x + 1)^2 + 4}\,dx
$$

The first is $\frac{1}{2}\ln(x^2 + 2x + 5)$. For the second, use $\displaystyle\int\frac{dx}{u^2 + k^2} = \frac{1}{k}\tan^{-1}\frac{u}{k}$, with $u = x + 1$ and $k = 2$:

$$
= \frac{1}{2}\ln(x^2 + 2x + 5) + 2\tan^{-1}\frac{x + 1}{2} + C
$$

## How do you put everything together?

$\displaystyle\int\frac{x^3 + 2}{x^3 - x^2}\,dx$. The degrees are equal, so divide: the quotient is 1 and the remainder is $x^2 + 2$. The denominator is $x^2(x - 1)$, with a double root at 0 and a simple one at 1:

$$
\frac{x^2 + 2}{x^2(x - 1)} = \frac{A}{x} + \frac{B}{x^2} + \frac{C}{x - 1} \quad \Rightarrow \quad x^2 + 2 = Ax(x - 1) + B(x - 1) + Cx^2
$$

$x = 0$: $B = -2$. $x = 1$: $C = 3$. For the last one there is no root left, so compare the coefficients of $x^2$: $1 = A + C$, and $A = -2$.

$$
= x - 2\ln|x| + \frac{2}{x} + 3\ln|x - 1| + C
$$

### Where do these integrals appear?

A population that grows until it fills its space follows the equation $\dfrac{dN}{dt} = rN\left(1 - \dfrac{N}{K}\right)$. To solve it you have to integrate $\dfrac{1}{N(K - N)}$, which splits into $\dfrac{1}{K}\left(\dfrac{1}{N} + \dfrac{1}{K - N}\right)$. The logistic curve of epidemics and yeast comes out of two logarithms.

## Your turn

**When do you have to divide before you split the fraction?** When the degree of the top is equal to or higher than that of the bottom. The splitting works only with a proper fraction.

**Which pieces do you write for a denominator $(x + 1)^3$?** Three: $\frac{A}{x + 1} + \frac{B}{(x + 1)^2} + \frac{C}{(x + 1)^3}$, one for each power up to the multiplicity.

**What is $\int \frac{dx}{(x - 4)^2}$?** It is a power, not a logarithm: $-\frac{1}{x - 4} + C$.

**How do you find the constants of the pieces quickly?** Multiply by the denominator and give $x$ the values of the roots. If one constant is missing, use another easy value, such as zero.

**What kind of functions appear when the denominator has no real roots?** A logarithm, if there is an $x$ on top, and an inverse tangent.

## What to take away

Divide if the top isn't of lower degree, and check whether the top is the derivative of the bottom. Otherwise factor the denominator and split. Simple roots give logarithms, repeated ones also give powers, and a quadratic without real roots gives a logarithm and an inverse tangent. Find the constants with the roots, and differentiate to check.
