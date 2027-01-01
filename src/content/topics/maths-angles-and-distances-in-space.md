---
title: "Angles and Distances in Space"
level: 5
subject: maths
unit: "I"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Every angle comes from a dot product and every distance from a perpendicular. Learn the formulas, where they come from and how to do without them."
---
Two cables cross a valley without touching. How close do they come? A tunnel starts at a point and must reach a slanted layer of rock. What is the shortest way? In space you can't see these answers on a flat drawing, but the vectors see them for you. There are a few formulas, and each one is a dot or a cross product with a story.

## How do you find angles?

All are acute angles, between 0° and 90°, so there is an absolute value in each formula.

| Between | Formula |
| --- | --- |
| two lines | $\cos\alpha = \dfrac{\lvert\vec{u}\cdot\vec{v}\rvert}{\lvert\vec{u}\rvert\lvert\vec{v}\rvert}$ |
| two planes | $\cos\alpha = \dfrac{\lvert\vec{n_1}\cdot\vec{n_2}\rvert}{\lvert\vec{n_1}\rvert\lvert\vec{n_2}\rvert}$ |
| a line and a plane | $\sin\alpha = \dfrac{\lvert\vec{d}\cdot\vec{n}\rvert}{\lvert\vec{d}\rvert\lvert\vec{n}\rvert}$ |

Why a **sine** in the last one? The dot product gives the angle between the line and the normal. The angle with the plane is its complement.

**Example 1.** The line with direction $(1, 2, 2)$ and the plane $2x - y + 2z = 1$: $\sin\alpha = \dfrac{|2 - 2 + 4|}{3 \times 3} = \dfrac{4}{9}$, so $\alpha = 26.4°$.

## How far is a point from a plane?

$$
d(P, \pi) = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}
$$

**Example 2.** From $P(3, -1, 2)$ to $2x + 2y - z + 5 = 0$: $\dfrac{|6 - 2 - 2 + 5|}{3} = \dfrac{7}{3}$.

This is the most important formula of all, because others are reduced to it. The distance between two **parallel planes**, or between a plane and a line parallel to it, is the distance from any point of one to the other.

## How far is a point from a line?

$$
d(P, r) = \frac{|\vec{QP} \times \vec{d}|}{|\vec{d}|}
$$

Here $Q$ is any point of the line. The cross product is the area of a parallelogram with base $\vec{d}$, and dividing by the base leaves the height.

**Example 3.** $P(2, 0, 3)$ and $r: (1, 1, 1) + \lambda(2, 1, 2)$. $\vec{QP} = (1, -1, 2)$ and

$$
\vec{QP} \times \vec{d} = (-2 - 2, \ -(2 - 4), \ 1 + 2) = (-4, 2, 3)
$$

$d = \dfrac{\sqrt{29}}{3} = 1.80$.

### What if you also need the closest point?

Then use a general point and make it perpendicular. $R(1 + 2\lambda, 1 + \lambda, 1 + 2\lambda)$ and $\vec{PR} = (2\lambda - 1, \lambda + 1, 2\lambda - 2)$. $\vec{PR}\cdot(2, 1, 2) = 9\lambda - 5 = 0$, so $\lambda = \frac{5}{9}$. The point is $\left(\frac{19}{9}, \frac{14}{9}, \frac{19}{9}\right)$.

## How far apart are two skew lines?

$$
d(r, s) = \frac{|[\vec{PQ}, \vec{u}, \vec{v}]|}{|\vec{u} \times \vec{v}|}
$$

The volume of the box with the edges $\vec{PQ}$, $\vec{u}$ and $\vec{v}$, divided by the area of its base, is its height, and the height joins the two lines perpendicularly.

**Example 4. The cables.** In tens of meters, $r: (0, 0, 5) + \lambda(1, 1, 0)$ and $s: (4, 0, 3) + \mu(1, -1, 1)$.

$\vec{PQ} = (4, 0, -2)$. $\vec{u} \times \vec{v} = (1, -1, -2)$, with length $\sqrt{6}$. The triple product is $\vec{PQ}\cdot(\vec{u} \times \vec{v}) = 4 + 4 = 8$. The distance is $\dfrac{8}{\sqrt{6}} = 3.27$, which is 32.7 m.

Another way needs no formula. Take the plane that contains $r$ and is parallel to $s$, with normal $(1, -1, -2)$: $x - y - 2z + 10 = 0$. The distance from $Q(4, 0, 3)$ to it is $\dfrac{|4 - 6 + 10|}{\sqrt{6}} = \dfrac{8}{\sqrt{6}}$.

### How do you find the common perpendicular?

It is the line that crosses both at right angles. Take a general point of each, $R(\lambda, \lambda, 5)$ and $S(4 + \mu, -\mu, 3 + \mu)$, and make $\vec{RS}$ perpendicular to both directions. $\vec{RS} = (4 + \mu - \lambda, -\mu - \lambda, \mu - 2)$. With $\vec{u}$: $4 - 2\lambda = 0$, so $\lambda = 2$. With $\vec{v}$: $4 + \mu - \lambda + \mu + \lambda + \mu - 2 = 3\mu + 2 = 0$, so $\mu = -\frac{2}{3}$. The points are $(2, 2, 5)$ and $\left(\frac{10}{3}, \frac{2}{3}, \frac{7}{3}\right)$. If they put a brace between the cables, it goes there.

## Your turn

**Why does the angle between a line and a plane use a sine?** The normal is perpendicular to the plane, so the angle you get from the dot product is the complement of the one you want.

**How do you find the distance between two parallel planes?** Take a point of one of them and calculate its distance to the other with the formula for a point and a plane.

**What does the formula for the distance from a point to a line really calculate?** The height of a parallelogram: its area, given by the cross product, divided by its base, the length of the direction vector.

**When is it better to use a general point than a formula?** When you need the closest point itself, or the line that joins it with the given point, and not only the distance.

**What is the angle between two planes with perpendicular normals?** It is 90°, since the angle between two planes is the same as that between their normals.

## What to take away

Angles come from dot products: a cosine for two lines or two planes, and a sine for a line and a plane. The distance to a plane uses its equation, the distance to a line is an area divided by a base, and the distance between skew lines is a volume divided by an area. If you need the points as well, use general points and the condition of being perpendicular.
