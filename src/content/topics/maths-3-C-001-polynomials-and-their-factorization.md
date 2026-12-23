---
title: "Polynomials and Their Factorization"
level: 3
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A polynomial is a sum of powers of one letter, and breaking one into factors is like taking a machine apart to see how it is built."
---
What is a polynomial, and where does its name come from? A
**polynomial** in one variable is a sum of terms, each of them a number
multiplied by a whole-number power of the same letter, like
$3x^3 - 2x + 7$. The largest power is called the **degree**, and the
numbers in front of the powers are called **coefficients**. The name
joins the Greek word for many with the Latin word for name. It was
coined in the seventeenth century by replacing the "bi" of *binomial*
with "poly".

Factoring a polynomial turns a hard equation into several easy ones, and
polynomials can stand in for almost any smooth curve. Those are the two
main reasons they are worth your time.

## What vocabulary do you need to describe polynomials?

A **term** is one piece of the sum, and $5x^2 - 3x + 1$ has three of
them: $5x^2$, $-3x$ and $1$. An expression with a single term is a
**monomial**, one with two terms is a **binomial**, and one with three
is a **trinomial**. The **constant term** is the one with no variable in
it, which here is $1$.

Two terms are **like terms** when they have the same variable to the
same power, such as $5x^2$ and $-2x^2$. You combine them by adding their
coefficients, which here gives $3x^2$. Terms such as $5x^2$ and $-3x$
are unlike, because their powers are different, and they cannot be
combined into one.

## What rules of arithmetic do polynomials obey?

Polynomials obey the ordinary rules of arithmetic. To add or subtract
two of them, you combine their like terms and leave the rest alone, so
$(3x^2 + 2x) + (x^2 - 5x) = 4x^2 - 3x$.

To multiply two polynomials, you multiply every term of the first by
every term of the second. That is the **distributive law**,
$(a+b)c = ac + bc$, used as often as you need it.

### How do you multiply two polynomials?

Multiply $(x + 3)(x^2 - 2x + 5)$. You multiply the whole of the second
factor by $x$, then by 3, and then add the results:

$$
\begin{aligned} (x + 3)(x^2 - 2x + 5) &= x(x^2 - 2x + 5) + 3(x^2 - 2x + 5) \\ &= x^3 - 2x^2 + 5x + 3x^2 - 6x + 15 \\ &= x^3 + x^2 - x + 15 \end{aligned}
$$

At the end you collect like terms. The $x^2$ terms combine to
$-2x^2 + 3x^2 = x^2$, and the $x$ terms combine to $5x - 6x = -x$.

## How do you factor a polynomial?

**Factoring** is the reverse operation. You write a polynomial as a
**product** of simpler polynomials, and those factors are the pieces it
is built from.

Three techniques cover most of what you will meet.

The first is the **common factor**: you look for a number or a variable
that divides every term. The second is the **difference of two
squares**, $a^2 - b^2 = (a - b)(a + b)$. The third is for a
**trinomial** that starts with $x^2$, and you look for two numbers that
multiply to the constant term and add up to the coefficient of $x$.

### How do you use each technique?

To factor $6x^2 + 9x$, you take out the common factor $3x$, which gives
$3x(2x + 3)$. To factor $x^2 - 49$, you recognize a difference of two
squares, because $49 = 7^2$, so it is $(x - 7)(x + 7)$. To factor
$x^2 + 5x + 6$, you look for two numbers that multiply to 6 and add up
to 5. They are 2 and 3, so it is $(x + 2)(x + 3)$.

## What is the zero factor property?

Factoring is worth doing because of the **zero factor property**, which
says that a product is zero exactly when at least one of its factors is
zero. If $3x(2x + 3) = 0$, then either $3x = 0$, so $x = 0$, or
$2x + 3 = 0$, so $x = -1.5$.

The factoring has turned one quadratic equation, $6x^2 + 9x = 0$, into
two easy linear ones.

### How do you solve an equation by factoring?

The equation is $x^2 - 7x + 12 = 0$. It factors as $(x - 3)(x - 4) = 0$,
so either $x = 3$ or $x = 4$. You can check each answer in the original
equation: $9 - 21 + 12 = 0$ and $16 - 28 + 12 = 0$.

## What is the remainder theorem?

You can test whether a number is a root without solving the whole
equation. The **remainder theorem** says that when you divide a
polynomial $P(x)$ by $(x - a)$, the remainder is $P(a)$. If the
remainder is zero, then $a$ is a root and $(x - a)$ is a factor.

### How do you test a possible root?

You want to know whether $P(x) = x^3 - 5x + 6$ has a whole-number root.
Such a root would have to divide the constant term, so only $\pm 1$,
$\pm 2$, $\pm 3$ and $\pm 6$ are possible. You try them one by one:
$P(1) = 2$, $P(2) = 4$, $P(3) = 18$, $P(6) = 192$, $P(-1) = 10$,
$P(-2) = 8$, $P(-3) = -6$ and $P(-6) = -180$. None of them is zero, so
there is no whole-number root. The value changes sign between $-3$ and
$-2$, though, so there is a root somewhere in between, at about $-2.69$.

## How do you expand a cube and higher powers?

Some products come up so often that they are worth knowing by heart. The
cube of a sum is:

$$
(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3
$$

The coefficients $1, 3, 3, 1$ are a row of **Pascal's triangle**, and
the coefficient of $b^k$ in $(a + b)^n$ is the binomial coefficient
$\binom{n}{k}$. For a square the formula gives
$(a + b)^2 = a^2 + 2ab + b^2$. The middle term $2ab$ is easy to forget,
and leaving it out is one of the classic mistakes in algebra.

The same number $\binom{n}{k}$ counts the ways to choose $k$ things from
$n$ when the order does not matter, so the binomial theorem turns up in
probability too.

## What are polynomials with more than one variable?

A polynomial can have more than one letter. $x^2 + 3xy + y^2$ is a
polynomial in two variables, and $x^3 + 2xyz^2 - yz + 1$ is a polynomial
in three. The **degree** of such a polynomial is the largest total of
the exponents in any single term. In the last example the exponents of
$2xyz^2$ add up to $1 + 1 + 2 = 4$, so the polynomial has degree 4.

## Why are polynomials everywhere?

Polynomials are easy to work with, because you can calculate their
values with nothing more than multiplication and addition. They also
describe many simple situations exactly. The height of a ball in the
air, for example, is a polynomial of degree 2 in the time, as long as
you can ignore air resistance.

Statisticians often fit a polynomial of low degree to a trend. Engineers
use them too: if you fix a plank at one end and hang a weight from the
other, the amount it bends is a polynomial of degree 3 in the distance
along the plank.

A polynomial can also stand in for a function that is too hard to
calculate directly. The sine of a small angle $x$, measured in radians,
is very close to $x - \frac{x^3}{6}$, and adding more terms makes the
match better over a wider range.

That is the idea behind a **Taylor series**, and computers use
polynomials in a similar way to calculate sines.

## Your turn

**What is the degree of $4x^5 - 2x^2 + 9$?** It is 5, because 5 is the
largest power of $x$ that appears in it.

**How do you factor $3x^2 + 12x$?** You take out the common factor $3x$,
which gives $3x(x + 4)$.

**What are the factors of $x^2 - 25$?** It is a difference of two
squares, so its factors are $(x - 5)$ and $(x + 5)$.

**How does the remainder theorem show that $-3$ is a root of
$x^2 + x - 6$?** At $x = -3$ the value is $9 - 3 - 6 = 0$, so the
remainder is zero and $-3$ is a root.

**Why can the two terms of $3x^2 + 2x$ not be combined into one?**
Because they have different powers of $x$, so they are not like terms.

## What to take away

A polynomial in one variable is a sum of whole-number powers of a
letter, and its degree is the largest power in it. Multiplying out and
factoring are opposite operations, and factoring turns a hard equation
into easy ones through the zero factor property. The remainder theorem
gives you a quick way to test a possible root.
