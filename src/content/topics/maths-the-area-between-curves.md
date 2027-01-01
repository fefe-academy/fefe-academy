---
title: "The Area Between Curves"
level: 5
subject: maths
unit: "G"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Find where the curves cross, decide which one is on top, and integrate the difference. Handle regions with several pieces, parameters and tangents."
---
How much land is there between a winding river and a straight road? You can't measure it with a ruler. But if you cut it into thin vertical strips, each one is almost a rectangle: its width is $dx$, and its height is the distance between the two curves. Add them all, and that is an integral.

## What is the area between two curves?

If $f(x) \geq g(x)$ on $[a, b]$:

$$
A = \int_a^b\left[f(x) - g(x)\right]dx
$$

Top minus bottom. It doesn't matter whether the curves lie above or below the x-axis, because the difference of the heights is always the length of the strip.

An area is never negative. If you get a negative number, you have swapped the curves.

## What is the procedure?

1. **Crossings.** Solve $f(x) = g(x)$. These are the limits, and also the points where the curves may change places.
2. **Who is on top?** Test one value in each interval, or make a sketch.
3. **Integrate** the difference in each interval and add.

**Example 1.** The region between $y = x^2 - 2x$ and $y = 4 - x^2$.

Crossings: $x^2 - 2x = 4 - x^2$, so $2x^2 - 2x - 4 = 0$, with $x = -1$ and $x = 2$. At $x = 0$ the first is 0 and the second is 4, so the second is on top.

$$
A = \int_{-1}^2(4 + 2x - 2x^2)\,dx = \left[4x + x^2 - \frac{2x^3}{3}\right]_{-1}^2 = \frac{20}{3} + \frac{7}{3} = 9
$$

![The region between the parabolas y equals x squared minus 2x and y equals 4 minus x squared, from x equals minus 1 to x equals 2.](/figures/area-between.svg)

## What if the curves cross in the middle?

**Example 2.** The region between $y = x^3 - x$ and $y = 3x$.

Crossings: $x^3 - 4x = 0$, with $x = -2$, 0 and 2. Between $-2$ and 0, test $-1$: the cubic is 0 and the line $-3$, so the cubic is on top. Between 0 and 2, test 1: the cubic is 0 and the line 3, so the line is on top.

$$
A = \int_{-2}^0(x^3 - 4x)\,dx + \int_0^2(4x - x^3)\,dx = 4 + 4 = 8
$$

If you integrate in one go from $-2$ to 2, you get 0. The two pieces cancel, and that isn't the area. When both functions are odd, or both even, the symmetry lets you calculate one half and double it.

### What about the area between a curve and the x-axis?

It is the same problem with $g(x) = 0$. Look for the roots of $f$ and split there. For $y = \sin x$ between 0 and $2\pi$, the area is $2 + 2 = 4$, although $\int_0^{2\pi}\sin x\,dx = 0$.

## How do you handle a region with three borders?

**Example 3.** The region enclosed by $y = \sqrt{x}$, $y = x - 2$ and the x-axis.

The root starts at 0. The line cuts the axis at 2. Root and line cross where $\sqrt{x} = x - 2$, at $x = 4$. From 0 to 2 the bottom is the axis, and from 2 to 4 it is the line:

$$
A = \int_0^2\sqrt{x}\,dx + \int_2^4\left(\sqrt{x} - x + 2\right)dx = \int_0^4\sqrt{x}\,dx - \frac{2 \times 2}{2} = \frac{16}{3} - 2 = \frac{10}{3}
$$

The shortcut in the last line is worth learning. The area under the root from 0 to 4 minus the triangle under the line. Look for triangles and rectangles before you integrate.

### Could you cut it horizontally?

Yes. With strips of height $dy$, each goes from $x = y^2$ on the left to $x = y + 2$ on the right, for $y$ from 0 to 2. A single integral is enough:

$$
A = \int_0^2(y + 2 - y^2)\,dy = 2 + 4 - \frac{8}{3} = \frac{10}{3}
$$

## What if there is a tangent or a parameter?

**Example 4.** The region between $y = x^2$, its tangent at $x = 3$ and the x-axis. The tangent is $y = 6x - 9$, which cuts the axis at $x = 1.5$. The area under the parabola from 0 to 3 is 9. The triangle under the tangent has a base of 1.5 and a height of 9, with an area of 6.75. The region measures $9 - 6.75 = 2.25$.

**Example 5.** For which $a > 0$ is the area between $y = x^2$ and $y = ax$ equal to 36? They cross at 0 and $a$. $A = \displaystyle\int_0^a(ax - x^2)\,dx = \frac{a^3}{2} - \frac{a^3}{3} = \frac{a^3}{6} = 36$. So $a^3 = 216$ and $a = 6$.

This last result is general. The area between a parabola $y = ax^2 + bx + c$ and a line that cuts it at $x_1$ and $x_2$ is $\dfrac{|a|(x_2 - x_1)^3}{6}$. In example 1, the difference has $|a| = 2$ and the crossings are 3 apart: $\frac{2 \times 27}{6} = 9$.

## Your turn

**What do you integrate to find the area between two curves?** The upper function minus the lower one, from one crossing to the next.

**What does a negative result mean?** That you have subtracted in the wrong order in that interval. The area is the absolute value of the result, as long as the curves don't cross inside.

**Why do you split the integral at each crossing?** The curves change places there. If you didn't split, the pieces would have opposite signs and would cancel.

**Does it matter if part of the region lies below the x-axis?** It doesn't. The length of each strip is the difference of the two heights, wherever the axis is.

**When is it better to integrate with respect to $y$?** When the region has a single curve on its left and a single one on its right, while from below it would have to be split into pieces.

## What to take away

Solve $f = g$ to find the crossings, test which curve is on top in each interval, and integrate top minus bottom. Split at every crossing so that nothing cancels. Use symmetry, triangles and horizontal strips to save work. A sketch, even a rough one, prevents most mistakes.
