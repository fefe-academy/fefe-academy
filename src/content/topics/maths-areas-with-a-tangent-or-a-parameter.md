---
title: "Areas with a Tangent or a Parameter"
level: 5
subject: maths
unit: "G"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The region between a curve and its tangent, and areas that depend on a number you have to find. Learn to combine derivatives and integrals in one problem."
---
In the good old days, a smith would hammer the curved blade of a sickle, and the apprentice had to calculate how much steel was between the blade and a straight rod. That's an exercise in tangents and areas at the same time. First you need the derivative to know where the straight line runs, and then the integral to know what's in between. Problems with both are the favorites of everyone who writes tests, because they show in one go if you've understood the whole year.

## Curve and tangent

**The steps:** tangent (point and slope), where do line and curve meet, which one's on top, integral of the difference.

**Example 1.** $y = x^2$, its tangent at $x = 2$ and the horizontal axis. Tangent: $y = 4x - 4$, which cuts the axis at 1. The region lies between the parabola and the axis from 0 to 2, **without** the triangle from 1 to 2: $A = \frac83 - \frac{1\cdot4}2 = \frac23$.

If you just calculate $\int_0^2(x^2 - 4x + 4)\,dx = \frac83$, you've taken the region down to the line, which runs below the axis from 0 to 1. So always draw! Here, the lower edge changes: first the axis, then the line.

![A parabola, its tangent at x equals 2 and the axis. The narrow curved wedge between them is colored.](/figures/tangentwedge.svg)

**Example 2.** $y = x^3 - 3x$ and its tangent at $x = 1$, which is horizontal: $y = -2$. Where else do they meet? $x^3 - 3x + 2 = (x - 1)^2(x + 2)$: at $-2$. $A = \displaystyle\int_{-2}^1(x^3 - 3x + 2)\,dx = \frac{27}4 = 6.75$.

Since it touches at 1, $(x - 1)^2$ has to be a factor. So you can divide right away, and the other intersection falls into your lap.

**Example 3.** $y = e^x$, its tangent through the origin, and the vertical axis. Tangent at 1: $y = ex$. $A = \displaystyle\int_0^1(e^x - ex)\,dx = e - 1 - \frac e2 = \frac e2 - 1 = 0.359$.

**Example 4.** Two tangents: $y = x^2$ with the tangents at $-1$ and 3. $y = -2x - 1$ and $y = 6x - 9$. They meet at $x = 1$ (always in the middle!). $A = \displaystyle\int_{-1}^1(x + 1)^2\,dx + \int_1^3(x - 3)^2\,dx = \frac83 + \frac83 = \frac{16}3$. The difference between a parabola $y = x^2$ and its tangent at $a$ is always $(x - a)^2$.

And the region between the parabola and the **chord** from $-1$ to 3 is $\frac{4^3}6 = \frac{32}3$: exactly twice as much. Archimedes already knew that.

## With a normal

**Example 5.** $y = x^2$ and its normal at $(1, 1)$: $y = -\frac x2 + \frac32$. They meet again at $x = -\frac32$. $A = \displaystyle\int_{-3/2}^1\left(\frac32 - \frac x2 - x^2\right)dx = \frac{(5/2)^3}6 = \frac{125}{48} = 2.60$. For a parabola $ax^2 + \dots$ and any line, the area is $\frac{|a|\,(x_2 - x_1)^3}6$.

## Find the parameter

**Example 6.** For which $m > 0$ do $y = x^2$ and $y = mx$ enclose an area of $\frac92$? $\frac{m^3}6 = \frac92$: $m = 3$.

**Example 7.** Which line $y = k$ cuts the region between $y = x^2$ and $y = 4$ in half? Whole: $\frac{4\cdot4\sqrt4}3 = \frac{32}3$. Lower part: $\frac43k\sqrt k = \frac{16}3$: $k\sqrt k = 4$, $k = \sqrt[3]{16} = 2.52$. Higher than the middle, because the bowl is wider at the top.

**Example 8.** $y = x^2$ and $y = \sqrt{\frac xa}$ with $a > 0$. They meet at 0 and at $x = a^{-1/3}$. Area: $\frac1{3a}$. For an area of $\frac1{24}$: $a = 8$.

## Smallest area

**Example 9.** A line through $(1, 2)$ cuts $y = x^2$. For which slope is the enclosed area smallest? $x^2 - mx + m - 2 = 0$: $x_2 - x_1 = \sqrt{m^2 - 4m + 8}$. $A = \frac{(m^2 - 4m + 8)^{3/2}}6$: smallest where $m^2 - 4m + 8$ is: $m = 2$. $A = \frac{4^{3/2}}6 = \frac43$. The line's then parallel to the tangent at 1, and the point is the middle of the chord.

![Several lines through one fixed point above a parabola. Each cuts off a different area, and the smallest one is colored.](/figures/swinglines.svg)

**Example 10.** The tangent to $y = \sqrt x$ at $a$, between 0 and 4: for which $a$ is the region between the tangent, the curve and the lines $x = 0$, $x = 4$ smallest? Tangent: $y = \frac{x + a}{2\sqrt a}$, always above. $A(a) = \frac{8 + 4a}{2\sqrt a} - \frac{16}3 = \frac4{\sqrt a} + 2\sqrt a - \frac{16}3$. $A' = 0$: $a = 2$: $A = 4\sqrt2 - \frac{16}3 = 0.324$. So the best tangent is at the middle of the interval. Derivative, integral and derivative again.

## Curves that move

**Example 11.** $f_a(x) = ax - a^2x^2$ with $a > 0$: zeros 0 and $\frac1a$. Area: $\frac1{2a} - \frac1{3a} = \frac1{6a}$. The vertex is always at height $\frac14$. So with a larger $a$, the arch gets narrower, never lower.

**Example 12.** $f(x) = x^3 - kx$ with $k > 0$. Total area with the axis: $2\cdot\frac{k^2}4 = \frac{k^2}2$. For an area of 8: $k = 4$.

| Situation | Area |
| --- | --- |
| parabola $ax^2 + \dots$ and a line, meeting at $x_1, x_2$ | $\frac{\lvert a\rvert(x_2 - x_1)^3}6$ |
| parabola and two tangents at $x_1, x_2$ | $\frac{\lvert a\rvert(x_2 - x_1)^3}{12}$ |
| cubic $ax^3 + \dots$ and a tangent, touching at $x_1$, cutting at $x_2$ | $\frac{\lvert a\rvert(x_2 - x_1)^4}{12}$ |

These formulas are good for checking. On paper, they want to see the integral.

## Your turn

**What's the first step for an area between a curve and a tangent?** Write the equation of the tangent: point and slope.

**A line touches a cubic at $x = 2$. Which factor does the difference have?** $(x - 2)^2$.

**What's the area between $y = x^2$ and $y = 5x$?** $\frac{5^3}{6} = \frac{125}{6}$.

**Where do the tangents to a parabola at $x_1$ and $x_2$ meet?** Exactly above or below the middle, at $\frac{x_1 + x_2}{2}$.

**Why isn't one integral enough in Example 1?** Because the lower edge changes: first it's the axis, then it's the tangent.

## What to take away

Tangent first, then the intersections, then who's on top. A double zero at the point of contact makes the factoring easy, and a parameter is only one more equation.
