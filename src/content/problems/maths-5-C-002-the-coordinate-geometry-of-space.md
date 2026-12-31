---
topic: "maths-5-c-002-the-coordinate-geometry-of-space"
---

### 1. A plane through three points

Find the plane through $A(1, 0, 2)$, $B(2, 1, 1)$ and $C(0, 3, 1)$.

<details>
<summary>Solution</summary>

$\vec{AB} = (1, 1, -1)$ and $\vec{AC} = (-1, 3, -1)$. Normal: $\vec{AB} \times \vec{AC} = (2, 2, 4)$, or $(1, 1, 2)$. $x + y + 2z = 5$. Check with $B$: $2 + 1 + 2 = 5$.

</details>

### 2. How do they lie?

Study the position of the lines $r: (1 + t,\ 2 - t,\ 3t)$ and $s: (2s,\ 1 + s,\ 4 - s)$.

<details>
<summary>Solution</summary>

Directions $(1, -1, 3)$ and $(2, 1, -1)$ aren't proportional: they cross or are skew. From $1 + t = 2s$ and $2 - t = 1 + s$: add them, $3 = 1 + 3s$, $s = \frac{2}{3}$, $t = \frac{1}{3}$. The third: $3t = 1$, and $4 - s = \frac{10}{3}$. They don't agree. The lines are skew.

</details>

### 3. Distance between skew lines

Find the distance between the two lines of the previous problem.

<details>
<summary>Solution</summary>

$\vec{u} \times \vec{v} = (1, -1, 3) \times (2, 1, -1) = (-2, 7, 3)$, of length $\sqrt{62}$. From $P(1, 2, 0)$ to $Q(0, 1, 4)$: $(-1, -1, 4)$. Dot product: $2 - 7 + 12 = 7$. $d = \frac{7}{\sqrt{62}} = 0.889$.

</details>
