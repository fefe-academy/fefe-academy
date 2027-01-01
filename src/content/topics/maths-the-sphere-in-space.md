---
title: "The Sphere in Space"
level: 5
subject: maths
unit: "I"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "All the points at the same distance from a center. Learn to read its equation, to find tangent planes and to cut it with planes and lines."
---
Soap bubbles are lazy. A bubble holds a certain amount of air and wants as little skin as possible, and there's one shape that manages this better than every other. Planets look like that, too, as soon as they're big enough, and so do drops of mercury. In space with coordinates, this perfect shape needs just a center, a radius and the theorem of Pythagoras, twice.

## The equation

$$
(x - a)^2 + (y - b)^2 + (z - c)^2 = r^2
$$

**Example 1.** Center $C(1, -2, 3)$, radius 4: $(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 16$. Multiplied out: $x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0$.

**Backward:** complete three squares. **Example 2.** $x^2 + y^2 + z^2 - 4x + 2y - 6z + 5 = 0$: $(x - 2)^2 + (y + 1)^2 + (z - 3)^2 = 4 + 1 + 9 - 5 = 9$: $C(2, -1, 3)$, $r = 3$.

It's only a sphere if the three squares have the **same** factor, there are no terms like $xy$, and the number on the right is positive. $x^2 + y^2 + z^2 + 2x + 4 = 0$ gives $r^2 = -3$: that's nothing at all.

**Example 3.** The sphere with the diameter $AB$, $A(1, 0, 2)$, $B(3, 4, 6)$: center $(2, 2, 4)$, $r = \frac12\sqrt{4 + 16 + 16} = 3$. Or directly: for a point $P$ on it, the angle at $P$ is a right one (Thales!): $(x - 1)(x - 3) + y(y - 4) + (z - 2)(z - 6) = 0$.

![A soap bubble with its center, one radius arrow and three coordinate axes. A right triangle inside shows how the radius is made of the three coordinates.](/figures/soapsphere.svg)

## Sphere and plane

It depends only on the distance $d$ from the center to the plane.

| | Position |
| --- | --- |
| $d > r$ | they don't meet |
| $d = r$ | the plane touches in one point |
| $d < r$ | a circle with the radius $\rho = \sqrt{r^2 - d^2}$ |

**Example 4.** Sphere with $C(2, -1, 3)$, $r = 3$; plane $x + 2y + 2z = 9$. $d = \frac{|2 - 2 + 6 - 9|}3 = 1$. They cut in a circle with $\rho = \sqrt{9 - 1} = 2.83$. Its center is the foot of the perpendicular: $(2, -1, 3) + t(1, 2, 2)$: $6 + 9t = 9$: $t = \frac13$: $\left(\frac73, -\frac13, \frac{11}3\right)$.

![An orange cut by a plane. The cut is a circle, and a right triangle connects the center of the orange, the center of the cut and its edge.](/figures/slicedorange.svg)

**Example 5.** On Earth, every parallel of latitude is such a circle. At the latitude of $40^\circ$, $d = r\sin40^\circ$ and $\rho = r\cos40^\circ = 4880$ km. Only if the plane goes through the center is the circle as large as possible. Airplanes fly along these great circles, because they're the shortest paths.

## Tangent planes

The radius to the point of contact is **perpendicular** to the tangent plane. So it's the normal.

**Example 6.** Sphere $(x - 1)^2 + y^2 + (z + 2)^2 = 14$, point $T(3, 1, 1)$. On it? $4 + 1 + 9 = 14$ ✓. Normal: $\overrightarrow{CT} = (2, 1, 3)$: $2x + y + 3z = 10$.

**Example 7.** The tangent planes of $x^2 + y^2 + z^2 = 9$ that are parallel to $2x - y + 2z = 1$: $2x - y + 2z = D$, $\frac{|D|}3 = 3$: $D = \pm9$. They touch at $\pm(2, -1, 2)$.

**Example 8.** The sphere around $C(1, 2, 3)$ that touches $2x + 2y - z = 12$: $r = \frac{|2 + 4 - 3 - 12|}3 = 3$.

## Sphere and line

Put the parametric form into the sphere. You get a quadratic equation in $t$: two solutions, one or none.

**Example 9.** $r: (1, 0, 0) + t(1, 1, 1)$ and $x^2 + y^2 + z^2 = 9$: $(1 + t)^2 + 2t^2 = 9$: $3t^2 + 2t - 8 = 0$: $t = \frac43$ or $t = -2$. Points $\left(\frac73, \frac43, \frac43\right)$ and $(-1, -2, -2)$.

GPS does this with spheres. Each satellite tells your phone how far away it is, so you're on a sphere around it. Two spheres meet in a circle, and the third one cuts this circle in two points. One of them is out in space, and the other one is you. (The fourth satellite corrects your cheap clock.)

## Four points make a sphere

**Example 10.** Through $O(0, 0, 0)$, $A(2, 0, 0)$, $B(0, 4, 0)$, $C(0, 0, 6)$. $x^2 + y^2 + z^2 + Dx + Ey + Fz = 0$: $4 + 2D = 0$, $16 + 4E = 0$, $36 + 6F = 0$: $D = -2$, $E = -4$, $F = -6$. Center $(1, 2, 3)$, $r = \sqrt{14}$.

Four points that aren't in one plane determine exactly one sphere. The squares cancel when you subtract two equations, and what's left is a **linear** system. It's the same trick that the phone uses.

**Example 11.** Two spheres: $x^2 + y^2 + z^2 = 25$ and $(x - 6)^2 + y^2 + z^2 = 13$. Subtract: $12x - 36 = 12$: $x = 4$. They meet in a circle in the plane $x = 4$ with $\rho = \sqrt{25 - 16} = 3$.

## The closest and the farthest point

**Example 12.** $P(5, 1, 7)$ and the sphere with $C(2, 1, 3)$, $r = 2$. $|CP| = \sqrt{9 + 16} = 5$. The closest point is $5 - 2 = 3$ away, the farthest $5 + 2 = 7$. Closest point: $C + \frac25(3, 0, 4) = (3.2, 1, 4.6)$. You only have to walk along the line to the center.

**Example 13.** How long is the tangent from $P$ to the sphere? The right triangle: $\sqrt{25 - 4} = 4.58$. And that's the distance to the **horizon**, too. From a lighthouse 50 m high: $\sqrt{(R + h)^2 - R^2} \approx \sqrt{2Rh} = 25.2$ km.

## Your turn

**How do you find the center from $x^2 + y^2 + z^2 - 6x + 8z = 0$?** Complete the squares: $C(3, 0, -4)$, with radius 5.

**When does a plane touch a sphere?** When its distance from the center equals the radius.

**What's the normal of the tangent plane at $T$?** The vector from the center to $T$.

**What radius does the circle have when a plane cuts the sphere?** $\sqrt{r^2 - d^2}$, where $d$ is the distance from the center to the plane.

**How many points determine a sphere?** Four that aren't in one plane.

## What to take away

Center and radius are everything. Compare the radius with the distance from the center, and use the right triangle of r, d and the circle's radius.
