---
title: "The Midpoint and Points in a Line"
level: 3
subject: maths
unit: "G"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Find the middle of a segment, cut it in any ratio, mirror a point, and find out whether three points lie on one line, all with simple vectors."
---
Two friends live at the corner of 3rd Street and 2nd Avenue, and at the corner of 11th Street and 8th Avenue. They want to meet exactly halfway. So they go to 7th Street, since 7's in the middle of 3 and 11, and to 5th Avenue, in the middle of 2 and 8. You've just found a midpoint, with no formula at all. You only took the mean, twice.

## The midpoint

$$
M\left(\frac{x_1 + x_2}{2}, \; \frac{y_1 + y_2}{2}\right)
$$

Why? Go from $A$ half of the way to $B$: $\vec a + \frac 12(\vec b - \vec a) = \frac 12(\vec a + \vec b)$.

**Example 1.** $A(-3, 5)$, $B(7, -1)$: $M(2, 2)$.

**Example 2.** Backward: $M(4, 1)$ is the middle of $A(1, 6)$ and $B$. Where's $B$? From $A$ to $M$, it's $(3, -5)$. Take the same step once more: $B(7, -4)$. As a formula, $B = 2M - A$. So you can **mirror a point** at another one.

![A point A, the midpoint M and the point B on one line. The arrow from A to M and the arrow from M to B are equal.](/figures/mirrorpoint.svg)

## Any other ratio

**Example 3.** Cut the segment from $A(1, 2)$ to $B(10, 8)$ into three equal parts. $\overrightarrow{AB} = (9, 6)$. A third of it's $(3, 2)$. So take steps: $(4, 4)$, $(7, 6)$, $(10, 8)$. The last one has to be $B$, and that's your check.

**Example 4.** A point $P$ between $A(2, 1)$ and $B(12, 6)$ with $AP : PB = 2 : 3$. There are five parts, and $P$ comes after two of them: $P = A + \frac 25\overrightarrow{AB} = (2, 1) + \frac 25(10, 5) = (6, 3)$. Be careful: the ratio is $2 : 3$, but the fraction's $\frac 25$, and not $\frac 23$.

## On one line?

Three points $A$, $B$, $C$ are **collinear** if they all lie on one line. Then $\overrightarrow{AB}$ and $\overrightarrow{AC}$ are parallel.

**Example 5.** $A(1, 1)$, $B(4, 3)$, $C(10, 7)$: $(3, 2)$ and $(9, 6)$. The second's three times the first. Yes.

**Example 6.** $A(0, 2)$, $B(3, 4)$, $C(8, 7)$: $(3, 2)$ and $(8, 5)$. $\frac 83 \ne \frac 52$. So no, even though on paper, you'd swear that they're in line. A ruler isn't a proof.

**Example 7.** For which $k$ is $C(k, 9)$ on the line through $A(2, 1)$ and $B(5, 5)$? $(3, 4)$ and $(k - 2, 8)$. The second has to be twice the first, so $k - 2 = 6$, $k = 8$.

## Triangles and quadrilaterals

**Example 8.** A **median** goes from a corner to the middle of the opposite side. The three medians meet at the **centroid**, the point where a cardboard triangle balances on your finger:

$$
G\left(\frac{x_1 + x_2 + x_3}{3}, \; \frac{y_1 + y_2 + y_3}{3}\right)
$$

For $A(0, 0)$, $B(6, 0)$, $C(3, 9)$: $G(3, 3)$. It's again a mean, now of three.

![A triangle with its three medians. They cross at one point, the centroid, which cuts each median in the ratio 2 to 1.](/figures/centroidfig.svg)

**Example 9.** Is a four-sided shape with the corners $(1, 1)$, $(5, 2)$, $(7, 6)$, $(3, 5)$ a parallelogram? The diagonals: the middle of the first and third is $(4, 3.5)$. The middle of the second and fourth is $(4, 3.5)$, too. In a parallelogram, the diagonals cut each other in half. So yes.

**Example 10.** And something surprising. Take **any** four-sided shape, as crooked as you like, and connect the middles of its sides. You always get a parallelogram. With vectors, it's a proof in one line: from the middle of $AB$ to the middle of $BC$, it's $\frac 12(\vec c - \vec a)$. From the middle of $AD$ to the middle of $DC$, it's $\frac 12(\vec c - \vec a)$ as well. Two opposite sides are equal and parallel. Done.

| Question | Tool |
| --- | --- |
| the middle | mean of the coordinates |
| mirror $A$ at $M$ | $2M - A$ |
| a point at $m : n$ | $A + \frac{m}{m + n}\overrightarrow{AB}$ |
| on one line | $\overrightarrow{AB} \parallel \overrightarrow{AC}$ |
| balance point of a triangle | mean of three corners |

**Example 11.** A rectangular garden has the corners $(1, 2)$, $(9, 6)$ and $(7, 10)$. What's the fourth corner, and where do you put the fountain in the middle? The right angle's at $(9, 6)$: the sides are $(8, 4)$ and $(-2, 4)$, and $-16 + 16 = 0$. So the fourth corner's $(1, 2) + (-2, 4) = (-1, 6)$. The fountain's in the middle of a diagonal: $(1, 2)$ and $(7, 10)$ give $(4, 6)$. The other diagonal has to give the same point: $\frac{9 - 1}{2} = 4$ and $\frac{6 + 6}{2} = 6$. Good.

Did you notice that nearly everything here's a mean? The midpoint's the mean of two points, the centroid's the mean of three, and a point at a ratio is a **weighted** mean. In Example 4, $P = \frac 35 A + \frac 25 B$. The nearer point has the bigger weight, just like the heavier child on a seesaw sits closer to the middle. It's always the same idea.

## Your turn

**What's the midpoint of $(2, 9)$ and $(8, 1)$?** $(5, 5)$.

**Mirror $(1, 1)$ at $(4, 3)$.** $(7, 5)$.

**$AP : PB = 1 : 3$. What fraction of the way is it from $A$ to $P$?** $\frac 14$.

**How do you check whether three points are on one line?** Compare the vectors from the first to the other two. They must be parallel.

**What's the centroid of $(0, 0)$, $(3, 0)$, $(0, 6)$?** $(1, 2)$.

## What to take away

The midpoint is a mean, a ratio is a fraction of the arrow AB, and three points are in line when the arrows between them are parallel.
