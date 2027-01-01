---
topic: "maths-the-distance-between-two-skew-lines"
---

### 1. The formula

Find the distance between $r: (2, 1, 0) + t(1, -1, 1)$ and $s: (0, 0, 1) + u(2, 1, 0)$.

<details>
<summary>Solution</summary>

$\vec d\times\vec e = (-1, 2, 3)$, $\overrightarrow{PQ} = (-2, -1, 1)$: $2 - 2 + 3 = 3$: $\frac3{\sqrt{14}} = 0.80$.

</details>

### 2. From planes

$r: \begin{cases} x = 2 \\ y = z\end{cases}$ and $s: \begin{cases} x + y = 0 \\ z = 3\end{cases}$. Find their distance.

<details>
<summary>Solution</summary>

$(2, 0, 0) + t(0, 1, 1)$; $(0, 0, 3) + u(1, -1, 0)$. $\vec d\times\vec e = (1, 1, -1)$; $(-2, 0, 3)$: $-5$: $\frac5{\sqrt3} = 2.89$.

</details>

### 3. In a tetrahedron

$A(0, 0, 0)$, $B(4, 0, 0)$, $C(0, 4, 0)$, $D(0, 0, 4)$. How far apart are the edges $AB$ and $CD$? And $AD$ and $BC$?

<details>
<summary>Solution</summary>

$(1, 0, 0)\times(0, 1, -1) = (0, 1, 1)$; $\overrightarrow{AC} = (0, 4, 0)$: $\frac4{\sqrt2} = 2.83$. By symmetry, the same.

</details>

### 4. With a parameter

For which $a$ do $(1, 1, a) + t(1, 0, 2)$ and $(0, 1, 1) + u(0, 1, 1)$ have the distance 1?

<details>
<summary>Solution</summary>

$\vec d\times\vec e = (-2, -1, 1)$; $\overrightarrow{PQ} = (-1, 0, 1 - a)$: $|3 - a| = \sqrt6$: $a = 3 \pm 2.45$.

</details>

### 5. Collision course

Drone $A$ starts at $(0, 0, 50)$ with $(3, 4, 0)$ m/s, drone $B$ at $(100, 0, 40)$ with $(-2, 4, 1)$ m/s, at the same time. How close do the paths come? How close do the drones come, and when?

<details>
<summary>Solution</summary>

$\vec d\times\vec e = (4, -3, 20)$, length $\sqrt{425}$; $(100, 0, -10)$: $400 - 200 = 200$: 9.70 m. Drones: $(100 - 5t, 0, -10 + t)$: $26t^2 - 1020t + 10{,}100$: $t = 19.6$ s: $\sqrt{96.2} = 9.81$ m.

</details>
