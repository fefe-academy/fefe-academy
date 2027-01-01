---
title: "The Distance Between Two Skew Lines"
level: 5
subject: maths
unit: "I"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two lines pass each other without meeting, and there's one shortest gap between them. Learn the formula with the triple product, where it comes from, and two other ways to check it."
---
Two airplanes cross on the radar screen. On the flat screen, their lines meet, and for a moment the controller's heart stops. But one's flying at 9,000 meters and the other one at 10,000. The lines don't touch. In space, that's the normal case: two lines chosen at random nearly never meet. The interesting question is how close they get, and the law wants to know that, too. At that height, they have to keep at least 300 meters apart.

## The idea

Put the two lines into **parallel planes**. Each pair of skew lines fits into exactly one such pair, like two pencils between two sheets of glass. The distance between the lines is the distance between the sheets.

The normal of the sheets is $\vec d\times\vec e$. Now take any connection $\overrightarrow{PQ}$ from one line to the other. Its shadow on this normal is the distance:

$$
\text{dist}(r, s) = \frac{\left|\left[\overrightarrow{PQ}, \vec d, \vec e\right]\right|}{|\vec d\times\vec e|}
$$

Or as a box: volume divided by base equals height.

![Two parallel sheets of glass with one pencil stuck to each, pointing in different directions. The gap between the sheets is the distance.](/figures/glasssheets.svg)

**Example 1.** $r: (1, 0, 0) + t(1, 1, 0)$, $s: (0, 0, 3) + u(1, 0, 1)$. $\overrightarrow{PQ} = (-1, 0, 3)$, $\vec d\times\vec e = (1, -1, -1)$, length $\sqrt3$. Triple product: $-1 + 0 - 3 = -4$. Distance: $\frac4{\sqrt3} = 2.31$. In the last lesson, you calculated that in two long steps with the common perpendicular. Here it took three lines.

**Example 2.** The edges of a cube with side $a$: one at the bottom in front and one at the top on the left side. They're skew, and their distance is $a$. And a **face diagonal** with a diagonal of a neighboring face? $r: t(1, 1, 0)$ and $s: (0, 0, a) + u(1, 0, -1)$: $\vec d\times\vec e = (-1, 1, -1)$; $\overrightarrow{PQ} = (0, 0, a)$: $\frac a{\sqrt3} = 0.577a$.

## First, the position

The formula is only for lines that **aren't parallel**. So before you start:

| Position | Distance |
| --- | --- |
| they cross | 0 (the triple product is 0) |
| skew | the formula above |
| parallel | point to line: $\frac{\lvert\overrightarrow{PQ}\times\vec d\rvert}{\lvert\vec d\rvert}$ |

**Example 3.** $r: (1, 2, 0) + t(2, 1, 2)$ and $s: (3, 0, 1) + u(4, 2, 4)$. Parallel! Then $\vec d\times\vec e = \vec0$, and the formula would say $\frac00$. So: $\overrightarrow{PQ} = (2, -2, 1)$, $\overrightarrow{PQ}\times(2, 1, 2) = (-5, -2, 6)$, length $\sqrt{65}$: $\frac{\sqrt{65}}3 = 2.69$.

## Two other ways

**With a plane.** Find the plane through $r$ that's parallel to $s$. Then the distance from any point of $s$ to this plane is what you want.

**Example 4.** As in Example 1: plane with the normal $(1, -1, -1)$ through $(1, 0, 0)$: $x - y - z = 1$. Distance of $(0, 0, 3)$: $\frac{|-3 - 1|}{\sqrt3} = \frac4{\sqrt3}$ ✓.

**With a minimum.** General points $R(t)$ and $S(u)$, and the length of $\overrightarrow{RS}$ as small as possible. You get the two equations of the common perpendicular. It's the longest way, but the only one that also tells you **where** the shortest gap is.

| You need | Take |
| --- | --- |
| only the distance | triple product |
| the distance and the plane anyway | point to plane |
| the two closest points | common perpendicular |

## With a parameter

**Example 5.** $r: (0, 0, 0) + t(1, 2, 2)$, $s: (k, 1, 0) + u(0, 1, 1)$. For which $k$ is the distance $\sqrt2$? $\vec d\times\vec e = (0, -1, 1)$, length $\sqrt2$. $\overrightarrow{PQ} = (k, 1, 0)$: triple product $-1$. Distance $\frac1{\sqrt2}$, whatever $k$ is! The answer: for none. Changing $k$ moves $s$ along inside its sheet of glass, and the gap stays the same.

**Example 6.** $r: (1, 0, 0) + t(0, 1, 1)$, $s: (0, 2, a) + u(1, 1, 0)$. $\vec d\times\vec e = (-1, 1, -1)$; $\overrightarrow{PQ} = (-1, 2, a)$: $1 + 2 - a = 3 - a$. Distance $\frac{|3 - a|}{\sqrt3}$. It's $2\sqrt3$ for $|3 - a| = 6$: $a = -3$ or $a = 9$. For $a = 3$, they cross.

## In the air

**Example 7.** Plane 1: from $(0, 0, 9)$ with the direction $(4, 3, 0)$; plane 2: from $(10, 0, 8)$ with $(0, 1, 0.1)$ (in km). $\vec d\times\vec e = (0.3, -0.4, 4)$, length $\sqrt{16.25} = 4.03$. $\overrightarrow{PQ} = (10, 0, -1)$: $3 - 4 = -1$. Distance of the **paths**: 0.248 km. That's less than 300 m, so it isn't allowed.

But are the airplanes there **at the same time**? That's a different question. For it, you need the times: $(4t, 3t, 9)$ and $(10, t, 8 + 0.1t)$ with the **same** $t$ (in minutes, say). $D^2 = (10 - 4t)^2 + (2t)^2 + (1 - 0.1t)^2 = 20.01t^2 - 80.2t + 101$: $t = 2.004$: $D^2 = 20.64$: 4.54 km. So no danger at all. The distance of the paths is the worst case, and the distance of the planes is what really happens.

![On a flat radar screen, two flight paths cross. Next to it, the same two paths in space, one well above the other, with the shortest gap marked.](/figures/radarcross.svg)

## Distances in one place

| From | To | Distance |
| --- | --- | --- |
| point | point | length of $\overrightarrow{PQ}$ |
| point | line | $\frac{\lvert\overrightarrow{AP}\times\vec d\rvert}{\lvert\vec d\rvert}$ |
| point | plane | $\frac{\lvert Ap_1 + Bp_2 + Cp_3 - D\rvert}{\lvert\vec n\rvert}$ |
| parallel line | plane | take a point of the line |
| parallel planes | | take a point of one of them |
| skew lines | | triple product over cross product |

Three of these are ratios of "how big is the thing" to "how big is its base". If you've forgotten the formula, draw the box.

## Your turn

**What does the numerator of the formula mean?** The volume of the box made of $\overrightarrow{PQ}$ and the two directions.

**Why doesn't the formula work for parallel lines?** The cross product of their directions is zero, and you'd divide by zero.

**The triple product is 0, but the lines aren't parallel. What follows?** They cross, and their distance is 0.

**Which method also gives you the closest points?** The common perpendicular with two general points.

**Two paths come within 250 m of each other. Do the airplanes come that close?** Not necessarily. They'd have to be at those points at the same time.

## What to take away

Box volume divided by base area: the triple product over the length of the cross product. Check first that the lines aren't parallel.
