---
title: "Limits with Roots and the Number e"
level: 4
subject: maths
unit: "H"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two tools for the two hardest forms of limits: the conjugate for roots, and the pattern of e for powers. With both, step by step."
---
Two runners are off toward infinity. One's at $\sqrt{x^2 + 6x}$, and the other at $x$. Both of them get infinitely far. But how far apart are they on the way? If you look from a distance, they seem to run side by side. At the start, though, the first one pulled ahead a bit. Does the gap get larger and larger, does it close, or does it settle down somewhere? It settles down, at exactly 3. Roots keep secrets like that.

## The conjugate

$$
(\sqrt A - B)(\sqrt A + B) = A - B^2
$$

Multiply above and below by the same thing with the other sign. The root disappears from where it's bothering you.

**Example 1.** $\lim_{x \to \infty}\left(\sqrt{x^2 + 6x} - x\right) = \frac{6x}{\sqrt{x^2 + 6x} + x} = \frac{6}{\sqrt{1 + \frac 6x} + 1} \to 3$.

![The curve of the square root of x squared plus 6x and the line y equals x. The vertical gap between them gets close to 3.](/figures/rootgap.svg)

**Example 2.** $\lim_{x \to \infty}\left(\sqrt{x^2 + 1} - \sqrt{x^2 - 4x}\right) = \frac{1 + 4x}{\sqrt{x^2 + 1} + \sqrt{x^2 - 4x}} \to \frac 42 = 2$.

**Example 3.** You don't always need it. $\sqrt{4x^2 + x} - x$: the root's about $2x$, so $2x - x = x \to \infty$. Only when both are **equally strong** do you have to take out the conjugate.

**Example 4.** With $x \to -\infty$, be careful: $\sqrt{x^2} = |x| = -x$. $\lim_{x \to -\infty}\frac{\sqrt{4x^2 + 1}}{x - 3}$: $\frac{-2x}{x} \to -2$. If you don't trust yourself, replace $x$ by $-t$ and let $t$ go to $+\infty$.

**Example 5.** At a number: $\lim_{x \to 3}\frac{\sqrt{x + 1} - 2}{x - 3} = \frac{x - 3}{(x - 3)(\sqrt{x + 1} + 2)} \to \frac 14$.

**Example 6.** Roots above and below: $\lim_{x \to 1}\frac{\sqrt x - 1}{\sqrt{x + 3} - 2}$: both conjugates: $\frac{(x - 1)(\sqrt{x + 3} + 2)}{(x - 1)(\sqrt x + 1)} \to \frac 42 = 2$.

**Example 7.** A cube root: with $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$. $\lim_{x \to 8}\frac{\sqrt[3] x - 2}{x - 8}$: substitute $x = t^3$: $\frac{t - 2}{t^3 - 8} = \frac{1}{t^2 + 2t + 4} \to \frac{1}{12}$.

## The pattern of e

$$
\lim_{x \to \infty}\left(1 + \frac 1x\right)^x = e \qquad \lim_{t \to 0}(1 + t)^{1/t} = e
$$

It's always: one plus something tiny, to the power of **one over that same something**.

**The shortcut.** If $f(x) \to 1$ and $g(x) \to \infty$:

$$
\lim f^g = e^{\lim (f - 1) \cdot g}
$$

**Why?** Write $f = 1 + t$ with $t = f - 1$: $f^g = \left[(1 + t)^{1/t}\right]^{t \cdot g}$. The bracket goes to $e$, and the exponent outside is $(f - 1)g$.

**Example 8.** $\lim_{x \to \infty}\left(\frac{2x + 1}{2x - 3}\right)^{x}$: $f - 1 = \frac{4}{2x - 3}$; times $x$: $\frac{4x}{2x - 3} \to 2$: $e^2$.

**Example 9.** $\lim_{x \to 0}(1 + 3x)^{2/x}$: $3x \cdot \frac 2x = 6$: $e^6$.

**Example 10.** $\lim_{x \to 2}(x - 1)^{\frac{1}{x - 2}}$: $f - 1 = x - 2$: $e^1 = e$.

**Check the form first.**

| Limit, $x \to \infty$ | Form | Result |
| --- | --- | --- |
| $\left(\frac{x + 1}{x + 2}\right)^x$ | $1^\infty$ | $e^{-1}$ |
| $\left(\frac{x + 1}{2x}\right)^x$ | $\left(\frac 12\right)^\infty$ | 0 |
| $\left(\frac{3x}{x + 1}\right)^x$ | $3^\infty$ | $\infty$ |
| $\left(\frac{x + 1}{x + 2}\right)^{1/x}$ | $1^0$ | 1 |

Somebody who uses the shortcut in the second row gets nonsense. It's only for $1^\infty$.

**Example 11.** A parameter: for which $a$ is $\lim_{x \to \infty}\left(\frac{x + a}{x - a}\right)^x = e^5$? $\frac{2a}{x - a} \cdot x \to 2a = 5$: $a = 2.5$.

## Where you'll need this

These two tools aren't a game. The derivative of $\sqrt x$ is the limit $\frac{\sqrt{x + h} - \sqrt x}{h}$, and that's a conjugate. The derivative of $\ln x$ is $\lim\frac{\ln(x + h) - \ln x}{h} = \lim\ln\left(1 + \frac hx\right)^{1/h} = \ln e^{1/x} = \frac 1x$, and that's the pattern of $e$. So on the next pages, both will come back, and you'll be glad that you know them already.

**Example 12.** $\lim_{h \to 0}\frac{\sqrt{4 + h} - 2}{h} = \frac{1}{\sqrt{4 + h} + 2} \to \frac 14$. That's the slope of the root at $x = 4$. And $\lim_{h \to 0}(1 + 5h)^{1/h} = e^5$.

**Example 13.** A bank pays the yearly rate $r$ in $n$ parts: $\left(1 + \frac rn\right)^{nt}$. Form $1^\infty$; $\frac rn \cdot nt = rt$; so $e^{rt}$. The formula for continuous interest is nothing but the shortcut from this page, used once.

## Your turn

**What's the conjugate of $\sqrt{x + 5} - 3$?** $\sqrt{x + 5} + 3$.

**What's $\lim_{x \to \infty}\left(\sqrt{x^2 + 2x} - x\right)$?** 1.

**What's $\sqrt{x^2}$ for $x \to -\infty$?** $-x$.

**For which form can you use $e^{\lim(f - 1)g}$?** Only for $1^\infty$.

**What's $\lim_{x \to \infty}\left(1 + \frac 5x\right)^{2x}$?** $e^{10}$.

## What to take away

Two roots that are equally strong: multiply by the conjugate. One plus something tiny to a huge power: e to the limit of the tiny part times the power. And always check the form before you take out the tool.
