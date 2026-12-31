---
topic: "maths-mirror-points-and-projections-in-space"
---

### 1. Plane

Find the projection and the mirror image of $P(2, 3, -1)$ in the plane $2x + y - 2z = 0$.

<details>
<summary>Solution</summary>

$(2 + 2t, 3 + t, -1 - 2t)$: $4 + 4t + 3 + t + 2 + 4t = 0$, so $t = -1$. $M(0, 2, 1)$ and $P'(-2, 1, 3)$.

</details>

### 2. Line

Find the image of $P(1, 0, 2)$ with respect to the line $x = 3, y = t, z = t$.

<details>
<summary>Solution</summary>

Plane through $P$ with normal $(0, 1, 1)$: $y + z = 2$. $2t = 2$, $t = 1$, $M(3, 1, 1)$. $P' = (5, 2, 0)$.

</details>

### 3. Find the mirror

The image of $A(1, 4, 2)$ in a plane is $A'(5, 0, 4)$. Find the plane and the image of $B(3, 3, 0)$.

<details>
<summary>Solution</summary>

Midpoint $(3, 2, 3)$, normal $(4, -4, 2)$, or $(2, -2, 1)$: $2x - 2y + z = 5$.

For $B$: $(3 + 2t, 3 - 2t, t)$, with $6 + 4t - 6 + 4t + t = 5$, so $t = \frac{5}{9}$. The image is at $t = \frac{10}{9}$: $\left(\frac{47}{9}, \frac{7}{9}, \frac{10}{9}\right)$.

</details>

### 4. The projection of a line

Find the projection of $r: \dfrac{x - 1}{1} = \dfrac{y}{2} = \dfrac{z - 2}{0}$ on the plane $x - y + z = 0$.

<details>
<summary>Solution</summary>

The plane that contains $r$ and is perpendicular to the given one has the directions $(1, 2, 0)$ and $(1, -1, 1)$. Its normal is $(2, -1, -3)$ and it passes through $(1, 0, 2)$: $2x - y - 3z = -4$.

The projection is the line $\begin{cases} x - y + z = 0 \\ 2x - y - 3z = -4 \end{cases}$. Its direction is $(4, 5, 1)$, and one of its points is $(-4, -4, 0)$.

</details>

### 5. The shortest cable

A cable must go from $A(2, 0, 3)$ to $C(4, 6, 1)$, and it has to be fastened at one point of the wall $x = 0$. Where should that point be so that the cable is as short as possible, and how long is it?

<details>
<summary>Solution</summary>

Both points are on the same side of the wall. The image of $A$ is $A'(-2, 0, 3)$. The vector $\vec{A'C} = (6, 6, -2)$ has length $\sqrt{76} = 8.72$. It reaches $x = 0$ after a third of the way: $(0, 2, 2.33)$.

</details>
