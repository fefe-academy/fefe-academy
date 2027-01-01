---
title: "Substitution: Roots and Exponentials"
level: 5
subject: maths
unit: "F"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Replace the annoying part by a new letter, and change dx as well. Learn which substitution helps with roots and exponentials, and how to come back."
---
There's a movie in which the hero can't get into the party, so he changes his clothes, goes in, does what he has to do, and leaves in his own coat again. That's substitution. The integral can't get past the doorman in the form it has. You dress it up as something else, calculate there in peace, and change back at the end. Two things can go wrong: you forget a piece of clothing on the way in, or you go home in the costume.

## Three steps

1. **Choose** $t$ = the annoying part.
2. **Replace everything**: each $x$ and also $dx$. From $x = g(t)$ you get $dx = g'(t)\,dt$.
3. Integrate in $t$, and **go back** to $x$.

After step 2, there may not be a single $x$ left. If there is one, you aren't finished with dressing up.

**Example 1.** $\displaystyle\int x\sqrt{x + 1}\,dx$. The root's annoying: $t = \sqrt{x + 1}$, so $x = t^2 - 1$ and $dx = 2t\,dt$.

$$
\int(t^2 - 1)\,t\cdot2t\,dt = \int(2t^4 - 2t^2)\,dt = \frac25t^5 - \frac23t^3 + C = \frac25(x + 1)^{5/2} - \frac23(x + 1)^{3/2} + C
$$

Call **the whole root** $t$ and not only what's under it. Then the root's gone immediately.

![Three stations: an integral with a root in front of a closed door, the same one in a costume with t behind the door, and the result in its own clothes again.](/figures/costume.svg)

## Roots

**Example 2.** $\displaystyle\int\frac{dx}{1 + \sqrt x}$: $t = \sqrt x$, $x = t^2$, $dx = 2t\,dt$: $\displaystyle\int\frac{2t}{1 + t}\,dt = \int\left(2 - \frac2{1 + t}\right)dt = 2\sqrt x - 2\ln(1 + \sqrt x) + C$.

**Example 3.** Two different roots: $\displaystyle\int\frac{dx}{\sqrt x + \sqrt[3]x}$. Take the root that gets rid of **both**: $x = t^6$, $dx = 6t^5\,dt$. $\displaystyle\int\frac{6t^5}{t^3 + t^2}\,dt = 6\int\frac{t^3}{t + 1}\,dt = 6\int\left(t^2 - t + 1 - \frac1{t + 1}\right)dt = 2t^3 - 3t^2 + 6t - 6\ln(t + 1) + C$, with $t = \sqrt[6]x$. The 6 is the least common multiple of 2 and 3.

**Example 4.** $\displaystyle\int\frac{x}{\sqrt{2x + 3}}\,dx$: $t = \sqrt{2x + 3}$, $x = \frac{t^2 - 3}2$, $dx = t\,dt$: $\displaystyle\int\frac{t^2 - 3}2\,dt = \frac{t^3}6 - \frac{3t}2 + C = \frac{(x - 3)\sqrt{2x + 3}}3 + C$.

## Exponentials

With $t = e^x$: $x = \ln t$, $dx = \dfrac{dt}t$. Every expression with $e^x$ becomes a **rational** function.

**Example 5.** $\displaystyle\int\frac{e^{2x}}{e^x + 1}\,dx = \int\frac{t^2}{t + 1}\cdot\frac{dt}t = \int\frac t{t + 1}\,dt = t - \ln(t + 1) + C = e^x - \ln(e^x + 1) + C$.

**Example 6.** $\displaystyle\int\frac{dx}{e^x + e^{-x}} = \int\frac1{t + \frac1t}\cdot\frac{dt}t = \int\frac{dt}{t^2 + 1} = \arctan e^x + C$.

**Example 7.** $\displaystyle\int\sqrt{e^x - 1}\,dx$: take the whole root: $t^2 = e^x - 1$, $2t\,dt = e^x\,dx = (t^2 + 1)\,dx$: $\displaystyle\int\frac{2t^2}{t^2 + 1}\,dt = 2t - 2\arctan t + C$.

The most common mistake is writing $dx = dt$. In Example 6, you'd get $\int\frac t{t^2 + 1}\,dt$, a logarithm, and it'd be wrong from start to finish. The $dx$ has to change its clothes, too.

## When x becomes the function

For $\sqrt{a^2 - x^2}$, no root substitution helps. There you put in $x = a\sin t$, because $a^2 - a^2\sin^2t = a^2\cos^2t$, and the root disappears thanks to Pythagoras.

**Example 8.** $\displaystyle\int\sqrt{4 - x^2}\,dx$: $x = 2\sin t$, $dx = 2\cos t\,dt$: $\displaystyle\int4\cos^2t\,dt = \int(2 + 2\cos2t)\,dt = 2t + \sin2t + C = 2\arcsin\frac x2 + \frac{x\sqrt{4 - x^2}}2 + C$.

Here, going back takes a right triangle: $\sin t = \frac x2$, so $\cos t = \frac{\sqrt{4 - x^2}}2$, and $\sin2t = 2\sin t\cos t$.

![A right triangle with hypotenuse 2, one leg x and the other leg the square root of four minus x squared. The angle t is marked opposite to x.](/figures/backtriangle.svg)

## With limits, you don't have to come back

If the integral has limits, change **them** too, and stay in $t$.

**Example 9.** $\displaystyle\int_0^3x\sqrt{x + 1}\,dx$: $x = 0 \to t = 1$; $x = 3 \to t = 2$: $\displaystyle\left[\frac25t^5 - \frac23t^3\right]_1^2 = \frac{62}5 - \frac{14}3 = \frac{116}{15} = 7.73$.

**Example 10.** $\displaystyle\int_0^2\sqrt{4 - x^2}\,dx$: $t$ from 0 to $\frac\pi2$: $\left[2t + \sin2t\right]_0^{\pi/2} = \pi$. Of course! It's a quarter of a circle with radius 2. If you'd seen the picture, you could have saved the whole calculation.

| You see | Put |
| --- | --- |
| $\sqrt{ax + b}$ | $t = \sqrt{ax + b}$ |
| $\sqrt x$ and $\sqrt[3]x$ | $x = t^6$ |
| $e^x$ in several places | $t = e^x$, $dx = \frac{dt}t$ |
| $\ln x$ and $\frac1x$ | $t = \ln x$ |
| $\sqrt{a^2 - x^2}$ | $x = a\sin t$ |
| something and its derivative | $t$ = the something |

**Example 11.** $\displaystyle\int x^3\sqrt{x^2 + 1}\,dx$: $t = \sqrt{x^2 + 1}$, $t\,dt = x\,dx$, $x^2 = t^2 - 1$: $\displaystyle\int(t^2 - 1)t\cdot t\,dt = \frac{t^5}5 - \frac{t^3}3 + C$. You take one $x$ away for the $dx$, and the other two become $t^2 - 1$.

## Your turn

**You set $t = e^x$. What's $dx$?** $dx = \frac{dt}{t}$.

**Which substitution helps when there are $\sqrt{x}$ and $\sqrt[4]{x}$?** $x = t^4$, since 4 is the least common multiple of 2 and 4.

**After the substitution there's still an $x$. What does that mean?** You aren't finished. Everything has to be written with $t$.

**What's the advantage when the integral has limits?** You can change the limits too, and you don't have to go back to $x$.

**What do you put in for $\sqrt{25 - x^2}$?** $x = 5 \sin t$.

## What to take away

Call the annoying part t, replace every x and also dx, and integrate. Go back at the end, or change the limits along the way.
