---
topic: "maths-adding-vectors-and-multiplying-by-a-number"
---

### 1. Calculate

$\vec a = (3, -4)$, $\vec b = (-1, 2)$. Find $2\vec a + 3\vec b$, $\vec a - 4\vec b$, and $|\vec a + \vec b|$.

<details>
<summary>Solution</summary>

$(3, -2)$; $(7, -12)$; $|(2, -2)| = 2\sqrt 2$.

</details>

### 2. Parallel?

For which $t$ are $(t, 3)$ and $(12, t)$ parallel? Do they point in the same direction?

<details>
<summary>Solution</summary>

$t^2 = 36$: $t = 6$: same direction. $t = -6$: opposite.

</details>

### 3. A linear combination

Write $(1, -9)$ as a combination of $(2, 3)$ and $(-1, 4)$. And why can't you write it with $(2, 3)$ and $(-4, -6)$?

<details>
<summary>Solution</summary>

$2x - y = 1$, $3x + 4y = -9$: $11x = -5$, $x = -\frac{5}{11}$, $y = -\frac{21}{11}$. The other two are parallel, so you only ever move along one line.

</details>

### 4. The airplane

A plane flies at 800 km/h through the air and points exactly north. The wind blows from the west at 100 km/h. How fast is it over the ground, and how many degrees off course? Where does it have to point to really fly north?

<details>
<summary>Solution</summary>

$(100, 800)$: 806.2 km/h, 7.1° to the east. It has to point to the west by $\sin\beta = \frac{100}{800}$: 7.2°. Then it flies north at 793.7 km/h.

</details>

### 5. The centroid

In the triangle $ABC$, the medians meet at $G$. From $A$, $G$ is $\frac 23$ of the way to the middle of $BC$. Write $\overrightarrow{AG}$ with $\vec u = \overrightarrow{AB}$ and $\vec w = \overrightarrow{AC}$. Then show that $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec 0$.

<details>
<summary>Solution</summary>

$\overrightarrow{AG} = \frac 23 \cdot \frac 12(\vec u + \vec w) = \frac 13\vec u + \frac 13\vec w$. $\overrightarrow{GA} = -\overrightarrow{AG}$, $\overrightarrow{GB} = \vec u - \overrightarrow{AG}$, $\overrightarrow{GC} = \vec w - \overrightarrow{AG}$. Together $\vec u + \vec w - 3\overrightarrow{AG} = \vec 0$.

</details>
