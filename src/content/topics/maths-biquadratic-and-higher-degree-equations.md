---
title: "Biquadratic and Higher-Degree Equations"
level: 3
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Equations with a fourth power, a sixth power or a long string of terms look frightening. A change of variable or a good factorization brings them back to quadratics."
---
Solve $x^4 - 13x^2 + 36 = 0$. There is no formula for it that anybody wants to remember. But look at the exponents: 4, 2 and 0. If you call $x^2$ something else, say $t$, then $x^4$ is $t^2$, and the equation turns into an old friend.

## How do you solve a biquadratic equation?

A **biquadratic equation** has the form $ax^4 + bx^2 + c = 0$, with only even powers. Substitute $t = x^2$:

$$
t^2 - 13t + 36 = 0 \quad \Rightarrow \quad (t - 4)(t - 9) = 0 \quad \Rightarrow \quad t = 4 \ \text{ or } \ t = 9
$$

You aren't done, because the question was about $x$. Go back:

$$
x^2 = 4 \Rightarrow x = \pm 2 \qquad\qquad x^2 = 9 \Rightarrow x = \pm 3
$$

There are four solutions. Stopping at 4 and 9 is the classic mistake.

### How many solutions can there be?

Each positive $t$ gives two values of $x$, a zero gives one, and a negative $t$ gives none.

| Values of $t$ | Real solutions for $x$ |
| --- | --- |
| both positive and different | 4 |
| one positive and one negative | 2 |
| both negative, or none | 0 |
| zero and a positive one | 3 |

For example, $x^4 - 3x^2 - 4 = 0$ gives $t = 4$ and $t = -1$. No real number has a square of $-1$, so only $x = \pm 2$ remain.

## Where else does a change of variable work?

Whenever one exponent is double the other. In $x^6 - 7x^3 - 8 = 0$, use $t = x^3$. Then $t^2 - 7t - 8 = 0$, with $t = 8$ and $t = -1$. A cube root always exists and is unique, so $x = 2$ and $x = -1$.

It works with whole expressions as well. In $(x^2 - 2x)^2 - 11(x^2 - 2x) + 24 = 0$, call $t = x^2 - 2x$. You get $t = 8$ or $t = 3$, and each leads to another quadratic:

- $x^2 - 2x - 8 = 0$, with solutions 4 and $-2$
- $x^2 - 2x - 3 = 0$, with solutions 3 and $-1$

Expanding everything would have given an equation of degree 4 with no visible pattern.

## How do you solve an equation of degree 3 or more?

Bring everything to one side and factor. A product is zero when one of its factors is, so each factor becomes a small equation.

### What do you try first?

**A common factor.** In $x^3 = 4x^2 + 5x$, move everything to the left and take out $x$: $x(x^2 - 4x - 5) = 0$. The solutions are 0, 5 and $-1$. If you had divided by $x$, the zero would have been lost.

**Roots among the divisors of the constant term.** Solve $x^3 - 4x^2 + x + 6 = 0$. The candidates are $\pm 1, \pm 2, \pm 3, \pm 6$. With $x = -1$ you get $-1 - 4 - 1 + 6 = 0$. Divide by $x + 1$ with synthetic division:

$$
\begin{array}{r|rrrr} & 1 & -4 & 1 & 6 \\ -1 & & -1 & 5 & -6 \\ \hline & 1 & -5 & 6 & 0 \end{array}
$$

What remains is $x^2 - 5x + 6 = 0$, with solutions 2 and 3. So the equation has three solutions: $-1$, 2 and 3.

An equation of degree $n$ has at most $n$ real solutions, because each one uses up a factor. If you find $n$ of them, you can stop looking.

### What if a factor has no roots?

It simply contributes nothing. $x^3 - 3x^2 + 4x - 12 = 0$ can be grouped as $x^2(x - 3) + 4(x - 3) = (x - 3)(x^2 + 4) = 0$. The second factor is never zero, so the only real solution is 3.

## How do these equations appear in practice?

You cut equal squares from the corners of a sheet of 18 by 12 cm and fold up the sides to make a box of 224 cm³. What is the side $x$ of the squares?

$$
x(18 - 2x)(12 - 2x) = 224 \quad \Rightarrow \quad 4x^3 - 60x^2 + 216x - 224 = 0 \quad \Rightarrow \quad x^3 - 15x^2 + 54x - 56 = 0
$$

Trying divisors of 56, $x = 2$ gives $8 - 60 + 108 - 56 = 0$. The rest is $x^2 - 13x + 28 = 0$, with solutions 2.73 and 10.27. The last one is impossible, because the sheet is only 12 cm wide. There are two boxes with that volume: one with $x = 2$ cm and one with $x = 2.73$ cm.

## Your turn

**Why does a biquadratic equation usually have solutions in pairs?** It contains only even powers, so $x$ and $-x$ give the same value. If a number is a solution, its opposite is one as well.

**How many real solutions does $x^4 + 5x^2 + 4 = 0$ have?** With $t = x^2$ the solutions are $-1$ and $-4$. No real number has a negative square, so there are none.

**Why shouldn't you divide $x^3 = 9x$ by $x$?** You would lose the solution $x = 0$. Factoring gives $x(x - 3)(x + 3) = 0$, with all three solutions.

**What substitution would you use in $x^6 - 9x^3 + 8 = 0$?** Use $t = x^3$, since 6 is twice 3. Then $t = 1$ and $t = 8$, and $x = 1$ and $x = 2$.

**How do you begin when an equation of degree 3 has no common factor?** Look for a root among the divisors of the constant term, divide by the factor it gives you, and solve the quadratic equation that remains.

## What to take away

When the exponents allow it, a change of variable turns the equation into a quadratic. Go back to $x$ at the end, and discard the negative values if $t$ is a square. For other equations, collect everything on one side and factor, with a common factor, by groups or with synthetic division. Each factor gives its own solutions, and you should never divide by an expression that could be zero.
