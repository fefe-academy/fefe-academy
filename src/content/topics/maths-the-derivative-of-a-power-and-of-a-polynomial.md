---
title: "The Derivative of a Power and of a Polynomial"
level: 3
subject: maths
unit: "I"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One simple rule finds the slope of every polynomial at every point: bring the exponent down and lower it by one. See where it comes from, and what it is good for."
---
Draw $y = x^2$ and put your finger on the point at $x = 3$. How steep is it there? With a ruler, you'd lay a line along the curve and measure. You'd get something around 6. At $x = 5$, around 10. At $x = -2$, around $-4$. Do you see it? The slope's always twice the $x$. For this curve, at least, somebody's hidden a formula in it. So is there one for every curve?

## Where it comes from

The slope at one point's the limit of the slopes of secants. Take $x$ and a point just next to it, $x + h$:

$$
f'(x) = \lim_{h \to 0}\frac{f(x + h) - f(x)}{h}
$$

$f'$ is called the **derivative**. Read it "f prime".

**Example 1.** $f(x) = x^2$: $\frac{(x + h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h \to 2x$. There it is!

![A square with side x and a thin strip of width h along two sides. The strips have the area x times h each, and the tiny corner is h squared.](/figures/growsquare.svg)

In the picture, you can see why. Let a square grow a tiny bit. It gets two strips, each $x$ long. That's the $2x$. The little corner's so small that it doesn't matter.

**Example 2.** $f(x) = x^3$: $(x + h)^3 = x^3 + 3x^2h + 3xh^2 + h^3$. Subtract $x^3$, divide by $h$: $3x^2 + 3xh + h^2 \to 3x^2$. A cube grows on three faces, each $x^2$ big.

## The power rule

$$
\left(x^n\right)' = n \cdot x^{n - 1}
$$

The exponent comes down in front, and upstairs, it's one less.

| $f$ | $x$ | $x^2$ | $x^3$ | $x^4$ | $x^{10}$ | a number |
| --- | --- | --- | --- | --- | --- | --- |
| $f'$ | 1 | $2x$ | $3x^2$ | $4x^3$ | $10x^9$ | 0 |

A number alone has the derivative **zero**. $y = 7$ is a horizontal line, and that isn't steep at all. And $y = x$ has the slope 1 everywhere.

Two more rules, and you can do every polynomial:
- A **factor** in front stays: $(5x^3)' = 5 \cdot 3x^2 = 15x^2$.
- A **sum** is done term by term.

**Example 3.** $f(x) = 4x^3 - 7x^2 + 2x - 9$: $f'(x) = 12x^2 - 14x + 2$.

**Example 4.** $f(x) = (x + 3)(x - 5)$. Multiply out first: $x^2 - 2x - 15$, $f'(x) = 2x - 2$. You can't just take the derivatives of the two factors and multiply them. That'd give 1, and it's plainly wrong.

**Example 5.** The rule works with negative and fractional exponents, too. $\frac 1x = x^{-1}$: $-x^{-2} = -\frac{1}{x^2}$. $\sqrt x = x^{1/2}$: $\frac 12 x^{-1/2} = \frac{1}{2\sqrt x}$. At $x = 9$, the root curve has the slope $\frac 16$.

## What it tells you

Put a number into $f'$, and you get the slope at this point.

**Example 6.** $f(x) = x^3 - 6x$ at $x = 2$: $f'(x) = 3x^2 - 6$, $f'(2) = 6$. Steeply upward. At $x = 1$: $-3$, downward. At $x = \sqrt 2$: 0. There it's flat for a moment.

**Example 7.** Where does $f(x) = x^2 - 8x + 3$ have the slope 4? $2x - 8 = 4$, $x = 6$. And where's it flat? $x = 4$. That's the vertex. You've just found it without any formula for vertices.

![A cubic curve with short tangent pieces at five points. Below it is the graph of its derivative: positive where the curve rises, zero at the peak and the dip, negative where it falls.](/figures/slopemap.svg)

**Example 8.** A stone's thrown up: $h(t) = 20t - 4.9t^2$. Its velocity's the derivative: $v(t) = 20 - 9.8t$. At the start, 20 m/s. After one second, 10.2. It's zero at $t = 2.04$ s, at the highest point. And the derivative of the velocity's $-9.8$, the acceleration. So one formula gives you the height, the speed and gravity, one after the other.

**Example 9.** The cost of $x$ pieces is $C(x) = 0.01x^2 + 5x + 300$. $C'(x) = 0.02x + 5$. At 100 pieces, $C' = 7$: the next piece costs about 7. Check: $C(101) - C(100) = 7.01$. A derivative always answers the question: how much more, if I go just one little step further?

Somebody who only learns "exponent down, minus one" can do it in two minutes. But remember what it means: $f(x)$ is a **height**, and $f'(x)$ is a **slope**. Mixing up these two is the most common mistake there is.

**Example 10.** The derivative's a function itself, so you can draw it and even differentiate it again. $f(x) = x^4 - 2x^3$: $f'(x) = 4x^3 - 6x^2$, and $f''(x) = 12x^2 - 12x$. With every step, a polynomial loses one degree. After five steps, nothing's left of this one but zero. That's another way of saying how simple polynomials are: you can take them apart completely.

**Example 11.** Two different functions can have the same derivative. $x^2 + 3$ and $x^2 - 100$ both give $2x$. One's just higher up than the other, and moving a hill up by 103 meters doesn't make it any steeper. Keep this in mind for the day when you have to go backward, from the slope to the function.

And how do you check your result without a teacher? Take a point, go a tiny step to the side with your calculator, and compare. For $f(x) = 4x^3 - 7x^2 + 2x - 9$ at $x = 1$: $f(1) = -10$ and $f(1.001) = -9.999995$. The difference divided by 0.001 is nearly zero, and $f'(1) = 12 - 14 + 2 = 0$. It fits.

## Your turn

**What's the derivative of $x^5$?** $5x^4$.

**What's the derivative of $6x - 11$?** 6. A line has the same slope everywhere, and the 11 doesn't change it.

**What's the slope of $y = x^2$ at $x = -3$?** $2 \cdot (-3) = -6$.

**What does $f'(a) = 0$ mean?** The graph is flat at $x = a$. The tangent is horizontal.

**What's the derivative of $3x^4 - x^2$?** $12x^3 - 2x$.

## What to take away

The derivative is the slope at a point. For powers, the exponent comes down and goes one lower, factors stay, and sums go term by term.
