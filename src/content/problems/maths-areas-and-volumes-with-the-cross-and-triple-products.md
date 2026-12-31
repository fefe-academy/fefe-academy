---
topic: "maths-areas-and-volumes-with-the-cross-and-triple-products"
---

### 1. Area

Find the area of the triangle with corners $(1, 2, 3)$, $(2, 2, 1)$, $(4, 0, 3)$, and its height on the side that joins the first two.

<details>
<summary>Solution</summary>

$\vec{AB} = (1, 0, -2)$, $\vec{AC} = (3, -2, 0)$. The cross product is $(0 - 4, -(0 + 6), -2) = (-4, -6, -2)$, with length $\sqrt{56}$. The area is 3.74. The height is $\sqrt{\frac{56}{5}} = 3.35$.

</details>

### 2. Volume

Find the volume of the tetrahedron with corners $(1, 1, 1)$, $(3, 1, 2)$, $(1, 4, 0)$, $(2, 2, 5)$ and its height from the last one.

<details>
<summary>Solution</summary>

Vectors: $(2, 0, 1)$, $(0, 3, -1)$, $(1, 1, 4)$. The determinant is $(24 + 0 + 0) - (3 - 2 + 0) = 23$. $V = \frac{23}{6} = 3.83$.

The base: $(2, 0, 1) \times (0, 3, -1) = (-3, 2, 6)$, with length 7. The height is $\frac{23}{7} = 3.29$.

</details>

### 3. A vector with conditions

Find the vectors of length 6 that are perpendicular to $(1, 1, 0)$ and to $(0, 1, 1)$.

<details>
<summary>Solution</summary>

$(1, 1, 0) \times (0, 1, 1) = (1, -1, 1)$, with length $\sqrt{3}$. Multiply by $\pm\frac{6}{\sqrt{3}} = \pm 2\sqrt{3}$: $\pm(2\sqrt{3}, -2\sqrt{3}, 2\sqrt{3})$.

</details>

### 4. The point on a line

Find the points $P$ of the line $x = 1 + t$, $y = 2t$, $z = 3$ for which the triangle with $A(1, 0, 0)$ and $B(1, 2, 0)$ has an area of 5.

<details>
<summary>Solution</summary>

$\vec{AB} = (0, 2, 0)$, $\vec{AP} = (t, 2t, 3)$. The cross product is $(6, 0, -2t)$. Its length is $\sqrt{36 + 4t^2} = 10$, so $t^2 = 16$ and $t = \pm 4$. The points are $(5, 8, 3)$ and $(-3, -8, 3)$.

</details>

### 5. With letters

$|\vec{u}| = 2$, $|\vec{v}| = 3$, and they form an angle of 30°. Find $|(3\vec{u} + \vec{v}) \times (\vec{u} - 2\vec{v})|$.

<details>
<summary>Solution</summary>

Expand and remember that a vector times itself is zero and that swapping changes the sign:

$3\vec{u} \times \vec{u} - 6\,\vec{u} \times \vec{v} + \vec{v} \times \vec{u} - 2\,\vec{v} \times \vec{v} = -7\,\vec{u} \times \vec{v}$.

Its length is $7 \times 2 \times 3 \times \sin 30° = 21$.

</details>
