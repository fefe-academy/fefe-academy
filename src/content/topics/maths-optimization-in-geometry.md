---
title: "Optimization in Geometry"
level: 5
subject: maths
unit: "E"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The largest rectangle under a curve, the closest point, the cone in a sphere. Learn to set up geometric problems with one variable and to recognize when symmetry gives the answer away."
---
Cut a rectangle out of a half-round piece of wood, as large as you can. Make it wide, and it's too low. Make it high, and it's too narrow. Somewhere between the two is the best one, and no amount of trying will tell you that you've really found it. Geometry is full of questions like that. They look very different from one another, and yet they're all solved with the same five lines.

## Five lines

1. Draw it, and name the things that can change.
2. Write down what should be as large or as small as possible.
3. Find the relation that connects the variables, and get rid of all but one.
4. Derivative zero; check which kind it is; look at the ends of what's allowed.
5. Answer the question that was asked, with units.

**Example 1.** The half-round wood with radius $R$. Corner at $(x, y)$ with $x^2 + y^2 = R^2$. Area $A = 2xy = 2x\sqrt{R^2 - x^2}$.

Here's a trick: if something positive is largest, so is its **square**. $A^2 = 4x^2(R^2 - x^2) = 4R^2x^2 - 4x^4$. Derivative: $8R^2x - 16x^3 = 0$: $x = \frac R{\sqrt2}$, $y = \frac R{\sqrt2}$, $A = R^2$. So the best one is twice as wide as it's high.

With the square, the root has disappeared, and the derivative became child's play. You can do that whenever there's a distance or a root.

![A half disk with several rectangles drawn in it: one wide and low, one narrow and high, and the best one in color.](/figures/halfround.svg)

## Under a curve

**Example 2.** A rectangle under $y = 12 - x^2$, with its base on the axis: $A = 2x(12 - x^2)$, $A' = 24 - 6x^2 = 0$: $x = 2$, $A = 32$.

**Example 3.** A right triangle with the corners $(0, 0)$, $(x, 0)$ and $(x, e^{-x})$: $A = \frac12xe^{-x}$: largest at $x = 1$.

**Example 4.** A rectangle under $y = e^{-x^2}$, symmetric: $A = 2xe^{-x^2}$, $A' = 2(1 - 2x^2)e^{-x^2}$: $x = \frac1{\sqrt2}$. Its upper corners are exactly at the **inflection points** of the bell. Isn't that lovely?

## Distances

**Example 5.** Which point of $y = x^2$ is closest to $P(0, 3)$? Take the square of the distance: $D(x) = x^2 + (x^2 - 3)^2 = x^4 - 5x^2 + 9$. $D' = 4x^3 - 10x = 0$: $x = 0$ or $x^2 = 2.5$. At 0: $D = 9$. At $\pm1.58$: $D = 2.75$. So the points $(\pm1.58, 2.5)$, at a distance of 1.66. The point straight below, at 0, is a local **maximum**.

Check: the connection from the closest point to $P$ is always perpendicular to the curve. Slope of the curve at 1.58: 3.16. Slope to $P$: $\frac{0.5}{-1.58} = -0.316$. Product $-1$ ✓.

**Example 6.** The shortest ladder that reaches over a wall 2 m high to a house 1 m behind it. With the angle $\alpha$ to the ground: $L = \frac2{\sin\alpha} + \frac1{\cos\alpha}$. $L' = -\frac{2\cos\alpha}{\sin^2\alpha} + \frac{\sin\alpha}{\cos^2\alpha} = 0$: $\tan^3\alpha = 2$: $\alpha = 51.6^\circ$, $L = 4.16$ m. Sometimes, an **angle** is the best variable.

![A ladder leans over a wall and touches a house behind it. The angle at the ground is marked, and the two parts of the ladder have different colors.](/figures/ladderwall.svg)

## Solids

**Example 7.** The largest cylinder in a cone with radius $R$ and height $H$. Similar triangles: $h = H\left(1 - \frac rR\right)$. $V = \pi r^2H\left(1 - \frac rR\right)$. $V' = \pi H\left(2r - \frac{3r^2}R\right) = 0$: $r = \frac23R$, $h = \frac13H$. $V = \frac4{27}\pi R^2H$, that's $\frac49$ of the cone.

**Example 8.** The largest cone in a sphere with radius $R$. If the cone's height is $h$: $r^2 = R^2 - (h - R)^2 = 2Rh - h^2$. $V = \frac\pi3(2Rh^2 - h^3)$, $V' = 0$: $h = \frac43R$. $V = \frac{32}{81}\pi R^3$: about 30% of the sphere.

**Example 9.** From a round piece of paper with radius $R$, you cut out a sector and roll the rest into a cone. Which angle gives the largest volume? $r^2 = R^2 - h^2$, $V = \frac\pi3(R^2h - h^3)$: $h = \frac R{\sqrt3}$, $r = R\sqrt{\frac23}$. The angle of the paper: $360^\circ\cdot\frac rR = 293.9^\circ$. So cut away $66^\circ$.

In nearly every one of these, the relation between the variables comes from **Pythagoras** or from **similar triangles**. If you get stuck, look for one of the two in your drawing.

## When symmetry helps

**Example 10.** Of all rectangles with the same perimeter, the square's the largest. Of all rectangles with the same area, the square has the shortest perimeter. Of all triangles with the same perimeter, it's the equilateral one. Nature likes symmetry when nothing disturbs it. But as soon as there's a river or a lid that costs more, the symmetry's gone.

**Example 11.** A window: a rectangle with a half circle on top, perimeter 10 m. Width $2r$, height $h$: $2r + 2h + \pi r = 10$. $A = 2rh + \frac{\pi r^2}2 = r(10 - 2r - \pi r) + \frac{\pi r^2}2 = 10r - 2r^2 - \frac{\pi r^2}2$. $A' = 10 - (4 + \pi)r = 0$: $r = \frac{10}{4 + \pi} = 1.40$, $h = 1.40$. The height of the rectangle equals the radius.

Before you put in numbers, think about what's possible: $r$ has to be positive, and so does $h$: $r < \frac{10}{2 + \pi} = 1.94$. The value 1.40 is allowed, and at both ends, the area is smaller. So it's really the maximum, and you've saved yourself the second derivative.

## Your turn

**Why may you maximize the square of an area instead of the area?** For positive numbers, the larger one has the larger square. The place of the maximum is the same, and the root's gone.

**Where do the relations between the variables usually come from?** From Pythagoras or from similar triangles.

**What's the angle between a curve and the connection to the closest point?** A right angle.

**How large is the biggest cylinder inside a cone?** Four ninths of the cone's volume, with two thirds of its radius.

**What do you do with the ends of the allowed interval?** Compare the values there with the candidate, or show that the function's smaller there.

## What to take away

Draw, name, one variable, derivative zero, check the ends. Use the square of a distance, and sometimes take an angle as the variable.
