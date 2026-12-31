---
topic: "maths-angles-and-distances-in-space"
---

### 1. Angles

Find the angle between (a) the planes $x + y = 1$ and $y + z = 4$, (b) the line $x = y = z$ and the plane $z = 0$.

<details>
<summary>Solution</summary>

(a) $\cos\alpha = \frac{1}{\sqrt{2}\sqrt{2}} = \frac{1}{2}$: 60°. (b) $\sin\alpha = \frac{1}{\sqrt{3}}$: 35.3°.

</details>

### 2. At a fixed distance

Find the planes parallel to $2x - y + 2z = 3$ at a distance of 4 from it.

<details>
<summary>Solution</summary>

$2x - y + 2z = k$, with $\frac{|k - 3|}{3} = 4$: $k = 15$ or $k = -9$.

</details>

### 3. The point of a line

Find the points of the line $(1 + t, t, 2 - t)$ that are at the same distance from the planes $x + 2y + 2z = 0$ and $2x - 2y + z = 3$.

<details>
<summary>Solution</summary>

$|1 + t + 2t + 4 - 2t| = |2 + 2t - 2t + 2 - t - 3|$, since both normals measure 3. So $|t + 5| = |1 - t|$: $t + 5 = 1 - t$ gives $t = -2$, and $t + 5 = t - 1$ is impossible. The point is $(-1, -2, 4)$.

</details>

### 4. Skew lines

Find the distance between $r: x = y = z$ and $s: \begin{cases} x = 2 \\ y - z = 1 \end{cases}$.

<details>
<summary>Solution</summary>

$P(0, 0, 0)$, $\vec{u} = (1, 1, 1)$. $Q(2, 1, 0)$, $\vec{v} = (0, 1, 1)$. $\vec{u} \times \vec{v} = (0, -1, 1)$. $\vec{PQ}\cdot(0, -1, 1) = -1$. The distance is $\frac{1}{\sqrt{2}} = 0.707$.

</details>

### 5. The square in space

Two opposite sides of a square lie on the lines $r: (1, 0, 0) + \lambda(1, 2, 2)$ and $s: (4, 3, 0) + \mu(1, 2, 2)$. Find the area of the square.

<details>
<summary>Solution</summary>

The lines are parallel, and the side of the square is the distance between them. $\vec{QP}$ from $(1, 0, 0)$ to $(4, 3, 0)$ is $(3, 3, 0)$. $(3, 3, 0) \times (1, 2, 2) = (6, -6, 3)$, with length 9. The distance is $\frac{9}{3} = 3$, and the area is 9.

</details>
