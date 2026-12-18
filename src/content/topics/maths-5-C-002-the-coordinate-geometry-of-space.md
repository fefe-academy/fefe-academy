---
title: "The Coordinate Geometry of Space"
level: 5
subject: maths
unit: "C"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "One more axis and the plane becomes a space. And then every distance, every angle and every surface gets an equation."
---
And the plane gets two coordinates because it has two directions you can move in, and space gets three because you can also move up. And a point in space is written $(x, y, z)$, and the three axes are perpendicular to each other and meet at the origin.

And the distance formula generalizes without any change in its shape at all, and that is the striking thing about it.

## Distance, midpoint and section

And the distance between two points in three dimensions is:

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}
$$

And the midpoint is the average of the three coordinates, and a point that divides a line in the ratio $m:n$ is found by the **section formula**, which is the weighted average:

$$
P = \frac{nA + mB}{m + n}
$$

### Worked calculation: distance and midpoint

And $A = (1, 2, 3)$ and $B = (4, 6, 3)$. And the distance is $\sqrt{9 + 16 + 0} = 5$ units, and the midpoint is $\left(\frac{5}{2}, 4, 3\right) = (2.5, 4, 3)$.

And a point one third of the way from $A$ to $B$ is $A + \frac{1}{3}(B - A) = (1, 2, 3) + (1, \frac{4}{3}, 0) = (2, 3.33, 3)$.

## Planes

And a **plane** in three dimensions is a flat surface extending infinitely, and it needs three points to fix it, or one point and two directions in it. And the general equation is:

$$
Ax + By + Cz + D = 0
$$

And the **normal** to the plane is the vector $(A, B, C)$, and that is the key fact, because the normal is perpendicular to every line in the plane.

And the distance from a point to a plane has the same shape as the point-to-line formula in two dimensions:

$$
d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}
$$

### Worked calculation: the distance from a point to a plane

And the plane is $2x - y + 3z = 6$ and the point is $(1, 1, 1)$. And the numerator is $|2 - 1 + 3 - 6| = 2$, and the denominator is $\sqrt{4 + 1 + 9} = \sqrt{14} = 3.74$, and so the distance is $2/3.74 = 0.53$ units.

And the plane $z = 0$ is the $xy$-plane, and $x = 0$ is the $yz$-plane, and $y = 0$ is the $xz$-plane, and the coordinate planes divide space into eight **octants**.

## Spheres and cylinders

And a **sphere** with center $(h, k, l)$ and radius $r$ has the equation:

$$
(x - h)^2 + (y - k)^2 + (z - l)^2 = r^2
$$

And a circular **cylinder** with its axis along the $z$-axis has the equation $x^2 + y^2 = r^2$, with no $z$ term at all, because the cylinder extends infinitely in that direction.

### Worked calculation: the center of a sphere

And the sphere is $x^2 + y^2 + z^2 - 6x + 8y + 2z + 25 = 0$. And completing the square three times gives $(x-3)^2 + (y+4)^2 + (z+1)^2 = 1$, so the center is $(3, -4, -1)$ and the radius is 1. And the three squares have to add to a positive number, and if the constant were any larger the sphere would have no real points at all.

## The angle between a line and a plane

And the angle a line makes with a plane is the complement of the angle it makes with the plane's normal, and that gives a way to find it.

And the **direction ratios** of a line are the components of its direction vector, and the **direction cosines** are those components divided by the magnitude of the direction vector, and they satisfy $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$.

### Worked calculation: the angle between a line and a plane

And the line has direction $(1, 2, 2)$ and the plane is $2x - y + z = 5$. And the normal to the plane is $(2, -1, 1)$, whose magnitude is $\sqrt{6}$. And the magnitude of the line's direction is $\sqrt{9} = 3$.

And the angle $\phi$ between the line and the normal satisfies $\cos\phi = \frac{(1)(2) + (2)(-1) + (2)(1)}{3 \times \sqrt{6}} = \frac{2}{7.35} = 0.272$, so $\phi = 74.2$ degrees.

And the angle between the line and the plane is the complement, $90 - 74.2 = 15.8$ degrees.

## The angle between two planes

And the angle between two planes is the angle between their normals, and that gives a quick test for whether two planes are perpendicular, which is when their direction cosines along the common line multiply to zero.

## The cross-section idea

And a plane cutting a solid produces a cross-section, and in three dimensions the shape of that section depends on the angle of the cut, and that is a geometric fact with real consequences.

And a cut through a sphere is always a circle, and its radius is $\sqrt{r^2 - d^2}$ where $d$ is the distance from the center to the cutting plane.

And there is one more object worth meeting here, and it is the **ellipsoid**, the general case of which the sphere is the special one with all three semi-axes equal. And an ellipsoid with semi-axes $a$, $b$ and $c$ has the equation $\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1$, and its volume is $\frac{4}{3}\pi abc$, and the shape of a planet or a cell or an egg is somewhere on that family.

And that last fact has a consequence worth knowing, and it is that a plane at distance $d$ from the center of a sphere of radius $r$ cuts a circle of radius $\sqrt{r^2 - d^2}$, and the circle has the same center as the sphere projected onto the plane. And the volume of the spherical cap that is cut off then follows from integrating those circles.

## Where the sciences need this

And in physics the equipotential surfaces of a charge are spheres, and the equipotential surfaces of two charges are not, and the shape of those surfaces tells you about the field.

And in chemistry the surface of a catalyst is where the reaction happens, and the reason a finely divided catalyst works better than a lump is that it has far more surface area for the same mass of material.

And in astronomy the shape of a planet is very slightly oblate because it is rotating, and the flattening is measurable and it is one of the classical ways to measure the planet's rotation rate.

And in geology the orientation of a fault plane is measured by its strike and its dip, and the dip is an angle between the plane and the horizontal, and the geometry of the coordinate plane is what lets a geologist place that plane in three dimensions.

And in computing, a graphics engine stores the position of a vertex as three numbers and its orientation as a rotation matrix, and transforming a scene means multiplying those matrices together, and the whole of computer graphics is the vector algebra of this lesson applied a great many times.

## Your turn

**Find the distance between $(1, 0, 2)$ and $(4, 4, 5)$.** It is $\sqrt{9 + 16 + 9} = \sqrt{34} = 5.83$ units.

**Find the midpoint of $(0, 0, 0)$ and $(4, -2, 6)$.** It is $(2, -1, 3)$.

**What is the normal to the plane $3x + 2y - z = 5$?** It is $(3, 2, -1)$, and it is perpendicular to every line lying in the plane.

**Find the distance from the origin to the plane $x + 2y + 2z = 6$.** It is $\frac{6}{\sqrt{1+4+4}} = \frac{6}{3} = 2$ units.

**What is the equation of a sphere of radius 5 centered at the origin?** It is $x^2 + y^2 + z^2 = 25$.

## What to take away

Space needs three perpendicular coordinates and the distance formula simply gains a third squared term. And a plane is $Ax + By + Cz + D = 0$ with $(A, B, C)$ as its normal, and that normal is the handle for everything you want to know about the plane. And the sphere's equation is the distance formula set equal to a constant.
