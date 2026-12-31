---
topic: "maths-equations-of-lines-and-planes"
---

### 1. Lines

Write the parametric equations of the line (a) through $(2, -1, 3)$ and $(4, 0, 3)$, (b) through $(1, 1, 1)$ and perpendicular to the plane $x - 2y + 3z = 5$.

<details>
<summary>Solution</summary>

(a) $x = 2 + 2\lambda$, $y = -1 + \lambda$, $z = 3$. (b) $x = 1 + \lambda$, $y = 1 - 2\lambda$, $z = 1 + 3\lambda$.

</details>

### 2. A plane through a line

Find the plane that contains the line $\begin{cases} x + y = 3 \\ y - z = 1 \end{cases}$ and is perpendicular to the plane $x + 2y - z = 4$.

<details>
<summary>Solution</summary>

With $y = \lambda$: $x = 3 - \lambda$, $z = \lambda - 1$. Point $(3, 0, -1)$, direction $(-1, 1, 1)$. The other direction is the normal $(1, 2, -1)$. The cross product is $(-1 - 2, -(1 - 1), -2 - 1) = (-3, 0, -3)$, or $(1, 0, 1)$. The plane is $x + z = 2$.

</details>

### 3. Parallel to a line

Find the plane that contains $r: \dfrac{x}{1} = \dfrac{y - 1}{2} = \dfrac{z}{3}$ and is parallel to $s: x = 2 + t, y = t, z = 1 - t$.

<details>
<summary>Solution</summary>

Point $(0, 1, 0)$, directions $(1, 2, 3)$ and $(1, 1, -1)$. The normal is $(-2 - 3, -(-1 - 3), 1 - 2) = (-5, 4, -1)$. The plane is $-5x + 4(y - 1) - z = 0$, or $5x - 4y + z + 4 = 0$.

</details>

### 4. The same distance

Find the plane of all the points at the same distance from $A(1, 3, -2)$ and $B(5, 1, 4)$.

<details>
<summary>Solution</summary>

It passes through the midpoint $(3, 2, 1)$ with normal $\vec{AB} = (4, -2, 6)$, or $(2, -1, 3)$: $2x - y + 3z = 7$.

</details>

### 5. The line that crosses two others

Find the line through $P(1, 1, 2)$ that crosses both $r: (x, y, z) = (0, 0, 1) + \lambda(1, 2, 0)$ and $s: (x, y, z) = (2, 0, 0) + \mu(0, 1, 1)$.

<details>
<summary>Solution</summary>

It is the crossing of the plane of $P$ and $r$ with the plane of $P$ and $s$.

First plane: directions $(1, 2, 0)$ and $(1, 1, 1)$, normal $(2, -1, -1)$: $2x - y - z = -1$. Second: directions $(0, 1, 1)$ and $(-1, 1, 2)$, normal $(1, -1, 1)$: $x - y + z = 2$.

The direction of the line is $(2, -1, -1) \times (1, -1, 1) = (-2, -3, -1)$: $(x, y, z) = (1, 1, 2) + t(2, 3, 1)$. It meets $r$ at $t = -1$, the point $(-1, -2, 1)$. On $s$ the first coordinate is always 2, so $t = \frac{1}{2}$: $\left(2, \frac{5}{2}, \frac{5}{2}\right)$, which is on $s$ with $\mu = \frac{5}{2}$.

</details>
