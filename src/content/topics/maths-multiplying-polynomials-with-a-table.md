---
title: "Multiplying Polynomials with a Table"
level: 2
subject: maths
unit: "E"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Every term shakes hands with every term. A simple table makes sure that nobody gets forgotten, even with big polynomials."
---
At a party, three people come in and meet four others. Everybody shakes hands with everybody from the other group. That's twelve handshakes. If somebody only makes eleven, there's one person in the corner who feels left out. When you multiply two polynomials, it's just the same. And the one who gets left out in the corner is usually the reason why your result's wrong.

## A number or a monomial times a polynomial

Each term gets its share. That's the **distributive law**:

$$
3x \cdot (2x^2 - 5x + 4) = 6x^3 - 15x^2 + 12x
$$

**Example 1.** $-2x^2(x^3 - 4x + 6) = -2x^5 + 8x^3 - 12x^2$. The minus sign belongs to the $2x^2$, and it visits all of them, too.

## Two binomials

$(x + 3)(x + 5)$. Take the $x$ first and multiply it by both, then the 3:

$$
x^2 + 5x + 3x + 15 = x^2 + 8x + 15
$$

![A rectangle with sides x plus 5 and x plus 3, divided into four parts: x squared, 5x, 3x and 15. Next to it, the multiplication table of x plus 2 with 3x squared minus x plus 4, with equal diagonals in the same color.](/figures/areatable.svg)

The picture shows why it has to be **four** products. The big rectangle consists of four pieces. If you only write $x^2 + 15$, you've thrown away two strips of carpet.

And here's something nice. Put in $x = 10$, and it says $13 \cdot 15 = 195$. When you multiply numbers by hand, you've been multiplying polynomials in 10 all the time.

## The table

For longer ones, write one polynomial along the top and the other down the side.

**Example 2.** $(x + 2)(3x^2 - x + 4)$.

| | $3x^2$ | $-x$ | $+4$ |
| --- | --- | --- | --- |
| $x$ | $3x^3$ | $-x^2$ | $4x$ |
| $+2$ | $6x^2$ | $-2x$ | $8$ |

The like terms lie on the **diagonals**. Collect them: $3x^3 + (6 - 1)x^2 + (4 - 2)x + 8$, so

$$
3x^3 + 5x^2 + 2x + 8
$$

With $x = 1$, you can check it in your head: $3 \cdot 6 = 18$, and $3 + 5 + 2 + 8 = 18$.

If a power's missing, put in a zero, or your diagonals will get out of step.

**Example 3.** $(x^2 - 3)(2x^3 + x - 5)$. Six products:

$$
2x^5 + x^3 - 5x^2 - 6x^3 - 3x + 15 = 2x^5 - 5x^3 - 5x^2 - 3x + 15
$$

Before you start, you can already say how many products there'll be (terms times terms), what the **degree** is (the degrees add up, $2 + 3 = 5$), and what the last number is ($-3$ times $-5$). So you'll notice at once if something's gone wrong.

## Three factors

Two at a time.

**Example 4.** $(x + 1)(x - 2)(x + 4)$. First $(x + 1)(x - 2) = x^2 - x - 2$. Then

$$
(x^2 - x - 2)(x + 4) = x^3 + 4x^2 - x^2 - 4x - 2x - 8 = x^3 + 3x^2 - 6x - 8
$$

It doesn't matter which two you take first. You can see something in the result, as well: $-8$ is $1 \cdot (-2) \cdot 4$.

## Mixed with a minus

**Example 5.** $x(2x - 1) - (x + 3)(x - 4)$. Put the whole product in parentheses first, and open them in the next step:

$$
2x^2 - x - (x^2 - x - 12) = 2x^2 - x - x^2 + x + 12 = x^2 + 12
$$

People who do both at once usually lose the sign of the 12. Take the extra line. Paper's cheap.

**Example 6.** A yard is 20 m by 12 m. All around it, there's going to be a path of width $x$. What area does the path have? The big rectangle is $(20 + 2x)(12 + 2x) = 240 + 64x + 4x^2$. Take away the yard, and the path has $4x^2 + 64x$ square meters. For a path 1.5 m wide: $9 + 96 = 105$ m².

**Example 7.** A trick for your head: take two numbers with the same tens digit whose ones digits add up to 10, like 43 and 47. Write the tens digit times the next number, $4 \cdot 5 = 20$, and behind it the product of the ones, $3 \cdot 7 = 21$. The answer's 2,021. Why does it work? With the tens digit $t$ and the ones digits $u$ and $10 - u$:

$$
(10t + u)(10t + 10 - u) = 100t^2 + 100t + u(10 - u) = 100 \cdot t(t + 1) + u(10 - u)
$$

Without algebra it's magic. With algebra, it's a receipt.

## Four mistakes that come back every year

- **Somebody's left out.** Count the products before you collect them. Three terms times two terms have to be six products, and if you've only written five, look for the one in the corner.
- **Exponents get multiplied.** $x^2 \cdot x^3$ is $x^5$, and not $x^6$.
- **Letters change when you add.** $5x + 3x$ is $8x$, and not $8x^2$.
- **The minus gets lost.** In $(x - 3)(x - 4)$ the last product is $(-3)(-4) = +12$. Write each term with its sign, and carry the sign along as if it were glued on.

## Your turn

**How many products are there in (a + b + c)(x + y)?** Six, three terms times two terms.

**Multiply (x + 2)(x + 7).** x² + 9x + 14.

**What's the degree of the product of a degree 3 and a degree 4 polynomial?** 7. Degrees add up when you multiply.

**What's the constant term of (2x − 5)(x² + 3x − 2)?** 10, because −5 times −2 is 10. Only the two constants make a constant.

**What's wrong with (x + 4)(x + 4) = x² + 16?** Two products are missing, 4x and 4x. It's x² + 8x + 16.

## What to take away

Every term of the one times every term of the other. A table keeps them in order, and like terms lie on the diagonals. The degrees add up. Check by putting in x = 1, and use an extra line when there's a minus in front.
