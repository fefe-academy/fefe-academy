---
title: "Roots as Fractional Powers"
level: 2
subject: maths
unit: "B"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "An exponent of one half is a square root in disguise. Turn roots into powers, and all the old laws work for them as well."
---
We've had exponents like 3, 0 and $-2$. So somebody was bound to ask: what about a half? What's $9^{1/2}$? You can't multiply nine by itself half a time. Let's do what worked before. Don't ask what it means, ask what it would have to be.

## What would it have to be?

If the laws of powers are still going to hold, then

$$
9^{1/2} \cdot 9^{1/2} = 9^{1/2 + 1/2} = 9^1 = 9
$$

So $9^{1/2}$ is a number that gives 9 when you multiply it by itself. We already have a name for that one. It's $\sqrt{9} = 3$.

In the same way, $8^{1/3} \cdot 8^{1/3} \cdot 8^{1/3} = 8$, so $8^{1/3} = \sqrt[3]{8} = 2$. In general:

$$
a^{1/n} = \sqrt[n]{a} \qquad\qquad a^{m/n} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m \qquad (a > 0)
$$

The **denominator** tells you which root to take, and the **numerator** tells you which power. You can remember that roots grow underground.

![A curve of 9 to the power x from x equals 0 to 1. At x equals 0 the height is 1, at one half it is 3, and at 1 it is 9. The point at one half is marked as the square root of 9.](/figures/halfway.svg)

On the curve of $9^x$, you can see that there's really something between $9^0 = 1$ and $9^1 = 9$. Halfway along, the curve passes exactly through 3. So fractional exponents aren't a trick. They fill in the gaps.

## First the root, then the power

**Example 1.** $8^{2/3}$. You can square first, $\sqrt[3]{64} = 4$, or take the root first, $(\sqrt[3]{8})^2 = 2^2 = 4$. It's the same, but the second way keeps the numbers small.

**Example 2.** $81^{3/4} = (\sqrt[4]{81})^3 = 3^3 = 27$. Doing it the other way, you'd need $81^3 = 531{,}441$ and its fourth root. Good luck.

**Example 3.** $16^{-1/2} = \frac{1}{\sqrt{16}} = \frac{1}{4}$. The minus sign still means "one over".

**Example 4.** $\left(\frac{27}{8}\right)^{-2/3}$. Three jobs, one after the other: flip it, take the cube root, square it. $\left(\frac{8}{27}\right)^{2/3} = \left(\frac{2}{3}\right)^2 = \frac{4}{9}$.

| Power | Root | Value |
| --- | --- | --- |
| $25^{1/2}$ | $\sqrt{25}$ | 5 |
| $32^{1/5}$ | $\sqrt[5]{32}$ | 2 |
| $4^{3/2}$ | $(\sqrt{4})^3$ | 8 |
| $125^{-1/3}$ | $\frac{1}{\sqrt[3]{125}}$ | 0.2 |
| $4^{0.5}$ | $\sqrt{4}$ | 2 |

## What's it good for?

It turns ugly root problems into adding fractions.

**Example 5.** $\sqrt{5} \cdot \sqrt[3]{5}$. Different roots, so what do you do? Write them as powers:

$$
5^{1/2} \cdot 5^{1/3} = 5^{1/2 + 1/3} = 5^{5/6} = \sqrt[6]{5^5}
$$

**Example 6.** A root inside a root:

$$
\sqrt[3]{\sqrt{a}} = \left(a^{1/2}\right)^{1/3} = a^{1/6} = \sqrt[6]{a}
$$

A power of a power, so multiply. For example, $\sqrt[3]{\sqrt{64}} = \sqrt[3]{8} = 2$, and $\sqrt[6]{64} = 2$.

**Example 7.** $\dfrac{\sqrt[4]{x^3}}{\sqrt{x}} = x^{3/4 - 1/2} = x^{1/4} = \sqrt[4]{x}$.

**Example 8.** Simplify the index: $\sqrt[6]{x^4} = x^{4/6} = x^{2/3} = \sqrt[3]{x^2}$, for positive $x$. You reduce the fraction in the exponent, just like any other fraction.

## On the calculator

For a fifth root, type `^ (1/5)`, and don't forget the parentheses. Without them, `32^1/5` means $\frac{32}{5}$. That's 6.4, and not 2.

**Example 9.** Somebody's savings grow from \$1,000 to \$2,000 in 10 years, by the same factor every year. What's the factor? $f^{10} = 2$, so $f = 2^{1/10} \approx 1.0718$. That's 7.18% a year. Lots of people say 10%, because they divide by 10 what ought to be a tenth root.

## Why must the base be positive?

Try it with $-8$. $(-8)^{1/3}$ ought to be $-2$. But $\frac{1}{3} = \frac{2}{6}$, so it ought to be $\sqrt[6]{(-8)^2} = \sqrt[6]{64} = 2$ as well. One number can't be both. So for fractional exponents, we only allow positive bases. $\sqrt[3]{-8} = -2$ is fine when you write it as a root.

## Decimals and everything between

Since 0.25 is $\frac{1}{4}$, you can read decimal exponents in the same way: $16^{0.25} = \sqrt[4]{16} = 2$, and $9^{1.5} = 9^{3/2} = 27$. Even something like $9^{0.37}$ makes sense now. It's $\sqrt[100]{9^{37}}$. Nobody would want to work that out by hand, but the calculator says about 2.25, and the curve at the top of the page shows you that it has to be between 1 and 3.

## Your turn

**What's 49 to the power of 1/2?** 7. The exponent 1/2 means the square root.

**Write the cube root of x⁵ as a power.** x^(5/3). The index goes below, the exponent goes on top.

**What's 1000 to the power of 2/3?** 100. The cube root is 10, and 10 squared is 100.

**What's 25 to the power of −1/2?** 1/5. Minus means one over, and a half means the square root.

**What's the square root of the fourth root of a?** The eighth root of a. Multiply the exponents: 1/2 · 1/4 = 1/8.

## What to take away

a^(m/n) is the nth root of a, raised to the mth power. Take the root first to keep the numbers small. Written as powers, roots obey all the old laws, and you only have to add, subtract and multiply fractions.
