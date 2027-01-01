---
title: "Mirror Points and Projections in Space"
level: 5
subject: maths
unit: "F"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Find the foot of a perpendicular and you can solve shadows, reflections and shortest paths. The same three steps work for points, lines and planes."
---
A laser hits a mirror and bounces off. To know where it goes, you find the image of the laser behind the mirror and draw a straight line from it. Video games calculate millions of these images every second for the reflections on wet streets. Each one takes a perpendicular line, a crossing and a midpoint.

## How do you project a point on a plane?

The **projection** of $P$ on a plane $\pi$ is the point $M$ of the plane that is closest to $P$, the foot of the perpendicular.

1. Write the line through $P$ whose direction is the normal of $\pi$.
2. Find where it meets the plane. That point is $M$.

The **mirror image** $P'$ is as far behind the plane as $P$ is in front, so $M$ is the midpoint of $PP'$:

$$
P' = 2M - P
$$

**Example 1.** $P(3, 1, 4)$ and $\pi: x - y + 2z = 4$.

The line is $(3 + t, 1 - t, 4 + 2t)$. Substitute: $3 + t - 1 + t + 8 + 4t = 4$, so $6t = -6$ and $t = -1$. The projection is $M(2, 2, 2)$, and the image is

$$
P' = (4, 4, 4) - (3, 1, 4) = (1, 3, 0)
$$

A shortcut: $t = -1$ leads to $M$, so $t = -2$ leads to $P'$. And a check: $P$ gives $10 - 4 = 6$ in the equation of the plane, and $P'$ gives $-2 - 4 = -6$. Opposite signs and the same size, as they should be.

![A point P in front of a plane, the perpendicular line through it, its foot M on the plane, and the image P' at the same distance behind.](/figures/mirror-plane.svg)

## How do you do it with a line?

Now the perpendicular direction isn't given, because infinitely many lines are perpendicular to a line. Use a plane instead.

1. Write the plane through $P$ that is perpendicular to $r$. Its normal is the direction of $r$.
2. Find where it meets $r$. That is $M$.
3. $P' = 2M - P$.

**Example 2.** $P(4, 1, 0)$ and $r: (1 + t, 2t, 1 - t)$.

The plane is $(x - 4) + 2(y - 1) - z = 0$, or $x + 2y - z = 6$. Substitute the line: $1 + t + 4t - 1 + t = 6$, so $t = 1$ and $M(2, 2, 0)$. The image is $P' = (0, 3, 0)$.

You can also use a general point $R$ of the line and ask for $\vec{PR}\cdot\vec{d} = 0$. It is the same equation.

## How do you project a line on a plane?

The projection of a line is another line, its shadow when the light falls perpendicularly. You need two points of it.

- If $r$ meets the plane at $I$, that point is its own projection. Project any other point $A$ and join $I$ with the result.
- If $r$ is parallel to the plane, project one point and use the direction of $r$.

Another way is to take the plane that contains $r$ and is perpendicular to $\pi$, with the directions $\vec{d}$ and $\vec{n}$. The projection is where both planes cross.

**Example 3.** Project $r: (t, t, 1 + t)$ on $\pi: x + y + z = 7$.

They meet at $3t + 1 = 7$, $t = 2$: $I(2, 2, 3)$. Project $A(0, 0, 1)$: $(s, s, 1 + s)$, with $3s + 1 = 7$ and $s = 2$: (2, 2, 3), the same point! What happened? The line is perpendicular to the plane, and its shadow is a single point.

With $r: (t, 0, 1)$, they meet at $t = 6$: $I(6, 0, 1)$. $A(0, 0, 1)$ goes to $(2, 2, 3)$. The projection has the direction $(4, -2, -2)$, or $(2, -1, -1)$.

### And the image of a line in a mirror?

Take two points of the line, find their images and join them. If the line meets the mirror, that crossing point is its own image, so you need only one more.

## How do you solve a reflection?

**Example 4.** A laser at $A(1, 2, 5)$ must hit $B(5, 4, 1)$ after bouncing off the mirror $z = 0$. Where must it hit the mirror?

The image of $A$ is $A'(1, 2, -5)$. The straight line from $A'$ to $B$ has the direction $(4, 2, 6)$, or $(2, 1, 3)$. It reaches $z = 0$ when $-5 + 3t = 0$, $t = \frac{5}{3}$, at $\left(\frac{13}{3}, \frac{11}{3}, 0\right)$.

The path measures $|\vec{A'B}| = \sqrt{16 + 4 + 36} = 7.48$. It is also the **shortest** path from $A$ to $B$ that touches the plane, for the same reason: between $A'$ and $B$ nothing beats a straight line.

If $A$ and $B$ are on **opposite** sides of the plane, you don't need any image. The direct segment already crosses it.

## What else hides behind a projection?

**The distance from a point to a plane or to a line** is $|\vec{PM}|$. In example 1, $\sqrt{1 + 1 + 4} = \sqrt{6}$.

**The center of the circle through three points** in space is the crossing of three planes: the one that contains them and two that are perpendicular bisectors.

**The plane halfway** between two points $P$ and $P'$ is the mirror itself. If they give you a point and its image and ask for the plane, take the midpoint and the normal $\vec{PP'}$.

## Your turn

**What is the projection of a point on a plane?** It is the point of the plane that is closest to it, the foot of the perpendicular line through the point.

**How do you obtain the mirror image once you know the projection $M$?** $M$ is the midpoint between the point and its image, so $P' = 2M - P$.

**Why do you use a plane to project a point on a line?** Many lines through the point are perpendicular to the line. The plane perpendicular to the line contains all of them, and it meets the line at the foot you need.

**What is the image of $(3, -2, 6)$ in the plane $z = 0$?** Only the height changes its sign: $(3, -2, -6)$.

**You know a point and its mirror image. How do you find the mirror?** It is the plane through their midpoint whose normal is the vector that joins them.

## What to take away

To project a point on a plane, draw the line through it along the normal and find the crossing. To project it on a line, draw the plane through it perpendicular to the line. The image is as far on the other side: $P' = 2M - P$. To move a whole line, move two of its points. Reflections and shortest paths become straight lines as soon as you use the image.
