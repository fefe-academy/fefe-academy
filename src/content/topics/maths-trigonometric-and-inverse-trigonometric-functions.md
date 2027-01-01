---
title: "Trigonometric and Inverse Trigonometric Functions"
level: 4
subject: maths
unit: "G"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The waves of sine and cosine, the tears of the tangent, and the functions that find the angle again. Learn what your calculator hides from you."
---
Ask your calculator for the angle whose sine is 0.5. "30," it says, without hesitating. But 150 would be right, too. And 390. And 3,630. There are infinitely many, and it only tells you one, with the calmest face in the world. It isn't lying. It's made a decision, long ago, and never told you about it. On this page, you'll find out what it decided, and why it had to.

## The waves

![The graphs of the sine and the cosine between minus π and 2π as two identical waves, shifted by a quarter of a period.](/figures/threewaves.svg)

| | $\sin x$ | $\cos x$ | $\tan x$ |
| --- | --- | --- | --- |
| domain | $\mathbb R$ | $\mathbb R$ | $x \ne \frac\pi 2 + k\pi$ |
| range | $[-1, 1]$ | $[-1, 1]$ | $\mathbb R$ |
| period | $2\pi$ | $2\pi$ | $\pi$ |
| symmetry | odd | even | odd |
| zeros | $k\pi$ | $\frac\pi 2 + k\pi$ | $k\pi$ |

The cosine's the sine, a quarter period earlier: $\cos x = \sin\left(x + \frac\pi 2\right)$.

**Example 1.** $y = A\sin(\omega x + \varphi) + D$: amplitude $|A|$, period $\frac{2\pi}{\omega}$, middle $D$. $y = 4\sin\left(\frac{\pi}{6}x\right) + 10$: between 6 and 14, with the period 12. That could be the hours of daylight over a year.

**Example 2.** From the picture to the formula: highest point $(2, 7)$, next lowest $(5, 1)$. Middle 4, amplitude 3, half a period is 3, so $T = 6$, $\omega = \frac\pi 3$. Starting at a peak, take the cosine: $y = 4 + 3\cos\left(\frac\pi 3(x - 2)\right)$.

**Example 3.** The tangent isn't a wave. It climbs from $-\infty$ to $+\infty$, tears, and begins again. Its asymptotes are where the cosine's zero. At the origin, its slope's 1, like the sine.

**Example 4.** A wave that swells: $y = x\sin x$ runs between the lines $y = x$ and $y = -x$. And $y = e^{-0.2x}\cos x$ dies away between two exponentials. That's what a guitar string does.

## The way back

The sine reaches each value infinitely often, so it has **no** inverse. But if you cut out one piece in which it only rises, then it does:

| Function | Piece that's used | So the result's in |
| --- | --- | --- |
| $\arcsin x$ | $\left[-\frac\pi 2, \frac\pi 2\right]$ | $\left[-\frac\pi 2, \frac\pi 2\right]$ |
| $\arccos x$ | $[0, \pi]$ | $[0, \pi]$ |
| $\arctan x$ | $\left(-\frac\pi 2, \frac\pi 2\right)$ | $\left(-\frac\pi 2, \frac\pi 2\right)$ |

![Three graphs: the arcsine and the arccosine between minus 1 and 1, and the arctangent with its two horizontal asymptotes at plus and minus π over 2.](/figures/arcthree.svg)

**Example 5.** $\arcsin\frac 12 = \frac\pi 6$. $\arccos\left(-\frac 12\right) = \frac{2\pi}{3}$. $\arctan(-1) = -\frac\pi 4$. $\arcsin 2$: doesn't exist.

**Example 6.** $\sin(\arcsin 0.7) = 0.7$. Always. But $\arcsin(\sin 5)$ isn't 5. It's $5 - 2\pi = -1.28$, because the answer has to be in the piece. And $\arccos(\cos(-1)) = 1$.

**Example 7.** $\arctan x$ has two horizontal asymptotes, $\pm\frac\pi 2$. It takes any number, however large, and presses it between $-90°$ and $90°$.

On your calculator, it says $\sin^{-1}$. That's the arcsine, and **not** $\frac{1}{\sin x}$.

## Draw a triangle

**Example 8.** $\cos\left(\arcsin\frac 35\right)$: let $\alpha = \arcsin\frac 35$: a right triangle with 3 opposite and 5 as its hypotenuse. The third side is 4: $\frac 45$. No calculator.

**Example 9.** In general: $\cos(\arcsin x) = \sqrt{1 - x^2}$, and $\tan(\arccos x) = \frac{\sqrt{1 - x^2}}{x}$. Later, in integrals, you'll use this triangle again and again.

**Example 10.** $\arcsin x + \arccos x = \frac\pi 2$, for every $x$ in $[-1, 1]$: if the sine of an angle's $x$, then the cosine of the other acute angle is also $x$.

**Example 11.** $\arctan\frac 12 + \arctan\frac 13 = \frac\pi 4$: $\tan(\alpha + \beta) = \frac{\frac 12 + \frac 13}{1 - \frac 16} = 1$. With formulas like this one, people have calculated $\pi$ to hundreds of digits.

## All the solutions

**Example 12.** $\sin x = 0.4$: $x_1 = \arcsin 0.4 = 0.4115$, $x_2 = \pi - 0.4115 = 2.730$, and then all of them plus $2\pi k$. $\cos x = 0.4$: $\pm 1.159 + 2\pi k$. $\tan x = 0.4$: $0.3805 + \pi k$. The calculator gives you one, and you have to find its partner and add the turns.

**Example 13.** A Ferris wheel: $h(t) = 32 - 30\cos\left(\frac{\pi}{5}t\right)$ (m, minutes). When are you above 50 m? $\cos\left(\frac\pi 5t\right) = -0.6$: $\frac\pi 5t = 2.214$ or $2\pi - 2.214 = 4.069$: $t = 3.52$ and $6.48$: about 3 minutes up there.

## Your turn

**What's the period of $\tan x$?** $\pi$.

**Between which values is $\arccos x$?** Between 0 and $\pi$.

**What's $\arcsin(\sin\pi)$?** 0, since $\sin\pi = 0$.

**What's the amplitude and the period of $y = 5\cos(4x)$?** 5 and $\frac\pi 2$.

**What does $\arctan x$ approach for $x \to \infty$?** $\frac\pi 2$.

## What to take away

Sine and cosine are the same wave, a quarter period apart. Their inverses only give one angle each, from a fixed piece. Find the partner and the full turns yourself, and for mixed expressions, draw a right triangle.
