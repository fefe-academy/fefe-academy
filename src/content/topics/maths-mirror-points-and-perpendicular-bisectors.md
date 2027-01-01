---
title: "Mirror Points and Perpendicular Bisectors"
level: 4
subject: maths
unit: "E"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Reflections and equal distances solve shortest-path problems, find the centers of triangles, and turn hard questions into straight lines."
---
Two houses stand on the same side of a straight river, at $A(0, 3)$ and $B(8, 1)$, and the river runs along the x-axis. A pump on the bank has to send water to both with as little pipe as possible. Where do you put it? You could write the total length and look for its minimum with derivatives. Or you could use a mirror and draw one line.

## How do you find a mirror point?

The image $P'$ of a point $P$ across a line $r$ is on the other side, at the same distance, along the perpendicular. Three steps:

1. Write the perpendicular to $r$ through $P$.
2. Find the foot $M$, where it meets $r$.
3. $M$ is the midpoint of $PP'$, so $P' = 2M - P$.

**Example.** $P(4, 7)$ and $r: x + 2y - 8 = 0$.

The normal of $r$ is $(1, 2)$, and it gives the direction of the perpendicular. In parametric form, $x = 4 + \lambda$ and $y = 7 + 2\lambda$. Put it in $r$:

$$
4 + \lambda + 2(7 + 2\lambda) - 8 = 0 \quad \Rightarrow \quad 10 + 5\lambda = 0 \quad \Rightarrow \quad \lambda = -2
$$

The foot is $M(2, 3)$, and $P' = (4, 6) - (4, 7) = (0, -1)$.

Here is a shortcut. If $\lambda = -2$ takes you to the foot, $\lambda = -4$ takes you to the image: $(4 - 4, 7 - 8) = (0, -1)$.

## Where do you put the pump?

Reflect $A$ across the river: $A'(0, -3)$. For any point $Q$ on the bank, $QA = QA'$. So the pipe $AQ + QB$ has the same length as the path $A'QB$, and the shortest path from $A'$ to $B$ is a straight line.

The line from $(0, -3)$ to $(8, 1)$ has a slope of $\frac{1}{2}$ and cuts the axis when it has risen by 3, at $x = 6$. The pump goes at (6, 0), and the pipe measures $\sqrt{8^2 + 4^2} = 8.94$ km. Light solves the same problem each time it bounces off a mirror.

![Two houses on the same side of a river, the mirror image of the first one below the river, and the straight line from the image to the second house. It crosses the river at the place for the pump.](/figures/pump.svg)

## How do you write a perpendicular bisector?

You have two ways.

**With the midpoint and a normal.** For $A(-2, 1)$ and $B(4, 5)$, the midpoint is (1, 3) and $\vec{AB} = (6, 4)$, or $(3, 2)$, is the normal: $3x + 2y - 9 = 0$.

**With distances.** Set $PA = PB$, square and simplify. The squares of the unknowns cancel, and the same line appears. This way also works for other conditions, such as $PA = 2 \cdot PB$, and it gives other curves.

### What are the centers of a triangle?

| Center | Where these lines meet | What it is good for |
| --- | --- | --- |
| Circumcenter | perpendicular bisectors | center of the circle through the corners |
| Centroid | medians | balancing point |
| Orthocenter | heights | |
| Incenter | angle bisectors | center of the circle inside |

The **centroid** has the easiest formula of all, the average of the three corners:

$$
G = \left(\frac{x_A + x_B + x_C}{3}, \frac{y_A + y_B + y_C}{3}\right)
$$

### Do three of them really lie on one line?

Take $A(0, 0)$, $B(6, 0)$, $C(2, 6)$.

- Centroid: $\left(\frac{8}{3}, 2\right)$.
- Circumcenter: the bisector of $AB$ is $x = 3$. For $AC$, the midpoint is $(1, 3)$ and the normal $(1, 3)$: $x + 3y = 10$. So it is $\left(3, \frac{7}{3}\right)$.
- Orthocenter: the height from $C$ is $x = 2$. The height from $A$ is perpendicular to $\vec{BC} = (-4, 6)$: $-4x + 6y = 0$. So it is $\left(2, \frac{4}{3}\right)$.

From the orthocenter to the centroid the vector is $\left(\frac{2}{3}, \frac{2}{3}\right)$, and from the centroid to the circumcenter it is $\left(\frac{1}{3}, \frac{1}{3}\right)$. They are parallel, so the three points are on one line, and the first piece is twice the second. Euler discovered in 1765 that this happens in every triangle, and the line carries his name.

## Your turn

**If $M$ is the foot of the perpendicular from $P$ to a line, what is the image of $P$?** $M$ is the midpoint of the segment between $P$ and its image, so the image is $P' = 2M - P$.

**What is the mirror image of $(3, -5)$ across the y-axis?** The horizontal coordinate changes its sign, and the point becomes $(-3, -5)$.

**Why does reflecting one point solve the problem of the shortest path?** The reflected path has the same length as the original for any point of the line, and between two points on opposite sides the shortest path is a straight one.

**Where is the centroid of the triangle with corners (1, 1), (4, 7) and (7, 1)?** At the average of the corners: $\left(\frac{12}{3}, \frac{9}{3}\right) = (4, 3)$.

**How do you check that a line is the perpendicular bisector of a segment?** It must contain the midpoint, and its direction must be perpendicular to the segment, so their dot product is zero.

## What to take away

To reflect a point, go to the foot of the perpendicular and as far again beyond it. Reflection turns the shortest path that touches a line into a straight segment. A perpendicular bisector comes from the midpoint and a normal, or from setting two distances equal. The centroid is the average of the corners, and with the circumcenter and the orthocenter it lies on one line.
