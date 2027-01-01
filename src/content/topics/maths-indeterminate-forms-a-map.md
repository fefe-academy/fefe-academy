---
title: "Indeterminate Forms: A Map"
level: 4
subject: maths
unit: "H"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Zero over zero, infinity minus infinity, one to the infinity: seven forms that could be anything. Here is the map that shows you the way out of each."
---
"What's zero divided by zero?" a kid asks. One says 1, because everything divided by itself is 1. Another says 0, because zero divided by anything is 0. And a third says infinity, because dividing by zero explodes. All three of them have a good reason, and that's just the problem. So $\frac 00$ isn't a number. It's a sign on the road that says: "Look more closely. Anything could be behind this bend."

## Put it in first

To find $\lim_{x \to a}f(x)$, first put in $a$. If a number comes out, and the function's built from the usual ones, then you're done.

Some forms look strange, but they're clear:

| Form | Limit |
| --- | --- |
| $\frac{k}{\infty}$ | 0 |
| $\frac k0$, $k \ne 0$ | $\pm\infty$: check the signs on both sides |
| $\infty + \infty$, $\infty \cdot \infty$ | $\infty$ |
| $k \cdot \infty$, $k \ne 0$ | $\pm\infty$ |
| $0^{\infty}$ | 0 |

And **seven** of them aren't clear at all:

$$
\frac 00 \qquad \frac\infty\infty \qquad \infty - \infty \qquad 0 \cdot \infty \qquad 1^\infty \qquad 0^0 \qquad \infty^0
$$

![A map with seven signposts for the seven indeterminate forms and the tool that leads out of each one.](/figures/sevenmap.svg)

**Example 1.** Why isn't $\frac 00$ clear? For $x \to 0$: $\frac{5x}{x} \to 5$, $\frac{x^2}{x} \to 0$, $\frac{x}{x^3} \to \infty$. Three times $\frac 00$, and three different answers. It depends on who gets to zero **faster**.

## $\frac 00$: find the common factor

If $a$ makes both zero, then $(x - a)$ is a factor of both. Take it out.

**Example 2.** $\lim_{x \to 2}\frac{x^2 - 4}{x^2 - 5x + 6} = \frac{(x - 2)(x + 2)}{(x - 2)(x - 3)} \to \frac{4}{-1} = -4$.

**Example 3.** $\lim_{x \to 1}\frac{x^3 - 1}{x^2 - 1} = \frac{x^2 + x + 1}{x + 1} \to \frac 32$.

**Example 4.** With roots, multiply by the conjugate: $\lim_{x \to 0}\frac{\sqrt{x + 9} - 3}{x} = \frac{1}{\sqrt{x + 9} + 3} \to \frac 16$.

If the factor's still in the denominator after you've canceled, you have $\frac k0$: infinite. $\lim_{x \to 1}\frac{x - 1}{(x - 1)^2}$: $+\infty$ from the right, $-\infty$ from the left: there's no limit.

## $\frac\infty\infty$: who's stronger?

Divide by the strongest term of the denominator.

**Example 5.** $\frac{3x^2 - x}{5x^2 + 2} \to \frac 35$. $\frac{x}{x^2 + 1} \to 0$. $\frac{x^3}{x^2 + 1} \to \infty$ for $x \to +\infty$ and $-\infty$ for $x \to -\infty$. 

**Example 6.** $\frac{2^x + 3^x}{3^x - 1} \to 1$ for $x \to \infty$. But for $x \to -\infty$, both powers go to 0, and it's $\frac{0}{-1} = 0$. Always look at where $x$ is going.

## $\infty - \infty$: make one fraction out of it

**Example 7.** $\lim_{x \to 2}\left(\frac{1}{x - 2} - \frac{4}{x^2 - 4}\right) = \frac{x + 2 - 4}{x^2 - 4} = \frac{1}{x + 2} \to \frac 14$.

**Example 8.** $x^3 - 5x^2$ for $x \to \infty$ is also $\infty - \infty$. But one's stronger: $x^3\left(1 - \frac 5x\right) \to \infty$. Only when they're **equally strong**, as in $\sqrt{x^2 + x} - x$, do you have to do something: conjugate.

## $0 \cdot \infty$: turn it into a fraction

**Example 9.** $\lim_{x \to \infty}\frac{3}{x + 1} \cdot (2x - 5) = \frac{6x - 15}{x + 1} \to 6$. Multiply, and it's $\frac\infty\infty$.

## $1^\infty$: the number e

If $f \to 1$ and $g \to \infty$: $\lim f^g = e^{\lim g(f - 1)}$.

**Example 10.** $\lim_{x \to \infty}\left(\frac{x + 3}{x}\right)^{2x}$: $2x \cdot \frac 3x = 6$: $e^6$. And $\left(\frac 12\right)^\infty$ isn't an indeterminate form, since the base doesn't go to 1: 0.

The last two, $0^0$ and $\infty^0$, you can only crack with a logarithm, and mostly with a rule from next year. An example to satisfy your curiosity: $x^x$ for $x \to 0^+$ goes to 1.

## One trap

**Example 11.** $\lim_{x \to 0}\frac{x + 2}{x}$ is $\frac 20$, **not** $\frac 00$. Nothing to simplify: $\pm\infty$. And $\lim_{x \to 3}\frac{x - 3}{x + 1} = \frac 04 = 0$. That isn't indeterminate, either. Half of all mistakes happen because somebody starts calculating before they've put the number in.

Think of it as first aid. First, find out what the patient has. Write the form next to the limit, every time: "$\frac 00$", "$\infty - \infty$". Only then reach for the medicine.

## Your turn

**What's $\frac 50$ in a limit?** Infinity, with a sign that can be different on the two sides.

**Why is $1^\infty$ indeterminate?** The base only approaches 1, and the exponent grows, so either could win.

**What do you do with $\frac 00$ and polynomials?** Factor both, and cancel the common factor.

**What's the limit of $\frac{7x - 1}{x^2}$ for $x \to \infty$?** 0.

**What do you do with $\infty - \infty$ for two fractions?** Write them over one denominator.

## What to take away

Put the number in first, and write down which form you get. Factor for 0/0, divide by the strongest for ∞/∞, make one fraction for ∞ − ∞, and use e for 1^∞.
