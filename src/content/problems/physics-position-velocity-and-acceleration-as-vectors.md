---
topic: "physics-position-velocity-and-acceleration-as-vectors"
---

### 1. The basics

$\vec{r} = (5 - 2t)\,\hat{\imath} + (t^2 + 1)\,\hat{\jmath}$, in SI units. Find the equation of the trajectory, the average velocity between 0 and 3 s, and the velocity at 3 s.

<details>
<summary>Solution</summary>

$t = \frac{5 - x}{2}$, so $y = \frac{(5 - x)^2}{4} + 1$, a parabola.

$\vec{r}(0) = (5, 1)$, $\vec{r}(3) = (-1, 10)$: $\vec{v}_{\text{avg}} = (-2, 3)$ m/s. $\vec{v}(3) = (-2, 6)$ m/s.

</details>

### 2. By integration

A particle starts from the origin with $\vec{v}_0 = 4\,\hat{\imath}$ m/s and has $\vec{a} = 6t\,\hat{\jmath}$ m/s². Where is it at $t = 2$ s, and with what speed does it move?

<details>
<summary>Solution</summary>

$\vec{v} = 4\,\hat{\imath} + 3t^2\,\hat{\jmath}$ and $\vec{r} = 4t\,\hat{\imath} + t^3\,\hat{\jmath}$. At 2 s: (8, 8) m, $\vec{v} = (4, 12)$ and $v = 12.6$ m/s.

</details>

### 3. Tangential and normal

$\vec{r} = 3t\,\hat{\imath} + 2t^2\,\hat{\jmath}$, in SI units. At $t = 1$ s, find $a_t$, $a_n$ and the radius of curvature.

<details>
<summary>Solution</summary>

$\vec{v} = (3, 4)$, $v = 5$. $\vec{a} = (0, 4)$. $a_t = \frac{16}{5} = 3.2$ m/s². $a_n = \sqrt{16 - 10.24} = 2.4$ m/s². $R = \frac{25}{2.4} = 10.4$ m.

</details>

### 4. When is it perpendicular?

$\vec{r} = (t^2 - 4t)\,\hat{\imath} + 3t\,\hat{\jmath}$, in SI units. (a) At what moment is the speed the lowest? (b) What are the acceleration and the radius of curvature then?

<details>
<summary>Solution</summary>

(a) $\vec{v} = (2t - 4, 3)$ and $\vec{a} = (2, 0)$. $\vec{a}\cdot\vec{v} = 4t - 8 = 0$ at $t = 2$ s.

(b) $\vec{v} = (0, 3)$. The whole acceleration, 2 m/s², is normal. $R = \frac{9}{2} = 4.5$ m.

</details>

### 5. The circle in disguise

A particle moves with $\vec{r} = 2\cos(3t)\,\hat{\imath} + 2\sin(3t)\,\hat{\jmath}$ m. Show that it moves in a circle at constant speed, find $\vec{a}$, and check that $a = \frac{v^2}{R}$. What would change with $2\cos(3t^2)$ and $2\sin(3t^2)$?

<details>
<summary>Solution</summary>

$x^2 + y^2 = 4$: a circle with $R = 2$ m. $\vec{v} = -6\sin(3t)\,\hat{\imath} + 6\cos(3t)\,\hat{\jmath}$, with $v = 6$ m/s, constant. $\vec{a} = -18\cos(3t)\,\hat{\imath} - 18\sin(3t)\,\hat{\jmath} = -9\vec{r}$, toward the center, with $a = 18 = \frac{36}{2}$ m/s².

With $t^2$ the path is the same circle, but the speed is $v = 12t$. It speeds up, with $a_t = 12$ m/s² and $a_n = 72t^2$ m/s².

</details>
