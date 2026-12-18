---
title: "Polynomials and Their Factorization"
level: 3
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A polynomial is a sum of powers of one letter, and breaking one into factors is the closest mathematics gets to taking something apart and seeing how it is built."
---
And a **polynomial** in one variable is a sum of terms built from a single letter and its powers, multiplied by numbers, like $3x^3 - 2x + 7$. And the largest power in the expression is called its **degree**, and the numbers in front of the powers are called **coefficients**. And the name comes from the Greek for many and the Latin for name, and it was coined in the seventeenth century by replacing the "bi" of *binomial* with the Greek "poly".

And polynomials matter because they encode relationships that hold for all values of the variable, and because factoring them turns a hard equation into an easy one.

## The vocabulary

And a **term** is a piece of a sum, and in $5x^2 - 3x + 1$ there are three terms, $5x^2$, $-3x$ and $1$. And a **monomial** is a single term, and a **binomial** is two terms and a **trinomial** is three. And the **constant term** is the term with no variable in it, which here is $1$.

And two terms like $5x^2$ and $-3x$ are **like terms** because they have the same variable to the same power, and like terms can be added and subtracted by adding and subtracting their coefficients. And terms that are not like terms cannot be combined at all.

## The rules of arithmetic

And polynomials obey the ordinary rules of arithmetic, and the one that catches people is that you cannot add unlike terms. And so $3x + 2x = 5x$, because the powers match, but $3x + 2x^2$ cannot be simplified at all.

And multiplication is done by multiplying every term in the first bracket by every term in the second. And that is where the **distributive law** comes in, the rule that $(a+b)c = ac + bc$.

### Worked calculation: multiplying out

And multiply $(x + 3)(x^2 - 2x + 5)$. And you take each term of the second bracket and multiply it by both terms of the first:

$$
\begin{aligned} (x + 3)(x^2 - 2x + 5) &= x(x^2 - 2x + 5) + 3(x^2 - 2x + 5) \\ &= x^3 - 2x^2 + 5x + 3x^2 - 6x + 15 \\ &= x^3 + x^2 - x + 15 \end{aligned}
$$

And the two $x^2$ terms cancel, which is why you should always collect like terms at the end rather than trying to avoid them.

## Factorization: taking a polynomial apart

And **factorization** is the reverse operation. And instead of multiplying out you write a polynomial as a **product** of simpler polynomials, and the factors are the pieces it is built from.

And the first three techniques cover most of what you will meet.

And the first is the **common factor**, and you look for a number or a variable that divides every term. And the second is the **difference of two squares**, $a^2 - b^2 = (a - b)(a + b)$, and the third is **completing the square** or the formula for a **trinomial** with a leading coefficient of 1.

### Worked calculation: three factorizations

And to factor $6x^2 + 9x$ you take out the common factor $3x$, giving $3x(2x + 3)$. And to factor $x^2 - 49$ you recognize a difference of two squares, and $49 = 7^2$, so it is $(x - 7)(x + 7)$. And to factor $x^2 + 5x + 6$ you look for two numbers that multiply to 6 and add to 5, and those are 2 and 3, so it is $(x + 2)(x + 3)$.

## The zero factor property

And the reason factorization is worth doing is the **zero factor property**, which says that a product is zero exactly when at least one of its factors is zero. And so $3x(2x + 3) = 0$ gives either $3x = 0$, so $x = 0$, or $2x + 3 = 0$, so $x = -1.5$.

And without factoring, the equation $6x^2 + 9x = 0$ is a quadratic problem. And with factoring it is two easy linear problems.

### Worked calculation: solving by factoring

And the equation is $x^2 - 7x + 12 = 0$. And factor it as $(x - 3)(x - 4) = 0$, and then either $x = 3$ or $x = 4$. And you can check each answer in the original: $9 - 21 + 12 = 0$ and $16 - 28 + 12 = 0$, both of which work.

## The remainder theorem

And there is a way to test whether a number is a root without solving the whole equation, and it comes from the **remainder theorem**: when you divide a polynomial $P(x)$ by $(x - a)$, the remainder is $P(a)$.

### Worked calculation: testing a root

And you want to know whether $x = 2$ is a root of $P(x) = x^3 - 5x + 6$. And you evaluate: $P(2) = 8 - 10 + 6 = 4$, which is not zero, so 2 is not a root. And $P(1) = 1 - 5 + 6 = 2$, also not zero. And $P(3) = 27 - 15 + 6 = 18$, no. And $P(-2) = -8 + 10 + 6 = 8$, no. And $P(0) = 6$, no. And $P(-3) = -27 + 15 + 6 = -6$, no. And $P(1.5)$ is not an integer, but $P(1) = 2$ and $P(2) = 4$ and somewhere between them the function must pass through zero, which tells you the root is not an integer.

## Expanding a cube and higher powers

And some products are worth knowing by heart because they keep reappearing. And the cube of a sum is:

$$
(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3
$$

And the coefficients $1, 3, 3, 1$ are the numbers in **Pascal's triangle**, and the coefficient of the $k$th power of $b$ in $(a + b)^n$ is the binomial coefficient $\binom{n}{k}$. And the square of a sum is the special case $a^2 + 2ab + b^2$, and that middle term of $2ab$ is the correction you must add when you expand a square, and forgetting it is one of the classic algebra errors.

And the binomial theorem also gives the number of ways to choose $k$ things from $n$ without regard to order, which is why the same mathematics turns up in probability.

## Polynomials with more than one variable

And nothing in the definition insists on a single letter. And $x^2 + 3xy + y^2$ is a polynomial in two variables, and $x^3 + 2xyz^2 - yz + 1$ is a polynomial in three. And the **degree** of a multivariable polynomial is the largest total of exponents in any single term, so in that last example the term $2xyz^2$ has exponents adding to 4, and it is the term with the highest degree that dominates the behavior of the expression for large values.

## Why polynomials are everywhere

And a polynomial is the natural way to write down a relationship where the rate of change itself depends on a power, and in physics that is the whole of the harmonic oscillator, because a mass on a spring obeys $m\frac{d^2x}{dt^2} = -kx$, and the solution is an exponential and a trigonometric function, both of which have power series.

And in chemistry a reaction rate is often a power law, and in statistics a fitted trend is usually a low-degree polynomial, and in engineering the deflection of a beam under a load is a cubic in distance along the beam.

And there is one more reason the subject matters, which is that polynomials are the approximation you make when the exact answer is too hard.

And that is the idea behind a Taylor series, and it is how a calculator computes a sine.

## Your turn

**What is the degree of $4x^5 - 2x^2 + 9$?** It is 5, because 5 is the largest power of $x$ present.

**Factor $3x^2 + 12x$.** Take out the common factor $3x$ and you get $3x(x + 4)$.

**Factor $x^2 - 25$.** It is a difference of two squares, so it is $(x - 5)(x + 5)$.

**Use the remainder theorem to test whether $x = -3$ is a root of $x^2 + x - 6$.** Evaluate: $9 - 3 - 6 = 0$, so yes, $x = -3$ is a root.

**Why can $3x^2 + 2x$ not be simplified?** Because $3x^2$ and $2x$ are not like terms, they have different powers of $x$, and unlike terms cannot be combined.

## What to take away

A polynomial is a sum of powers of one variable, and its degree is the largest power present. And multiplying out and factorizing are inverse operations, and factorization turns a hard equation into easy ones through the zero factor property. And the remainder theorem gives a fast way to test a suspected root without solving the whole equation.
