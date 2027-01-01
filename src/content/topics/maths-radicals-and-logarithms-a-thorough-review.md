---
title: "Radicals and Logarithms: A Thorough Review"
level: 4
subject: maths
unit: "A"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "All the rules for roots and logarithms on one page, with the traps, the proofs in one line each, and problems that mix everything together."
---
Before a long trip, a pilot goes through a list. Fuel, flaps, lights, one after another, even after twenty thousand hours in the air. It isn't because she's forgotten how to fly. It's because up there, one little thing that she's overlooked can ruin everything. In the next few months, you're going to fly through limits and derivatives. This is your list.

## One family: powers

Roots are powers, and logarithms ask for the exponent. So there's really only one set of rules.

$$
\sqrt[n]{a^m} = a^{m/n} \qquad a^{-n} = \frac{1}{a^n} \qquad a^x = b \Leftrightarrow x = \log_a b
$$

| Power | Logarithm |
| --- | --- |
| $a^x \cdot a^y = a^{x + y}$ | $\log(M \cdot N) = \log M + \log N$ |
| $\frac{a^x}{a^y} = a^{x - y}$ | $\log\frac MN = \log M - \log N$ |
| $(a^x)^y = a^{xy}$ | $\log M^k = k\log M$ |
| $a^0 = 1$ | $\log 1 = 0$ |

Each line on the right is the line on the left, read from the exponent's point of view.

**Example 1.** $\frac{\sqrt[3]{a^2} \cdot \sqrt a}{\sqrt[6]{a}} = a^{\frac 23 + \frac 12 - \frac 16} = a$. Don't look for a common index. Turn everything into exponents.

**Example 2.** $\sqrt{a\sqrt{a\sqrt a}} = a^{\frac 12 + \frac 14 + \frac 18} = a^{7/8}$.

## Simplify and rationalize

**Example 3.** $\sqrt{75} - 2\sqrt{27} + \sqrt{48} = 5\sqrt 3 - 6\sqrt 3 + 4\sqrt 3 = 3\sqrt 3$.

**Example 4.** $\frac{\sqrt 5 + 1}{\sqrt 5 - 2}$: multiply by $\sqrt 5 + 2$: $\frac{5 + 2\sqrt 5 + \sqrt 5 + 2}{5 - 4} = 7 + 3\sqrt 5$.

**Example 5.** $\sqrt{x^2}$ isn't $x$. It's $|x|$. For $x = -3$, it's 3. In equations and limits with $x \to -\infty$, this is the mistake that costs the most points.

**Example 6.** A root inside a root: $\sqrt{11 - 6\sqrt 2} = \sqrt{(3 - \sqrt 2)^2} = 3 - \sqrt 2$, since $9 + 2 = 11$ and $2 \cdot 3\sqrt 2 = 6\sqrt 2$. And $\sqrt 2 - 3$ would be negative, so be careful to choose the right order.

![A wheel with three spokes: base, exponent and result. Power, root and logarithm each cover one of the three and ask for it.](/figures/logwheel.svg)

## Logarithms at work

**Example 7.** Given $\log 2 = 0.301$ and $\log 3 = 0.477$. $\log 72 = 3 \cdot 0.301 + 2 \cdot 0.477 = 1.857$. $\log 5 = \log\frac{10}{2} = 0.699$. And $\log 7$? You can't get that from 2 and 3.

**Example 8.** Take the logarithm of a formula: $P = \frac{x^3\sqrt y}{100 z}$: $\log P = 3\log x + \frac 12\log y - 2 - \log z$. And backward: $2\log x - \log(x + 1) + 1 = \log\frac{10x^2}{x + 1}$. The lonely 1 becomes $\log 10$.

**Example 9.** $\log_2 50 = \frac{\log 50}{\log 2} = 5.64$. Two neat results of the same rule: $\log_a b = \frac{1}{\log_b a}$ and $\log_{a^n} b = \frac 1n\log_a b$. So $\log_8 x = \frac 13\log_2 x$.

**Example 10.** What's $a^{\log_a x}$? It's $x$, because first you ask for the exponent and then you use it. So $10^{\log 7} = 7$, and $9^{\log_3 5} = 3^{2\log_3 5} = 25$.

## What isn't a rule

$$
\sqrt{a + b} \ne \sqrt a + \sqrt b \qquad \log(a + b) \ne \log a + \log b \qquad \frac{\log a}{\log b} \ne \log\frac ab \qquad (\log x)^2 \ne 2\log x
$$

**Example 11.** $\log 2 + \log 3 = \log 6$, not $\log 5$. And $\frac{\log 8}{\log 2} = 3$, while $\log\frac 82 = 0.602$. If you aren't sure, put in 10 and 100. Two seconds, and you know.

**Example 12.** Where do these expressions exist? $\sqrt{x - 2}$: $x \ge 2$. $\log(x - 2)$: $x > 2$. $\frac{1}{\sqrt{x - 2}}$: $x > 2$. Even roots don't want anything negative, and a logarithm doesn't even want a zero. And $\log x^2$ exists for all $x \ne 0$, although $2\log x$ only exists for positive ones. So by using the rule, you can lose half of the solutions.

## Cleaning a fraction with powers

**Example 13.** $\frac{9^{x + 1} - 9^x}{3^{2x} \cdot 4}$: with $9^x = 3^{2x}$, the numerator is $9^x(9 - 1) = 8 \cdot 9^x$. So all that's left is 2. Whenever powers are added, you can't put the exponents together. Factor out the smallest power first.

**Example 14.** $\sqrt[3]{8a^6b^4} = 2a^2b\sqrt[3] b$. Divide each exponent by 3: the quotient goes outside, and the remainder stays inside. And for $\sqrt[4]{x^6}$, write $x^{6/4} = x\sqrt x$ for a positive $x$.

Here's the order that works nearly always. First, turn the roots into powers. Second, write all numbers as powers of primes, so that 72 becomes $2^3 \cdot 3^2$. Third, collect the exponents of each prime. And only at the very end, go back to roots, if somebody wants to see them.

## Your turn

**What's $\sqrt[4]{a^3}$ as a power?** $a^{3/4}$.

**What's $\sqrt{x^2}$ for a negative $x$?** $-x$, because it's always $|x|$.

**$\log a = 2$, $\log b = 3$. What's $\log\frac{a^2}{b}$?** $4 - 3 = 1$.

**What's $\log_4 8$?** $\frac 32$, because $4^{3/2} = 8$.

**Is $\log(a + b) = \log a + \log b$?** No. The sum of the logs is the log of the product.

## What to take away

Roots, powers and logarithms are one family. Turn roots into exponents, let logarithms change times into plus, and never invent a rule for the root or the logarithm of a sum.
