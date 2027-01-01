---
title: "Synthetic Division for the First Time"
level: 2
subject: maths
unit: "E"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The same division with only the numbers, in three short lines. And the remainder turns out to be a secret message."
---
Long division of polynomials works. It also fills half a page, and most of what you write down is the letter $x$, over and over again. About two hundred years ago, people got tired of it. They noticed that the letters never do anything. Only the numbers matter, and where they stand. So they threw out all the $x$'s, and the half page shrank to three lines.

## When can you use it?

Only when you divide by something like $x - a$: an $x$ with the coefficient 1 and a number. That happens so often that it's worth having a special tool.

## How it goes

**Example 1.** $(2x^3 + 3x^2 - 11x + 5) \div (x - 2)$.

Write down only the coefficients: $2, \; 3, \; -11, \; 5$. On the left, write $a$, the number that makes the divisor **zero**. For $x - 2$ it's $2$.

$$
\begin{array}{r|rrrr} & 2 & 3 & -11 & 5 \\ 2 & & 4 & 14 & 6 \\ \hline & 2 & 7 & 3 & \mathbf{11} \end{array}
$$

- Bring the first number down: **2**.
- Multiply by the 2 on the left: 4. Write it under the 3, and **add**: 7.
- Multiply again: 14. Under the $-11$, add: 3.
- Multiply again: 6. Under the 5, add: **11**.

The last number is the **remainder**. The others are the coefficients of the quotient, and its degree is one lower: $2x^2 + 7x + 3$. That's exactly what we got with long division, and it took 20 seconds.

![The three lines of a synthetic division with arrows: down for adding, diagonally up for multiplying by 2. The last number, 11, is in a box labeled remainder, and the others are labeled as the coefficients of the quotient.](/figures/syntharrows.svg)

Why do we add here, when we had to subtract before? Because we've already turned the sign. The divisor says $-2$, and we write $+2$.

## Two things to watch

**The sign of $a$.** For $x + 3$, write $-3$, since $x + 3 = x - (-3)$.

**The gaps.** Every missing power needs its zero.

**Example 2.** $(x^4 - 5x^2 + 4) \div (x + 2)$. The coefficients are $1, 0, -5, 0, 4$, and on the left it's $-2$:

$$
\begin{array}{r|rrrrr} & 1 & 0 & -5 & 0 & 4 \\ -2 & & -2 & 4 & 2 & -4 \\ \hline & 1 & -2 & -1 & 2 & \mathbf{0} \end{array}
$$

Quotient: $x^3 - 2x^2 - x + 2$, remainder 0. If you'd forgotten the two zeros, you'd have divided the quadratic $x^2 - 5x + 4$, which is something else entirely.

## The secret message

Put $x = 2$ into the polynomial from Example 1:

$$
P(2) = 2 \cdot 8 + 3 \cdot 4 - 11 \cdot 2 + 5 = 16 + 12 - 22 + 5 = 11
$$

It's the remainder! Is that luck? It isn't. Write down what the division means:

$$
P(x) = (x - 2) \cdot Q(x) + 11
$$

Now put in $x = 2$. The parentheses become zero, and zero times anything is zero, so only the 11's left. It works for every polynomial:

> **Remainder theorem.** If you divide $P(x)$ by $x - a$, the remainder is $P(a)$.

So there are two shortcuts hiding here. If you only want the remainder, you don't have to divide. And if you want the value $P(a)$, you can divide, which is often quicker than working out high powers.

**Example 3.** What's $P(5)$ for $P(x) = x^4 - 6x^3 + 7x^2 - 8x + 1$? With synthetic division: $1, \; -1, \; 2, \; 2, \; 11$. So $P(5) = 11$. You didn't have to find out what $5^4$ is.

## Remainder zero

If $P(a) = 0$, the division comes out even. Then $x - a$ is a **factor** of the polynomial, and $a$ is one of its roots. In Example 2, the remainder was 0. So $-2$ is a root, and

$$
x^4 - 5x^2 + 4 = (x + 2)(x^3 - 2x^2 - x + 2)
$$

You can go on from there. Try 1 with the quotient: $1, -1, -2, 0$. It comes out even again, so there's a factor $x - 1$, and what's left is $x^2 - x - 2$. Little by little, the whole thing falls apart into small pieces.

**Example 4.** For which $k$ can $x^3 + kx^2 - 4x + 3$ be divided by $x - 1$? You don't need to divide. $P(1) = 1 + k - 4 + 3 = k$, and it has to be 0. So $k = 0$.

**Example 5.** What's the remainder when $x^{50} - 3x^7 + 1$ is divided by $x + 1$? By long division, you'd be busy until dinner. But $P(-1) = 1 + 3 + 1 = 5$.

That's the kind of question that looks like a punishment and turns out to be a present.

## Your turn

**What do you write on the left when you divide by x + 6?** −6, the number that makes x + 6 zero.

**What are the coefficients of x³ − 2x + 9 for synthetic division?** 1, 0, −2, 9. The missing x² needs a zero.

**What does the last number tell you?** The remainder, and that's also the value of the polynomial at a.

**The bottom line is 3, −1, 4, 0. What does it mean?** The quotient is 3x² − x + 4, and the remainder is 0, so it came out even.

**Can you use this to divide by x² − 1?** Not directly. It only works for x minus a number. But you can divide by x − 1, and then by x + 1.

## What to take away

Write the coefficients, with zeros for gaps, and on the left the number a from x − a. Bring down, multiply, add. The last number is the remainder, and it equals P(a). If it's zero, then x − a is a factor.
