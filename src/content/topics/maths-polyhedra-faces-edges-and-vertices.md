---
title: "Polyhedra: Faces, Edges and Vertices"
level: 1
subject: maths
unit: "Q"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Count the faces, the edges and the corners of any box, pyramid or diamond, and the same small number comes out every time. Meet the solids with flat sides, and the five perfect ones."
---
Take a die and count. It has 6 faces, 8 corners and 12 edges. Now calculate $6 + 8 - 12$. That's 2. Take a pyramid like the one at Giza: 5 faces, 5 corners, 8 edges. $5 + 5 - 8 = 2$. Take a cut diamond with 58 facets. You'd need patience for it, but the result is 2 again. Something's going on here. And it's strange that nobody had noticed until the year 1750, although people had been looking at such things for thousands of years.

## What is a polyhedron?

A **polyhedron** is a solid whose surface consists only of flat polygons. A die is one, and so is a brick, a tent, a house with a pointed roof. A ball isn't, and a can isn't either, because they have curved surfaces.

![A cube and a pyramid with their parts labeled: a face is one of the flat surfaces, an edge is where two faces meet, and a vertex is a corner where edges meet.](/figures/polyhedronparts.svg)

- A **face** is one of the flat surfaces.
- An **edge** is where two faces meet.
- A **vertex** is a corner. The plural is *vertices*.

At every vertex, at least three faces have to meet. With two, you couldn't close the corner. And the angles that meet there have to make **less** than 360° together. At exactly 360°, the corner would be flat, like a tiled floor.

## What did Euler see?

| Solid | Faces $F$ | Vertices $V$ | Edges $E$ | $F + V - E$ |
| --- | --- | --- | --- | --- |
| cube | 6 | 8 | 12 | 2 |
| pyramid with a square base | 5 | 5 | 8 | 2 |
| prism with a triangular base | 5 | 6 | 9 | 2 |
| prism with a hexagonal base | 8 | 12 | 18 | 2 |
| two square pyramids glued together | 8 | 6 | 12 | 2 |

$$
 F + V = E + 2 
$$

Leonhard Euler wrote it in a letter in 1750. It's true for every polyhedron without holes. (If you drill a square hole all the way through a block, like a picture frame, you get 0 instead of 2. So this little number even notices holes.)

**Example 1.** A polyhedron has 7 faces and 10 vertices. How many edges? $E = 7 + 10 - 2 = 15$.

**Example 2.** You don't have to count the edges one by one. A soccer ball of the classic kind has 12 pentagons and 20 hexagons. Together, they have $12 \times 5 + 20 \times 6 = 180$ sides. In every seam, two sides meet, so there are 90 edges. Faces: 32. So there are $90 + 2 - 32 = 60$ vertices. You've counted a soccer ball without holding one.

**Example 3.** Somebody says that they've built a polyhedron with 10 faces, 12 vertices and 21 edges. $10 + 12 - 21 = 1$. So they've counted wrong.

**Example 4.** What happens if you cut off a corner of a cube? The cut makes a new triangle. So there's one more face. The corner is gone, but three new ones have appeared: $8 - 1 + 3 = 10$ vertices. And three new edges: 15. $7 + 10 - 15 = 2$. Of course.

## Which are the perfect ones?

A polyhedron is **regular** if all its faces are the same regular polygon, and equally many of them meet at each vertex. Of regular *polygons* there are infinitely many. So how many regular polyhedra should there be? **Five.** Not one more.

![The five regular polyhedra: the tetrahedron with 4 triangles, the cube with 6 squares, the octahedron with 8 triangles, the dodecahedron with 12 pentagons and the icosahedron with 20 triangles.](/figures/platonic.svg)

| Name | Faces | Vertices | Edges |
| --- | --- | --- | --- |
| tetrahedron | 4 triangles | 4 | 6 |
| cube | 6 squares | 8 | 12 |
| octahedron | 8 triangles | 6 | 12 |
| dodecahedron | 12 pentagons | 20 | 30 |
| icosahedron | 20 triangles | 12 | 30 |

Why only five? Look at one corner. The angles there have to stay under 360°.

- Triangles (60°): 3, 4 or 5 of them. With 6, it's already 360°, so it's flat.
- Squares (90°): only 3, which makes 270°.
- Pentagons (108°): only 3, which makes 324°.
- Hexagons (120°): three make 360°. Flat. That's the end.

That gives $3 + 1 + 1 = 5$ possibilities. Each one of them exists.

They're called the **Platonic solids**, since Plato wrote about them. Look at the table again. The cube has 6 faces and 8 vertices, the octahedron has 8 faces and 6 vertices. If you mark the middle of each face of a cube and connect the marks, there's an octahedron sitting inside. The dodecahedron and the icosahedron are a pair of the same kind. Many dice for games are Platonic solids, because only with them is it clear that each side has the same chance.

**Example 5.** An icosahedron has 20 triangles. Sides: $20 \times 3 = 60$, so 30 edges. At each vertex, 5 triangles meet: $60 \div 5 = 12$ vertices. $20 + 12 - 30 = 2$.

Nature knows them too. Salt crystals are cubes, some crystals of fluorite are octahedra, and the shells of many viruses are built like an icosahedron, because that's how you get a nearly round container out of equal parts.

## Your turn

**What's the difference between a polyhedron and a cylinder?** A polyhedron has only flat faces. A cylinder has a curved surface, so it isn't one.

**What does Euler's formula say?** The number of faces plus the number of vertices is always 2 more than the number of edges, as long as there's no hole.

**A polyhedron has 9 faces and 16 edges. How many vertices?** It has 9, because 16 plus 2 minus 9 is 9.

**Why can't six equilateral triangles meet at the corner of a polyhedron?** Their angles make 360°, so they'd lie flat and there would be no corner.

**How many regular polyhedra are there?** Exactly five: tetrahedron, cube, octahedron, dodecahedron and icosahedron.

## What to take away

A polyhedron has flat faces, straight edges and corners called vertices. Without holes, faces plus vertices is always two more than edges. Because the angles at a corner have to stay under 360°, there are only five regular polyhedra.
