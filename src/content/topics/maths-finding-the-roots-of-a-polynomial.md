---
title: "Finding the Roots of a Polynomial"
level: 3
subject: maths
unit: "C"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Where is a polynomial zero? A short list of candidates, quick division and the quadratic formula will find the roots, and the graph shows what they mean."
---
A company that makes cheese says that its profit, in thousands, is $P(x) = x^3 - 12x^2 + 35x$, where $x$ is the number of trucks. Somewhere on this curve, the company's earning money, and somewhere else, it's losing it. The places where one turns into the other are where $P(x) = 0$. Find those, and you've understood the whole business.

## Roots, factors and the graph

A **root** (or zero) of a polynomial is a number $r$ with $P(r) = 0$. These three sentences say the same thing:

- $r$ is a root of $P$.
- $(x - r)$ is a factor of $P$.
- The graph meets the x-axis at $x = r$.

**Example 1.** The cheese: $x^3 - 12x^2 + 35x = x(x^2 - 12x + 35) = x(x - 5)(x - 7)$. The roots are 0, 5 and 7. With 1 to 4 trucks, there's a profit. With 6, there's a loss: $6 \cdot 1 \cdot (-1) = -6$. And from 8 on, it's good again. Each root's a border.

A polynomial of degree $n$ has **at most $n$ roots**, since each one costs a factor.

## The short list of candidates

If the coefficients are whole numbers, then any whole-number root has to be a **divisor of the constant term**. Why? If $r^3 + br^2 + cr + d = 0$, then $d = -r(r^2 + br + c)$, so $r$ is a factor of $d$.

**Example 2.** $P(x) = x^3 - 2x^2 - 5x + 6$. Candidates: $\pm 1, \pm 2, \pm 3, \pm 6$. Try them: $P(1) = 1 - 2 - 5 + 6 = 0$. Got one! Divide by $(x - 1)$ with synthetic division:

| | 1 | −2 | −5 | 6 |
| --- | --- | --- | --- | --- |
| 1 | | 1 | −1 | −6 |
| | 1 | −1 | −6 | **0** |

What's left is $x^2 - x - 6$, and the quadratic formula does the rest: 3 and $-2$. So $P(x) = (x - 1)(x - 3)(x + 2)$.

![The graph of the cubic x cubed minus 2x squared minus 5x plus 6. It crosses the axis at minus 2, 1 and 3, and the three roots are marked.](/figures/threecross.svg)

**Example 3.** If the leading coefficient isn't 1, fractions are possible, too. The candidates are $\frac{\text{divisor of the constant term}}{\text{divisor of the leading coefficient}}$. For $2x^3 - 3x^2 - 11x + 6$: besides $\pm 1, \pm 2, \pm 3, \pm 6$, also $\pm \frac 12$ and $\pm \frac 32$. You find 3, then $2x^2 + 3x - 2 = 0$ gives $\frac 12$ and $-2$.

## A plan

1. Is there a common factor $x$? Take it out. Then 0 is a root.
2. Is it a special product, or a quadratic? Then you don't have to search.
3. Otherwise, try the candidates, the small ones first.
4. Divide as soon as you've found one, and go on with the **smaller** polynomial.
5. When you get to degree 2, use the formula.

**Example 4.** $x^4 - 5x^3 + 6x^2 = x^2(x - 2)(x - 3)$. The roots are 0, 2 and 3, and 0 counts **twice**. It's called a double root.

**Example 5.** $x^3 - 3x + 2$: 1 is a root. What's left is $x^2 + x - 2 = (x - 1)(x + 2)$. There's the 1 again! So $(x - 1)^2(x + 2)$. At a double root, the graph only touches the axis and turns back. At a simple one, it goes through.

![Two small graphs. On the left, a curve crosses the axis at a simple root. On the right, a curve touches the axis at a double root and turns back.](/figures/doubleroot.svg)

**Example 6.** $x^3 - 2x^2 + 4x - 8$: candidate 2 works, and $x^2 + 4$ is left. That's never zero, because a square plus 4 is at least 4. So 2 is the only real root, and $(x - 2)(x^2 + 4)$ can't be broken down any further.

## What if there's no nice root?

**Example 7.** $x^3 - 4x + 1$ has only the candidates $\pm 1$, and $P(1) = -2$, $P(-1) = 4$. Neither works. But look at the signs: $P(0) = 1$ and $P(1) = -2$. On its way from $+1$ to $-2$, the curve must have crossed zero. So there's a root between 0 and 1. Try the middle: $P(0.5) = -0.875$. So it's between 0 and 0.5. Go on halving, and you'll get as close as you like: $0.2541$.

**Example 8.** You can also go backward. A cubic with the roots $-1$, 2 and 4 and a constant term of 24: $a(x + 1)(x - 2)(x - 4)$ has the constant $8a = 24$, so $a = 3$.

One more tip for the search. Add up all the coefficients: if you get 0, then 1 is a root. And if the sum of the coefficients with even exponents is the same as the sum of those with odd ones, then $-1$ is a root. These two tests are free, so always begin with them. After that, try $\pm 2$ and $\pm 3$. Hardly anybody ever gives you a problem where the first root's 12, so if you've come that far, check your signs.

## Your turn

**How many roots can a polynomial of degree 5 have at most?** Five.

**Which whole numbers could be roots of $x^3 + 4x - 5$?** $\pm 1$ and $\pm 5$, the divisors of the constant term. (It's 1.)

**$(x + 4)$ is a factor of $P$. What's a root?** $-4$. The sign changes.

**What does the graph do at a double root?** It touches the axis and turns back without crossing it.

**$P(2) = 3$ and $P(3) = -5$. What do you know?** There's a root somewhere between 2 and 3, because the graph has to cross zero on the way.

## What to take away

Roots, factors and crossings of the x-axis are the same thing. Try the divisors of the constant term, divide, and finish with the quadratic formula.
