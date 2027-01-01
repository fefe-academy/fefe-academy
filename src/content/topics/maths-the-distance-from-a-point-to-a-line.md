---
title: "The Distance from a Point to a Line"
level: 4
subject: maths
unit: "E"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The shortest way from a point to a line is the perpendicular. One formula gives you its length, and from it follow distances, areas and angle bisectors."
---
Your dog's lying in the middle of a meadow when the ice cream truck comes along the road. Which way does the dog take? Not to the bend, not to the gate. It runs straight at the road, at a right angle, without ever having heard of geometry. That's the shortest way, and there's no other that's as short. But how long is it, if you only know the equation of the road and where the dog is?

## The formula

The line $r$: $Ax + By + C = 0$ and the point $P(x_0, y_0)$:

$$
d(P, r) = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}
$$

Put the point into the equation, take away the sign, and divide by the length of the normal vector.

![A point P above a line. The perpendicular from P to the line is the shortest of several dashed connections. The normal vector stands at a right angle to the line.](/figures/ptline.svg)

**Example 1.** $P(4, 7)$, $r$: $3x - 4y + 6 = 0$: $\frac{|12 - 28 + 6|}{5} = \frac{10}{5} = 2$.

**Why?** Take any point $Q$ on the line. The distance is the shadow of $\overrightarrow{QP}$ on the normal vector $\vec n = (A, B)$: $\frac{|A(x_0 - q_1) + B(y_0 - q_2)|}{|\vec n|}$. And because $Q$ is on the line, $-Aq_1 - Bq_2 = C$. Done. So the distance's only a projection in disguise.

**Example 2.** The equation has to be in the form $\dots = 0$ first. $y = 2x - 5$ becomes $2x - y - 5 = 0$. From $(1, 7)$: $\frac{|2 - 7 - 5|}{\sqrt 5} = \frac{10}{\sqrt 5} = 2\sqrt 5$.

**Example 3.** $P(2, 1)$ and $x + y - 3 = 0$: 0. So the point is on the line. Zero is a perfectly good answer.

Horizontal and vertical lines don't need the formula. From $(5, 8)$ to $y = 2$, it's 6.

## Two parallel lines

**Example 4.** $3x + 4y - 10 = 0$ and $3x + 4y + 15 = 0$. Take a point from the first, $(2, 1)$: $\frac{|6 + 4 + 15|}{5} = 5$. Or right away: $\frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}} = \frac{25}{5}$. But only if $A$ and $B$ are **exactly the same** in both. $6x + 8y = 3$ has to be halved first.

**Example 5.** Which lines are 2 away from $3x - 4y + 1 = 0$? $\frac{|C - 1|}{5} = 2$: $C = 11$ or $C = -9$. One on each side.

Two lines that aren't parallel meet, so their distance is 0.

## Triangles

**Example 6.** $A(1, 1)$, $B(7, 3)$, $C(2, 6)$. Line $AB$: direction $(6, 2)$, so $x - 3y + 2 = 0$. Height from $C$: $\frac{|2 - 18 + 2|}{\sqrt{10}} = \frac{14}{\sqrt{10}} = 4.43$. Base: $\sqrt{40}$. Area: $\frac 12\sqrt{40} \cdot \frac{14}{\sqrt{10}} = 14$. 

## Circles and lines

**Example 7.** Does $x + 2y = 10$ meet the circle around the origin with the radius 4? $d = \frac{10}{\sqrt 5} = 4.47 > 4$. No. If $d = r$, the line's a tangent, and if $d < r$, there are two points.

**Example 8.** The circle around $(3, 2)$ that touches $4x - 3y + 9 = 0$: $r = \frac{|12 - 6 + 9|}{5} = 3$: $(x - 3)^2 + (y - 2)^2 = 9$.

**Example 9.** How long's the piece that the line $3x + 4y = 15$ cuts out of the circle with $r = 5$ around the origin? $d = 3$. Half the chord: $\sqrt{25 - 9} = 4$. So 8. Without calculating the points.

## The angle bisector

Which points are equally far from two lines? Those on the bisectors of their angles.

**Example 10.** $r$: $3x - 4y = 0$ and $s$: $5x + 12y = 0$: $\frac{|3x - 4y|}{5} = \frac{|5x + 12y|}{13}$. So $13(3x - 4y) = \pm 5(5x + 12y)$:
- $+$: $14x - 112y = 0$: $x = 8y$.
- $-$: $64x + 8y = 0$: $y = -8x$.

![Two crossing lines and their two bisectors, which are perpendicular to each other. A small circle on a bisector touches both lines.](/figures/bisecpair.svg)

There are always two of them, and they're perpendicular to each other. Here, the slopes are $\frac 18$ and $-8$. 

**Example 11.** Where should a shop be that's as far from the road $y = 0$ as from the road $3x - 4y = 0$, and lies on the street $x = 6$? $|y| = \frac{|18 - 4y|}{5}$: $5y = 18 - 4y$: $y = 2$; or $5y = -18 + 4y$: $y = -18$. At $(6, 2)$, it's 2 km from each of them.

## Points with a given distance

**Example 12.** Which point on the line $y = 2x$ is closest to $P(5, 0)$? The perpendicular through $P$ has the direction $(2, -1)$: $(5 + 2t, -t)$. On the line: $-t = 10 + 4t$, $t = -2$: $F(1, 2)$. And $|PF| = \sqrt{16 + 4} = 4.47$. The formula gives $\frac{10}{\sqrt 5}$, the same. So the formula's quick, but if somebody asks you for the **point**, you need the perpendicular.

**Example 13.** Mirror $P(5, 0)$ at this line: $P' = 2F - P = (-3, 4)$. The foot's in the middle between the two. Check: $|OP| = 5 = |OP'|$, as it should be, because $O$ is on the mirror.

Before you put in any numbers, check two things. Is everything on one side, with a zero on the other? And are both coefficients, $A$ and $B$, really the ones of this equation, with their signs? In $y = 2x - 5$, many people take $A = 2$, $B = 1$. But it's $2x - y - 5 = 0$, so $B = -1$. With the root, that doesn't matter, and with the numerator, it ruins everything.

## Your turn

**Which connection from a point to a line is the shortest?** The perpendicular one.

**What's the distance from $(0, 0)$ to $3x + 4y = 20$?** $\frac{20}{5} = 4$.

**What do you do first if the line is $y = 3x + 1$?** Write it as $3x - y + 1 = 0$.

**The distance from the center to a line is equal to the radius. What is the line?** A tangent.

**Where are the points with the same distance to two crossing lines?** On the two angle bisectors.

## What to take away

Write the line as Ax + By + C = 0, put the point in, drop the sign, and divide by the root of A² + B². It's the shadow on the normal vector.
