---
title: "Which Method? Integrals in a Mixed Bag"
level: 5
subject: maths
unit: "F"
order: 11
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Thirty integrals in random order, and a plan for deciding. Learn to spend the first ten seconds looking instead of calculating."
---
In a cooking show, the candidates get a basket with ingredients and no recipe. The ones who start chopping right away usually lose. The good ones first look at everything and ask themselves what it wants to become. With integrals, the lessons so far were recipes: today substitution, tomorrow parts. In real life, somebody just hands you the basket. So here we don't practice calculating. We practice looking.

## Ten seconds of looking

Ask in this order:

1. **Is it in the table**, maybe after simplifying?
2. **Is one part the derivative of another?** Then it's nearly immediate.
3. **Is it a fraction of polynomials?** Divide, factor, split.
4. **Is it a product of two different kinds** (power times exponential, power times logarithm)? Parts.
5. **Is there an annoying root or $e^x$ all over the place?** Substitute.
6. **Sines and cosines?** Look at the exponents.
7. Nothing fits? Rewrite it and start again from 1.

![A bag with integrals falling out of it onto a conveyor belt. Signs along the belt lead to five baskets, one for each method.](/figures/mixedbag.svg)

## Near twins

They look nearly the same, and each of them needs something else.

| Integral | Method | Result |
| --- | --- | --- |
| $\int xe^{x^2}\,dx$ | derivative's there | $\frac12e^{x^2}$ |
| $\int xe^x\,dx$ | parts | $(x - 1)e^x$ |
| $\int x^3e^{x^2}\,dx$ | substitution, then parts | $\frac12(x^2 - 1)e^{x^2}$ |
| $\int e^{x^2}\,dx$ | **impossible** with known functions | |

| Integral | Method | Result |
| --- | --- | --- |
| $\int\frac{x}{x^2 + 4}\,dx$ | logarithm | $\frac12\ln(x^2 + 4)$ |
| $\int\frac1{x^2 + 4}\,dx$ | arctangent | $\frac12\arctan\frac x2$ |
| $\int\frac1{x^2 - 4}\,dx$ | split | $\frac14\ln\left\lvert\frac{x - 2}{x + 2}\right\rvert$ |
| $\int\frac{x^2}{x^2 + 4}\,dx$ | divide | $x - 2\arctan\frac x2$ |
| $\int\frac{x}{\sqrt{x^2 + 4}}\,dx$ | power | $\sqrt{x^2 + 4}$ |
| $\int\frac1{\sqrt{4 - x^2}}\,dx$ | arcsine | $\arcsin\frac x2$ |
| $\int\frac{x}{(x^2 + 4)^2}\,dx$ | power | $-\frac1{2(x^2 + 4)}$ |

If you can do this table in your sleep, you can do nearly all fractions.

| Integral | Method | Result |
| --- | --- | --- |
| $\int\frac{\ln x}x\,dx$ | derivative's there | $\frac{\ln^2x}2$ |
| $\int\ln x\,dx$ | parts with 1 | $x\ln x - x$ |
| $\int x\ln x\,dx$ | parts | $\frac{x^2}2\ln x - \frac{x^2}4$ |
| $\int\frac{\ln x}{x^2}\,dx$ | parts | $-\frac{\ln x + 1}x$ |
| $\int\frac{dx}{x\ln^2x}$ | derivative's there | $-\frac1{\ln x}$ |

## Rewriting opens doors

**Example 1.** $\displaystyle\int\frac{(1 + e^x)^2}{e^x}\,dx = \int\left(e^{-x} + 2 + e^x\right)dx = -e^{-x} + 2x + e^x + C$. Multiplying out was everything.

**Example 2.** $\displaystyle\int\frac{dx}{1 + \sin x}$: multiply top and bottom by $1 - \sin x$: $\displaystyle\int\frac{1 - \sin x}{\cos^2x}\,dx = \tan x - \frac1{\cos x} + C$.

**Example 3.** $\displaystyle\int\frac{x + 1}{\sqrt{x + 3}}\,dx = \int\left(\sqrt{x + 3} - \frac2{\sqrt{x + 3}}\right)dx = \frac23(x + 3)^{3/2} - 4\sqrt{x + 3} + C$. No substitution needed: I've written $x + 1$ as $(x + 3) - 2$.

**Example 4.** $\displaystyle\int\ln(x^3\sqrt x)\,dx = \frac72\int\ln x\,dx = \frac72(x\ln x - x) + C$.

## Two methods in a row

**Example 5.** $\displaystyle\int\arctan\sqrt x\,dx$. $t = \sqrt x$: $\int2t\arctan t\,dt$. Parts: $t^2\arctan t - \int\frac{t^2}{1 + t^2}\,dt = (t^2 + 1)\arctan t - t$. So $(x + 1)\arctan\sqrt x - \sqrt x + C$.

**Example 6.** $\displaystyle\int\ln(x^2 + 1)\,dx$: parts, then a fraction: $x\ln(x^2 + 1) - \int\frac{2x^2}{x^2 + 1}\,dx = x\ln(x^2 + 1) - 2x + 2\arctan x + C$.

**Example 7.** $\displaystyle\int\frac{dx}{e^{2x} - e^x}$: $t = e^x$: $\displaystyle\int\frac{dt}{t^2(t - 1)}$, split: $-\frac1t - \frac1{t^2} + \frac1{t - 1}$: $-x + e^{-x} + \ln|e^x - 1| + C$.

![A hallway with three doors in a row: substitute, integrate by parts, split the fraction. An integral walks through all three and leaves as a result.](/figures/doorchain.svg)

## The impossible ones

$\int e^{-x^2}\,dx$, $\int\frac{\sin x}x\,dx$, $\int\frac{e^x}x\,dx$, $\int\frac{dx}{\ln x}$. These can't be written with the functions you know. That isn't because nobody has been clever enough. In the 1830s, Liouville proved that it's impossible. The area exists, of course, and you can calculate it to any number of digits. That's how the table of the normal distribution was made.

So if you've been stuck for a quarter of an hour, there are two possibilities. Either you've copied it down wrong, or it's one of these. In a good problem, it's always the first.

## Practice looking

For each one, just say the method. Cover the right side.

| Integral | Method |
| --- | --- |
| $\int x^2\sin x\,dx$ | parts, twice |
| $\int\frac{\cos x}{\sqrt{\sin x}}\,dx$ | derivative's there |
| $\int\frac{x^3}{x^2 - 3x + 2}\,dx$ | divide, then split |
| $\int\frac{dx}{\sqrt x(1 + x)}$ | $t = \sqrt x$: $2\arctan\sqrt x$ |
| $\int\sin^2x\cos^2x\,dx$ | half angles |
| $\int e^x\cos x\,dx$ | parts, in a circle |
| $\int\frac{2x + 3}{x^2 + 3x}\,dx$ | logarithm |
| $\int\frac{dx}{x^2 - 6x + 9}$ | it's $(x - 3)^{-2}$ |

## Your turn

**What's the first thing you look for after the table?** Whether one part is the derivative of another one.

**$\int x e^{x^2} dx$ and $\int x e^x dx$: what's the difference?** In the first, $x$ is nearly the derivative of the exponent, so it's immediate. The second needs parts.

**Can every function be integrated with known functions?** No. $e^{-x^2}$ and $\frac{\sin x}{x}$ for example can't.

**What's the method for $\int \frac{x^2}{x - 1} dx$?** Divide first, because the degree on top is higher.

**How do you write $\frac{x + 1}{\sqrt{x + 3}}$ so that it becomes easy?** $x + 1 = (x + 3) - 2$.

## What to take away

Look for ten seconds before you calculate: table, derivative next to it, fraction, parts, substitution. And if nothing fits, rewrite and look again.
