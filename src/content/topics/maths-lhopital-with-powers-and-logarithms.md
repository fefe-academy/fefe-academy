---
title: "L'Hôpital with Powers and Logarithms"
level: 5
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The rule only works on quotients, but products, differences and powers can be turned into one. Learn how, and which of the two factors should go downstairs."
---
What's $0.001^{0.001}$? On one side, the base is almost zero, and zero to anything is zero. On the other side, the exponent's almost zero, and anything to the zero is one. They're pulling at the same rope. Try the calculator: 0.993. So one wins. But why? The rule of L'Hôpital can answer that, once you've talked the expression into becoming a fraction.

## The rule once more

If $\frac fg$ has the form $\frac00$ or $\frac\infty\infty$, then

$$
\lim\frac{f(x)}{g(x)} = \lim\frac{f'(x)}{g'(x)}
$$

as long as the limit on the right exists. You take the derivative of the top and of the bottom **separately**. It's not the quotient rule.

**Example 1.** $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{\sqrt x} = \lim\frac{1/x}{1/(2\sqrt x)} = \lim\frac2{\sqrt x} = 0$. The logarithm loses, even against a root.

**Example 2.** $\displaystyle\lim_{x\to+\infty}\frac{x^3}{e^x} = \lim\frac{3x^2}{e^x} = \lim\frac{6x}{e^x} = \lim\frac6{e^x} = 0$. Three times in a row. For $x^{100}$, you'd do it a hundred times, and the result would be the same.

Check the form **before every step**. After one derivative, it may already be a normal limit, and then the rule gives nonsense.

**Example 3.** $\displaystyle\lim_{x\to0}\frac{x^2 + 1}{x + 2} = \frac12$. With derivatives, you'd get $\lim\frac{2x}1 = 0$. Wrong, because it was never an indeterminate form.

## Zero times infinity: who goes downstairs?

$f\cdot g = \dfrac f{1/g} = \dfrac g{1/f}$. Both are allowed. But usually only one of them helps.

**Example 4.** $\displaystyle\lim_{x\to0^+}x\ln x = \lim\frac{\ln x}{1/x} = \lim\frac{1/x}{-1/x^2} = \lim(-x) = 0$.

And the other way? $\frac x{1/\ln x}$: the derivative of the bottom is $-\frac1{x\ln^2x}$, and you get $-x\ln^2x$. It's worse than before! So here's a rule of thumb: **leave the logarithm upstairs**, because its derivative is simple.

**Example 5.** $\displaystyle\lim_{x\to0^+}x^2\ln x = 0$, and $\displaystyle\lim_{x\to0^+}\sqrt x\ln x = 0$. Any positive power of $x$, however small, beats the logarithm at zero.

**Example 6.** $\displaystyle\lim_{x\to+\infty}x\left(e^{2/x} - 1\right) = \lim\frac{e^{2/x} - 1}{1/x}$. Set $t = \frac1x$: $\displaystyle\lim_{t\to0}\frac{e^{2t} - 1}t = 2$.

![A tug of war between x going to zero and the logarithm going to minus infinity. The rope slowly moves toward the side of x.](/figures/tugofwar.svg)

## Differences

Put them over one denominator first.

**Example 7.** $\displaystyle\lim_{x\to1}\left(\frac1{\ln x} - \frac1{x - 1}\right) = \lim\frac{x - 1 - \ln x}{(x - 1)\ln x}$. Derivatives: $\displaystyle\frac{1 - \frac1x}{\ln x + \frac{x - 1}x} = \frac{x - 1}{x\ln x + x - 1}$. Still $\frac00$. Again: $\displaystyle\frac1{\ln x + 2} \to \frac12$.

I simplified in between, by multiplying with $x$. Do that at every step. If you don't, the fractions pile up until you can't see anything anymore.

**Example 8.** With logarithms, don't use the rule at all: $\displaystyle\lim_{x\to+\infty}\left(\ln(3x + 1) - \ln x\right) = \lim\ln\frac{3x + 1}x = \ln3$.

**Example 9.** $\displaystyle\lim_{x\to+\infty}(x - \ln x) = \lim x\left(1 - \frac{\ln x}x\right) = +\infty$. Take out the stronger one, and the matter is settled.

## Powers

For $0^0$, $\infty^0$ and $1^\infty$: set $L = \lim f^g$, so $\ln L = \lim g\ln f$. That's always of the kind $0\cdot\infty$. And **at the end, go back**: $L = e^{\dots}$.

**Example 10.** $L = \displaystyle\lim_{x\to0^+}x^x$: $\ln L = \lim x\ln x = 0$, so $L = e^0 = 1$. There's the answer to the riddle at the beginning.

**Example 11.** $L = \displaystyle\lim_{x\to+\infty}x^{1/x}$: $\ln L = \lim\frac{\ln x}x = 0$, $L = 1$.

**Example 12.** $L = \displaystyle\lim_{x\to0}(e^x + x)^{1/x}$ is $1^\infty$: $\ln L = \displaystyle\lim\frac{\ln(e^x + x)}x = \lim\frac{e^x + 1}{e^x + x} = 2$, so $L = e^2$.

**Example 13.** $L = \displaystyle\lim_{x\to0^+}(\tan x)^{\sin x}$: $\ln L = \lim\sin x\ln(\tan x)$. Since $\sin x \approx x$ and $\tan x \approx x$, that's $\lim x\ln x = 0$: $L = 1$.

Forgetting to go back is the most common mistake in this lesson. If your result for a power is 0, look twice. It's probably $\ln L$, and the limit is 1.

## When the rule fails

**Example 14.** $\displaystyle\lim_{x\to+\infty}\frac{x + \sin x}x$. Derivatives: $\frac{1 + \cos x}1$, which has no limit. Does that mean that the original has none? No! $1 + \frac{\sin x}x \to 1$. The rule only says something if the new limit **exists**.

**Example 15.** $\displaystyle\lim_{x\to+\infty}\frac{\sqrt{x^2 + 1}}x$: you get $\frac x{\sqrt{x^2 + 1}}$, then $\frac{\sqrt{x^2 + 1}}x$ again. You'd go in circles forever. Divide by $x$, and it's 1.

**Example 16.** A parameter: for which $a$ is $\displaystyle\lim_{x\to0}\frac{e^{ax} - 1 - 3x}{x^2}$ finite? The first step gives $\frac{ae^{ax} - 3}{2x}$. The top must be zero at $x = 0$: $a = 3$. Then $\frac{9e^{3x}}2 \to \frac92$. If it weren't zero, it would be a number over zero.

## Your turn

**In $x \ln x$, what do you move into the denominator?** The $x$, as $\frac{1}{x}$. The logarithm stays on top, because its derivative is simple.

**You find $\ln L = 0$. What's the limit?** $L = e^0 = 1$.

**What do you check before every single use of the rule?** That it's really $\frac{0}{0}$ or $\frac{\infty}{\infty}$ again.

**The limit of $\frac{f'}{g'}$ doesn't exist. What about $\frac{f}{g}$?** You can't say anything. You need another method.

**What does $\lim_{x \to 0^+} x^{0.001} \ln x$ equal?** 0. Any positive power of $x$ beats the logarithm.

## What to take away

Turn products and differences into one fraction, keep the logarithm on top, and for powers take the logarithm first. Check the form each time, and go back from ln L to L.
