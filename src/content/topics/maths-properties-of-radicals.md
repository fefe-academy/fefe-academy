---
title: "Properties of Radicals"
level: 3
subject: maths
unit: "A"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Roots multiply, divide, sit inside each other and change their index, but they never add up the way you'd like. Here are all the rules, with reasons."
---
A calculator can't show you $\sqrt{18}$. It shows 4.242640687, and that's already wrong, because it stopped. If you leave the root where it is, you've got the exact number in two small signs. So it's worth learning how to work with the roots themselves, instead of running away from them.

## Every rule comes from the exponents

A root's a power: $\sqrt[n]{a} = a^{1/n}$. So you don't have to learn the rules by heart. Every one of them is a law of exponents in other clothes. Here, $a$ and $b$ are positive.

| Rule | Why |
| --- | --- |
| $\sqrt[n]{a \cdot b} = \sqrt[n]{a} \cdot \sqrt[n]{b}$ | $(ab)^{1/n} = a^{1/n} b^{1/n}$ |
| $\sqrt[n]{\dfrac ab} = \dfrac{\sqrt[n] a}{\sqrt[n] b}$ | the same with division |
| $\left(\sqrt[n]{a}\right)^m = \sqrt[n]{a^m}$ | $\frac 1n \cdot m = m \cdot \frac 1n$ |
| $\sqrt[m]{\sqrt[n]{a}} = \sqrt[m \cdot n]{a}$ | $\frac 1m \cdot \frac 1n = \frac{1}{mn}$ |
| $\sqrt[n]{a^m} = \sqrt[n \cdot k]{a^{m \cdot k}}$ | $\frac mn = \frac{mk}{nk}$ |

**Example 1.** $\sqrt 2 \cdot \sqrt 8 = \sqrt{16} = 4$. Two irrational numbers, and the product's as simple as can be.

**Example 2.** $\frac{\sqrt[3]{54}}{\sqrt[3]{2}} = \sqrt[3]{27} = 3$, and $\sqrt{\sqrt{81}} = \sqrt[4]{81} = 3$.

## Plus isn't allowed

$\sqrt{9 + 16} = \sqrt{25} = 5$, but $\sqrt 9 + \sqrt{16} = 3 + 4 = 7$. There's no rule for a root of a sum. There can't be one, and the numbers show it.

![A right triangle with sides 3, 4 and 5. Going along the two short sides is 7 long, going straight is the root of 9 plus 16, which is 5.](/figures/rootsum.svg)

The triangle shows you why. $\sqrt{a^2 + b^2}$ is the direct way across, while $a + b$ goes around the corner. They'd only be the same if one of the sides were zero.

## Pulling out and pushing in

If a factor inside is a perfect power, it may leave.

**Example 3.** $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt 2$. Look for the largest square that fits. If you only see the 9, you get $3\sqrt 8$, and you're not finished yet.

**Example 4.** With a large number, break it into primes: $\sqrt[3]{2160} = \sqrt[3]{2^4 \cdot 3^3 \cdot 5}$. Divide each exponent by 3. The quotient goes outside, and the remainder stays inside: $2 \cdot 3 \cdot \sqrt[3]{2 \cdot 5} = 6\sqrt[3]{10}$.

**Example 5.** With letters: $\sqrt{12x^5y^2} = 2x^2y\sqrt{3x}$ for positive $x$ and $y$. If $y$ could be negative, you'd have to write $|y|$, since a square root's never negative.

**Example 6.** The other way: $3\sqrt 5 = \sqrt{9 \cdot 5} = \sqrt{45}$. What goes in has to be squared first, like somebody who puts on a coat to go out. That's handy for comparing: is $3\sqrt 5$ bigger than $2\sqrt{11}$? $\sqrt{45}$ against $\sqrt{44}$. Yes, but only just.

## The same index

To multiply roots with different indices, or to compare them, first bring them to the same index. It's just like a common denominator.

**Example 7.** $\sqrt 2 \cdot \sqrt[3]{3}$. The common index is 6: $\sqrt[6]{2^3} \cdot \sqrt[6]{3^2} = \sqrt[6]{8 \cdot 9} = \sqrt[6]{72}$.

**Example 8.** Sort $\sqrt 3$, $\sqrt[3]{5}$ and $\sqrt[4]{7}$ by size. The common index is 12: $3^6 = 729$, $5^4 = 625$, $7^3 = 343$. So $\sqrt[4]{7} < \sqrt[3]{5} < \sqrt 3$.

**Example 9.** You can also make an index smaller: $\sqrt[6]{27} = \sqrt[6]{3^3} = \sqrt 3$. Divide the index and the exponent by the same number.

## Adding them after all

You can only add roots that are exactly the same, just as you can add apples to apples. But often they only look different.

**Example 10.** $\sqrt{50} - \sqrt{18} + \sqrt 8 = 5\sqrt 2 - 3\sqrt 2 + 2\sqrt 2 = 4\sqrt 2$. Simplify first, and then see who belongs together. $\sqrt 2 + \sqrt 3$ stays just like that forever.

![A spiral made of right triangles. Each outer side is 1, and the long sides are the roots of 2, 3, 4, 5 and so on.](/figures/rootspiral.svg)

The spiral shows that roots are real lengths. Every triangle uses the long side of the one before, adds a side of 1, and gets the next root.

**Example 11.** Be careful with even roots and letters. $\sqrt{x^2}$ is $x$ if $x$ is positive. But for $x = -5$, it's $\sqrt{25} = 5$, and not $-5$. That's why $\sqrt{x^2} = |x|$. With a cube root, there's no such trouble: $\sqrt[3]{(-5)^3} = -5$. An odd root takes the sign along, while an even root throws it away. A lot of false "proofs" that $1 = 2$ hide exactly here.

## Your turn

**What's $\sqrt 3 \cdot \sqrt{12}$?** $\sqrt{36} = 6$.

**Is $\sqrt{a + b} = \sqrt a + \sqrt b$?** No. With 9 and 16, it's 5 on the left and 7 on the right.

**Simplify $\sqrt{48}$.** $\sqrt{16 \cdot 3} = 4\sqrt 3$.

**What's $\sqrt[3]{\sqrt{64}}$?** $\sqrt[6]{64} = 2$. The indices multiply.

**How do you compare $\sqrt[3]{4}$ with $\sqrt{3}$?** With the common index 6: $4^2 = 16$ and $3^3 = 27$. So $\sqrt 3$ is bigger.

## What to take away

Roots can be multiplied, divided and nested because they're powers, but a root of a sum can't be split. Simplify first, then combine the ones that match.
