---
title: "Equations with Complex Solutions"
level: 4
subject: maths
unit: "D"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Quadratic equations that had no solution suddenly have two, and every polynomial of degree n has exactly n roots. Learn to find them all."
---
For years, you've been writing "no solution" under equations such as $x^2 + 4 = 0$. Honestly, that was only half of the truth. It's like saying "there's nobody there" because you've only looked in one room. Now there's a door to a second one. And once it's open, something astonishing happens: no polynomial equation will ever be without a solution again.

## Negative discriminants

If $D = b^2 - 4ac < 0$, then $\sqrt D = i\sqrt{|D|}$.

**Example 1.** $x^2 - 4x + 13 = 0$: $x = \frac{4 \pm\sqrt{16 - 52}}{2} = \frac{4 \pm 6i}{2} = 2 \pm 3i$. 

Check: $(2 + 3i)^2 - 4(2 + 3i) + 13 = (-5 + 12i) - 8 - 12i + 13 = 0$.

**Example 2.** $x^2 + 4 = 0$: $x = \pm 2i$. $x^2 + x + 1 = 0$: $x = \frac{-1 \pm i\sqrt 3}{2}$.

![A parabola that floats above the x-axis with its vertex at 2 and 9. In the plane below it, the two complex roots 2 plus 3i and 2 minus 3i stand symmetrically about the real axis.](/figures/liftparab.svg)

You can see these roots in the parabola: $y = (x - 2)^2 + 9$. The vertex is at $x = 2$, that's the real part, and the height 9 gives the imaginary part: $\sqrt 9 = 3$.

## They come in pairs

If a polynomial has **real** coefficients and $a + bi$ is a root, then so is $a - bi$. 

**Why?** Conjugate the whole equation. The coefficients don't change, and the 0 doesn't, either. So $P(\bar z) = \overline{P(z)} = 0$.

**Example 3.** Find a quadratic equation with the root $3 - 5i$. The other's $3 + 5i$. Sum 6, product $9 + 25 = 34$: $x^2 - 6x + 34 = 0$.

**Example 4.** A consequence: a polynomial of an odd degree with real coefficients has at least one real root. The complex ones come in twos, so one's always left over.

## The fundamental theorem of algebra

**Every polynomial of degree $n \ge 1$ has exactly $n$ complex roots, if you count multiple ones several times.** Gauss proved it in 1799, when he was 22.

So $P(x) = a(x - z_1)(x - z_2)\cdots(x - z_n)$. Everything falls apart into factors of degree 1. Nothing's irreducible anymore.

**Example 5.** $x^3 - 3x^2 + 4x - 2 = 0$. Try 1: $1 - 3 + 4 - 2 = 0$. Divide: $x^2 - 2x + 2 = 0$: $1 \pm i$. So $1$, $1 + i$, $1 - i$. Three roots, as promised.

**Example 6.** $x^4 - 16 = 0$: $(x^2 - 4)(x^2 + 4) = 0$: $2, -2, 2i, -2i$. The four of them form a square.

![The four roots of x to the fourth equals 16 on the circle of radius 2, at the corners of a square.](/figures/rootsquare.svg)

**Example 7.** $x^4 + 5x^2 + 4 = 0$: $t = -1$ or $-4$: $x = \pm i, \pm 2i$.

**Example 8.** $x^3 + 8 = 0$: $(x + 2)(x^2 - 2x + 4) = 0$: $-2$, $1 \pm i\sqrt 3$. In polar form, $8_{180°}$ has the cube roots $2_{60°}, 2_{180°}, 2_{300°}$. They're the same three.

**Example 9.** You know one root of $x^4 - 4x^3 + 9x^2 - 16x + 20 = 0$: $2i$. So $-2i$ is one, too, and $x^2 + 4$ divides the polynomial: $(x^2 + 4)(x^2 - 4x + 5)$. The rest: $2 \pm i$. One given root, and two come for free.

## Complex coefficients

The formula works with them as well. But then the roots don't come in pairs.

**Example 10.** $x^2 - (3 + i)x + 2 + 2i = 0$: $D = (3 + i)^2 - 4(2 + 2i) = 8 + 6i - 8 - 8i = -2i$. A square root of $-2i$: $(1 - i)^2 = -2i$. So $x = \frac{3 + i \pm (1 - i)}{2}$: $x = 2$ and $x = 1 + i$. Sum: $3 + i$. Product: $2 + 2i$. Right.

**Example 11.** $iz + 3 = z - 2i$: $z(i - 1) = -3 - 2i$: $z = \frac{-3 - 2i}{-1 + i} = \frac{(-3 - 2i)(-1 - i)}{2} = \frac{3 + 3i + 2i - 2}{2} = \frac{1 + 5i}{2}$. Linear equations don't change at all.

**Example 12.** $z^2 = \bar z$. This isn't a polynomial, because of the bar. With $z = r_\alpha$: $r^2_{2\alpha} = r_{-\alpha}$: $r = 0$ or $r = 1$, and $3\alpha = k \cdot 360°$: 0, 1, $1_{120°}$, $1_{240°}$: four solutions. So the theorem is only about polynomials.

## What's it good for?

A swing with friction, a bridge in the wind, a circuit with a coil: for each of them, there's a quadratic equation. Two real roots mean that it comes to rest without swinging. Complex roots $-a \pm bi$ mean that it swings: $b$ says how fast, and $a$ how quickly it dies away. The engineer only looks at whether there's an $i$ in there. So the "impossible" numbers decide whether your door slams or your car rocks after a bump.

**Example 13.** Which equation has the three roots $2$, $1 + 3i$ and $1 - 3i$? The pair gives $x^2 - 2x + 10$. Times $x - 2$: $x^3 - 4x^2 + 14x - 20 = 0$. Check with the product of the roots: $2 \cdot 10 = 20$. Right.

## Your turn

**Solve $x^2 + 9 = 0$.** $x = \pm 3i$.

**A polynomial with real coefficients has the root $4 + i$. Which other one does it have for sure?** $4 - i$.

**How many complex roots does a polynomial of degree 6 have?** Six, counting multiple ones.

**What's the real part of the roots of $x^2 - 10x + 40 = 0$?** 5.

**Can a cubic with real coefficients have only complex roots that aren't real?** No. They come in pairs, so at least one is real.

## What to take away

With complex numbers, a polynomial of degree n always has n roots. If the coefficients are real, the nonreal ones come in conjugate pairs, so knowing one means knowing two.
