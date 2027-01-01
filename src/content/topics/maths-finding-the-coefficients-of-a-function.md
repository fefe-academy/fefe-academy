---
title: "Finding the Coefficients of a Function"
level: 5
subject: maths
unit: "E"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "It has a maximum here, passes through there, and its tangent is that line. Translate each sentence into an equation and rebuild the function."
---
A detective doesn't see the crime but finds the traces. You will be given traces of a function: a point, a slope, a maximum, an asymptote. Your job is to find the function that left them. Each trace becomes an equation, and with as many equations as unknown letters, the case is closed.

## How do you translate the clues?

| The text says | You write |
| --- | --- |
| passes through $(p, q)$ | $f(p) = q$ |
| cuts the x-axis at $p$ | $f(p) = 0$ |
| cuts the y-axis at $q$ | $f(0) = q$ |
| has slope $m$ at $x = p$ | $f'(p) = m$ |
| tangent at $x = p$ is $y = mx + n$ | $f'(p) = m$ **and** $f(p) = mp + n$ |
| relative maximum or minimum at $x = p$ | $f'(p) = 0$ |
| relative maximum or minimum at $(p, q)$ | $f'(p) = 0$ **and** $f(p) = q$ |
| inflection point at $x = p$ | $f''(p) = 0$ |
| inflection point at $(p, q)$ | $f''(p) = 0$ **and** $f(p) = q$ |
| touches the x-axis at $x = p$ | $f(p) = 0$ **and** $f'(p) = 0$ |

The rows with two conditions are where points get lost. A point with both coordinates is always two clues. An inflection point **with a horizontal tangent** at $(p, q)$ gives three.

## How do you solve a complete case?

**Example 1.** Find $f(x) = ax^3 + bx^2 + cx + d$ if it has an inflection point at $(1, 0)$, passes through the origin, and has a slope of 4 there.

First the derivatives: $f' = 3ax^2 + 2bx + c$ and $f'' = 6ax + 2b$.

- Passes through (0, 0): $d = 0$.
- Slope 4 at 0: $c = 4$.
- Inflection at $x = 1$: $6a + 2b = 0$, so $b = -3a$.
- Passes through (1, 0): $a + b + 4 = 0$.

From the last two, $-2a + 4 = 0$, so $a = 2$ and $b = -6$. The function is

$$
f(x) = 2x^3 - 6x^2 + 4x
$$

**Check.** $f(1) = 0$, $f'(0) = 4$, $f''(1) = 12 - 12 = 0$, and $f''$ changes its sign at 1. Everything fits.

### Do you have to check the maximum?

Yes. The equation $f'(p) = 0$ doesn't distinguish a maximum from a minimum or from neither. When you have the function, calculate $f''(p)$. If the text asked for a maximum and you get $f''(p) > 0$, no function satisfies the conditions.

## What if the function isn't a polynomial?

The method is the same.

**Example 2.** Find $a$ and $b$ so that $f(x) = (x^2 + a)e^{bx}$ has a relative extreme at $\left(1, \frac{2}{e}\right)$. The clues say that $f(1) = \frac{2}{e}$ and $f'(1) = 0$.

$f'(x) = e^{bx}\left(2x + b(x^2 + a)\right)$. An exponential is never zero, so $2 + b(1 + a) = 0$. And $(1 + a)e^b = 2e^{-1}$. From the first, $1 + a = -\frac{2}{b}$. In the second, $-\frac{2}{b}e^b = 2e^{-1}$, so $-e^b = be^{-1}$. $b = -1$ satisfies it: $-e^{-1} = -e^{-1}$. Then $1 + a = 2$ and $a = 1$.

The function is $(x^2 + 1)e^{-x}$. Now check the extreme. $f'(x) = e^{-x}(2x - x^2 - 1) = -e^{-x}(x - 1)^2$. It is zero at 1, but it is negative on **both** sides. There is no extreme at all! It is an inflection point with a horizontal tangent. The equations were satisfied and the statement wasn't. Without the check, you would have handed in a wrong answer.

## What other clues are there?

**Asymptotes.** For $f(x) = \dfrac{ax^2 + bx}{x + c}$ with a vertical asymptote at $x = 2$: $c = -2$. If the slant one is $y = 3x + 1$, divide: the quotient is $ax + (b + 2a)$, so $a = 3$ and $b = -5$.

**Areas.** "The area under the graph between 0 and 1 is 5" becomes $\int_0^1 f(x)\,dx = 5$.

**Symmetry.** If a polynomial is even, all its odd coefficients are zero, and if it is odd, all the even ones. An odd cubic has only $a$ and $c$ to find.

**A tangent shared by two curves.** At the common point, both the values and the derivatives are equal.

### How can you save work?

Use the roots of the derivative. If a cubic has its extremes at $x = -1$ and $x = 3$, its derivative is $f'(x) = k(x + 1)(x - 3)$. Integrate: $f(x) = k\left(\frac{x^3}{3} - x^2 - 3x\right) + d$. Two unknowns remain instead of four.

## Your turn

**How many equations does "minimum at the point (2, 5)" give?** Two: $f(2) = 5$ and $f'(2) = 0$. The point gives the first and the minimum gives the second.

**What do you write for "the tangent at $x = 1$ is $y = 3x - 2$"?** $f'(1) = 3$, and $f(1) = 1$, which is the height of the line at $x = 1$.

**Why must you check the extreme at the end?** The condition $f'(p) = 0$ also holds for a minimum when you wanted a maximum, and for an inflection point with a horizontal tangent.

**How many conditions do you need for a polynomial of degree 4?** Five, one for each coefficient, including the constant term.

**What does it mean that a curve touches the x-axis at $x = 3$?** That it reaches the axis with a horizontal tangent: $f(3) = 0$ and $f'(3) = 0$. For a polynomial, 3 is a double root.

## What to take away

Write the first and second derivatives with letters, and turn each clue into an equation. A point with two coordinates that is also an extreme or an inflection gives two. Solve the system, write the function and check every clue, above all whether the extreme is of the kind you were asked for. Symmetry and the roots of the derivative can halve the number of unknowns.
