---
title: "The Equation of a Circle"
level: 3
subject: maths
unit: "G"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A circle is a distance written as an equation. Read off its center and radius, rebuild them from a messy form, and find where a line cuts it."
---
A cell tower at the point $(3, 2)$ reaches phones up to 5 km away. Does it reach a hiker at $(6, 6)$? And one at $(7, 5)$? You could draw it. Or you ask only one question: how far is it from the tower? All the points where the answer's exactly 5 make up the edge of its area. They make up a circle.

## One distance, one equation

The point $(x, y)$ is at the distance $r$ from the center $C(a, b)$:

$$
\sqrt{(x - a)^2 + (y - b)^2} = r
$$

Square it, and the root's gone:

$$
(x - a)^2 + (y - b)^2 = r^2
$$

![A circle with the center 3 2 and the radius 5. A point x y on it forms a right triangle with the legs x minus 3 and y minus 2.](/figures/circleeq.svg)

**Example 1.** The tower: $(x - 3)^2 + (y - 2)^2 = 25$. The first hiker: $9 + 16 = 25$, exactly on the edge. The second: $16 + 9 = 25$, too. And one at $(0, 0)$: $9 + 4 = 13 < 25$, so inside.

**Example 2.** Read it off: $(x + 1)^2 + (y - 4)^2 = 9$. Center $(-1, 4)$, radius 3. The signs turn around, and on the right, it's $r^2$, and not $r$.

**Example 3.** With the center at the origin, it's only $x^2 + y^2 = r^2$.

## The messy form

Multiply out the tower: $x^2 - 6x + 9 + y^2 - 4y + 4 = 25$, so

$$
x^2 + y^2 - 6x - 4y - 12 = 0
$$

Nobody can see a circle in that. To get it back, **complete the square** twice.

**Example 4.** $x^2 + y^2 - 8x + 2y + 8 = 0$. Sort it: $(x^2 - 8x) + (y^2 + 2y) = -8$. Half of $-8$ is $-4$, and its square's 16. Half of 2 is 1, squared 1. Add both on **both sides**: $(x - 4)^2 + (y + 1)^2 = -8 + 16 + 1 = 9$. Center $(4, -1)$, radius 3.

There's also a formula for it. For $x^2 + y^2 + Dx + Ey + F = 0$:

$$
C\left(-\frac D2, -\frac E2\right) \qquad r^2 = \frac{D^2}{4} + \frac{E^2}{4} - F
$$

**Example 5.** $x^2 + y^2 - 2x + 6y + 14 = 0$: $r^2 = 1 + 9 - 14 = -4$. A negative square? There's no such circle. And for $+10$ instead of $+14$, $r = 0$, and it's just one point.

**Example 6.** $2x^2 + 2y^2 - 12x + 4y = 12$: divide by 2 first. It's only a circle if $x^2$ and $y^2$ have the **same** coefficient and there's no $xy$.

## Finding the circle

**Example 7.** $A(1, 1)$ and $B(7, 9)$ are the ends of a diameter. The center's the middle, $(4, 5)$. The radius is the distance to $A$: $\sqrt{9 + 16} = 5$. So $(x - 4)^2 + (y - 5)^2 = 25$.

**Example 8.** Through three points, the center's where two perpendicular bisectors meet. For $(0, 0)$, $(6, 0)$, $(0, 8)$: $x = 3$ and $y = 4$, so the center's $(3, 4)$, and $r = 5$. It's a right triangle, and so the center's in the middle of the long side.

## A line and a circle

Put the line into the circle. You get a quadratic equation, and its discriminant tells you everything.

![A circle with three lines. One cuts it at two points, one touches it at a single point, and one misses it.](/figures/linecircle.svg)

| Discriminant | The line |
| --- | --- |
| positive | cuts the circle twice |
| zero | touches it (a tangent) |
| negative | misses it |

**Example 9.** $x^2 + y^2 = 25$ and $y = x + 1$. $x^2 + (x + 1)^2 = 25$, $2x^2 + 2x - 24 = 0$, $x^2 + x - 12 = 0$: $x = 3$ or $x = -4$. The points are $(3, 4)$ and $(-4, -3)$.

**Example 10.** The **tangent** at $(3, 4)$ is perpendicular to the radius. The radius has the slope $\frac 43$, so the tangent has $-\frac 34$: $y - 4 = -\frac 34(x - 3)$, or $3x + 4y = 25$. Look how nice that is! For $x^2 + y^2 = r^2$, the tangent at $(x_0, y_0)$ is always $x_0x + y_0y = r^2$.

**Example 11.** Where are two circles to each other? Compare the distance $d$ of their centers with the radii. If $d > r_1 + r_2$, they're apart. If it's equal, they touch. If it's less, they cut each other, unless one lies completely inside the other, and then $d < |r_1 - r_2|$. Take $(0, 0)$ with radius 5 and $(6, 8)$ with radius 4: $d = 10 > 9$. So they're 1 apart at the closest point.

**Example 12.** To solve two circles together, subtract the equations. $x^2$ and $y^2$ disappear, and what's left is a **line**, the one through the two points where they meet. So two circles are never harder than a circle and a line. This is how your phone finds you, by the way. Each satellite gives a distance, so you're somewhere on a circle (well, on a sphere). Two of them leave two points, and a third one decides.

A circle isn't the graph of a function, because there are two $y$'s for most $x$'s. If you need one, solve for $y$: $y = 2 + \sqrt{25 - (x - 3)^2}$ is only the upper half of the tower's area, and with a minus, you get the lower half. That's also how you'd type it into a program that can only draw functions.

## Your turn

**What are the center and the radius of $(x - 2)^2 + (y + 5)^2 = 49$?** $(2, -5)$ and 7.

**Is $(1, 1)$ inside the circle $x^2 + y^2 = 4$?** Yes, because $1 + 1 = 2 < 4$.

**What has to be added to $x^2 - 10x$ to make a square?** 25: $(x - 5)^2$.

**What does a discriminant of zero mean for a line and a circle?** The line touches the circle at exactly one point.

**Is $x^2 + 4y^2 = 16$ a circle?** No. $x^2$ and $y^2$ have different coefficients. It's an ellipse.

## What to take away

(x − a)² + (y − b)² = r² is Pythagoras for all the points at the distance r. Complete the squares to get back from the messy form, and use the discriminant for lines.
