---
topic: "maths-relative-positions-of-lines-and-planes"
---

### 1. Two lines

Find the position of $r: \dfrac{x - 1}{2} = \dfrac{y + 1}{1} = \dfrac{z}{-1}$ and $s: x = 3 + t, y = -t, z = -1 + 3t$. If they cross, find the point.

<details>
<summary>Solution</summary>

$P(1, -1, 0)$, $Q(3, 0, -1)$, $\vec{PQ} = (2, 1, -1)$, which is the direction of $r$. So $Q$ is on $r$. The directions aren't parallel, and the lines cross at $Q(3, 0, -1)$.

</details>

### 2. A line and a plane

For which $a$ is the line $\dfrac{x}{a} = \dfrac{y - 1}{2} = \dfrac{z + 1}{1}$ parallel to the plane $x + y - 4z = 6$? And perpendicular?

<details>
<summary>Solution</summary>

$(a, 2, 1)\cdot(1, 1, -4) = a - 2 = 0$: $a = 2$. The point $(0, 1, -1)$ gives $1 + 4 = 5 \neq 6$, so it is parallel and isn't contained.

For it to be perpendicular, $(a, 2, 1)$ would be proportional to $(1, 1, -4)$, which is impossible.

</details>

### 3. Three planes

Study the position of $x + 2y - z = 3$, $2x + y + z = 3$, $x - y + 2z = c$ for the values of $c$.

<details>
<summary>Solution</summary>

The left side of the third is the second minus the first. If $c = 0$, both ranks are 2 and the planes share a line. If $c \neq 0$, the ranks are 2 and 3, and since no two normals are proportional, they form a prism.

</details>

### 4. Coplanar lines

Find $m$ so that $r: \begin{cases} x + z = 2 \\ y - z = 1 \end{cases}$ and $s: \dfrac{x - 1}{2} = \dfrac{y}{m} = \dfrac{z - 3}{1}$ lie in one plane, and find that plane.

<details>
<summary>Solution</summary>

$r$: point $(2, 1, 0)$, direction $(-1, 1, 1)$. $s$: point $(1, 0, 3)$, direction $(2, m, 1)$. $\vec{PQ} = (-1, -1, 3)$.

$\begin{vmatrix} -1 & -1 & 3 \\ -1 & 1 & 1 \\ 2 & m & 1 \end{vmatrix} = (-1 - 2 - 3m) - (6 - m + 1) = -10 - 2m = 0$, so $m = -5$.

The normal is $(-1, 1, 1) \times (2, -5, 1) = (6, 3, 3)$, or $(2, 1, 1)$. The plane is $2x + y + z = 5$.

</details>

### 5. The shadow of the pole

The Sun shines in the direction $(1, 2, -2)$. A vertical pole stands at the origin, 6 m tall, on level ground, $z = 0$. There is a wall along the plane $x + y = 6$. Does the shadow of the tip fall on the ground or on the wall?

<details>
<summary>Solution</summary>

The ray through the tip is $(t, 2t, 6 - 2t)$. It reaches the ground at $t = 3$, at $(3, 6, 0)$. It reaches the wall when $3t = 6$, at $t = 2$, at $(2, 4, 2)$. The wall comes first. The shadow of the tip falls on the wall, at a height of 2 m.

</details>
