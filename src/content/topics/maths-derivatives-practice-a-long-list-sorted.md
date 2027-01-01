---
title: "Derivatives Practice: A Long List, Sorted"
level: 4
subject: maths
unit: "I"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "From warm-up to hard: more than forty derivatives, sorted by rule, with the traps marked. Cover the answers, and go."
---
A pianist plays scales. Every day, for twenty minutes, before the real music begins. Nobody buys a ticket to listen to that. But in the concert, when the fingers have to find the keys by themselves, you can hear who did them and who didn't. This page is your scales. Put your hand over the right-hand side, write your answer down, and only then look.

## The three rules, once more

$$
(f \cdot g)' = f'g + fg' \qquad \left(\frac fg\right)' = \frac{f'g - fg'}{g^2} \qquad \big(f(g(x))\big)' = f'(g(x)) \cdot g'(x)
$$

![A decision chart: is the last operation a sum, a product, a quotient, or one function inside another? Each answer leads to its rule.](/figures/rulepick.svg)

**Which one do I need?** Ask yourself: if I put in a number, what would I calculate **last**? A product? The product rule. A root of something? The chain rule.

## Warm-up: sums

| Function | Derivative |
| --- | --- |
| $3x^4 - 5x + 8$ | $12x^3 - 5$ |
| $\frac{x^3}{3} - \frac{2}{x}$ | $x^2 + \frac{2}{x^2}$ |
| $6\sqrt x - e^x$ | $\frac{3}{\sqrt x} - e^x$ |
| $x^{\pi} + \pi^x$ | $\pi x^{\pi - 1} + \pi^x\ln\pi$ |

## Products

**Example 1.** $x^2e^x$: $2xe^x + x^2e^x = xe^x(x + 2)$. Factor out the exponential right away. Later, you'll want to set it to zero.

| Function | Derivative |
| --- | --- |
| $x\ln x$ | $\ln x + 1$ |
| $x^3\sin x$ | $x^2(3\sin x + x\cos x)$ |
| $e^x\cos x$ | $e^x(\cos x - \sin x)$ |
| $\sqrt x(x - 3)$ | $\frac{3(x - 1)}{2\sqrt x}$ |

With three factors: $(fgh)' = f'gh + fg'h + fgh'$. Each of them gets its turn once.

## Quotients

**Example 2.** $\frac{x^2 + 1}{x - 1}$: $\frac{2x(x - 1) - (x^2 + 1)}{(x - 1)^2} = \frac{x^2 - 2x - 1}{(x - 1)^2}$. Put the second numerator into parentheses, since the minus is for all of it. And **don't** multiply out the denominator.

| Function | Derivative |
| --- | --- |
| $\frac{2x - 3}{x + 4}$ | $\frac{11}{(x + 4)^2}$ |
| $\frac{\ln x}{x}$ | $\frac{1 - \ln x}{x^2}$ |
| $\frac{e^x}{x^2}$ | $\frac{e^x(x - 2)}{x^3}$ |
| $\frac{\sin x}{1 + \cos x}$ | $\frac{1}{1 + \cos x}$ |

In the last one: $\cos x(1 + \cos x) + \sin^2 x = \cos x + 1$. It pays to keep simplifying.

## Chains

**Example 3.** $(3x^2 - 1)^5$: outside the power 5, inside $3x^2 - 1$: $5(3x^2 - 1)^4 \cdot 6x = 30x(3x^2 - 1)^4$.

| Function | Derivative |
| --- | --- |
| $e^{-2x}$ | $-2e^{-2x}$ |
| $\ln(x^2 + 1)$ | $\frac{2x}{x^2 + 1}$ |
| $\sqrt{4 - x^2}$ | $\frac{-x}{\sqrt{4 - x^2}}$ |
| $\sin^3 x$ | $3\sin^2 x\cos x$ |
| $\sin x^3$ | $3x^2\cos x^3$ |
| $\frac{1}{(2x + 5)^3}$ | $-\frac{6}{(2x + 5)^4}$ |
| $\arctan(3x)$ | $\frac{3}{1 + 9x^2}$ |
| $\ln(\sin x)$ | $\frac{\cos x}{\sin x}$ |

$\sin^3 x$ and $\sin x^3$ aren't the same. In the first one, the power's outside, and in the second one, it's inside.

**Example 4.** A chain of three: $\ln\left(\cos\left(x^2\right)\right)$: $\frac{1}{\cos x^2} \cdot (-\sin x^2) \cdot 2x = -2x\tan x^2$. From the outside in, like an onion.

## Mixed: two rules at once

**Example 5.** $x^2e^{-3x}$: product outside, chain inside: $2xe^{-3x} - 3x^2e^{-3x} = xe^{-3x}(2 - 3x)$.

**Example 6.** $x\sqrt{1 + x^2}$: $\sqrt{1 + x^2} + \frac{x^2}{\sqrt{1 + x^2}} = \frac{1 + 2x^2}{\sqrt{1 + x^2}}$. 

**Example 7.** $\left(\frac{x}{x + 1}\right)^4$: $4\left(\frac{x}{x + 1}\right)^3 \cdot \frac{1}{(x + 1)^2} = \frac{4x^3}{(x + 1)^5}$.

**Example 8.** $\ln\sqrt{\frac{1 + x}{1 - x}}$: first the logarithm rules: $\frac 12\ln(1 + x) - \frac 12\ln(1 - x)$: $\frac 12\left(\frac{1}{1 + x} + \frac{1}{1 - x}\right) = \frac{1}{1 - x^2}$. Without them, it would be half a page.

## The seven classic mistakes

1. $(f \cdot g)' = f' \cdot g'$. No! Try it with $x \cdot x$.
2. Forgetting the inner derivative: $(e^{5x})' = e^{5x}$. No: $5e^{5x}$.
3. $(e^{x})' = xe^{x - 1}$. No.
4. The minus in the cosine.
5. The order in the quotient rule.
6. Treating a constant like a variable: $(e^2)' = 0$, $(\ln 5)' = 0$.
7. Changing the inside: $(\sin 3x)' = 3\cos x$. No: $3\cos 3x$. The inside stays what it is.

**Example 9.** A quick test, for any derivative: put a number into your calculator. $f(x) = x\ln x$ at 2: $\frac{f(2.001) - f(2)}{0.001} = 1.6934$, and your formula says $\ln 2 + 1 = 1.6931$. If it agrees, then you've probably done everything right.

## Your turn

**What's the derivative of $e^{x^2}$?** $2xe^{x^2}$.

**What's the derivative of $x\sin x$?** $\sin x + x\cos x$.

**What's the derivative of $\cos 5x$?** $-5\sin 5x$.

**What's the derivative of $\frac{1}{\ln x}$?** $-\frac{1}{x(\ln x)^2}$.

**What's the derivative of $\ln 3$?** 0.

## What to take away

Ask what you would calculate last: that tells you the rule. Simplify before and after, leave the inside alone, and check with a number when you aren't sure.
