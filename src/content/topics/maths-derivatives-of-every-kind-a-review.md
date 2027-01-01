---
title: "Derivatives of Every Kind: A Review"
level: 5
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The full table of derivatives and all the rules, with examples that use three of them at once. Practice until you can see the structure of a function at a glance."
---
A surgeon doesn't think about how to hold the scalpel. A pilot doesn't look for the landing gear lever. And in this year, you can't afford to think about the derivative of $\ln(\cos x)$, because you'll need your head for the actual problem. So here's the whole table one last time, and a collection of functions that gets nastier and nastier. When you've got through it without looking anything up, you're ready for everything that follows.

## The table

| $f$ | $f'$ | $f$ | $f'$ |
| --- | --- | --- | --- |
| $x^n$ | $nx^{n-1}$ | $\sin x$ | $\cos x$ |
| $\sqrt x$ | $\frac1{2\sqrt x}$ | $\cos x$ | $-\sin x$ |
| $\frac1x$ | $-\frac1{x^2}$ | $\tan x$ | $1 + \tan^2x = \frac1{\cos^2x}$ |
| $e^x$ | $e^x$ | $\arcsin x$ | $\frac1{\sqrt{1 - x^2}}$ |
| $a^x$ | $a^x\ln a$ | $\arccos x$ | $-\frac1{\sqrt{1 - x^2}}$ |
| $\ln x$ | $\frac1x$ | $\arctan x$ | $\frac1{1 + x^2}$ |
| $\log_ax$ | $\frac1{x\ln a}$ | | |

And the rules: $(uv)' = u'v + uv'$, $\left(\frac uv\right)' = \frac{u'v - uv'}{v^2}$, and the chain rule $(f(g(x)))' = f'(g(x))\cdot g'(x)$.

![A cut onion with three layers, labeled from outside to inside: logarithm, square root, x squared plus one. An arrow shows that they are peeled from the outside.](/figures/onionlayers.svg)

## One layer after another

**Example 1.** $f(x) = \ln\sqrt{x^2 + 1}$. Outside to inside: logarithm, root, polynomial. Or you're smart and write $\frac12\ln(x^2 + 1)$: $f' = \frac{x}{x^2 + 1}$.

**Example 2.** $f(x) = \sin^3(2x)$. That's $(\sin 2x)^3$: $f' = 3\sin^2(2x)\cdot\cos(2x)\cdot2 = 6\sin^2(2x)\cos(2x)$. Three layers, three factors.

**Example 3.** $f(x) = \sin(x^3)$ and $g(x) = \sin^3x$ look similar. $f' = 3x^2\cos(x^3)$, $g' = 3\sin^2x\cos x$. Read carefully **what's** being cubed.

**Example 4.** $f(x) = e^{-x^2/2}$: $f' = -x\,e^{-x^2/2}$. That's the bell curve, and now you know that its top is at 0.

**Example 5.** $f(x) = \arctan\frac1x$: $f' = \frac1{1 + \frac1{x^2}}\cdot\left(-\frac1{x^2}\right) = -\frac1{x^2 + 1}$. The opposite of the derivative of $\arctan x$. So $\arctan x + \arctan\frac1x$ has the derivative 0, and it's a constant: $\frac\pi2$ for $x > 0$.

## Products and quotients with chains

**Example 6.** $f(x) = x^2e^{-3x}$: $f' = 2xe^{-3x} - 3x^2e^{-3x} = x(2 - 3x)e^{-3x}$. Take out the exponential, always.

**Example 7.** $f(x) = \dfrac{(2x - 1)^3}{(x + 1)^2}$. Quotient rule: $\dfrac{6(2x - 1)^2(x + 1)^2 - 2(2x - 1)^3(x + 1)}{(x + 1)^4}$. Take out $2(2x - 1)^2(x + 1)$: $\dfrac{2(2x - 1)^2\left[3(x + 1) - (2x - 1)\right]}{(x + 1)^3} = \dfrac{2(2x - 1)^2(x + 4)}{(x + 1)^3}$.

Whoever multiplies everything out here gets a polynomial of degree 4 on top and can never find its zeros. With the factors, you can read them off.

**Example 8.** $f(x) = x\sqrt{9 - x^2}$: $f' = \sqrt{9 - x^2} - \dfrac{x^2}{\sqrt{9 - x^2}} = \dfrac{9 - 2x^2}{\sqrt{9 - x^2}}$. Put roots over one denominator.

## Prepare first

**Example 9.** $f(x) = \ln\dfrac{x^2e^{3x}}{\sqrt{x + 1}} = 2\ln x + 3x - \frac12\ln(x + 1)$: $f' = \frac2x + 3 - \frac1{2(x + 1)}$. If you'd used the quotient rule, you'd still be here tomorrow.

**Example 10.** $f(x) = \dfrac{x^2 - 3x + 5}x = x - 3 + \frac5x$: $f' = 1 - \frac5{x^2}$.

**Example 11.** $f(x) = (\sin x + \cos x)^2 = 1 + \sin2x$: $f' = 2\cos2x$.

## Special cases

**Example 12.** $f(x) = x^{\sin x}$: $\ln f = \sin x\ln x$, so $f' = x^{\sin x}\left(\cos x\ln x + \frac{\sin x}x\right)$.

**Example 13.** $f(x) = |x^2 - 4|$: $f' = 2x$ for $|x| > 2$, $-2x$ for $|x| < 2$, and there's none at $\pm2$. Write absolute values in pieces first.

**Example 14.** Higher derivatives: $f(x) = xe^x$: $f' = (x + 1)e^x$, $f'' = (x + 2)e^x$, $f^{(n)} = (x + n)e^x$. And $f(x) = \frac1x$: $f^{(n)} = (-1)^n\frac{n!}{x^{n+1}}$. You find the first two or three, and then you see the pattern.

**Example 15.** Implicitly: $x^2 + xy + y^2 = 7$ at $(1, 2)$: $2x + y + xy' + 2yy' = 0$: $y' = -\frac{2x + y}{x + 2y} = -\frac45$.

## Check yourself

Put $x = 1$ into your derivative. Then calculate $\frac{f(1.001) - f(1)}{0.001}$. If the two agree to two or three digits, it's right. For Example 7: $\frac{f(1.001) - f(1)}{0.001} = 1.2516$, and the formula gives $\frac{10}8 = 1.25$. ✓ This takes twenty seconds, and it turns "I hope so" into "I know".

## Your turn

**What's the derivative of $\ln(\cos x)$?** $\frac{-\sin x}{\cos x} = -\tan x$.

**What's the difference between $\sin^2 x$ and $\sin x^2$ when you differentiate?** The first gives $2 \sin x \cos x$, the second $2x \cos x^2$.

**What should you do before differentiating $\ln \frac{a}{b}$?** Split it: $\ln a - \ln b$.

**Why do you take out common factors at the end?** So that you can see the zeros and the sign of the derivative.

**What's the derivative of $5^{2x}$?** $2 \ln 5 \cdot 5^{2x}$.

## What to take away

Ask what's outermost, work inward, one factor per layer. Simplify before you start, factor at the end, and check with a tiny step.
