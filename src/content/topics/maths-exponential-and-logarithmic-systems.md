---
title: "Exponential and Logarithmic Systems"
level: 3
subject: maths
unit: "D"
order: 10
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two unknowns, hidden in exponents and logarithms. One good substitution or one law of logarithms turns the whole thing into a system you already know."
---
Two bacteria cultures. After two hours, there are 40 of them in a dish, and after five hours there are 320. Nobody counted at the beginning. How many were there, and how fast do they grow? The number after $t$ hours is $N = A \cdot b^t$, so there are two unknowns. One of them multiplies, and the other sits under an exponent. You can't just add or subtract these equations. But look what happens if you **divide** them.

## Divide instead of subtract

**Example 1.** $A \cdot b^2 = 40$ and $A \cdot b^5 = 320$. Divide the second by the first: $b^3 = 8$, so $b = 2$. Then $A = \frac{40}{4} = 10$. There were 10 at the start, and they double every hour.

![An exponential curve through two marked points, 40 after 2 hours and 320 after 5 hours. It starts at 10.](/figures/twopoints.svg)

With products, division does what subtraction does with sums. It gets rid of an unknown.

## Same base: compare the exponents

**Example 2.** 

$$
2^x \cdot 2^y = 64 \qquad \frac{2^x}{2^y} = 4
$$

$2^{x + y} = 2^6$ and $2^{x - y} = 2^2$. So $x + y = 6$ and $x - y = 2$: $x = 4$, $y = 2$. An ordinary system was hiding behind it.

**Example 3.** Different bases, but they're relatives: $3^x = 9^{y + 1}$ and $2^{x - y} = 32$. $x = 2y + 2$ and $x - y = 5$. So $y + 2 = 5$, $y = 3$, $x = 8$.

## Substitution

When there's a plus between the powers, you can't put the exponents together. Give each power a new name.

**Example 4.** 

$$
3^x + 2^y = 13 \qquad 3^{x + 1} - 2^{y} = 23
$$

Let $u = 3^x$ and $v = 2^y$. Then $3^{x + 1} = 3u$, so $u + v = 13$ and $3u - v = 23$. Add: $4u = 36$, $u = 9$, $v = 4$. And now go back: $3^x = 9$, $x = 2$. $2^y = 4$, $y = 2$.

**Example 5.** If $u$ or $v$ comes out negative or zero, there's no solution, because a power of 3 is always positive. With $u + v = 5$ and $u - v = 11$, you'd get $u = 8$ and $v = -3$. Stop right there.

## Logarithms

Use the laws to get one single logarithm on each side. Then write it as a power.

**Example 6.** 

$$
\log x + \log y = 3 \qquad \log x - \log y = 1
$$

First way: add them like numbers. $2\log x = 4$, $\log x = 2$, $x = 100$, and $\log y = 1$, $y = 10$. Second way: $xy = 1000$ and $\frac xy = 10$. It's the same thing.

**Example 7.** 

$$
x - y = 15 \qquad \log x + \log y = 2
$$

The second one says $xy = 100$. With $x = y + 15$: $y^2 + 15y - 100 = 0$, $y = 5$ or $-20$. There's no logarithm of $-20$. So $y = 5$, $x = 20$.

**Example 8.** With coefficients: $2\log x - 3\log y = 7$ and $\log x + \log y = 1$. Let $a = \log x$ and $b = \log y$: $2a - 3b = 7$, $a + b = 1$. $5a = 10$: $a = 2$, $b = -1$. So $x = 100$, $y = 0.1$. Here, $b$ may be negative. It's a logarithm, and only $y$ itself has to be positive.

| In the system | Do this |
| --- | --- |
| $A \cdot b^m$ and $A \cdot b^n$ | divide |
| only products of powers | same base, compare exponents |
| sums of powers | $u = a^x$, $v = b^y$ |
| sums of logarithms | laws, or $a = \log x$, $b = \log y$ |

## Both at once

**Example 9.** $2^x \cdot 4^y = 32$ and $\log_2(x + y) = 2$. The first: $x + 2y = 5$. The second: $x + y = 4$. So $y = 1$, $x = 3$.

And at the end, always check two things. Are all the numbers inside the logarithms positive? And does it work in **both** equations of the original system? It takes half a minute, and it's the half minute that decides if you've solved it or just calculated.

**Example 10.** What if the base isn't nice? $5 \cdot b^x = 12$ and $b^{x + 1} = 4$. Divide the second by $b^x = 2.4$: $b = \frac{4}{2.4} = \frac 53$. Then $\left(\frac 53\right)^x = 2.4$, so $x = \frac{\log 2.4}{\log 1.6667} = 1.714$. The logarithm comes in at the very end, when there's only one unknown left. That's a good rule for all of these: first get rid of one unknown with division or substitution, and use the calculator last.

**Example 11.** In science, you'd do Example 1 with logarithms. $\log 40 = \log A + 2\log b$ and $\log 320 = \log A + 5\log b$. Now it's a plain linear system for $\log A$ and $\log b$! Subtract: $3\log b = 0.903$, so $\log b = 0.301$ and $b = 2$. Here, dividing has turned into subtracting, and that's just what logarithms are made for. If you have fifty measurements and not only two, you can even draw a straight line through them.

## Your turn

**$A \cdot b^3 = 24$ and $A \cdot b^4 = 48$. What's $b$?** 2. Divide the second by the first.

**What's the best new name in $5^x + 5^y = 30$?** $u = 5^x$ and $v = 5^y$.

**$\log x + \log y = 2$. What does that say about $x$ and $y$?** $xy = 100$, and both are positive.

**$u = 2^x$ comes out as $-4$. What now?** There's no solution, because a power of 2 is never negative.

**What's $3^{x + 2}$ if $u = 3^x$?** $9u$, because $3^{x + 2} = 3^x \cdot 3^2$.

## What to take away

Divide equations with products, compare exponents for equal bases, substitute for sums of powers, and use the laws for logarithms. Then check the signs.
