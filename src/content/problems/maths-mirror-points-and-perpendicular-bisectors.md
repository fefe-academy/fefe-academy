---
topic: "maths-mirror-points-and-perpendicular-bisectors"
---

### 1. The image of a point

Find the image of $P(5, -2)$ across the line $y = 2x - 2$.

<details>
<summary>Solution</summary>

The line is $2x - y - 2 = 0$. Perpendicular: $(5 + 2\lambda, -2 - \lambda)$. Substituting, $10 + 4\lambda + 2 + \lambda - 2 = 0$, so $\lambda = -2$ at the foot and $-4$ at the image: $(5 - 8, -2 + 4) = (-3, 2)$.

</details>

### 2. The image of a line

Find the image of the line $x - 3y + 4 = 0$ through the point $C(1, 0)$, by point symmetry.

<details>
<summary>Solution</summary>

A half turn keeps the direction, so the image is $x - 3y + k = 0$. The point $(-4, 0)$ of the line goes to $(6, 0)$. So $k = -6$: $x - 3y - 6 = 0$.

</details>

### 3. The billiard ball

A table measures 6 by 3 units, with a corner at the origin. A ball at $A(1, 1)$ must hit the ball at $B(5, 2)$ after bouncing once off the upper side, $y = 3$. At which point must it bounce, and how far does the ball travel?

<details>
<summary>Solution</summary>

The image of $B$ is $B'(5, 4)$. From $A$ the vector is $(4, 3)$, with a length of 5. The line reaches $y = 3$ after $\frac{2}{3}$ of the way: $x = 1 + \frac{8}{3} = \frac{11}{3}$. It bounces at $\left(\frac{11}{3}, 3\right)$ and travels 5 units.

</details>

### 4. The missing corner

A triangle has corners $A(2, 1)$ and $B(6, 3)$, and its centroid is $G(3, 4)$. Find $C$ and the length of the median from $C$.

<details>
<summary>Solution</summary>

$C = 3G - A - B = (9 - 8, 12 - 4) = (1, 8)$. The midpoint of $AB$ is (4, 2). The median measures $\sqrt{9 + 36} = 6.71$, and $G$ is at two thirds of it from $C$.

</details>

### 5. Two mirrors

From $A(1, 4)$ you must walk to the x-axis, then to the y-axis, and return to $A$, by the shortest route. How long is it, and where do you touch each axis?

<details>
<summary>Solution</summary>

Unfold the path with two reflections: $A_1(1, -4)$ across the x-axis and $A_2(-1, 4)$ across the y-axis. The route has the length of the segment $A_1A_2 = \sqrt{4 + 64} = 8.25$.

The line from $(1, -4)$ to $(-1, 4)$ passes through the origin. So both points of contact are the origin, and the route is simply to walk to the corner and back: $2\sqrt{17} = 8.25$.

</details>
