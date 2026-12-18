---
title: "The Objects in Space and Their Properties"
level: 5
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Flat shapes have area and solid shapes have volume. The rules for the solids are worth knowing, because they are the shapes that everything physical is made of."
---
What does solid geometry study, and why are the properties of its objects worth memorizing? Solid geometry deals with the three-dimensional objects that everything you can see is actually made of, while plane geometry deals with flat figures; the objects are few enough to learn and their properties are regular enough to be worth memorizing, because the volume of a sphere or the surface area of a cylinder comes up in every quantitative science.

The vocabulary starts with the distinction between a **polyhedron**, whose faces are all flat polygons, and a **curved solid**, whose surface is curved. A cube is a polyhedron and a cylinder is not, and the two families have completely different formulas.

## Which solids are formed by rotating a plane shape?

Three solids are made by rotating a plane shape about an axis, and they are the **cylinder**, the **cone** and the **sphere**. Their properties follow from the shape being rotated.

A **cylinder** of radius $r$ and height $h$ has volume $V = \pi r^2 h$ and curved surface area $2\pi r h$, and the total surface area adds the two circular ends.

A **cone** of radius $r$ and height $h$ has volume $V = \frac{1}{3}\pi r^2 h$ and curved surface area $\pi r l$, where $l$ is the slant height, and $l = \sqrt{r^2 + h^2}$.

A **sphere** of radius $r$ has volume $V = \frac{4}{3}\pi r^3$ and surface area $A = 4\pi r^2$, and both of those are exact, which is remarkable, because the sphere is the shape whose volume is hardest to visualize.

### How do you calculate volumes and surface areas?

A sphere of radius 3 cm has volume $\frac{4}{3}\pi(27) = 36\pi = 113$ cm³ and surface area $4\pi(9) = 36\pi = 113$ cm². The numbers are equal in value, and that is a coincidence of units and not a fact.

A cone of radius 6 cm and height 8 cm has volume $\frac{1}{3}\pi(36)(8) = 96\pi = 302$ cm³, and its slant height is $\sqrt{36 + 64} = 10$ cm, so the curved surface area is $\pi(6)(10) = 60\pi = 188$ cm².

## What are the regular polyhedra?

There are exactly five **regular polyhedra**, the Platonic solids, and they are the only shapes made of identical regular polygons meeting at identical angles. They are the tetrahedron with 4 faces, the cube with 6, the octahedron with 8, the dodecahedron with 12 pentagonal faces, and the icosahedron with 20 triangular faces.

A **prism** is a solid with two identical polygonal ends joined by rectangles, and a **pyramid** has a polygonal base and triangular faces meeting at a single apex. The volume of a prism is the area of the base times the height, and the volume of a pyramid is a third of that.

### How do you calculate prism and pyramid volumes?

A prism with a triangular base of area 20 cm² and length 15 cm has volume $20 \times 15 = 300$ cm³. A pyramid with the same base and height has volume $\frac{1}{3} \times 300 = 100$ cm³.

The factor of one third is worth remembering, because it comes from slicing a pyramid into infinitely thin prisms whose cross-sections shrink linearly, and the average cross-sectional area is a third of the base.

## What does Euler's formula show about structure?

There is a beautiful fact that connects all the polyhedra, and it is **Euler's formula** for a convex polyhedron:

$$
V - E + F = 2
$$

$V$ is the number of vertices, $E$ the number of edges and $F$ the number of faces. For a cube that is $8 - 12 + 6 = 2$, and for a tetrahedron $4 - 6 + 4 = 2$, and it holds for every convex polyhedron you can build.

The formula is also a counting argument, and it is a good example of a theorem that is about structure rather than about measurement.

### How do you use Euler's formula?

A polyhedron has 10 faces and 16 edges. Euler's formula gives $10 - 16 + V = 2$, so $V = 8$. It tells you the number of vertices without any drawing.

## How can you find volume by dissection?

Every one of those volume formulas has the same origin, and it is worth seeing, because then you can derive the ones you do not know.

The idea is to build the solid up from thin slices. A cylinder cut into discs of thickness $dh$ has a slice of volume $\pi r^2 dh$, and adding them up gives $\pi r^2 h$. A cone cut into discs has slices of radius that shrink linearly from $r$ to 0, and the area of a disc of radius $x$ is $\pi x^2$, and the average of $x^2$ over a linear shrink from $r$ to 0 is $r^2/3$, and that is where the factor of one third comes from.

The sphere is the same argument taken further. A sphere cut into discs has slice radii that shrink as the square root of the height, and integrating that gives $\frac{4}{3}\pi r^3$, and Archimedes found this by a method of exhaustion two thousand years before the calculus made it routine.

## What are cross-sections?

Another fact that pays for itself is that a cross-section of a solid depends on the plane you cut it with. A cut through a cube can be a square, a rectangle, a regular hexagon, or an irregular polygon, and a cut through a sphere is always a circle.

This is why engineers care about cross-sections, because a beam cut by a plane at an angle is weaker than the same beam cut square.

## How are cylinders and cones represented in coordinates?

A cylinder with its axis along the $z$-axis has the equation $x^2 + y^2 = r^2$, with no $z$ term, because it goes on forever in that direction. A cylinder with its axis along some other direction is the same thing rotated, and it becomes a quadratic equation in $x$, $y$ and $z$ once you expand it out.

A cone with vertex at the origin and axis along $z$ has the equation $x^2 + y^2 = k^2 z^2$, and the constant $k$ is the ratio of the radius to the height, so it fixes the opening angle of the cone.

### How do you find the equation of a cone?

A cone with vertex at the origin, axis along $z$, and base radius 6 at height 8 has $k = \frac{6}{8} = 0.75$, so the equation is $x^2 + y^2 = 0.5625z^2$. You can check it by putting in the point $(6, 0, 8)$: $36 + 0 = 0.5625 \times 64 = 36$, which is right.

## Where do the sciences need this?

In chemistry the volume of a mole of gas is what the molar volume is, and it is $22.4$ liters per mole at standard conditions, and the shape of the container does not matter because the volume of a gas is not the volume of the solid liquid.

In physics the moment of inertia of a solid cylinder is $\frac{1}{2}mr^2$ and of a solid sphere is $\frac{2}{5}mr^2$, and the difference between those two numbers is the difference in how the mass is distributed, and it changes how a body rotates.

In biology the volume of a cell is what determines its surface-area-to-volume ratio, and that ratio is what limits how fast a cell can exchange material with its surroundings, and it is why large cells are usually divided into smaller ones.

## Your turn

**Find the volume of a cone of radius 5 cm and height 12 cm.** It is $\frac{1}{3}\pi(25)(12) = 100\pi = 314$ cm³.

**Find the total surface area of a cylinder of radius 4 cm and height 10 cm.** It is $2\pi rh + 2\pi r^2 = 80\pi + 32\pi = 112\pi = 352$ cm².

**A polyhedron has 12 vertices and 20 edges. How many faces does it have?** Euler's formula gives $12 - 20 + F = 2$, so $F = 10$.

**Why does a pyramid have a third of the volume of the prism with the same base and height?** Because its cross-sections shrink linearly from the base to the apex, and the average area of a linear shrink is a third of the original.

**What is the slant height of a cone with radius 5 cm and height 12 cm?** It is $\sqrt{25 + 144} = 13$ cm.

## What to take away

The solids of revolution have volumes that follow from rotating a plane shape, and the cone is a third of the corresponding cylinder. The Platonic solids are the only five regular ones, and Euler's formula $V - E + F = 2$ holds for every convex polyhedron. In the sciences these formulas turn a shape into a mass, an area or a moment of inertia.
