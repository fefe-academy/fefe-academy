---
title: "The Derivative from the Definition"
level: 4
subject: maths
unit: "I"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The slope of a curve at one single point: how can you calculate that, if a slope needs two points? With a limit, and here it is, step by step."
---
Look at the speedometer of a car: 83 km/h, right now. But speed is distance divided by time, and right now, in this very moment, no time passes, and the car doesn't get any farther. Zero divided by zero. So what's this needle showing? For two thousand years, clever people got lost in this question. The answer's three lines long, and you already know everything you need for it.

## From two points to one

Take the point $(a, f(a))$ and a second one a bit farther, $(a + h, f(a + h))$. The line through both, the **secant**, has the slope

$$
\frac{f(a + h) - f(a)}{h}
$$

That's the **average** rate of change. Now let $h$ shrink. The second point slides toward the first, and the secant turns until it only touches: the **tangent**.

![A curve with a fixed point. Three secants through it and through points that come closer and closer turn into the tangent.](/figures/secslide.svg)

$$
f'(a) = \lim_{h \to 0}\frac{f(a + h) - f(a)}{h}
$$

**Example 1.** $f(x) = x^2$ at $a = 3$:

| $h$ | 1 | 0.1 | 0.01 | 0.001 |
| --- | --- | --- | --- | --- |
| slope | 7 | 6.1 | 6.01 | 6.001 |

And exactly: $\frac{(3 + h)^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h \to 6$. First simplify, and only then let $h$ go to 0. If you put in $h = 0$ right away, there's $\frac 00$.

## For all x at once

If you leave $x$ in, you get a new function, the **derivative** $f'$, which knows the slope at every place.

**Example 2.** $f(x) = x^2$: $\frac{(x + h)^2 - x^2}{h} = 2x + h \to 2x$. So at 3 it's 6, at 0 it's 0, and at $-5$ it's $-10$.

**Example 3.** $f(x) = x^3$: $\frac{3x^2h + 3xh^2 + h^3}{h} = 3x^2 + 3xh + h^2 \to 3x^2$.

**Example 4.** $f(x) = \frac 1x$: $\frac{\frac{1}{x + h} - \frac 1x}{h} = \frac{x - (x + h)}{h \cdot x(x + h)} = \frac{-1}{x(x + h)} \to -\frac{1}{x^2}$.

**Example 5.** $f(x) = \sqrt x$: conjugate: $\frac{\sqrt{x + h} - \sqrt x}{h} = \frac{1}{\sqrt{x + h} + \sqrt x} \to \frac{1}{2\sqrt x}$.

**Example 6.** $f(x) = mx + n$: $\frac{mh}{h} = m$. A straight line is its own tangent. And for a constant: 0.

You see a pattern: $x^2 \to 2x$, $x^3 \to 3x^2$, $x^{-1} \to -x^{-2}$, $x^{1/2} \to \frac 12x^{-1/2}$. The exponent comes down in front, and goes down by one.

## What does the number mean?

| $f$ | $x$ | $f'$ |
| --- | --- | --- |
| position | time | speed |
| speed | time | acceleration |
| cost | number of pieces | cost of the next piece |
| volume of water | time | flow |

**Example 7.** A stone falls: $s = 4.9t^2$. $s'(t) = 9.8t$. After 2 seconds, 19.6 m/s. The average of the first two seconds was 9.8 m/s. That's the difference between "on the way" and "right now".

**Example 8.** The tangent at $x = a$: $y = f(a) + f'(a)(x - a)$. For $x^2$ at 3: $y = 9 + 6(x - 3) = 6x - 9$. Near 3, the two are nearly the same: at 3.02, the tangent says 9.12, and $3.02^2 = 9.1204$.

## When there isn't one

**Example 9.** $f(x) = |x|$ at 0: from the right, $\frac hh = 1$, and from the left, $\frac{-h}{h} = -1$. Two different slopes: there's no derivative. A corner has no tangent.

**Example 10.** $f(x) = \sqrt[3] x$ at 0: $\frac{\sqrt[3] h}{h} = \frac{1}{\sqrt[3]{h^2}} \to \infty$: the tangent's vertical. No derivative, either.

![Three places without a derivative: a corner, a point with a vertical tangent, and a jump.](/figures/nodiff.svg)

**Differentiable implies continuous**, but not the other way around. Why? $f(a + h) - f(a) = \frac{f(a + h) - f(a)}{h} \cdot h \to f'(a) \cdot 0 = 0$. So the value's approached. And $|x|$ shows that the reverse is wrong.

**Example 11.** $f(x) = \begin{cases} x^2 & x \le 1 \\ ax + b & x > 1 \end{cases}$: smooth at 1? Continuous: $a + b = 1$. Equal slopes: $2 = a$. So $b = -1$. The line continues as the tangent of the parabola. Track builders do precisely that.

**Example 12.** From a graph: where $f$ rises, $f' > 0$, at a peak it's 0, and where it falls, $f' < 0$. So you can sketch $f'$ just by looking. And $f'(a)$ isn't the height. At the top of the mountain, the height's enormous, and the slope's zero.

**Example 13.** Sometimes, a limit is a derivative in disguise. $\lim_{h \to 0}\frac{(1 + h)^{10} - 1}{h}$: that's the slope of $x^{10}$ at $x = 1$. So it's 10, and you don't have to multiply anything out.

## Your turn

**What's the slope of a secant?** The difference of the values divided by the difference of the $x$.

**What's $f'(a)$ geometrically?** The slope of the tangent at the point $(a, f(a))$.

**What's the derivative of $f(x) = x^2$ at $x = 4$?** 8.

**Why does $|x|$ have no derivative at 0?** Because the slopes from the left and from the right are different.

**Why mustn't you put in $h = 0$ at the beginning?** Because that gives zero divided by zero. First simplify.

## What to take away

The derivative is the limit of the slope of the secant when the second point slides into the first. Write the quotient, cancel the h, and then let it go to zero.
