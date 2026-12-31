---
topic: "maths-linear-dependence-and-bases"
---

### 1. Dependent or not?

Study the dependence of (a) $(2, -4, 6)$ and $(-3, 6, -9)$, (b) $(1, 2, 3)$, $(0, 1, 2)$, $(1, 0, -1)$, (c) $(1, 0, 0)$, $(1, 1, 0)$, $(1, 1, 1)$.

<details>
<summary>Solution</summary>

(a) Dependent: the second is $-1.5$ times the first. (b) The determinant is $(-1 + 4 + 0) - (3 + 0 + 0) = 0$: dependent. (c) The determinant is 1: independent, a basis.

</details>

### 2. A combination

Write $(7, 1, 5)$ as a combination of $(1, 1, 1)$, $(2, 0, 1)$ and $(1, -1, 1)$.

<details>
<summary>Solution</summary>

$a + 2b + c = 7$, $a - c = 1$, $a + b + c = 5$. Subtract the third from the first: $b = 2$. Then $a + c = 3$ and $a - c = 1$: $a = 2$, $c = 1$.

</details>

### 3. With a parameter

For which $m$ do $\vec{u} = (1, m, 1)$, $\vec{v} = (m, 1, 1)$, $\vec{w} = (1, 1, m)$ form a basis? When they don't, how many independent vectors are there?

<details>
<summary>Solution</summary>

The determinant is $-(m + 2)(m - 1)^2$, up to the order of the rows. They form a basis if $m \neq 1$ and $m \neq -2$. For $m = 1$ all are equal: one independent vector. For $m = -2$ there are two, and their sum is zero.

</details>

### 4. New vectors from old

$\vec{u}$, $\vec{v}$, $\vec{w}$ are independent. Are $\vec{u} + \vec{v}$, $\vec{v} + \vec{w}$, $\vec{u} + \vec{w}$ independent? And $\vec{u} - \vec{v}$, $\vec{v} - \vec{w}$, $\vec{w} - \vec{u}$?

<details>
<summary>Solution</summary>

Write their coordinates in the basis $\{\vec{u}, \vec{v}, \vec{w}\}$. The first set has the determinant $\begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{vmatrix} = 2$, so they are independent. The second set adds up to zero, so they are dependent.

</details>

### 5. Along the ramp

A ramp makes an angle of 30° with the horizontal. Take $\hat{a} = (\cos 30°, -\sin 30°)$, down the slope, and $\hat{b} = (\sin 30°, \cos 30°)$, perpendicular to it. Find the coordinates of the weight $\vec{P} = (0, -100)$ N in this basis.

<details>
<summary>Solution</summary>

The basis vectors are perpendicular and have length 1, so each coordinate is a dot product. $\vec{P}\cdot\hat{a} = 100\sin 30° = 50$ N and $\vec{P}\cdot\hat{b} = -100\cos 30° = -86.6$ N.

So 50 N pull down the slope and 86.6 N press against the surface.

</details>
