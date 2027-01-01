---
title: "Adding and Subtracting Polynomials"
level: 2
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A polynomial is a shopping list of monomials. Put it in order, find its value, and never lose a minus sign when you subtract one from another."
---
"Three notebooks, two pens, five erasers." "And for me, one notebook, four pens, and I'm bringing back two erasers." You can add those two lists in your head, item by item. Nobody would add notebooks to pens. That's all there is to adding polynomials. Subtracting them is the same thing again, except that there's a trapdoor in the floor, and hundreds of people fall through it every day.

## What a polynomial looks like

It's a sum of monomials. Each of them is a **term**.

$$
P(x) = 4x^3 - 2x + 7
$$

- The **degree** is the highest exponent, here 3.
- The **leading coefficient** is the number in front of that term, here 4.
- The **constant term** is the one without a letter, here 7.

Write the terms in order from the highest exponent down. Something's missing here: there's no $x^2$. You can write $0x^2$ for it, and soon you'll see why that's useful.

| Name | Terms | Example |
| --- | --- | --- |
| Monomial | 1 | $5x^2$ |
| Binomial | 2 | $x^2 - 9$ |
| Trinomial | 3 | $x^2 + 3x - 4$ |

## The value at a number

$P(2)$ means: put 2 wherever there's an $x$.

**Example 1.** $P(2) = 4 \cdot 8 - 2 \cdot 2 + 7 = 35$. And $P(-1) = 4 \cdot (-1) - 2 \cdot (-1) + 7 = -4 + 2 + 7 = 5$.

With negative numbers, use parentheses. It isn't for decoration.

If $P(a) = 0$, then $a$ is called a **root** or **zero** of the polynomial. For $Q(x) = x^2 - 5x + 6$, both 2 and 3 are roots: $4 - 10 + 6 = 0$ and $9 - 15 + 6 = 0$.

## Adding

**Example 2.** $P(x) = 4x^3 - 2x + 7$ and $Q(x) = x^3 + 5x^2 - 3x - 10$. Write them under each other, with like terms in the same column:

$$
\begin{array}{rrrr} 4x^3 & +0x^2 & -2x & +7 \\ x^3 & +5x^2 & -3x & -10 \\ \hline 5x^3 & +5x^2 & -5x & -3 \end{array}
$$

That's where the $0x^2$ comes in handy. It keeps the place free, like a jacket on a chair in the movie theater.

![Two polynomials written in columns for x cubed, x squared, x and constants, with a gap filled by 0 x squared. For the subtraction, every sign of the second row is flipped in a red circle, and then the columns are added.](/figures/polycubic.svg)

## Subtracting: the trapdoor

Here it is. When you subtract a polynomial, **every** sign in it turns around, not only the first one.

**Example 3.**

$$
P(x) - Q(x) = (4x^3 - 2x + 7) - (x^3 + 5x^2 - 3x - 10)
$$

$$
= 4x^3 - 2x + 7 - x^3 - 5x^2 + 3x + 10
$$

$$
= 3x^3 - 5x^2 + x + 17
$$

If somebody had written $-3x - 10$ there, as it was before, they'd have got $-5x - 3$ at the end. Why do all the signs turn? Because you're taking away the whole bag, with everything that's in it. If there was a debt of 10 in there, taking it away makes you 10 richer.

**Test it:** put in a number. For $x = 1$: $P(1) = 9$ and $Q(1) = -7$, so the difference should be 16. And $3 - 5 + 1 + 17 = 16$. Good.

**Example 4.** With several brackets, work from the inside to the outside:

$$
5x^2 - [3x - (2x^2 - x + 4)] = 5x^2 - [3x - 2x^2 + x - 4] = 5x^2 - 4x + 2x^2 + 4 = 7x^2 - 4x + 4
$$

## A number in front

**Example 5.** $2P(x) - 3Q(x)$. Multiply each term, and take the minus along with the 3:

$$
8x^3 - 4x + 14 - 3x^3 - 15x^2 + 9x + 30 = 5x^3 - 15x^2 + 5x + 44
$$

Can the degree get smaller when you add? Yes, if the leading terms cancel. $(x^2 + 3x) + (-x^2 + 5) = 3x + 5$, so two polynomials of degree 2 have become one of degree 1. It can never get bigger, though.

**Example 6.** A picture is $2x + 10$ cm wide and $3x - 4$ cm high. Its perimeter is

$$
2(2x + 10) + 2(3x - 4) = 4x + 20 + 6x - 8 = 10x + 12
$$

For $x = 15$ that's 162 cm of frame. Check it directly: 40 cm by 41 cm makes $2 \cdot 81 = 162$.

**Example 7.** A company sells $x$ bicycles. It takes in $300x$ dollars, and it spends $0.5x^2 + 80x + 2{,}000$. The profit is what came in minus **everything** that went out:

$$
300x - (0.5x^2 + 80x + 2{,}000) = -0.5x^2 + 220x - 2{,}000
$$

If the accountant forgets to turn the sign of the 2,000, there are suddenly \$4,000 too much in the books, and the party will be short.

## Your turn

**What's the degree of 7 − 3x + x⁴?** 4. It's the highest exponent, even when the terms aren't in order.

**P(x) = x² − 3x. What's P(−2)?** 10. (−2)² − 3 · (−2) = 4 + 6.

**What's −(2x² − 5x + 1)?** −2x² + 5x − 1. Every sign turns around.

**Is 4 a root of x² − 16?** Yes, since 16 − 16 = 0. So is −4.

**Can two polynomials of degree 3 add up to one of degree 2?** Yes, if their x³ terms cancel, like 2x³ + x² and −2x³.

## What to take away

A polynomial is a sum of monomials, ordered by exponent. Add only like terms, column by column. When you subtract, turn every sign in the second one. Check with a number: it takes ten seconds.
