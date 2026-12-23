---
title: "The Coordinates of a Solid and How to Describe It"
level: 2
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Three numbers name a point in space, and three numbers can also describe a whole solid. This lesson is about coordinates in three dimensions."
---

How do coordinates work in three dimensions? On a flat surface two
numbers name a point, and in space you need three. The system works just
as before, with a third axis that usually points upward and is called
$z$.

This lesson is about coordinates in space, and about the two ways of describing a solid with them: by its corners, and by the rules that say which points are inside it.

## What is the third axis?

A three-dimensional **Cartesian coordinate system** has three axes that
meet at right angles at a common origin. The $x$-axis and the $y$-axis
lie in the horizontal plane, called the $xy$-plane, and the $z$-axis
stands straight up. The other two planes, the $xz$-plane and the
$yz$-plane, are vertical. Together the three planes divide space into
eight regions called **octants**, just as two axes divide a plane into
four quadrants.

The coordinates of a point are written as an ordered triple $(x, y, z)$, and the unit points on the axes are $(1, 0, 0)$, $(0, 1, 0)$ and $(0, 0, 1)$.

### How do you read a point in space?

Take the point $P = (3, -2, 5)$. From the origin, go 3 units along the
$x$-axis, then 2 units in the negative $y$ direction, and then 5 units
up. The point lies in the octant where $x$ is positive, $y$ is negative
and $z$ is positive.

## How do you find distance in three dimensions?

The distance formula gets one more term under the square root.

$$
d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}
$$

### How do you find the distance between two points in space?

The two points are $A = (1, 2, 3)$ and $B = (4, 6, 15)$. The differences
are 3 in $x$, 4 in $y$ and 12 in $z$.

$$
d = \sqrt{(4-1)^2 + (6-2)^2 + (15-3)^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13
$$

This is the Pythagorean theorem used twice. The 3 and the 4 give a
diagonal of 5 across the floor, and that 5 with the height of 12 gives 13.

## How do you describe a solid by its vertices?

The first way to describe a solid is to name its corners and say which
of them each face joins. A box whose edges run parallel to the axes
needs only two opposite corners, because they fix the other six. A
tilted box needs more, because many different boxes share the same
diagonal.

### How do you describe a box by two corners?

One corner of a box is at $(1, 1, 1)$ and the opposite one is at
$(4, 3, 2)$, and its edges are parallel to the axes. The box is 3 long
in the $x$ direction, 2 in the $y$ direction and 1 in the $z$ direction,
so its volume is 3 times 2 times 1, which is 6 cubic units. Its eight
vertices are all the combinations of $x$ equal to 1 or 4, $y$ equal to 1
or 3, and $z$ equal to 1 or 2.

## How do you describe a solid by inequalities?

The second way is more powerful. You give the rules that say which
points are inside the solid, and each rule is an **inequality**.

The box above is described by $1 \le x \le 4$, $1 \le y \le 3$ and
$1 \le z \le 2$, all three at once. A point is in the solid only if it
satisfies every one of them.

### How do you recognize a solid from its inequalities?

Consider the solid defined by $x \ge 0$, $y \ge 0$, $x + y \le 4$ and $0 \le z \le 2$. In the $xy$-plane the region $x \ge 0$, $y \ge 0$, $x + y \le 4$ is a triangle with vertices at $(0, 0)$, $(4, 0)$ and $(0, 4)$, because the line $x + y = 4$ meets the axes at those points. The solid is that triangle swept up through a height of 2 in $z$, so it is a triangular prism.

Its volume is the area of the triangle times the height. The triangle has base 4 and height 4, so its area is 8, and the volume is 8 times 2, which is 16 cubic units.

$$
V = \tfrac{1}{2}(4)(4) \times 2 = 16 \text{ units}^3
$$

## What is a cross-section?

A **cross-section** is the flat shape you get when you cut a solid with
a plane. Any plane that cuts through a sphere gives a circle. A cylinder
cut straight across gives a circle as well, and a cylinder cut along its
axis gives a rectangle. Cross-sections connect a solid to the flat
shapes you already know.

Archimedes used slices like these to find the volume of a sphere. He
compared each slice of the sphere with slices of a cone and a cylinder,
and the way the areas matched gave him the answer. Engineers still work
with cross-sections, because the shape of a beam's cross-section decides
how much the beam bends.

## What other coordinate systems are there?

The Cartesian system is not the only way to name a point. In the plane,
**polar coordinates** use the distance from the origin and an angle, so
the point 3 units away at 60 degrees is written $(3, 60^\circ)$ instead
of $(1.5, 2.6)$.

In space there are two common systems for round things. **Cylindrical**
coordinates use a distance from an axis, an angle and a height.
**Spherical** coordinates use a distance from a center and two angles. A
place on the Earth is described in nearly the same way, with a latitude
measured from the equator and a longitude measured around from Greenwich
in London.

Each system has its weak spots. At the poles longitude loses its
meaning, because every line of longitude passes through them, and close
to a pole a short step can change the longitude by a large amount.
Cartesian coordinates have no such problem, so calculations near the
poles are often done with them instead.

## Your turn

**How many octants do the three coordinate planes make?** They make
eight, one for each combination of signs of $x$, $y$ and $z$.

**How far is the point $(2, 3, 6)$ from the origin?** The distance is
$\sqrt{4 + 9 + 36} = \sqrt{49}$, which is 7 units.

**What solid is described by $x \ge 0$, $y \ge 0$, $z \ge 0$ and
$x + y + z \le 3$?** It is a tetrahedron. The last rule cuts off a
corner of space with a plane that meets each axis at 3.

**A box with its edges parallel to the axes has opposite corners at
$(0, 0, 0)$ and $(5, 4, 2)$. What is its volume?** Its sides are 5, 4
and 2, so its volume is 40 cubic units.

**Why do two angles name a place on the Earth so well, and where do they
become awkward?** Every point of the surface is nearly the same distance
from the center, so two angles are enough. They become awkward at the
poles, where longitude has no meaning.

## What to take away

Three perpendicular axes and an ordered triple describe a point in
space, and the distance formula extends the Pythagorean theorem to three
dimensions. A solid can be described by its corners or by the
inequalities that its points satisfy. Cross-sections connect a solid to
flat shapes, which is how Archimedes found the volume of a sphere. For
round things, a distance and some angles are often more convenient than
three straight distances.
