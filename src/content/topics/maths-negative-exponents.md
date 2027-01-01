---
title: "Negative Exponents"
level: 2
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "What could 2 to the power of negative three possibly mean? Follow a simple pattern downward and the answer finds you."
---
$2^3$ means three twos multiplied together. So $2^{-3}$ would be negative three twos multiplied together, which is complete nonsense. You can't write something down fewer than zero times. And yet every scientist in the world uses negative exponents every day. They didn't ask what it *means*. They asked what it would *have to be*, so that the pattern goes on.

## Walk down the stairs

| Power | Value | |
| --- | --- | --- |
| $2^4$ | 16 | |
| $2^3$ | 8 | half of it |
| $2^2$ | 4 | half of it |
| $2^1$ | 2 | half of it |
| $2^0$ | 1 | half of it |
| $2^{-1}$ | $\frac{1}{2}$ | half of it |
| $2^{-2}$ | $\frac{1}{4}$ | half of it |
| $2^{-3}$ | $\frac{1}{8}$ | and so on |

Each step down divides by 2. Nobody stops you at the bottom. You go right through 1, and into the fractions. So:

$$
a^{-n} = \frac{1}{a^n} \qquad (a \neq 0)
$$

![A staircase of powers of 2. The steps from 2 to the fourth down to 2 to the negative third halve each time: 16, 8, 4, 2, 1, one half, one quarter, one eighth.](/figures/powerstairs.svg)

A minus sign in the exponent doesn't make the number negative. It turns it **upside down**. $2^{-3}$ is small, but it's positive.

**Example 1.** $5^{-2} = \frac{1}{25} = 0.04$, and $10^{-3} = \frac{1}{1000} = 0.001$.

## Does it fit the laws?

It has to, or we couldn't use it. Take the division law with a big exponent below: $3^2 \div 3^5$. Count the factors, and cancel:

$$
\frac{3 \cdot 3}{3 \cdot 3 \cdot 3 \cdot 3 \cdot 3} = \frac{1}{3^3}
$$

The law says $3^{2-5} = 3^{-3}$. It's the same thing. So all the five laws go on working with negative exponents, and you don't need to learn anything new.

**Example 2.** $7^{-4} \cdot 7^6 = 7^{2} = 49$.

**Example 3.** $(2^{-3})^{2} = 2^{-6} = \frac{1}{64}$.

**Example 4.** $5^{-3} \div 5^{-5} = 5^{-3 - (-5)} = 5^2 = 25$. Careful with the two minus signs!

## Turning fractions over

What's $\left(\frac{2}{3}\right)^{-2}$? One over $\frac{4}{9}$, and that's $\frac{9}{4}$:

$$
\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}
$$

So flip the fraction, and the minus sign's gone.

**Example 5.** $\left(\frac{1}{4}\right)^{-3} = 4^3 = 64$. A negative exponent can also give you something big.

There's a handy way to see it in long expressions. A factor with a negative exponent is standing on the wrong side of the fraction bar. Move it across, and the sign changes:

$$
\frac{x^{-3}\,y^2}{z^{-1}} = \frac{y^2 z}{x^3}
$$

That only works for **factors**. In $\frac{2^{-1} + 3}{5}$, you can't simply carry the $2^{-1}$ downstairs. It's $\frac{3.5}{5} = 0.7$.

## Everything together

**Example 6.**

$$
\frac{4^{-3} \cdot 8^{4}}{2^{5}} = \frac{2^{-6} \cdot 2^{12}}{2^{5}} = 2^{-6 + 12 - 5} = 2^{1} = 2
$$

**Example 7.** And with a sum, where no law helps, you have to work out each part:

$$
2^{-1} + 3^{-1} - 6^{-1} = \frac{1}{2} + \frac{1}{3} - \frac{1}{6} = \frac{3 + 2 - 1}{6} = \frac{2}{3}
$$

**Example 8.** With a negative base: $(-2)^{-3} = \frac{1}{(-2)^3} = -\frac{1}{8}$. Here the result is negative, but that's the fault of the base, and not of the exponent.

## Where do you meet them?

Whenever something gets small. A millimeter is $10^{-3}$ m, and a hair is about $10^{-4}$ m thick. A virus measures about $10^{-7}$ m, and an atom about $10^{-10}$ m. Each step of the exponent is ten times smaller.

They also turn up in units. Meters per second can be written $\text{m} \cdot \text{s}^{-1}$, which means the same as m/s. And if something is halved over and over, you can count the steps backward: if there are 100 grams of a substance now and it loses half every day, then $100 \cdot 2^{-t}$ tells you how much is left after $t$ days. For yesterday, put in $t = -1$, and you get 200. The exponent can look in both directions.

## Three slips to watch out for

- $3^{-2}$ is **not** $-9$, and it isn't $-6$ either. It's $\frac{1}{9}$.
- $2x^{-3}$ means $\frac{2}{x^3}$. The exponent belongs only to the $x$, and the 2 stays upstairs. If you want both of them to go down, you need parentheses: $(2x)^{-3} = \frac{1}{8x^3}$.
- $0^{-2}$ doesn't exist. It would be one over zero.

**Example 9.** For $x = 2$, the two are really different: $2 \cdot 2^{-3} = \frac{2}{8} = \frac{1}{4}$, but $(2 \cdot 2)^{-3} = \frac{1}{64}$.

## Your turn

**What's 3⁻²?** 1/9. Turn it over: one over three squared.

**Is 10⁻⁵ a negative number?** No. It's 0.00001, very small but positive.

**What's (3/5)⁻¹?** 5/3. The exponent −1 simply gives the reciprocal.

**Write 1/64 as a power of 2.** 2⁻⁶, because 64 is 2⁶.

**What's 6⁵ · 6⁻⁵?** 1. The exponents add up to zero, and the one is the reciprocal of the other.

## What to take away

A negative exponent means one over the power: a⁻ⁿ = 1/aⁿ. A fraction gets flipped. The result isn't negative, only small, or big if the base was small. All the laws of powers stay as they were.
