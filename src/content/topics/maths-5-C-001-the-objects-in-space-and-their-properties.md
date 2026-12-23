---
title: "Objects in Space and Their Properties"
level: 5
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Flat shapes have an area, and solid ones have a volume and a surface as well. A handful of formulas covers most of the solids you will ever need."
---
What does solid geometry study, and why are the properties of its
objects worth memorizing? Solid geometry is about shapes with three
dimensions, such as boxes, cylinders and spheres. There are only a few
basic ones, and their volumes and surface areas come up in every
quantitative science, so it pays to know them well.

The first distinction is between a **polyhedron**, whose faces are all
flat polygons, and a **curved solid**, which has at least one curved
surface. A cube is a polyhedron and a cylinder is not, because its side
is curved.

## Which solids are formed by rotating a plane shape?

Three familiar solids are made by spinning a plane shape around an axis.
A rectangle spun around one of its sides gives a **cylinder**, a right
triangle spun around one of its legs gives a **cone**, and a half circle
spun around its diameter gives a **sphere**.

A cylinder of radius $r$ and height $h$ has the volume $V = \pi r^2 h$.
Its curved surface has an area of $2\pi r h$, and the two circular ends
add another $2\pi r^2$.

A cone of radius $r$ and height $h$ has the volume
$V = \frac{1}{3}\pi r^2 h$. Its curved surface has an area of $\pi r l$,
where $l = \sqrt{r^2 + h^2}$ is the **slant height**, the distance from
the tip to the edge of the base.

A sphere of radius $r$ has the volume $V = \frac{4}{3}\pi r^3$ and the
surface area $A = 4\pi r^2$. Archimedes proved that a sphere fills
exactly two thirds of the smallest cylinder that contains it.

### How do you calculate volumes and surface areas?

A sphere with a radius of 3 cm has a volume of
$\frac{4}{3}\pi(27) = 36\pi = 113$ cm³ and a surface area of
$4\pi(9) = 36\pi = 113$ cm². The two numbers match only because the
radius is exactly 3 of the units being used. In millimeters they would
be completely different.

A cone with a radius of 6 cm and a height of 8 cm has a volume of
$\frac{1}{3}\pi(36)(8) = 96\pi = 302$ cm³. Its slant height is
$\sqrt{36 + 64} = 10$ cm, so its curved surface has an area of
$\pi(6)(10) = 60\pi = 188$ cm².

## What are the regular polyhedra?

A **regular polyhedron** has the same regular polygon for every face,
and the same number of faces meets at every corner. If you leave out
star-shaped solids that cave inward, there are exactly five, known as
the **Platonic solids**. They are the tetrahedron with 4 triangular
faces, the cube with 6 squares, the octahedron with 8 triangles, the
dodecahedron with 12 pentagons and the icosahedron with 20 triangles.

A **prism** has two identical, parallel polygons as its ends, and the
faces that join them are rectangles when the prism stands upright. A
**pyramid** has a polygon as its base and triangular faces that meet at
a single point, the **apex**. The volume of a prism is the area of its
base times its height, and the volume of a pyramid is a third of that.

### How do you calculate prism and pyramid volumes?

A prism with a triangular base of 20 cm² and a length of 15 cm has a
volume of $20 \times 15 = 300$ cm³. A pyramid with the same base and a
height of 15 cm has a volume of $\frac{1}{3} \times 300 = 100$ cm³.

You can see where the third comes from if you slice the pyramid parallel
to its base. Halfway up, the sides of the slice are half as long as
those of the base, so its area is only a quarter. The area of a slice
falls with the square of its distance from the apex, and the average of
that square over the whole height is exactly one third.

## What does Euler's formula say?

One simple fact connects all the convex polyhedra, the ones without any
dents. It is called **Euler's formula**:

$$
V - E + F = 2
$$

Here $V$ is the number of vertices, $E$ is the number of edges and $F$
is the number of faces. A cube gives $8 - 12 + 6 = 2$, a tetrahedron
gives $4 - 6 + 4 = 2$, and every other convex polyhedron gives 2 as
well.

Nothing in the formula depends on lengths or angles. It only counts how
the corners, edges and faces are joined, so a long thin box gives the
same result as a cube.

### How do you use Euler's formula?

A convex polyhedron has 10 faces and 16 edges. Euler's formula gives
$V - 16 + 10 = 2$, so it has $V = 8$ vertices, and you know that without
drawing it.

## How can you find a volume by slicing?

All of these volume formulas come from the same idea, and once you know
it you can work out volumes that you have never seen a formula for.

You build the solid from thin slices. If you cut a cylinder into disks
of thickness $dh$, each one has a volume of $\pi r^2\, dh$, and adding
them up gives $\pi r^2 h$. In a cone the radius of the disks shrinks
steadily from $r$ to 0, so their areas shrink with the square of the
distance from the tip. The average of that square is one third, which
gives $\frac{1}{3}\pi r^2 h$.

The sphere works in the same way. At a height $h$ above the center, the
Pythagorean theorem gives a disk of radius $\sqrt{r^2 - h^2}$, so its
area is $\pi(r^2 - h^2)$. Adding up the disks from the bottom to the top
gives $\frac{4}{3}\pi r^3$. Archimedes found this almost two thousand
years before calculus made it routine.

## What are cross-sections?

A **cross-section** is the flat shape you see when you cut a solid with
a plane, and it depends on where and how you cut. A cut through a cube
can give a triangle, a square, a rectangle, a regular hexagon or another
polygon. A cut through a sphere always gives a circle.

Engineers care about cross-sections because the shape of a beam's
section decides how much the beam bends. A steel I-beam has most of its
material far from the middle, so it is much stiffer than a square bar
with the same amount of steel.

## How are cylinders and cones represented in coordinates?

A cylinder with its axis along the $z$-axis has the equation
$x^2 + y^2 = r^2$. There is no $z$ in it, because the surface goes on
forever in that direction. A cylinder that points in some other
direction is the same surface rotated, and its equation is still
quadratic in $x$, $y$ and $z$.

A cone with its tip at the origin and its axis along the $z$-axis has
the equation $x^2 + y^2 = k^2 z^2$. The constant $k$ is the radius
divided by the height, so it tells you how wide the cone opens.

### How do you find the equation of a cone?

A cone with its tip at the origin and its axis along the $z$-axis has a
radius of 6 at a height of 8. That gives $k = \frac{6}{8} = 0.75$, so
the equation is $x^2 + y^2 = 0.5625z^2$. The point $(6, 0, 8)$ is on the
rim, and it fits, because $36 + 0 = 0.5625 \times 64 = 36$.

## Where do the sciences need this?

In chemistry, a mole of almost any gas takes up about 22.4 liters at 0
°C and 1 atm. A gas spreads out to fill whatever holds it, so its volume
is the volume of the container, whatever shape that has.

In physics, a solid cylinder spinning around its axis has a moment of
inertia of $\frac{1}{2}mr^2$, and a solid sphere has $\frac{2}{5}mr^2$.
The sphere has less because more of its mass lies close to the axis, and
for that reason a ball beats a cylinder in a race down a slope.

In biology, the ratio of surface area to volume limits how fast a cell
can exchange material with its surroundings. The ratio falls as a cell
grows, and it depends on the shape as well. A long, flat or folded cell
has far more surface than a round one with the same volume, and many
large cells have shapes like that.

## Your turn

**What is the volume of a cone with a radius of 5 cm and a height of 12
cm?** It is $\frac{1}{3}\pi(25)(12) = 100\pi$, which is about 314 cm³.

**What is the total surface area of a cylinder with a radius of 4 cm and
a height of 10 cm?** The side and the two ends give
$2\pi rh + 2\pi r^2 = 80\pi + 32\pi = 112\pi$, which is about 352 cm².

**A convex polyhedron has 12 vertices and 20 edges. How many faces does
it have?** Euler's formula gives $12 - 20 + F = 2$, so it has $F = 10$
faces.

**Why does a pyramid have a third of the volume of the prism with the
same base and height?** Because the area of its slices falls with the
square of the distance from the apex, and the average of that square
over the height is one third.

**What is the slant height of a cone with a radius of 5 cm and a height
of 12 cm?** The radius, the height and the slant height make a right
triangle, so it is $\sqrt{25 + 144} = 13$ cm.

## What to take away

Spinning a plane shape around an axis gives a cylinder, a cone or a
sphere, and a cone has a third of the volume of the cylinder with the
same base and height. There are five Platonic solids, and Euler's
formula $V - E + F = 2$ holds for every convex polyhedron. You can find
a volume by slicing a solid and adding up the slices. In the sciences,
these formulas turn a shape into a mass, a surface or a moment of
inertia.
