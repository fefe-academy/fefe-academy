---
title: "Limits Review: Every Indeterminate Form"
level: 5
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "All seven indeterminate forms in one place, with the fastest way through each. Learn to recognize the form first and to choose the tool second."
---
A good mechanic doesn't start turning screws. They listen to the engine for ten seconds, and then they reach for exactly one tool. With limits, it's the same. The engine noise is what you get when you put the number in. If it's a number, you're done. If it's one of seven strange noises, each of them tells you which drawer to open. This page is the whole toolbox, neatly sorted.

## Listen first

Put the value in. There are three possible outcomes:

- a number: that's the limit, and nothing more needs to be done;
- something like $\frac50$: it's infinite, and only the **sign** on each side is missing;
- one of the seven **indeterminate forms**: now there's work to do.

$$
\frac00 \qquad \frac\infty\infty \qquad \infty - \infty \qquad 0\cdot\infty \qquad 1^\infty \qquad 0^0 \qquad \infty^0
$$

**Example 1.** $\displaystyle\lim_{x\to2}\frac{x^2 + 1}{x - 1} = 5$. No trick, no rule. In tests, this is where people lose points because they start to calculate derivatives out of pure habit.

**Example 2.** $\displaystyle\lim_{x\to3}\frac{x + 1}{(x - 3)^2} = +\infty$, from both sides, since the square is positive. But $\displaystyle\lim_{x\to3}\frac{x + 1}{x - 3}$ is $+\infty$ from the right and $-\infty$ from the left, so there's no limit.

![An open toolbox with seven drawers, labeled with the seven indeterminate forms. Each drawer contains the matching tool.](/figures/toolbox.svg)

## Zero over zero

**Example 3.** Factor: $\displaystyle\lim_{x\to1}\frac{x^3 - 1}{x^2 + x - 2} = \lim_{x\to1}\frac{(x - 1)(x^2 + x + 1)}{(x - 1)(x + 2)} = \frac33 = 1$.

**Example 4.** With a root, the conjugate: $\displaystyle\lim_{x\to4}\frac{\sqrt{2x + 1} - 3}{x - 4} = \lim_{x\to4}\frac{2(x - 4)}{(x - 4)(\sqrt{2x + 1} + 3)} = \frac26 = \frac13$.

**Example 5.** With sines, use that $\sin u \approx u$, $\tan u \approx u$, $\ln(1 + u) \approx u$, $e^u - 1 \approx u$ and $1 - \cos u \approx \frac{u^2}2$ for a small $u$: $\displaystyle\lim_{x\to0}\frac{\sin 5x}{\ln(1 + 2x)} = \frac52$.

These five are called **equivalent infinitesimals**. You may use them in products and quotients, but not inside a sum. $\sin x - x$ isn't "$x - x = 0$": what matters there is exactly the small difference that you've thrown away. $\displaystyle\lim_{x\to0}\frac{x - \sin x}{x^3} = \frac16$, and not 0.

## Infinity over infinity

Divide by the strongest term. The ranking, from weak to strong:

$$
\ln x \;\ll\; \sqrt x \;\ll\; x \;\ll\; x^{10} \;\ll\; 2^x \;\ll\; e^x \;\ll\; x^x
$$

**Example 6.** $\displaystyle\lim_{x\to+\infty}\frac{3e^x + x^5}{e^x - \ln x} = 3$. $\displaystyle\lim_{x\to-\infty}\frac{3e^x + x^5}{e^x - x^5} = -1$. The same kind of fraction, but at minus infinity, $e^x$ is nothing at all. Always look at **which** infinity it is.

**Example 7.** $\displaystyle\lim_{x\to-\infty}\frac{\sqrt{9x^2 + x}}{2x - 1} = -\frac32$, since $\sqrt{x^2} = -x$ there.

## Infinity minus infinity, and zero times infinity

Both have to become a fraction.

**Example 8.** $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2 + 4x} - \sqrt{x^2 - 2x}\right) = \lim\frac{6x}{\sqrt{x^2 + 4x} + \sqrt{x^2 - 2x}} = 3$.

**Example 9.** $\displaystyle\lim_{x\to0}\left(\frac1{\sin x} - \frac1x\right) = \lim_{x\to0}\frac{x - \sin x}{x\sin x} = 0$: on top there's something like $\frac{x^3}6$, below there's $x^2$.

**Example 10.** $\displaystyle\lim_{x\to+\infty}x\sin\frac3x$: that's $\infty\cdot0$. Write $\frac{\sin(3/x)}{1/x} \to 3$.

## The three with an exponent

**One to infinity.** $\lim f^g = e^{\lim g(f - 1)}$.

**Example 11.** $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2} = e^{\lim\frac{\cos x - 1}{x^2}} = e^{-1/2} = 0.607$.

**Zero to zero, and infinity to zero.** Call it $L$ and take the logarithm.

**Example 12.** $L = \displaystyle\lim_{x\to0^+}x^{\sin x}$. $\ln L = \lim\sin x\cdot\ln x = \lim x\ln x = 0$, so $L = 1$.

**Example 13.** $L = \displaystyle\lim_{x\to+\infty}(x^2 + 1)^{1/x}$. $\ln L = \lim\frac{\ln(x^2 + 1)}{x} = 0$, so $L = 1$.

| Form | Tool |
| --- | --- |
| $\frac00$ | factor, conjugate, small-angle replacements, L'Hôpital |
| $\frac\infty\infty$ | strongest term, L'Hôpital |
| $\infty - \infty$ | one fraction, or the conjugate |
| $0\cdot\infty$ | move one factor into a denominator |
| $1^\infty$ | $e^{\lim g(f-1)}$ |
| $0^0$, $\infty^0$ | take the logarithm first |

## The ones that aren't indeterminate

$0^\infty = 0$, $\frac0\infty = 0$, $\infty + \infty = \infty$, $\infty\cdot\infty = \infty$, $2^\infty = \infty$, $\left(\frac12\right)^\infty = 0$. Nothing's fighting here, everything's pulling in the same direction.

**Example 14.** $\displaystyle\lim_{x\to+\infty}\left(\frac{x + 1}{2x}\right)^x = \left(\frac12\right)^\infty = 0$. If you see a fraction to the power of $x$ and immediately write an $e$, you've listened to the wrong noise.

## Your turn

**What's the first thing you do with any limit?** Put the value in and look which form you get.

**Is $\frac{7}{0}$ an indeterminate form?** No. It's infinite, and you only have to find the sign on each side.

**Why can't you replace $\sin x$ by $x$ in $x - \sin x$?** Because in a difference the main parts cancel, and the small part you've ignored is all that's left.

**What's $\lim_{x \to +\infty} \left(1 - \frac{2}{x}\right)^{3x}$?** $e^{-6}$, because $3x \cdot \left(-\frac{2}{x}\right) = -6$.

**Which grows faster, $x^{100}$ or $1.01^x$?** $1.01^x$. Every exponential with a base above 1 beats every power in the end.

## What to take away

Put the number in and name the form. Each of the seven has its own tool, and everything else is either a number or plain infinity.
