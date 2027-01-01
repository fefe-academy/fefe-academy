---
title: "Adding and Subtracting Polynomials for the First Time"
level: 1
subject: maths
unit: "I"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Long names for simple things: a polynomial is just a row of terms with powers of x. Learn to put them in order, to write them under each other and to subtract without losing a sign."
---
357 is a polynomial, and nobody ever told you. It's $3 \cdot 10^2 + 5 \cdot 10 + 7$. Write $x$ instead of 10, and you've got $3x^2 + 5x + 7$. When you learned to add 357 and 421, you put hundreds under hundreds and ones under ones. You're going to do the same now, with one big advantage: in algebra, you never have to carry.

## What's a polynomial?

A **polynomial** is a sum of terms in which a letter has whole-number powers. For example,

$$
4x^3 - 2x^2 + x - 9
$$

- Each piece is a **term**: $4x^3$, $-2x^2$, $x$, $-9$.
- The numbers in front are the **coefficients**: 4, −2, 1 and −9.
- The biggest power tells you the **degree**: 3.
- The number without a letter is the **constant term**: −9.

With one term it's called a **monomial**, with two a **binomial**, with three a **trinomial**. Greek and Latin have a word for everything.

What isn't a polynomial? $\frac{1}{x}$ isn't, and $\sqrt{x}$ isn't either. The $x$ has to stay upstairs, with a whole number as its exponent.

**Put it in order first**, from the highest power down. $5 - x^2 + 3x$ becomes $-x^2 + 3x + 5$. Everybody takes their sign along when they move.

Why is the order important? It makes it easy to compare. If two people get $3x + 5 - x^2$ and $-x^2 + 5 + 3x$, they'd have to look twice to see that they agree. And when you write polynomials under each other, everything has to be in its own column, just as the tens have to be under the tens.

## How do you add them?

Collect like terms. If they're long, write them **under each other**, with equal powers in the same column. Where a power is missing, leave a gap or write a 0.

**Example 1.** $(3x^2 + 5x - 7) + (x^2 - 2x + 4)$

| $x^2$ | $x$ | number |
| --- | --- | --- |
| 3 | 5 | −7 |
| 1 | −2 | 4 |
| **4** | **3** | **−3** |

So the sum is $4x^2 + 3x - 3$.

![Two polynomials written under each other in columns for x squared, x and numbers. Below the line stands the sum, 4x squared plus 3x minus 3.](/figures/polycolumns.svg)

**Example 2.** $(2x^3 + x - 1) + (4x^2 - 3x + 6) = 2x^3 + 4x^2 - 2x + 5$. There's no $x^2$ in the first one and no $x^3$ in the second, so those go straight through.

## How do you subtract them?

**Flip every sign of the second one, and then add.** The minus belongs to everything in the parentheses.

**Example 3.**

$$
(5x^2 - 3x + 2) - (2x^2 - 4x + 6)
$$

$$
= 5x^2 - 3x + 2 - 2x^2 + 4x - 6
$$

$$
= 3x^2 + x - 4
$$

The middle line is worth the ink. If you try to do both things at once, you'll forget a sign sooner or later, most likely the last one.

**Example 4.** $(x^2 + 1) - (x^2 - x) = x^2 + 1 - x^2 + x = x + 1$. The squares have canceled, so the degree has dropped from 2 to 1. It happens.

## How do you check?

Put in $x = 1$. It's easy, since every power of 1 is 1. You only have to add the coefficients.

In Example 3: the first one gives $5 - 3 + 2 = 4$. The second one gives $2 - 4 + 6 = 4$. So the difference should be 0. And $3 + 1 - 4 = 0$. ✓

If you want to be very sure, take $x = 10$ as well. Then the polynomial turns back into an ordinary number: $4x^2 + 3x - 3$ becomes $400 + 30 - 3 = 427$.

## And times a number, or times x?

Every term gets its share.

**Example 5.** $3(x^2 - 2x + 5) = 3x^2 - 6x + 15$

**Example 6.** $-2x(x^2 - 4x + 1) = -2x^3 + 8x^2 - 2x$

**Example 7.** Everything together, with $A = x^2 + 2x$ and $B = 3x - 4$:

$$
2A - B = 2x^2 + 4x - 3x + 4 = 2x^2 + x + 4
$$

Put parentheses around what you're putting in: $2(x^2 + 2x) - (3x - 4)$. They save you from the sign trap.

## Where does something like that turn up?

**Example 8.** A box without a lid is $x$ cm high. Its bottom is a square with sides of $2x$. How much cardboard does it need? The bottom is $4x^2$, and the four sides are $2x \cdot x = 2x^2$ each. Together: $4x^2 + 8x^2 = 12x^2$. With a border of 1 cm along the top edges for gluing, there are $4 \cdot 2x \cdot 1 = 8x$ more. So it's $12x^2 + 8x$.

**Example 9.** A store sells $x$ shirts. It takes in $25x$ dollars. Its costs are $300 + 9x$. The profit is the difference: $25x - (300 + 9x) = 16x - 300$. For 50 shirts, that's \$500. For 10 shirts it's $-140$, so a loss. Without the parentheses, you'd have *added* the cost of the shirts to the profit. Any boss would be pleased for a moment.

## Your turn

**What's the degree of $7x - x^4 + 2$?** 4, the biggest power.

**What's the coefficient of $x^2$ in $x^3 - x^2 + 5$?** $-1$.

**What do you have to do before you subtract a polynomial?** Flip all the signs in it. Then you can add.

**What does $(x^2 + 3x) + (2x^2 - 3x)$ make?** $3x^2$. The $x$ terms cancel.

**Why is $x = 1$ so handy for a check?** All the powers are 1, so you only have to add the coefficients.

## What to take away

A polynomial is a sum of terms with whole-number powers of a letter. Put it in order, write equal powers under each other, and add the coefficients. To subtract, flip every sign of the second one first. Check by putting in 1, or 10.
