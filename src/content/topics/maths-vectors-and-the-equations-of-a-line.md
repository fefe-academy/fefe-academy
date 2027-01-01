---
title: "Vectors and the Equations of a Line"
level: 3
subject: maths
unit: "G"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A point and a direction are enough to describe a line. From that idea come its vector, parametric, point-slope and general equations, and you can move between them."
---
A plane flies over the city at a constant speed in a straight line. The control tower knows where it was at noon and how far it moves each minute, in both directions. With those two facts it can tell where the plane will be at any time. One point and one direction describe the whole path, and **vectors** are the language for it.

## What is a vector in the plane?

A vector is an arrow with a length and a direction. You write it with its components, how far it goes horizontally and vertically: $\vec{v} = (3, 4)$. The vector that goes from $A$ to $B$ is the difference of their coordinates, end minus start:

$$
\vec{AB} = (x_B - x_A, \ y_B - y_A)
$$

From $A(1, 2)$ to $B(5, -1)$ it is $(4, -3)$. Its length, or **magnitude**, comes from the Pythagorean theorem: $|\vec{AB}| = \sqrt{16 + 9} = 5$. Vectors are added component by component, and multiplying by a number stretches them: $2(4, -3) = (8, -6)$. Two vectors are **parallel** when one is a multiple of the other, so their components are proportional.

## What is the vector equation of a line?

Stand at a point $P(x_0, y_0)$ of the line and walk along a **direction vector** $\vec{v} = (v_x, v_y)$. If you walk $\lambda$ times the vector, you reach

$$
(x, y) = (x_0, y_0) + \lambda(v_x, v_y)
$$

Each value of $\lambda$ gives a point of the line. With $\lambda = 0$ you are at $P$, with $\lambda = 1$ at the tip of the vector, and with negative values you are behind $P$. For the plane, $\lambda$ is the time in minutes.

Written coordinate by coordinate, you have the **parametric equations**:

$$
\begin{cases} x = x_0 + \lambda v_x \\ y = y_0 + \lambda v_y \end{cases}
$$

## How do you get the other equations?

Take the line through $A(1, 2)$ and $B(5, -1)$, with $\vec{v} = (4, -3)$. Isolate $\lambda$ in both parametric equations and set the results equal. This is the **symmetric equation**:

$$
\frac{x - 1}{4} = \frac{y - 2}{-3}
$$

Multiply crosswise: $-3(x - 1) = 4(y - 2)$. Put everything on one side and you have the **general equation**, $Ax + By + C = 0$:

$$
3x + 4y - 11 = 0
$$

Isolate $y$ and you have the **slope-intercept form**: $y = -\frac{3}{4}x + \frac{11}{4}$. And with the point and the slope you can write the **point-slope form**: $y - 2 = -\frac{3}{4}(x - 1)$.

They are five descriptions of the same line. Check that $B$ satisfies the general one: $15 - 4 - 11 = 0$.

### How are the slope and the vector related?

The slope is how much you rise for each unit to the right, so $m = \frac{v_y}{v_x}$. The vector $(4, -3)$ has a slope of $-\frac{3}{4}$. In the other direction, a slope of $\frac{2}{5}$ gives the vector $(5, 2)$.

A vertical line has the vector (0, 1) and no slope. It can't be written as $y = mx + b$, but the vector and the general equations have no trouble with it: $x = 4$.

### What do the numbers in the general equation mean?

In $Ax + By + C = 0$, the vector $(A, B)$ is **perpendicular** to the line, and $(-B, A)$ runs along it. For $3x + 4y - 11 = 0$ those are $(3, 4)$ and $(-4, 3)$. The second is the opposite of the vector you started from, so it has the same direction.

## How do you recognize a direction at a glance?

| Equation | A point | A direction vector |
| --- | --- | --- |
| $(x, y) = (2, -1) + \lambda(3, 5)$ | $(2, -1)$ | $(3, 5)$ |
| $\dfrac{x + 1}{2} = \dfrac{y - 4}{-7}$ | $(-1, 4)$ | $(2, -7)$ |
| $y = 3x - 2$ | $(0, -2)$ | $(1, 3)$ |
| $2x - 5y + 10 = 0$ | $(0, 2)$ | $(5, 2)$ |

Watch the signs in the second row. In $x + 1$ the coordinate is $-1$.

## Where will the plane be?

At noon it is at $(-20, 35)$, in kilometers from the tower, and each minute it moves by $(9, -4)$. After $t$ minutes it is at $(-20 + 9t, \ 35 - 4t)$. When does it pass in front of the tower, with $x = 0$? At $t = \frac{20}{9} = 2.2$ minutes, and then $y = 26.1$ km. Its speed is $\sqrt{81 + 16} = 9.85$ km per minute, or 591 km/h.

## Your turn

**What is the vector from $A(-2, 5)$ to $B(3, 1)$?** Subtract the start from the end: $(3 - (-2), 1 - 5) = (5, -4)$.

**Does a line have only one direction vector?** It has infinitely many. Any multiple of one of them, longer, shorter or reversed, points along the same line.

**What is the slope of a line with direction vector $(2, -6)$?** It is the vertical component divided by the horizontal one: $\frac{-6}{2} = -3$.

**How do you check whether a point lies on a line?** Substitute its coordinates in the equation. If it is given in parametric form, both coordinates must produce the same value of the parameter.

**Which vector is perpendicular to the line $5x - 2y + 7 = 0$?** The one formed by the coefficients, $(5, -2)$. A vector along the line is $(2, 5)$.

## What to take away

A point and a direction vector fix a line. From $(x, y) = P + \lambda\vec{v}$ you get the parametric equations, and eliminating the parameter gives the symmetric, general and slope-intercept forms. The slope is $v_y / v_x$, and in $Ax + By + C = 0$ the vector $(A, B)$ is perpendicular to the line. If the parameter is time, the same equation describes a motion at constant velocity.
