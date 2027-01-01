---
title: "Operations with Polynomials"
level: 3
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Add, multiply and divide polynomials as surely as you do with whole numbers, and learn to keep everything in its column so that nothing gets lost."
---
Here's a strange thing about our numbers. 3,052 is really $3 \cdot 10^3 + 0 \cdot 10^2 + 5 \cdot 10 + 2$. Now write an $x$ wherever there's a 10: $3x^3 + 5x + 2$. That's a polynomial. So you've been calculating with polynomials since you were six. The only new thing is that there's nothing to carry, and that makes it easier.

## What you need to know by name

A **polynomial** is a sum of terms with $x$ to whole-number powers. $\frac 1x$ and $\sqrt x$ aren't allowed.

- The **degree** is the highest exponent.
- The **leading coefficient** is the number in front of the highest power.
- The **constant term** is the number without an $x$.

**Example 1.** $P(x) = -2x^4 + 7x^2 - x + 5$ has degree 4, leading coefficient $-2$ and constant term 5. The $x^3$ is missing, so its coefficient is 0. That zero will be important in a moment.

To find $P(-1)$, put in $-1$ with parentheses: $-2 \cdot 1 + 7 \cdot 1 + 1 + 5 = 11$.

## Adding and subtracting

Only like terms go together. With a minus in front of a parenthesis, **every** sign inside changes.

**Example 2.** $(3x^3 - 2x^2 + 5) - (x^3 - 4x^2 + 6x - 1) = 2x^3 + 2x^2 - 6x + 6$.

Check with $x = 1$: $6 - (2) = 4$, and $2 + 2 - 6 + 6 = 4$. Good. This little test with $x = 1$ works for everything in this lesson, and it takes five seconds. You only need to add up the coefficients.

## Multiplying

Everything times everything. The coefficients are multiplied, and the exponents are **added**. To keep it tidy, write it in columns like a long multiplication, with one column for each power.

**Example 3.** $(2x^2 - 3x + 4) \cdot (x - 5)$:

| | $x^3$ | $x^2$ | $x$ | 1 |
| --- | --- | --- | --- | --- |
| times $x$ | 2 | −3 | 4 | |
| times −5 | | −10 | 15 | −20 |
| together | 2 | −13 | 19 | −20 |

So it's $2x^3 - 13x^2 + 19x - 20$. Check with $x = 1$: $3 \cdot (-4) = -12$, and $2 - 13 + 19 - 20 = -12$.

![A rectangle cut into six fields. Along the top are 2x squared, minus 3x and 4, and along the side x and minus 5. Each field holds the product of its row and column.](/figures/polyarea.svg)

The degree of a product is the sum of the degrees. Degree 2 times degree 1 gives degree 3.

**Example 4.** Sometimes you only need one coefficient. What's the $x^2$ in $(x^2 + 3x - 2)(4x^2 - x + 6)$? Which pairs make $x^2$? $x^2 \cdot 6$, $3x \cdot (-x)$ and $-2 \cdot 4x^2$: $6 - 3 - 8 = -5$. You don't need the other six products.

## Dividing

It works just like long division. Look only at the two leading terms, and ask: what do I have to multiply by?

**Example 5.** $(2x^3 - 3x^2 + 4x + 7) : (x^2 - x + 1)$.

- $2x^3 : x^2 = 2x$. Multiply back: $2x^3 - 2x^2 + 2x$. Subtract: $-x^2 + 2x + 7$.
- $-x^2 : x^2 = -1$. Multiply back: $-x^2 + x - 1$. Subtract: $x + 8$.
- The degree of $x + 8$ is smaller than 2, so stop.

Quotient $2x - 1$, remainder $x + 8$. And the check's always the same:

$$
\underbrace{2x^3 - 3x^2 + 4x + 7}_{\text{dividend}} = \underbrace{(x^2 - x + 1)}_{\text{divisor}} \cdot \underbrace{(2x - 1)}_{\text{quotient}} + \underbrace{(x + 8)}_{\text{remainder}}
$$

With $x = 1$: $10 = 1 \cdot 1 + 9$.

**Example 6.** If a power's missing, leave room for it. Write $x^3 - 8$ as $x^3 + 0x^2 + 0x - 8$. Then $(x^3 - 8) : (x - 2) = x^2 + 2x + 4$, with no remainder. People who forget the zeros end up with powers in the wrong columns.

You can write the result as a mixed number, too, just like $\frac{17}{5} = 3 + \frac 25$:

$$
\frac{2x^3 - 3x^2 + 4x + 7}{x^2 - x + 1} = 2x - 1 + \frac{x + 8}{x^2 - x + 1}
$$

**Example 7.** The constant term of a product is the product of the constant terms, and the same is true for the leading coefficients. So $(5x^3 + \dots - 2)(3x^4 + \dots + 6)$ starts with $15x^7$ and ends with $-12$. You can say that without doing anything else.

**Example 8.** Two polynomials are only equal if **all** their coefficients are equal. For which $a$ and $b$ is $(x + a)(x - 3) = x^2 + bx - 12$? The constants: $-3a = -12$, $a = 4$. Then the $x$ terms: $b = a - 3 = 1$.

Why do we do all of this by hand, when a computer can do it in a blink? Because later you'll want to **see** things in a polynomial: a factor, a pattern, a mistake. Somebody who has divided twenty polynomials with a pencil sees them, and somebody who's only pressed a key doesn't.

## Your turn

**What's the degree of $(x^3 + 1)(x^2 - 5)$?** 5. The degrees add up when you multiply.

**What's $5x^2 - (3x^2 - 2x)$?** $2x^2 + 2x$. The minus changes both signs.

**How can you check a product in five seconds?** Put in $x = 1$ on both sides, which means adding up the coefficients.

**When do you stop dividing?** When the degree of what's left is smaller than the degree of the divisor.

**What's the coefficient of $x$ in $(x + 4)(x - 6)$?** $-6 + 4 = -2$.

## What to take away

Polynomials work like whole numbers without carrying. Keep the powers in columns, write zeros for the missing ones, and test with x = 1.
