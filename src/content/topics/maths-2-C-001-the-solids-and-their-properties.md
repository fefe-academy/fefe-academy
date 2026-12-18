---
title: "The Solids and Their Properties"
level: 2
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A cube, a cylinder and a pyramid are built from the same handful of numbers: faces, edges, vertices, surface area and volume. Here is how they work."
---

A cube has 6 faces, 12 edges and 8 vertices. And so does a square-based pyramid, except it has 5 faces and 5 vertices and 8 edges. And you can work out one of those numbers from the others, and that is because the counting is constrained in a very specific way.

And this lesson is about the solids: how they are named, how many faces, edges and vertices they have, and the formulas for their volume and surface area.

## Naming the parts

And a **solid** is a three-dimensional shape, and it is built from flat **faces** joined along **edges**, and the corners where edges meet are **vertices**. And a **polyhedron** is any solid made entirely of flat polygonal faces.

And some solids have special names because they are so common. And a **prism** is a solid with two identical parallel faces, called the bases, joined by parallelogram sides. And a **cuboid** is a rectangular prism, and a **cube** is a prism whose faces are all squares. And a **pyramid** has one polygonal base and triangular faces meeting at a single point above it, the **apex**. And a **cylinder** has two circular bases and a curved side. And a **cone** has one circular base and a curved surface meeting at an apex. And a **sphere** has no faces at all, because its whole surface is curved.

## Euler's formula

And here is the constraint that governs all of them. And for any polyhedron, the number of faces plus the number of vertices is always two more than the number of edges. And this is **Euler's formula**:

$$
F + V = E + 2
$$

And for the cube it gives $6 + 8 = 12 + 2$, which is 14 on both sides, and it works. And for a square-based pyramid it gives $5 + 5 = 8 + 2$, which is 10 on both sides.

### Worked calculation: finding the missing number

And you are told a prism has 7 faces, and you want the number of edges. And a prism with $n$ sides on its base has $n + 2$ faces, 2 bases of $n$ sides each, and $n$ edges joining them, so $3n$ edges. And a prism with 7 faces has 5-sided bases, so it has $5 \times 3 = 15$ edges. And Euler's formula confirms it: $7 + 10 = 15 + 2$, and $17 = 17$.

## The five Platonic solids

And there are only five polyhedra in which every face is the same regular polygon and the same number of faces meet at every vertex. And they are the **Platonic solids**, and they were cataloged by Plato, and they have been known since the time of the Pythagoreans. And they are the tetrahedron, the cube, the octahedron, the dodecahedron and the icosahedron, and they are the only convex polyhedra that tile space perfectly.

And the reason only five exist is a counting argument. And if each face has $p$ sides and $q$ faces meet at each vertex, then $1/p + 1/q$ must exceed $1/2$, and the integer solutions of that inequality are exactly the five solids.

## Volume

And **volume** measures the space inside. And the formulas come from the same idea as before, from counting how many unit cubes fit, and the general shape of most of them is base area times height.

And a cuboid with sides $l$, $w$ and $h$ has volume $lwh$, and a cube of side $a$ has volume $a^3$. And a prism has volume $Bh$, where $B$ is the area of the base. And a pyramid has one third of that, $V = \frac{1}{3}Bh$. And a cylinder has volume $\pi r^2 h$. And a cone has one third of that, $V = \frac{1}{3}\pi r^2 h$. And a sphere has volume $\frac{4}{3}\pi r^3$.

### Worked calculation: a cylinder and a cone

And a cylindrical tank has a radius of 0.5 m and a height of 1.2 m, and its volume is $\pi \times 0.5^2 \times 1.2$, which is about 0.94 cubic meters, which is 940 liters.

And a cone with the same radius and height has one third of that, about 0.31 cubic meters, about 313 liters. And the reason for the third is geometric, and it comes from **Cavalieri's principle**, which says that a cone and a cylinder of the same base and height contain equal numbers of slices if you compare the average cross-section, and since the average cross-sectional area of the cone is one third that of the cylinder, the volume is one third too.

$$
V_{\text{cone}} = \tfrac{1}{3}\pi r^2 h \approx 0.31 \text{ m}^3
$$

## Surface area

And **surface area** measures the total area of the outside, and it is what you need when you are painting, cladding or wrapping something. And for a cuboid of sides $l$, $w$ and $h$, it is $2(lw + lh + wh)$, because there are two faces of each of the three kinds.

And for a cylinder, the curved surface unrolls into a rectangle of width equal to the circumference and height equal to the cylinder's height, so the curved area is $2\pi rh$, and adding the two circular ends gives $2\pi r^2$, and the total is $2\pi r(r + h)$.

And for a sphere the surface area is $4\pi r^2$, which is interesting because it is exactly the area of four great circles of the same radius, and that fact is what Archimedes discovered and what he used to prove that the sphere is the shape that encloses the greatest volume for a given surface area.

### Worked calculation: surface area of a cylinder

And a cylinder has radius 0.5 m and height 1.2 m. And the total surface area is $2\pi r(r+h)$, which is $2\pi \times 0.5 \times 1.7$, which is about 5.34 square meters.

$$
A = 2\pi r(r+h) = 2\pi(0.5)(1.7) \approx 5.34 \text{ m}^2
$$

## Nets, and why they matter

And a **net** is the flat pattern you cut a solid into so that you can fold it up. And every solid has nets, and the number of distinct nets varies: a cube has eleven, and a tetrahedron has two, and a square pyramid has eight.

And nets matter for two reasons. And the first is that they are how you make things, since a cardboard box is a net with glue added. And the second is that a net is the bridge between the surface area formula and the shape, because you can count the faces in the net and check that the area of the net equals the total surface area of the solid.

And they are also a good test of whether you understand the solid. And to draw a valid net you have to know which faces are adjacent and which are opposite, and a net that folds up with two faces overlapping tells you at once that you got an adjacency wrong.

## Your turn

**How many faces, edges and vertices has a triangular prism?** Five faces, nine edges and six vertices, and Euler's formula checks it: 5 + 6 = 9 + 2.

**What is the volume of a pyramid whose base area is 24 square meters and whose height is 9 meters?** One third of 24 times 9, which is 72 cubic meters.

**Why is a cone's volume one third of a cylinder's with the same base and height?** Because the average cross-section of a cone is one third of the base area, and Cavalieri's principle turns that into a volume ratio.

**A sphere has radius 3 cm. What is its volume?** $\frac{4}{3}\pi \times 27 = 36\pi$, which is about 113 cubic centimeters.

**A cube has surface area 150 square centimeters. What is its volume?** Six faces, so each is 25 square centimeters, so the side is 5 cm, and the volume is 125 cubic centimeters.

## What to take away

Every solid is built from faces, edges and vertices, and Euler's formula $F + V = E + 2$ constrains them. Volume is base area times height, with a third of that for a pyramid or a cone, and surface area comes from unrolling the curved parts. And only five polyhedra have all faces identical and all vertices alike, and they are the Platonic solids.
