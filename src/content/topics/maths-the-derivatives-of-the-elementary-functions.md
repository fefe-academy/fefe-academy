---
title: "The Derivatives of the Elementary Functions"
level: 4
subject: maths
unit: "I"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The table that you'll use for years: powers, exponentials, logarithms, sines and their relatives. See where each line comes from, and you won't forget it."
---
A cook knows about ten basic things: how to boil rice, fry an onion, make a dough. Everything on the menu's put together from them. With derivatives, it's the same. You need about ten basic ones, and three rules for putting them together. Then no function's safe from you anymore. Here are the ten, and for each of them, a reason, so that they don't just hang in your head like a phone number.

## The table

| $f(x)$ | $f'(x)$ | | $f(x)$ | $f'(x)$ |
| --- | --- | --- | --- | --- |
| $k$ | 0 | | $\sin x$ | $\cos x$ |
| $x^n$ | $nx^{n - 1}$ | | $\cos x$ | $-\sin x$ |
| $e^x$ | $e^x$ | | $\tan x$ | $\frac{1}{\cos^2 x} = 1 + \tan^2 x$ |
| $a^x$ | $a^x\ln a$ | | $\arcsin x$ | $\frac{1}{\sqrt{1 - x^2}}$ |
| $\ln x$ | $\frac 1x$ | | $\arccos x$ | $-\frac{1}{\sqrt{1 - x^2}}$ |
| $\log_a x$ | $\frac{1}{x\ln a}$ | | $\arctan x$ | $\frac{1}{1 + x^2}$ |

And two things are for free: $(f + g)' = f' + g'$ and $(k \cdot f)' = k \cdot f'$.

## Powers, all of them

$(x^n)' = nx^{n - 1}$ holds for **every** exponent, negative ones and fractions, too. So turn roots and fractions into powers first.

**Example 1.** $f(x) = 4x^5 - 3x^2 + 7x - 9$: $f'(x) = 20x^4 - 6x + 7$.

**Example 2.** $f(x) = \frac{3}{x^2} = 3x^{-2}$: $f'(x) = -6x^{-3} = -\frac{6}{x^3}$.

**Example 3.** $f(x) = \sqrt[3]{x^2} = x^{2/3}$: $f'(x) = \frac 23x^{-1/3} = \frac{2}{3\sqrt[3] x}$.

**Example 4.** $f(x) = \frac{x^3 - 4x + 2}{x}$: don't reach for the quotient rule. Divide: $x^2 - 4 + 2x^{-1}$: $f'(x) = 2x - \frac{2}{x^2}$. Simplifying first saves half the work.

## Exponentials

$\frac{a^{x + h} - a^x}{h} = a^x \cdot \frac{a^h - 1}{h}$. So the slope's always proportional to the height. The factor is the slope at 0. And $e$ was chosen so that this factor's exactly 1.

![The curve of e to the x with tangents at three points. At height 1 the slope is 1, at height 2 it is 2, at height 4 it is 4.](/figures/expslope.svg)

**Example 5.** $f(x) = 2^x$: $f'(3) = 8\ln 2 = 5.55$. 

**Example 6.** $f(x) = 5e^x + x^5$: $f'(x) = 5e^x + 5x^4$. Look at the difference: in $x^5$, the variable's downstairs, so the power rule. In $e^x$, it's upstairs. $(e^x)'$ isn't $xe^{x - 1}$!

## Logarithms

**Example 7.** $(\ln x)' = \frac 1x$: at $x = 10$, the slope's 0.1. At a million, a millionth. That's why it gets so flat. And $f(x) = \ln(5x) = \ln 5 + \ln x$ has the same derivative, $\frac 1x$. Use the rules for logarithms **before** you differentiate: $\ln x^4 = 4\ln x$: $\frac 4x$.

## Sine and cosine

![The sine curve on top and the cosine curve below. At the top of the sine, the cosine is zero. Where the sine rises steepest, the cosine is 1.](/figures/sincosslope.svg)

Look at the sine's slope. At 0, it rises with 1. At $\frac\pi 2$, it's at the top: 0. At $\pi$, it's falling: $-1$. Those are the values of the cosine: $1, 0, -1$.

**With the definition:** $\frac{\sin(x + h) - \sin x}{h} = \sin x \cdot \frac{\cos h - 1}{h} + \cos x \cdot \frac{\sin h}{h}$. The first fraction goes to 0, and the second to 1. So $\cos x$. But only in **radians**. In degrees, there'd be a factor $\frac{\pi}{180}$ everywhere.

**Example 8.** If you differentiate the sine four times, it goes around in a circle: $\sin \to \cos \to -\sin \to -\cos \to \sin$. So the 50th derivative of $\sin x$ is that of number 2: $-\sin x$.

**Example 9.** $f(x) = 3\sin x - 2\cos x$: $f'(x) = 3\cos x + 2\sin x$. The minus belongs to the cosine when it's differentiated.

## The inverses

**Example 10.** Why's $(\arctan x)' = \frac{1}{1 + x^2}$? If $y = \arctan x$, then $x = \tan y$. The graph is mirrored at the diagonal, so the slope is the reciprocal: $\frac{1}{1 + \tan^2 y} = \frac{1}{1 + x^2}$. In the same way, $(\ln x)' = \frac{1}{e^{\ln x}} = \frac 1x$.

It's astonishing: the derivative of an angle is a simple fraction. In integrals, you'll travel this road backward.

**Example 11.** Where does $f(x) = x + 2\cos x$ have a horizontal tangent in $[0, 2\pi]$? $1 - 2\sin x = 0$: $x = \frac\pi 6$ and $\frac{5\pi}{6}$.

## Read before you calculate

Most mistakes with the table happen before the calculation even starts, when somebody reads the wrong line. So ask two questions about every term. Where's the variable: downstairs, upstairs, or inside something? And is that letter really the variable, or is it a constant that's only dressed up as a letter? In $e^3$, $\pi^2$ and $\ln 2$, nothing moves, so the derivative's 0.

**Example 12.** $f(t) = at^2 + bt + c$ with respect to $t$: $f'(t) = 2at + b$. The letters $a$, $b$ and $c$ are numbers that nobody's told you yet. In physics, that's the normal case: $s(t) = s_0 + v_0t + \frac 12at^2$ gives $v(t) = v_0 + at$.

**Example 13.** The tangent to $y = \ln x$ at $x = 1$: slope 1, through $(1, 0)$: $y = x - 1$. So near 1, $\ln x \approx x - 1$: $\ln 1.05 \approx 0.05$, and the exact value's 0.0488. In the same way, $e^x \approx 1 + x$ near 0. Two approximations that you can do in your head, and they come from two lines of this table.

## Your turn

**What's the derivative of $x^7$?** $7x^6$.

**What's the derivative of $\frac{1}{x^3}$?** $-\frac{3}{x^4}$.

**Which function is its own derivative?** $e^x$.

**What's the derivative of $\cos x$?** $-\sin x$.

**What's the derivative of $\ln x + \ln 7$?** $\frac 1x$. The constant disappears.

## What to take away

Turn roots and fractions into powers, use the rules for logarithms first, and then read from the table. And understand why each line is right, so you can always rebuild it.
