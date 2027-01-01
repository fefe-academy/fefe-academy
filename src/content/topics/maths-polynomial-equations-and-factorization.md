---
title: "Polynomial Equations and Factorization"
level: 4
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "From a cubic with a secret root to an equation with six solutions: how to take any polynomial apart, and what its factors tell you."
---
A safe has a combination that opens only if three numbers are all right. You could try every combination, and you'd be there till next Christmas. But what if each wheel made a tiny click at the right number, all by itself? Then you'd only have to find them one after another. Factoring a polynomial works like that. Each root you find is a click, and the rest gets easier.

## One idea behind everything

$$
A \cdot B = 0 \Leftrightarrow A = 0 \text{ or } B = 0
$$

This only works with **zero**. From $A \cdot B = 6$, you can't conclude anything. So bring everything to one side first, factor, and then read off the solutions.

**The factor theorem**: $x = a$ is a root of $P(x)$ exactly if $(x - a)$ divides $P(x)$.

## The order of attack

1. Take out a common factor.
2. Look for an identity: $a^2 - b^2$, $(a \pm b)^2$, $a^3 \pm b^3$.
3. Degree 2: the formula.
4. Only even exponents: substitute $t = x^2$.
5. Otherwise: try the divisors of the constant term, and divide with synthetic division.

**Example 1.** $2x^3 = 8x$: $2x(x^2 - 4) = 0$, $x = 0, 2, -2$. If you'd divided by $x$ at the beginning, then you'd have thrown a solution away.

**Example 2.** $x^3 - 4x^2 + x + 6 = 0$. Candidates: $\pm 1, \pm 2, \pm 3, \pm 6$. $P(-1) = -1 - 4 - 1 + 6 = 0$. Divide:

| | 1 | −4 | 1 | 6 |
| --- | --- | --- | --- | --- |
| −1 | | −1 | 5 | −6 |
| | 1 | −5 | 6 | **0** |

$x^2 - 5x + 6 = 0$: 2 and 3. So $P(x) = (x + 1)(x - 2)(x - 3)$.

![The graph of a cubic that crosses the x-axis at minus 1, 2 and 3. Each crossing is labeled with its factor.](/figures/cubicfactors.svg)

**Example 3.** $x^4 - 13x^2 + 36 = 0$: $t^2 - 13t + 36 = 0$, $t = 4$ or 9, $x = \pm 2, \pm 3$. And $x^6 - 7x^3 - 8 = 0$: $t = x^3$: $t = 8$ or $-1$: $x = 2$ or $-1$.

## Fractions as roots

If the leading coefficient isn't 1, then a rational root $\frac pq$ has $p$ dividing the constant term, and $q$ dividing the leading coefficient.

**Example 4.** $2x^3 + 3x^2 - 8x + 3 = 0$. $P(1) = 0$. Division: $2x^2 + 5x - 3 = 0$: $x = \frac 12$ and $x = -3$. So $P(x) = (x - 1)(2x - 1)(x + 3)$. Don't forget the 2 in front: with $(x - \frac 12)$, you'd need it.

**Why must it be like that?** Put $\frac pq$ in and multiply by $q^n$: $a_np^n + \dots + a_0q^n = 0$. Every term except the last has a $p$, so $p$ must divide $a_0q^n$, and since it has nothing in common with $q$, it divides $a_0$.

## How often does a root count?

**Example 5.** $P(x) = x^4 - 2x^3 = x^3(x - 2)$. The 0 is a triple root, and 2 is a simple one. And $(x - 1)^2(x + 2) = 0$ has a double root at 1. In the graph, you can see it: at an **odd** root, the curve goes through the axis, and at an **even** one, it only touches it.

![Three graphs near a root: a simple root where the curve crosses, a double root where it touches and turns back, and a triple root where it crosses flatly.](/figures/multiroot.svg)

**Example 6.** $x^3 - 3x^2 + 4 = (x + 1)(x - 2)^2$. Check with $x = 0$: $1 \cdot 4 = 4$.

A polynomial of degree $n$ has **at most** $n$ real roots. One with an odd degree has at least one, since it comes from $-\infty$ and goes to $+\infty$, or the other way around.

**Example 7.** $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$. The quadratic factor has the discriminant $4 - 16 < 0$, so over the real numbers, it's **irreducible**. Every real polynomial can be split into factors of degree 1 and irreducible ones of degree 2. There's nothing else.

**Example 8.** $x^4 + 4$ looks unbreakable. But $x^4 + 4x^2 + 4 - 4x^2 = (x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2)$. No real root at all, and still it can be factored.

## Roots and coefficients

If $x^2 + bx + c$ has the roots $r$ and $s$: $r + s = -b$, $rs = c$. For $x^3 + bx^2 + cx + d$ with $r, s, t$: $r + s + t = -b$, $rs + rt + st = c$, $rst = -d$.

**Example 9.** For $x^3 - 4x^2 + x + 6$: $-1 + 2 + 3 = 4$. Right. $(-1) \cdot 2 \cdot 3 = -6$. Right, too. It's the fastest check in the world.

**Example 10.** Find $k$ so that $x^3 + kx^2 - 5x + 6$ is divisible by $x - 2$: $P(2) = 8 + 4k - 10 + 6 = 0$, $k = -1$. You don't divide. You just put it in.

## Inequalities with factors

**Example 11.** $x^3 - 4x^2 + x + 6 > 0$. The roots $-1, 2, 3$ cut the line into four pieces. Far on the right, it's positive, and at each simple root, the sign changes: $-, +, -, +$. Solution: $(-1, 2) \cup (3, +\infty)$.

## Your turn

**Why do you bring everything to one side before factoring?** Because only from a product that is zero can you conclude that a factor is zero.

**Which whole numbers can be roots of $x^3 + 2x^2 - 5x - 6$?** The divisors of 6: $\pm 1, \pm 2, \pm 3, \pm 6$.

**How do you see a double root in a graph?** The curve touches the axis and turns back.

**How many real roots can a polynomial of degree 5 have?** At least 1 and at most 5.

**What's the remainder of $x^{10} + 1$ divided by $x - 1$?** $P(1) = 2$.

## What to take away

Bring everything to one side, take out common factors, look for identities, and then try divisors. Each root gives a factor and lowers the degree by one.
