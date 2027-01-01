---
title: "Triangles in the Coordinate Plane"
level: 3
subject: maths
unit: "G"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Give a triangle three pairs of coordinates and you can find everything about it: sides, angles, area, heights and centers. Then discover a surprise that Euler found."
---
An archaeologist finds three stones in a field, at $(0, 0)$, $(8, 0)$ and $(2, 6)$, measured in meters. She's sure that they stood at the corners of an old building. How long were the walls? How large was it inside? Where was its center, and where could they have hung the lamp? She's got six numbers, and the rest is arithmetic.

## Sides, perimeter, shape

**Example 1.** $A(0, 0)$, $B(8, 0)$, $C(2, 6)$. $AB = 8$, $AC = \sqrt{4 + 36} = 6.32$, $BC = \sqrt{36 + 36} = 8.49$. The perimeter's 22.8 m. All three are different, so it's scalene.

Is there a right or an obtuse angle? Compare the biggest square with the sum of the other two: $72 < 64 + 40$. So all the angles are acute.

## The area without a height

If a side lies on an axis, it's easy: $\frac 12 \cdot 8 \cdot 6 = 24$ m². If not, there's a formula. With $\overrightarrow{AB} = (u_1, u_2)$ and $\overrightarrow{AC} = (w_1, w_2)$:

$$
A = \frac 12 \, |u_1 w_2 - u_2 w_1|
$$

**Example 2.** $P(1, 2)$, $Q(6, 4)$, $R(3, 9)$: $(5, 2)$ and $(2, 7)$. $\frac 12|35 - 4| = 15.5$.

![A triangle inside a rectangle. The area of the triangle is the rectangle minus the three right triangles in the corners.](/figures/boxarea.svg)

You can check it with the rectangle around it: $5 \cdot 7 = 35$, minus the three right triangles $5 + 7 + 7.5 = 19.5$. That's 15.5.

If the formula gives 0, the three points are on one line. That's another way to test it.

## The angles

The slopes give you the angles with the x-axis, and then you subtract. Or you use the cosine rule.

**Example 3.** At $A$: $AC$ has the slope 3: 71.6°, and $AB$ is horizontal. So $\alpha = 71.6°$. At $B$: slope $-1$, 45°. $\gamma = 63.4°$.

## Three kinds of lines, three centers

| Lines | How | They meet at |
| --- | --- | --- |
| medians | corner to the middle of a side | **centroid** $G$ |
| perpendicular bisectors | middle of a side, right angle | **circumcenter** $O$ |
| altitudes | corner, right angle to the side | **orthocenter** $H$ |

**Example 4.** Centroid: $G = \left(\frac{0 + 8 + 2}{3}, \frac{0 + 0 + 6}{3}\right) = \left(\frac{10}{3}, 2\right)$.

**Example 5.** Circumcenter. The bisector of $AB$ is $x = 4$. The middle of $AC$ is $(1, 3)$, slope of $AC$ is 3, so the bisector's $y - 3 = -\frac 13(x - 1)$. At $x = 4$: $y = 2$. $O(4, 2)$, and its distance to all three corners is $\sqrt{20}$. So the smallest round fence through all three stones has a radius of 4.47 m.

**Example 6.** Orthocenter. The altitude from $C$ is vertical: $x = 2$. The altitude from $A$ is perpendicular to $BC$ (slope $-1$), so it's $y = x$. They meet at $H(2, 2)$. Check with the altitude from $B$: perpendicular to $AC$, slope $-\frac 13$: $y = -\frac 13(x - 8)$, and at $x = 2$, that's 2. Right.

## Euler's surprise

$O(4, 2)$, $G\left(\frac{10}{3}, 2\right)$, $H(2, 2)$. Do you notice anything? They're on **one line**! And $G$ is exactly one third of the way from $O$ to $H$: from 4 to 2 it's $-2$, and a third of that's $-\frac 23$. Euler found out in 1765 that it's like that in **every** triangle. Two thousand years of Greek geometry, and nobody had seen it.

![The triangle 0 0, 8 0, 2 6 with its circumcenter, its centroid and its orthocenter. All three lie on one dashed line, and the circle goes through the three corners.](/figures/eulerline.svg)

**Example 7.** In an equilateral triangle, all three centers fall on the same point. In a right triangle, the orthocenter's the corner with the right angle, and the circumcenter's the middle of the hypotenuse. In an obtuse one, both are outside.

**Example 8.** The length of an altitude: take the area and divide. The height onto $BC$ is $\frac{2 \cdot 24}{8.49} = 5.66$ m. You don't need the foot of the altitude for that.

**Example 9.** Where do you hang a lamp so that all three corners get the same light? At $O$, because it's equally far from all of them. And where do you put one single post that holds up a heavy, flat roof? At $G$, because there it balances. So "the center" is a dangerous word. Ask first, the center for what?

And the archaeologist? She can find more than she ever dug up. That's the nice thing about coordinates. Somebody measures three points once, in the rain, with a tape. After that, everybody can work out the walls, the area and the center, at home with a cup of tea.

## Your turn

**How do you find the centroid?** Take the mean of the three $x$'s and the mean of the three $y$'s.

**What's special about the circumcenter?** It's equally far from all three corners.

**The area formula gives 0. What does that mean?** The three points are on one line.

**Where's the orthocenter of a right triangle?** At the corner with the right angle.

**What's the area of the triangle $(0, 0)$, $(4, 1)$, $(2, 5)$?** $\frac 12|20 - 2| = 9$.

## What to take away

Distances give the sides, slopes give angles and altitudes, and half of |u₁w₂ − u₂w₁| gives the area. Circumcenter, centroid and orthocenter always lie on one line.
