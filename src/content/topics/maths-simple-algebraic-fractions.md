---
title: "Simple Algebraic Fractions"
level: 2
subject: maths
unit: "E"
order: 11
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Fractions with an x below behave just like the ones you know, once you factor them. And some numbers are strictly forbidden."
---
$\frac{6}{8}$ is $\frac{3}{4}$. You cancel the 2, and nobody gives it a second thought. So what's $\frac{x^2 - 9}{x^2 + 3x}$? A lot of people would love to cancel the $x^2$'s. Please don't. It would be like canceling the 1s in $\frac{16}{13}$ and announcing that it's $\frac{6}{3}$. But there **is** something to cancel. You just can't see it yet.

## First: who isn't allowed in?

An **algebraic fraction** is one polynomial over another. And as always, there must never be a zero at the bottom.

**Example 1.** $\dfrac{x + 5}{x^2 - 4}$. The bottom is zero for $x = 2$ and for $x = -2$. So those two numbers are forbidden. For all the others, it's an ordinary number. For $x = 3$ it's $\frac{8}{5}$.

Write down the forbidden numbers **before** you simplify. Afterward you may not see them any more.

![The fraction x squared minus 9 over x squared plus 3x, factored into x plus 3 times x minus 3 over x times x plus 3. The common factor x plus 3 is crossed out above and below, leaving x minus 3 over x.](/figures/algfrac.svg)

## Simplifying: factor, then cancel

You can only cancel **factors**, so turn both into products.

**Example 2.**

$$
\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x(x + 3)} = \frac{x - 3}{x}
$$

Test it with $x = 5$: $\frac{16}{40} = 0.4$, and $\frac{2}{5} = 0.4$.

Can you cancel the $x$ now, and say that it's $-3$? No! In $x - 3$, the $x$ is a **term**, not a factor. For $x = 5$, it's 0.4, and that isn't $-3$.

**Example 3.**

$$
\frac{2x^2 - 8x}{x^2 - 8x + 16} = \frac{2x(x - 4)}{(x - 4)^2} = \frac{2x}{x - 4}
$$

**Example 4.** A sneaky one: $\dfrac{5 - x}{x - 5}$. Top and bottom look different. But $5 - x = -(x - 5)$, so it's $-1$.

## Multiplying and dividing

It's easier than adding, as with ordinary fractions. Factor everything first, cancel across, and then multiply what's left.

**Example 5.**

$$
\frac{x^2 - 1}{3x} \cdot \frac{6x^2}{x + 1} = \frac{(x + 1)(x - 1) \cdot 6x^2}{3x(x + 1)} = 2x(x - 1)
$$

**Example 6.** Dividing means multiplying by the reciprocal:

$$
\frac{x + 2}{x^2} \div \frac{x^2 + 4x + 4}{5x} = \frac{x + 2}{x^2} \cdot \frac{5x}{(x + 2)^2} = \frac{5}{x(x + 2)}
$$

## Adding and subtracting

Find a common denominator. Take the **least common multiple**: every factor as often as it's needed.

**Example 7.** $\dfrac{3}{x} + \dfrac{2}{x + 1}$. The common denominator is $x(x + 1)$:

$$
\frac{3(x + 1) + 2x}{x(x + 1)} = \frac{5x + 3}{x(x + 1)}
$$

Test it with $x = 1$: $3 + 1 = 4$, and $\frac{8}{2} = 4$.

**Example 8.** $\dfrac{x}{x - 2} - \dfrac{8}{x^2 - 4}$. Factor first! $x^2 - 4 = (x - 2)(x + 2)$, so that's already the common denominator:

$$
\frac{x(x + 2) - 8}{(x - 2)(x + 2)} = \frac{x^2 + 2x - 8}{(x - 2)(x + 2)} = \frac{(x - 2)(x + 4)}{(x - 2)(x + 2)} = \frac{x + 4}{x + 2}
$$

It often pays to factor the top once more at the end, because something may cancel.

| Operation | What to do |
| --- | --- |
| Simplify | factor top and bottom, cancel common factors |
| Multiply | factor, cancel across, multiply |
| Divide | flip the second one, then multiply |
| Add, subtract | factor the denominators, use their least common multiple |

And here's an important question of style. Leave the denominator **factored**. Multiplying it out only makes it harder to see what happens next.

## What are they good for?

**Example 9.** You drive 60 km to your grandparents at $v$ km/h and come back 20 km/h faster. The whole time is

$$
\frac{60}{v} + \frac{60}{v + 20} = \frac{120v + 1200}{v(v + 20)}
$$

For $v = 40$: $\frac{6000}{2400} = 2.5$ hours. One formula for every speed.

## The checklist

Whenever you meet one of these fractions, do the same things in the same order, and nothing can happen to you.

1. Factor every top and every bottom.
2. Write down the forbidden numbers while you can still see them.
3. Cancel whatever appears as a **factor** above and below.
4. Do the operation.
5. Factor the new top, and look again for something to cancel.
6. Put in an easy number, such as 1 or 3, at the beginning and at the end. If the two values are different, there's a mistake somewhere in between, and you can find the spot by testing the lines in the middle as well.

## Your turn

**For which x is (x + 1)/(x − 7) not allowed?** For x = 7, because then the bottom is zero.

**Simplify (3x + 6)/(x + 2).** 3, because 3x + 6 = 3(x + 2). It's true for every x except −2.

**May you cancel the x in (x + 4)/x?** No. At the top, the x is a term of a sum, and only factors can be canceled.

**What's the common denominator of 1/x and 1/(x − 3)?** x(x − 3), because they have no factor in common.

**What's (x − 8)/(8 − x)?** −1. The bottom is the opposite of the top.

## What to take away

Forbidden are the numbers that make the denominator zero. Factor first, and cancel only factors. Multiply and divide as with ordinary fractions, and for plus and minus use the least common multiple of the factored denominators. Test with a number.
