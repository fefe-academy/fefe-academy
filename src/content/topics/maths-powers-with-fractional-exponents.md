---
title: "Powers with Fractional Exponents"
level: 3
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "What could 8 to the power of two thirds possibly mean? The old laws of exponents leave no choice, and they turn every root into a power."
---
A bacteria culture grows eight times larger in three hours. After one hour, it's twice as large. And after two? Four times. So $8^{1/3} = 2$ and $8^{2/3} = 4$, and the bacteria don't find anything strange about that. They go through every fraction of an hour without asking if it's allowed.

## There's only one sensible answer

You know that $a^m \cdot a^n = a^{m + n}$. If you want that to go on working for fractions, then

$$
a^{1/2} \cdot a^{1/2} = a^1 = a
$$

So $a^{1/2}$ is the number that gives $a$ when you multiply it by itself. It has to be $\sqrt a$. In the same way, $a^{1/3}$ times itself three times is $a$, so it's $\sqrt[3] a$. And in general, for $a > 0$:

$$
a^{1/n} = \sqrt[n]{a} \qquad a^{m/n} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m
$$

Bottom: which root. Top: which power. You can do them in either order.

![The curve of y equals 8 to the power of x, from 0 to 1. Dots at one third and two thirds show the heights 2 and 4, and the ends are 1 and 8.](/figures/fracexp.svg)

**Example 1.** $27^{2/3}$: first the root, then the power. $\sqrt[3]{27} = 3$, $3^2 = 9$. The other way round, you'd need $\sqrt[3]{729}$. It's the same, but who wants to do that in their head? Always take the root first, and the numbers stay small.

**Example 2.** $16^{3/4} = 2^3 = 8$, $\; 100^{3/2} = 10^3 = 1000$, $\; 32^{0.4} = 32^{2/5} = 2^2 = 4$. A decimal exponent's just a fraction in disguise.

## With a minus as well

A minus in the exponent still means "one over".

**Example 3.** $8^{-2/3} = \frac{1}{8^{2/3}} = \frac 14$. And $\left(\frac{9}{4}\right)^{-3/2} = \left(\frac 49\right)^{3/2} = \left(\frac 23\right)^3 = \frac{8}{27}$. Go in three steps: the minus flips it, the bottom takes the root, and the top makes the power.

| Exponent | 2 | 1 | 1/2 | 0 | −1/2 | −1 |
| --- | --- | --- | --- | --- | --- | --- |
| $9^x$ | 81 | 9 | 3 | 1 | 1/3 | 1/9 |

Look at the row from left to right. Each half step divides by 3. There's no jump anywhere.

## All the laws still work

| Law | Example |
| --- | --- |
| $a^p \cdot a^q = a^{p + q}$ | $x^{1/2} \cdot x^{1/3} = x^{5/6}$ |
| $a^p : a^q = a^{p - q}$ | $x^{3/4} : x^{1/2} = x^{1/4}$ |
| $(a^p)^q = a^{p \cdot q}$ | $(x^{2/3})^{6} = x^4$ |
| $(ab)^p = a^p b^p$ | $(4x)^{1/2} = 2x^{1/2}$ |

**Example 4.** With roots, you'd have to think hard about $\sqrt x \cdot \sqrt[3] x$. With exponents, it's only $\frac 12 + \frac 13 = \frac 56$, so $\sqrt[6]{x^5}$.

**Example 5.** A root inside a root: $\sqrt{\sqrt[3]{x}} = \left(x^{1/3}\right)^{1/2} = x^{1/6} = \sqrt[6]{x}$.

**Example 6.** Everything at once: 

$$
\frac{\sqrt{x} \cdot \sqrt[4]{x^3}}{x \cdot \sqrt[8]{x}} = x^{1/2 + 3/4 - 1 - 1/8} = x^{1/8} = \sqrt[8]{x}
$$

Four roots turned into one line of fractions.

**Example 7.** Different bases can often be brought together. $4^{3/2} \cdot 8^{-1/3} \cdot 2^{1/2} = 2^3 \cdot 2^{-1} \cdot 2^{1/2} = 2^{5/2} = 4\sqrt 2$.

## Why the base must be positive

**Example 8.** $(-8)^{1/3}$ looks like $-2$. But $\frac 13 = \frac 26$, so you might also write $\sqrt[6]{(-8)^2} = \sqrt[6]{64} = +2$. One number with two values, and that can't be. So for fractional exponents, we agree that $a > 0$. You can still write $\sqrt[3]{-8} = -2$ with the root sign, because there, nobody can turn the 3 into a 6.

## Where it turns up

**Example 9.** Planets are strict about this. If $a$ is the distance from the Sun in astronomical units and $T$ is the year of the planet in Earth years, then $T = a^{3/2}$. For Jupiter, $a = 5.20$, and $T = 5.20^{1.5} = 11.9$ years. Going backward, $a = T^{2/3}$: a comet that comes back every 76 years has $a = 76^{2/3} = 17.9$.

On the calculator, put the exponent in parentheses. `8^2/3` gives you 21.3, because the machine makes the square first and then divides by 3.

**Example 10.** What about an exponent such as $\sqrt 2$, which isn't a fraction at all? You can get as close as you like with fractions: $2^{1.4} = 2.639$, $2^{1.41} = 2.657$, $2^{1.414} = 2.665$. The values settle down, and the number they're heading for, 2.6651…, is what we call $2^{\sqrt 2}$. So now every real number is allowed as an exponent, and the curve $y = 2^x$ has no holes.

## Your turn

**What's $64^{1/2}$, and what's $64^{1/3}$?** 8 and 4: the square root and the cube root.

**What's $25^{3/2}$?** $5^3 = 125$. First the root, then the power.

**What's $4^{-1/2}$?** $\frac 12$. The minus turns it upside down, the half takes the root.

**Write $\sqrt[5]{x^3}$ as a power.** $x^{3/5}$. The root goes to the bottom, the power to the top.

**What's $x^{1/2} \cdot x^{1/2}$?** $x$, because the exponents add up to 1. That's why $x^{1/2}$ has to be the square root.

## What to take away

The bottom of a fractional exponent is a root, and the top is a power. All the laws of exponents still work, so a mess of roots becomes an addition of fractions.
