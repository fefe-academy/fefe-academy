---
title: "The Coordinates of a Solid and How to Describe It"
level: 2
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Three numbers name a point in space, and three numbers can also describe a whole solid. This lesson is about coordinates in three dimensions."
---

In two dimensions you needed two numbers to name a point. And in three dimensions you need three, and the coordinate system works exactly as before except that there is a third axis, usually drawn pointing upward and usually called $z$.

And this lesson is about coordinates in space, and about the two ways of describing a solid with them: by its corners, and by the rules that say which points are inside it.

## The third axis

And a three-dimensional **Cartesian coordinate system** is built from three axes, which are mutually perpendicular lines through a common origin. And the horizontal plane is the $xy$-plane, the vertical plane facing you is the $xz$-plane, and the other one is the $yz$-plane. And the three planes divide space into eight regions called **octants**, just as the two axes divide a plane into four quadrants.

And the coordinates of a point are written as an ordered triple $(x, y, z)$, and the unit points on the axes are $(1, 0, 0)$, $(0, 1, 0)$ and $(0, 0, 1)$.

### Worked calculation: reading a point in space

And you are given the point $P = (3, -2, 5)$. And the $x$ coordinate says 3 units along the $x$-axis, the $y$ coordinate says 2 units back along the $y$-axis, and the $z$ coordinate says 5 units up. And so the point is 3 forward, 2 back and 5 up, and it lies in the octant where $x$ is positive, $y$ is negative and $z$ is positive.

## Distance in three dimensions

And the distance formula extends to three dimensions in the obvious way, because the geometry is still a right triangle.

$$
d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}
$$

### Worked calculation: distance between two points in space

And the two points are $A = (1, 2, 3)$ and $B = (4, 6, 3)$. And the differences are 3 in $x$, 4 in $y$ and 0 in $z$. And so the distance is $\sqrt{9 + 16 + 0} = \sqrt{25} = 5$ units.

$$
d = \sqrt{(4-1)^2 + (6-2)^2 + (3-3)^2} = \sqrt{9 + 16} = 5
$$

And you can see this is two applications of the Pythagorean theorem, once to make a flat triangle and once to make the spatial one.

## Describing a solid by its vertices

And the first way to describe a solid is by naming its corners, and then saying which faces join which corners. And a **cuboid** can be described by its two opposite corners, because once you have one corner and the opposite one, the other six are fixed.

### Worked calculation: a cuboid from two corners

And one corner of a cuboid is at $(1, 1, 1)$ and the opposite one at $(4, 3, 2)$. And so the cuboid has an $x$-extent of 3, a $y$-extent of 2 and a $z$-extent of 1, and its volume is 3 times 2 times 1, which is 6 cubic units. And its eight vertices are all the combinations of choosing $x$ from 1 and 4, $y$ from 1 and 3, and $z$ from 1 and 2.

## Describing a solid by inequalities

And the second way is more powerful, and it is the way that connects geometry to the rest of mathematics. And you describe a solid by giving the rules that say which points are inside it. And each rule is an **inequality**.

And so the cuboid above is described by $1 \le x \le 4$, $1 \le y \le 3$ and $1 \le z \le 2$, all three at once. And a point is in the solid if and only if it satisfies all three.

### Worked calculation: a solid described by inequalities

And consider the solid defined by $x \ge 0$, $y \ge 0$, $x + y \le 4$ and $0 \le z \le 2$. And in the $xy$-plane the region $x \ge 0$, $y \ge 0$, $x + y \le 4$ is a triangle with vertices at $(0, 0)$, $(4, 0)$ and $(0, 4)$, because the line $x + y = 4$ meets the axes at those points. And the solid is that triangle swept up through a height of 2 in $z$, so it is a triangular prism.

And its volume is the area of the triangle times the height. And the triangle has base 4 and height 4, so its area is 8, and the volume is 8 times 2, which is 16 cubic units.

$$
V = \tfrac{1}{2}(4)(4) \times 2 = 16 \text{ units}^3
$$

## Cross-sections

And one last idea ties this to the previous lesson. And a **cross-section** is what you see when you cut a solid with a plane. And a sphere cut through its center gives a circle, and a cylinder cut perpendicular to its axis gives a circle, and a cylinder cut along its axis gives a rectangle. And the cross-section of a solid by a plane is what lets you relate a three-dimensional object to the two-dimensional shapes you already know.

And this is the method that Archimedes used to find the area of a circle and the volume of a sphere, and it is still the method used in engineering to work out the strength of a structure from the shape of its cross-section.

## Other coordinate systems

And the Cartesian system is not the only way to find a place in space. And the **polar coordinates** in the plane use a distance from the origin and an angle, so the point 3 units away at 60 degrees is written $(3, 60^\circ)$ instead of $(1.5, 2.6)$.

And in three dimensions there is the **spherical** system, which uses a distance and two angles, and the **cylindrical** system, which uses a distance, an angle and a height. And these are worth knowing because they are the natural description for anything that is round. And the position of a point on the Earth is usually given in latitude and longitude, which is a spherical system with latitude measured from the equator and longitude from a line through the poles.

And the reason to keep both is efficiency of description. And a point near the pole of a sphere is described much more simply in spherical coordinates than in Cartesian ones, and that is not a cosmetic difference, because it is the difference between a well-conditioned calculation and a badly conditioned one.

## Your turn

**How many octants does three-dimensional space have?** Eight, one for each combination of signs of $x$, $y$ and $z$.

**How far apart are the points $(0, 0, 0)$ and $(2, 3, 6)$?** The distance is $\sqrt{4 + 9 + 36} = \sqrt{49} = 7$ units.

**What solid is described by $x \ge 0$, $y \ge 0$, $z \ge 0$ and $x + y + z \le 3$?** A tetrahedron, because the plane cuts the three axes at 3 and the region is the corner between the origin and that plane.

**A cuboid has opposite corners at $(0, 0, 0)$ and $(5, 4, 2)$. What is its volume?** The extents are 5, 4 and 2, so the volume is 40 cubic units.

**Why is the spherical coordinate system natural for describing a point on the Earth?** Because the Earth is a sphere, so a distance from the center and two angles describe a position with no awkwardness at the poles.

## What to take away

Three perpendicular axes and an ordered triple describe a point in space, and the distance formula extends the Pythagorean theorem to three dimensions. And a solid can be described either by its vertices or, more usefully, by the inequalities that say which points are inside it. And cross-sections are what connect a three-dimensional solid back to the flat shapes, which is how Archimedes got his results.
