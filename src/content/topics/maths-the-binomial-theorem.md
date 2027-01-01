---
title: "The Binomial Theorem"
level: 4
subject: maths
unit: "A"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Newton's formula with its proof, its sums and its single terms, and the surprising things that Pascal's triangle knows."
---
Write down the row 1, 4, 6, 4, 1 and read it as one number: 14,641. Now calculate $11^4$. It's 14,641! And the row 1, 3, 3, 1 is $11^3 = 1331$. Is somebody making fun of you? No. $11 = 10 + 1$, and the binomial theorem is a machine that turns powers of a sum into rows of Pascal's triangle. Whoever reads the triangle carefully finds half of combinatorics in it.

## The formula

$$
(a + b)^n = \sum_{k = 0}^{n}\binom nk a^{n - k}b^k = \binom n0 a^n + \binom n1 a^{n - 1}b + \dots + \binom nn b^n
$$

**Why?** Multiply out $(a + b)(a + b)\cdots(a + b)$. From each parenthesis, you choose $a$ or $b$. To get $a^{n - k}b^k$, you need to choose the $b$ from exactly $k$ of them, and there are $\binom nk$ ways to do that. That's a complete proof, without a single calculation.

**Example 1.** $(x + 2)^5 = x^5 + 10x^4 + 40x^3 + 80x^2 + 80x + 32$. The coefficients 1, 5, 10, 10, 5, 1 times 1, 2, 4, 8, 16, 32. Check with $x = 1$: $3^5 = 243$.

**Example 2.** $\left(2x - \frac 1x\right)^4 = 16x^4 - 32x^2 + 24 - \frac{8}{x^2} + \frac{1}{x^4}$. With a minus, the signs take turns.

## One term only

The term with the number $k + 1$ is

$$
T_{k + 1} = \binom nk a^{n - k}b^k
$$

**Example 3.** The 4th term of $(3x + 2)^7$: $k = 3$: $\binom 73(3x)^4 \cdot 2^3 = 35 \cdot 81 \cdot 8x^4 = 22680x^4$.

**Example 4.** Is there a term without $x$ in $\left(x^2 + \frac 2x\right)^{9}$? $T_{k + 1} = \binom 9k x^{18 - 2k} \cdot 2^k x^{-k}$. Exponent: $18 - 3k = 0$, $k = 6$. So $\binom 96 \cdot 64 = 5376$. First collect all the exponents, and then ask for the one you want.

**Example 5.** The coefficient of $x^5$ in $(1 + 2x)(1 - x)^{8}$: from the parenthesis with 8, you need $x^5$ and $x^4$: $-\binom 85 + 2\binom 84 = -56 + 140 = 84$.

## What the triangle knows

![Pascal's triangle with three secrets colored: two neighbors adding up to the number below them, a diagonal adding up to the number around the corner, and row sums of powers of two.](/figures/pascalsecret.svg)

- **Pascal's rule**: $\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}$. Look at one person. Either they're in the team, and you choose $k - 1$ others, or they aren't.
- **Symmetry**: $\binom nk = \binom{n}{n - k}$. Choosing who goes means choosing who stays.
- **Row sums**: put in $a = b = 1$: $\sum\binom nk = 2^n$. That's the number of all the subsets.
- **Alternating**: $a = 1$, $b = -1$: $\binom n0 - \binom n1 + \binom n2 - \dots = 0$.

**Example 6.** A pizzeria has 8 toppings. How many different pizzas are there? For each topping, yes or no: $2^8 = 256$. Or: none, one, two… $1 + 8 + 28 + 56 + 70 + 56 + 28 + 8 + 1 = 256$.

**Example 7.** $\binom 22 + \binom 32 + \binom 42 + \binom 52 = 1 + 3 + 6 + 10 = 20 = \binom 63$. Go down a diagonal, and turn off at the end. It's called the hockey stick. You can prove it by using Pascal's rule again and again.

**Example 8.** $\sum_{k}\binom nk 2^k = 3^n$: just put in $a = 1$ and $b = 2$. So many frightening sums are only the binomial theorem with special numbers.

## Approximation

If $x$ is small, then $x^2$ is tiny, and you can stop after one or two terms:

$$
(1 + x)^n \approx 1 + nx + \frac{n(n - 1)}{2}x^2
$$

**Example 9.** $1.003^{20} \approx 1 + 0.06 + 190 \cdot 0.000009 = 1.06171$. The calculator says 1.061744. Physicists do this all the time.

**Example 10.** Newton noticed something else: it also works with exponents that aren't whole. $\sqrt{1 + x} = (1 + x)^{1/2} \approx 1 + \frac x2 - \frac{x^2}{8}$. So $\sqrt{1.02} \approx 1.01 - 0.00005 = 1.00995$. It's right to seven decimals. There, the sum never ends, but for small $x$, that doesn't bother anybody.

## Divisibility

**Example 11.** What are the last two digits of $11^{20}$? $(10 + 1)^{20} = 1 + 20 \cdot 10 + 190 \cdot 100 + \dots$ From the third term on, everything ends in 00. So $1 + 200$ ends in 01. And the remainder of $7^{30}$ divided by 6? $(6 + 1)^{30}$: every term but the last one has a 6. So it's 1.

**Example 12.** $4^n - 3n - 1$ is divisible by 9: $(1 + 3)^n = 1 + 3n + \binom n2 \cdot 9 + \dots$ You can see it right away. By induction, it'd take half a page.

A last tip for the work with single terms: write down $T_{k + 1}$ in full once, with all its signs inside the parentheses, and only then put in $k$. Nearly all mistakes come from a minus or a coefficient that somebody left outside of the power, such as $2x^4$ instead of $(2x)^4$.

## Your turn

**How many terms does $(a + b)^{12}$ have?** 13.

**What's the coefficient of $x^3$ in $(1 + x)^{10}$?** $\binom{10}{3} = 120$.

**Why does a row of Pascal's triangle add up to $2^n$?** Put in $a = b = 1$: $(1 + 1)^n$. It's the number of all subsets.

**What's the 3rd term of $(x + y)^6$?** $\binom 62 x^4y^2 = 15x^4y^2$.

**What's $1.01^{30}$ approximately?** $1 + 0.3 + 435 \cdot 0.0001 = 1.34$.

## What to take away

The coefficient counts from which parentheses the b comes. For single terms, collect the exponents first. And put special numbers into the formula to get sums for free.
