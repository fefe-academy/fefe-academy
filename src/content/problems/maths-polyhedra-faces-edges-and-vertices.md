---
topic: "maths-polyhedra-faces-edges-and-vertices"
---

### 1. Count

How many faces, vertices and edges has (a) a pyramid with a pentagon as its base; (b) a prism with a pentagon as its base?

<details>
<summary>Solution</summary>

(a) 6, 6, 10. (b) 7, 10, 15. Check: 2 each time.

</details>

### 2. A house

A house is a box with a prism-shaped roof on top (the triangles at the front and the back continue the walls, so that each of these two walls is one pentagon). Count the faces, vertices and edges.

<details>
<summary>Solution</summary>

Faces: 2 pentagons, 2 side walls, 2 roof surfaces, 1 floor: 7. Vertices: 10. Edges: 15.

</details>

### 3. All corners cut off

You cut off all 8 corners of a cube. The cuts are small and don't touch each other. How many faces, vertices and edges does the new solid have?

<details>
<summary>Solution</summary>

Faces $6 + 8 = 14$. Vertices $8 \times 3 = 24$. Edges $12 + 24 = 36$.

</details>

### 4. General rule

A prism has a base with $n$ corners. Give $F$, $V$ and $E$ in terms of $n$, and check Euler's formula. Do the same for a pyramid.

<details>
<summary>Solution</summary>

Prism: $n + 2$, $2n$, $3n$: $n + 2 + 2n - 3n = 2$. Pyramid: $n + 1$, $n + 1$, $2n$: $2n + 2 - 2n = 2$.

</details>

### 5. Another ball

A ball is made of 12 pentagons and some hexagons. At every vertex, three faces meet. Somebody counts 110 hexagons. How many edges and vertices are there? Does the formula agree?

<details>
<summary>Solution</summary>

Sides: $60 + 660 = 720$, edges 360, vertices $720 \div 3 = 240$. Faces 122. $122 + 240 - 360 = 2$.

</details>

### 6. Why always twelve?

A ball is made of $p$ pentagons and $h$ hexagons, with three faces at every vertex. Show with Euler's formula that $p$ must be 12, no matter how many hexagons there are.

<details>
<summary>Solution</summary>

$E = \frac{5p + 6h}{2}$, $V = \frac{5p + 6h}{3}$, $F = p + h$. $F + V - E = p + h - \frac{5p + 6h}{6} = \frac{p}{6} = 2$. So $p = 12$.

</details>
