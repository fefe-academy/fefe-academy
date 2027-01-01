---
title: "The Chain Rule"
level: 4
subject: maths
unit: "I"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Functions inside functions are differentiated from the outside in, like peeling an onion. One rule covers powers, roots, exponentials, logarithms and sines."
---
A gear with 20 teeth turns three times as fast as the big wheel that moves it, and it moves another one twice as fast as itself. How does the last one compare with the first? Six times as fast. When changes are linked, their rates are **multiplied**. The chain rule says the same about functions, and it is probably the rule you will use most in your life.

## How do you recognize a composite function?

Ask what you would calculate last. In $\sin(x^2)$, you first square and then take the sine, so the sine is the **outer** function and $x^2$ the **inner** one. In $\sin^2 x = (\sin x)^2$ it is the other way around: the square is outside.

If the inner function is just $x$, the table is enough. If it is anything else, you need the chain rule:

$$
\left[f(g(x))\right]' = f'(g(x)) \times g'(x)
$$

In words: differentiate the outer function leaving the inside **untouched**, and multiply by the derivative of the inside.

## How does it work in each case?

Let $u$ stand for the inside.

| $f(x)$ | $f'(x)$ | Example | Result |
| --- | --- | --- | --- |
| $u^n$ | $nu^{n-1}u'$ | $(x^2 + 1)^5$ | $10x(x^2 + 1)^4$ |
| $\sqrt{u}$ | $\dfrac{u'}{2\sqrt{u}}$ | $\sqrt{3x - 1}$ | $\dfrac{3}{2\sqrt{3x - 1}}$ |
| $e^u$ | $u'e^u$ | $e^{-x^2}$ | $-2xe^{-x^2}$ |
| $\ln u$ | $\dfrac{u'}{u}$ | $\ln(x^2 + 4)$ | $\dfrac{2x}{x^2 + 4}$ |
| $\sin u$ | $u'\cos u$ | $\sin(5x)$ | $5\cos(5x)$ |
| $\cos u$ | $-u'\sin u$ | $\cos(x^3)$ | $-3x^2\sin(x^3)$ |

The most common mistakes are to forget $u'$, or to change the inside. In the first row, $5(2x)^4$ would be wrong. The parentheses stay as they were.

### What if there are three layers?

Peel them one at a time. For $f(x) = \sin^3(2x + 1)$, the layers are the cube, the sine and the line:

$$
f'(x) = 3\sin^2(2x + 1) \times \cos(2x + 1) \times 2 = 6\sin^2(2x + 1)\cos(2x + 1)
$$

For $e^{\sqrt{x^2 + 1}}$: $e^{\sqrt{x^2 + 1}} \times \dfrac{1}{2\sqrt{x^2 + 1}} \times 2x = \dfrac{x\,e^{\sqrt{x^2 + 1}}}{\sqrt{x^2 + 1}}$.

## How do you mix it with the other rules?

First decide what the whole expression is. Is it a product, a quotient, or one function around another?

$f(x) = x^2 e^{-3x}$ is a product, and the second factor needs the chain rule:

$$
f'(x) = 2xe^{-3x} + x^2(-3)e^{-3x} = xe^{-3x}(2 - 3x)
$$

$g(x) = \left(\dfrac{x - 1}{x + 1}\right)^3$ is a power with a quotient inside:

$$
g'(x) = 3\left(\frac{x - 1}{x + 1}\right)^2 \times \frac{(x + 1) - (x - 1)}{(x + 1)^2} = \frac{6(x - 1)^2}{(x + 1)^4}
$$

### Can logarithms save work?

Yes, a lot. Use their laws **before** you differentiate:

$$
\ln\sqrt{\frac{x^2 + 1}{x - 3}} = \frac{1}{2}\left[\ln(x^2 + 1) - \ln(x - 3)\right] \quad \Rightarrow \quad \frac{1}{2}\left(\frac{2x}{x^2 + 1} - \frac{1}{x - 3}\right)
$$

They also solve functions with $x$ in both the base and the exponent. For $y = x^x$, take logarithms: $\ln y = x\ln x$. Differentiate both sides: $\dfrac{y'}{y} = \ln x + 1$. So $y' = x^x(\ln x + 1)$. Neither the rule for powers nor the one for exponentials could do it.

## How does the chain rule link real quantities?

If $y$ depends on $x$ and $x$ depends on time, then

$$
\frac{dy}{dt} = \frac{dy}{dx} \times \frac{dx}{dt}
$$

The units cancel as if they were fractions.

A balloon is a sphere, and its radius grows by 0.5 cm each second. How fast does its volume grow when the radius is 10 cm? $V = \frac{4}{3}\pi r^3$, so $\frac{dV}{dr} = 4\pi r^2$:

$$
\frac{dV}{dt} = 4\pi r^2 \times \frac{dr}{dt} = 4\pi \times 100 \times 0.5 = 628 \text{ cm}^3/\text{s}
$$

When the radius is 20 cm, the same half centimeter needs four times as much air.

## Your turn

**What is the outer function in $\cos^4 x$?** The fourth power, because it is the last thing you would calculate. The inner function is the cosine.

**What is the derivative of $e^{7x}$?** The exponential stays the same and you multiply by the derivative of the exponent: $7e^{7x}$.

**What is missing in $\left[(3x + 2)^4\right]' = 4(3x + 2)^3$?** The derivative of the inside, 3. The correct result is $12(3x + 2)^3$.

**What is the derivative of $\ln(\cos x)$?** The derivative of the inside over the inside: $\frac{-\sin x}{\cos x} = -\tan x$.

**Why are the rates multiplied in a chain?** If $y$ changes three times as fast as $u$, and $u$ changes twice as fast as $x$, then each unit of $x$ moves $y$ by six.

## What to take away

Differentiate the outer function without touching the inside, and multiply by the derivative of the inside. With several layers, peel them one by one. Decide first whether the whole is a product, a quotient or a composition. Apply the laws of logarithms before you differentiate. When one quantity depends on another that changes with time, multiply their rates.
