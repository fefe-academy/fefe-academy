---
title: "The Coordinate Geometry of Space"
level: 5
subject: maths
unit: "H"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Add one more axis and the plane becomes space. Distances, angles, planes and spheres can then all be described with equations."
---
How do coordinates describe points in space? On a flat surface two
numbers are enough, because there are two directions to move in. In
space you can also move up and down, so you need a third number. A point
is written $(x, y, z)$, and the three axes meet at right angles at the
origin.

The distance formula carries over from the plane almost unchanged. It
only gains one more term.

## How do distance, midpoint and section formulas work?

The distance between two points in three dimensions is:

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}
$$

The midpoint is the average of the two points, one coordinate at a time.
If a point $P$ divides the segment from $A$ to $B$ in the ratio $m:n$,
counted from $A$, the **section formula** gives it as a weighted
average:

$$
P = \frac{nA + mB}{m + n}
$$

### How do you calculate distance and midpoint?

Take $A = (1, 2, 3)$ and $B = (4, 6, 3)$. The distance is
$\sqrt{9 + 16 + 0} = 5$ units, and the midpoint is
$\left(\frac{5}{2}, 4, 3\right) = (2.5, 4, 3)$.

The point one third of the way from $A$ to $B$ divides the segment in
the ratio $1:2$, so it is
$\frac{2A + B}{3} = \left(2, \frac{10}{3}, 3\right)$, or about
$(2, 3.33, 3)$.

## What is a plane in three dimensions?

A **plane** in space is a flat surface that goes on forever. Three
points fix it, as long as they are not all on one line, and so does one
point with two directions that are not parallel. Its general equation
is:

$$
Ax + By + Cz + D = 0
$$

The vector $(A, B, C)$ is the **normal** of the plane. It is
perpendicular to every line in the plane, so it tells you which way the
plane faces.

The distance from a point $(x_0, y_0, z_0)$ to the plane has the same
form as the distance from a point to a line in two dimensions:

$$
d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}
$$

### How do you calculate point-to-plane distance?

The plane is $2x - y + 3z = 6$, or $2x - y + 3z - 6 = 0$, and the point
is $(1, 1, 1)$. The numerator is $|2 - 1 + 3 - 6| = 2$ and the
denominator is $\sqrt{4 + 1 + 9} = \sqrt{14} = 3.74$, so the distance is
$\frac{2}{3.74} = 0.53$ units.

The coordinate planes have the simplest equations of all. The $xy$-plane
is $z = 0$, the $yz$-plane is $x = 0$ and the $xz$-plane is $y = 0$.
Together they divide space into eight **octants**.

## What are spheres and cylinders?

A **sphere** with center $(h, k, l)$ and radius $r$ has the equation:

$$
(x - h)^2 + (y - k)^2 + (z - l)^2 = r^2
$$

A circular **cylinder** with its axis along the $z$-axis has the
equation $x^2 + y^2 = r^2$. There is no $z$ in it, because the surface
goes on forever in that direction.

### How do you find the center of a sphere?

The sphere is $x^2 + y^2 + z^2 - 6x + 8y + 2z + 25 = 0$. Completing the
square three times gives $(x-3)^2 + (y+4)^2 + (z+1)^2 = 1$, so the
center is $(3, -4, -1)$ and the radius is 1. A larger constant in the
original equation makes the sphere smaller. With 26 in place of 25 the
radius is zero and only the center is left, and above 26 there are no
points at all.

## What angle does a line make with a plane?

The angle between a line and a plane is 90 degrees minus the angle
between the line and the plane's normal. You can read the normal
straight from the equation of the plane, so this is the easy way to find
it.

The components of a line's direction vector are called its **direction
ratios**. If you divide them by the length of the vector you get the
**direction cosines**, which are the cosines of the angles that the line
makes with the three axes. They satisfy
$\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$.

### How do you calculate a line-plane angle?

The line has the direction $(1, 2, 2)$, whose length is $\sqrt{9} = 3$.
The plane is $2x - y + z = 5$, so its normal is $(2, -1, 1)$, whose
length is $\sqrt{6}$.

The angle $\phi$ between the line and the normal satisfies $\cos\phi = \frac{(1)(2) + (2)(-1) + (2)(1)}{3 \times \sqrt{6}} = \frac{2}{7.35} = 0.272$, so $\phi = 74.2$ degrees.

The angle between the line and the plane is the rest of the right angle,
$90 - 74.2 = 15.8$ degrees.

## What is the angle between two planes?

The angle between two planes is the angle between their normals. The
planes are perpendicular when the dot product of their normals is zero,
$A_1A_2 + B_1B_2 + C_1C_2 = 0$, and they are parallel when one normal is
a multiple of the other.

## What does a plane cutting a solid produce?

It produces a **cross-section**, and the shape depends on the angle of
the cut. A cylinder cut straight across gives a circle, and a cylinder
cut at a slant gives an ellipse.

A cut through a sphere always gives a circle. Its radius is
$\sqrt{r^2 - d^2}$, where $r$ is the radius of the sphere and $d$ is the
distance from its center to the cutting plane.

The piece that the plane slices off is called a **spherical cap**. If
you add up all the circles from the cut to the top of the sphere, you
find that a cap of height $h$ has the volume
$\frac{1}{3}\pi h^2(3r - h)$.

An **ellipsoid** is a sphere stretched by different amounts along three
perpendicular directions. With semi-axes $a$, $b$ and $c$ its equation
is $\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1$, and its
volume is $\frac{4}{3}\pi abc$. Planets are very close to ellipsoids. An
egg is not one, because it is narrower at one end and an ellipsoid is
the same at both.

## Where do the sciences need this?

In physics, the surfaces of equal potential around a single charge are
spheres. Around two charges they have more complicated shapes, and the
electric field is perpendicular to them everywhere, so they show you
which way it points.

In chemistry, a reaction on a solid catalyst happens at its surface. If
you cut a cube into eight smaller cubes, the volume stays the same and
the surface doubles, which is why catalysts are often used as fine
powders or as porous solids.

In astronomy, a planet that spins is slightly flattened at its poles.
The Earth's radius is about 21 kilometers larger at the equator than at
the poles, and Saturn, which is made mostly of hydrogen and helium and spins
in less than eleven hours, is flattened by about 10%.

In geology, the orientation of a fault is described by its **strike**,
the direction of a horizontal line on it, and its **dip**, the angle
between the fault and the horizontal. From those two angles a geologist
can work out the normal of the fault and place it in three dimensions.

In computing, a graphics program stores every corner of an object as
three numbers, and it moves or turns the whole object by multiplying
those numbers by a matrix. It does that for millions of points, many
times a second.

## Your turn

**What is the distance between $(1, 0, 2)$ and $(4, 4, 5)$?** The
differences are 3, 4 and 3, so it is
$\sqrt{9 + 16 + 9} = \sqrt{34} = 5.83$ units.

**What is the midpoint of $(0, 0, 0)$ and $(4, -2, 6)$?** You average
each pair of coordinates, which gives $(2, -1, 3)$.

**What is the normal to the plane $3x + 2y - z = 5$?** It is
$(3, 2, -1)$, and it is perpendicular to every line that lies in the
plane.

**How far is the origin from the plane $x + 2y + 2z = 6$?** It is
$\frac{|0 - 6|}{\sqrt{1+4+4}} = \frac{6}{3}$, which is 2 units.

**What is the equation of a sphere of radius 5 centered at the origin?**
It is $x^2 + y^2 + z^2 = 25$, because every point on it is 5 units from
the origin.

## What to take away

Space needs three coordinates, and the distance formula gains a third
squared term. A plane has the equation $Ax + By + Cz + D = 0$, and its
normal $(A, B, C)$ gives you its distance from any point and its angle
with lines and other planes. The equation of a sphere says that every
point on it is at the same distance from the center.
