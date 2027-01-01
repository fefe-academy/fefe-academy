---
title: "Newton's Binomial: Powers of a Sum"
level: 3
subject: maths
unit: "C"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Expand (a + b) to any power without multiplying parentheses. A triangle of numbers does the work, and it is worth knowing where those numbers come from."
---
$(a + b)^2$ has three terms. You learned that long ago. But $(a + b)^7$? If you multiply seven parentheses one by one, you'll need a whole page, and by the fifth line you'll have lost a minus. Or you can write down the answer in one line, without multiplying anything out. Here's how.

## Look at the first few

- $(a + b)^1 = a + b$
- $(a + b)^2 = a^2 + 2ab + b^2$
- $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$
- $(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$

The letters are easy. The exponent of $a$ goes down one step at a time, the exponent of $b$ goes up, and together they always make $n$. And the numbers form a triangle:

![The first eight rows of the number triangle with ones along both edges. Each number inside is the sum of the two numbers above it, and one such pair is marked.](/figures/pascaltri.svg)

Each number's the sum of the two above it. It's called **Pascal's triangle**, though people in Persia, China and India knew it hundreds of years before Pascal.

**Example 1.** Row 7 is 1, 7, 21, 35, 35, 21, 7, 1. So

$$
(a + b)^7 = a^7 + 7a^6b + 21a^5b^2 + 35a^4b^3 + 35a^3b^4 + 21a^2b^5 + 7ab^6 + b^7
$$

That was the whole page. With $a = b = 1$, the check's $2^7 = 128$.

## Why does it work?

Multiply $(a + b)^4$ by another $(a + b)$. A term with $a^3b^2$ can come from two places: from $a^2b^2 \cdot a$ and from $a^3b \cdot b$. So its number's $6 + 4 = 10$. Every number gets help from two neighbors in the row above. That's all.

You can also see it as choosing. In each of the 5 parentheses, you pick either the $a$ or the $b$. To get $a^3b^2$, you have to pick the $b$ exactly twice. In how many ways can you choose 2 parentheses out of 5? In 10 ways. This number's written $\binom 52$, and it's read "5 choose 2".

$$
\binom nk = \frac{n!}{k!\,(n - k)!} \qquad \text{with } n! = n \cdot (n - 1) \cdots 2 \cdot 1
$$

**Example 2.** $\binom 72 = \frac{7 \cdot 6}{2 \cdot 1} = 21$. And $\binom{12}{3} = \frac{12 \cdot 11 \cdot 10}{3 \cdot 2 \cdot 1} = 220$. On top, $k$ numbers counting down from $n$, and below, $k!$. So for row 12, you don't have to write the eleven rows above it.

## The formula

$$
(a + b)^n = \binom n0 a^n + \binom n1 a^{n - 1} b + \binom n2 a^{n - 2} b^2 + \dots + \binom nn b^n
$$

**Example 3.** $(x + 2)^5$. Row 5: 1, 5, 10, 10, 5, 1. The powers of 2: 1, 2, 4, 8, 16, 32. Multiply: $x^5 + 10x^4 + 40x^3 + 80x^2 + 80x + 32$. Check with $x = 1$: $3^5 = 243$.

**Example 4.** With a minus, the signs take turns. $(2x - 3)^4$, where $a = 2x$ and $b = -3$:

| Number | $(2x)^{\dots}$ | $(-3)^{\dots}$ | Term |
| --- | --- | --- | --- |
| 1 | $16x^4$ | 1 | $16x^4$ |
| 4 | $8x^3$ | −3 | $-96x^3$ |
| 6 | $4x^2$ | 9 | $216x^2$ |
| 4 | $2x$ | −27 | $-216x$ |
| 1 | 1 | 81 | $81$ |

Put parentheses around the $2x$! It's $(2x)^4 = 16x^4$, and not $2x^4$.

## Just one term

Most of the time, you don't need all of it. The term with $b^k$ is

$$
T_{k + 1} = \binom nk a^{n - k} b^k
$$

It's number $k + 1$, because we start counting at $k = 0$.

**Example 5.** The fourth term of $(x - 2y)^{9}$: $k = 3$, so $\binom 93 x^6 (-2y)^3 = 84 \cdot (-8) x^6y^3 = -672x^6y^3$.

**Example 6.** What's the coefficient of $x^4$ in $(3x + 1)^6$? You need $(3x)^4$, so $k = 2$: $\binom 62 \cdot 3^4 = 15 \cdot 81 = 1215$.

**Example 7.** Which term of $\left(x^2 + \frac 1x\right)^{9}$ has no $x$ in it at all? The exponent's $2(9 - k) - k = 18 - 3k$. That's zero for $k = 6$: $\binom 96 = 84$.

## What it's good for

**Example 8.** $1.02^{10} = (1 + 0.02)^{10} = 1 + 10 \cdot 0.02 + 45 \cdot 0.0004 + 120 \cdot 0.000008 + \dots = 1 + 0.2 + 0.018 + 0.00096 \approx 1.219$. The terms get small so quickly that three or four are enough. The first two alone give the famous rule of thumb $(1 + x)^n \approx 1 + nx$.

**Example 9.** $(1 + \sqrt 2)^4 = 1 + 4\sqrt 2 + 12 + 8\sqrt 2 + 4 = 17 + 12\sqrt 2$. Roots don't bother the formula, either.

**Example 10.** Is $11^5$ hard to work out? $11^5 = (10 + 1)^5$, and row 5 gives $100000 + 5 \cdot 10000 + 10 \cdot 1000 + 10 \cdot 100 + 5 \cdot 10 + 1 = 161051$. For small exponents, the digits are simply the row itself: $11^2 = 121$, $11^3 = 1331$, $11^4 = 14641$. In row 5, the tens have to be carried over, and then you can't see it so well any more.

## Your turn

**What's row 5 of Pascal's triangle?** 1, 5, 10, 10, 5, 1.

**How many terms does $(a + b)^{12}$ have?** 13, from $b^0$ to $b^{12}$.

**What's $\binom{8}{2}$?** $\frac{8 \cdot 7}{2} = 28$.

**What do the numbers in row $n$ add up to?** $2^n$. Put $a = b = 1$.

**Which sign has the third term of $(x - 5)^7$?** Plus, because $(-5)^2$ is positive.

## What to take away

Exponents of a go down, those of b go up, and the numbers come from Pascal's triangle or from n choose k. One single term is just as easy: n choose k, times a to the n − k, times b to the k.
