---
title: "The Table of Integrals and How to Use It"
level: 5
subject: maths
unit: "F"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The full table of basic integrals, and the small adjustments that make a function fit it. Learn to see the derivative of the inside and to repair a missing number."
---
Building a cabinet is easy when the pieces fit. Nobody saws wood if the right board is already lying there. And when you're a millimeter off, you take the file and not the chainsaw. Most integrals are like that: they're already in the table, except for some number that's missing or too much. This page is about the boards, and about the file.

## The table, in its wide version

Every row works not only with $x$, but with **any function** $u$, as long as its derivative $u'$ is standing next to it.

| Integral | Result |
| --- | --- |
| $\int u^n\,u'\,dx$, $n \ne -1$ | $\frac{u^{n+1}}{n + 1}$ |
| $\int\frac{u'}u\,dx$ | $\ln\lvert u\rvert$ |
| $\int e^u\,u'\,dx$ | $e^u$ |
| $\int a^u\,u'\,dx$ | $\frac{a^u}{\ln a}$ |
| $\int\cos u\;u'\,dx$ | $\sin u$ |
| $\int\sin u\;u'\,dx$ | $-\cos u$ |
| $\int\frac{u'}{\cos^2u}\,dx$ | $\tan u$ |
| $\int\frac{u'}{\sqrt{1 - u^2}}\,dx$ | $\arcsin u$ |
| $\int\frac{u'}{1 + u^2}\,dx$ | $\arctan u$ |

And always $+\,C$. To check, take the derivative of your result. It costs ten seconds, and then you **know** that it's right.

![A shelf with differently shaped openings, each labeled with a basic integral. A hand is pushing a matching board into one of them.](/figures/boardfit.svg)

## First: make it simple

**Example 1.** $\displaystyle\int\frac{(x - 2)^2}{\sqrt x}\,dx$. Multiply out and divide: $\displaystyle\int\left(x^{3/2} - 4x^{1/2} + 4x^{-1/2}\right)dx = \frac25x^{5/2} - \frac83x^{3/2} + 8\sqrt x + C$.

**Example 2.** $\displaystyle\int\tan^2x\,dx = \int\left(1 + \tan^2x - 1\right)dx = \tan x - x + C$. Adding one and taking it away again: one of the oldest tricks there is.

**Example 3.** $\displaystyle\int\frac{x^2}{x^2 + 1}\,dx = \int\left(1 - \frac1{x^2 + 1}\right)dx = x - \arctan x + C$.

There's no rule for the integral of a product or of a quotient. $\int f\cdot g$ is **not** $\int f\cdot\int g$. So turn products into sums whenever you can.

## The file: a missing number

**Example 4.** $\displaystyle\int x(x^2 + 3)^5\,dx$. The inside is $u = x^2 + 3$, with $u' = 2x$. There's only an $x$. So write $\displaystyle\frac12\int2x(x^2 + 3)^5\,dx = \frac{(x^2 + 3)^6}{12} + C$.

You may bring a **number** in and take it out again in front. Never an $x$! $\int(x^2 + 3)^5\,dx$ without the factor $x$ doesn't fit, and $\frac1{2x}\int\dots$ is a crime. That one has to be multiplied out.

**Example 5.** $\displaystyle\int\frac{x}{3x^2 + 1}\,dx = \frac16\int\frac{6x}{3x^2 + 1}\,dx = \frac16\ln(3x^2 + 1) + C$.

**Example 6.** $\displaystyle\int e^{5 - 2x}\,dx = -\frac12e^{5 - 2x} + C$. For a linear inside, it's the simplest of all: the usual result, **divided by the slope**.

**Example 7.** $\displaystyle\int\cos(3x + 1)\,dx = \frac13\sin(3x + 1) + C$, $\displaystyle\int\frac{dx}{2x - 7} = \frac12\ln|2x - 7| + C$, $\displaystyle\int\sqrt{4x + 1}\,dx = \frac{(4x + 1)^{3/2}}6 + C$.

## See the derivative

The skill is to see that one part is the derivative of another one.

| Integral | What's $u$? | Result |
| --- | --- | --- |
| $\int\frac{\ln^3x}x\,dx$ | $\ln x$ | $\frac{\ln^4x}4$ |
| $\int\sin^4x\cos x\,dx$ | $\sin x$ | $\frac{\sin^5x}5$ |
| $\int\frac{e^{\sqrt x}}{\sqrt x}\,dx$ | $\sqrt x$ | $2e^{\sqrt x}$ |
| $\int\tan x\,dx$ | $\cos x$ | $-\ln\lvert\cos x\rvert$ |
| $\int\frac{dx}{x\ln x}$ | $\ln x$ | $\ln\lvert\ln x\rvert$ |
| $\int\frac{\arctan x}{1 + x^2}\,dx$ | $\arctan x$ | $\frac{\arctan^2x}2$ |
| $\int\frac{e^x}{1 + e^{2x}}\,dx$ | $e^x$ | $\arctan e^x$ |

**Example 8.** $\displaystyle\int\frac{e^x}{1 + e^x}\,dx = \ln(1 + e^x) + C$, but $\displaystyle\int\frac{e^x}{1 + e^{2x}}\,dx = \arctan e^x + C$. One little 2, and it's an entirely different family. Look carefully at whether the top's the derivative of the whole bottom or only of a part of it.

## Arctangent and arcsine

**Example 9.** $\displaystyle\int\frac{dx}{x^2 + 9} = \frac19\int\frac{dx}{1 + \left(\frac x3\right)^2} = \frac13\arctan\frac x3 + C$. In general:

$$
\int\frac{dx}{x^2 + a^2} = \frac1a\arctan\frac xa + C \qquad \int\frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac xa + C
$$

**Example 10.** $\displaystyle\int\frac{2x + 5}{x^2 + 9}\,dx$: split the top. $\displaystyle\int\frac{2x}{x^2 + 9}\,dx + 5\int\frac{dx}{x^2 + 9} = \ln(x^2 + 9) + \frac53\arctan\frac x3 + C$.

**Example 11.** $\displaystyle\int\frac x{\sqrt{1 - x^2}}\,dx$ isn't an arcsine! There's an $x$ on top, so it's a power: $-\frac12\int(-2x)(1 - x^2)^{-1/2}\,dx = -\sqrt{1 - x^2} + C$.

![A decision tree that starts at a fraction. If the top is the derivative of the bottom, it leads to a logarithm; if the top is a number and the bottom a square plus a number, to an arctangent; if there is a root, to a power or an arcsine.](/figures/familytree.svg)

## The constant

**Example 12.** Find the function with $f'(x) = \frac{2x}{x^2 + 1}$ and $f(0) = 3$. $f(x) = \ln(x^2 + 1) + C$, $f(0) = C = 3$.

And don't be surprised if your result looks different from your neighbor's. $\int2\sin x\cos x\,dx$ is $\sin^2x + C$, or $-\cos^2x + C$, or $-\frac12\cos2x + C$. All three are right, since they only differ by a number. The $C$ isn't decoration. It's what makes all of them the same answer.

## Your turn

**What may you bring into an integral and take out again in front?** A number, never anything with $x$.

**What's $\int f(ax + b) \, dx$ if $F$ is an antiderivative of $f$?** $\frac{1}{a} F(ax + b) + C$.

**When does a fraction give a logarithm?** When the top is the derivative of the bottom, up to a number.

**What's $\int \frac{dx}{x^2 + 25}$?** $\frac{1}{5} \arctan \frac{x}{5} + C$.

**Two correct results look different. How can that be?** They only differ by a constant.

## What to take away

Simplify first, then look for a part whose derivative stands next to it. Repair numbers in front of the integral, and check by differentiating.
