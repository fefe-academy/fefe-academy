---
topic: "maths-lines-that-meet-or-cross-two-others"
---

### 1. Through a point

Find the line through $P(0, 0, 0)$ that touches $r: (1, t, 2)$ and $s: (u, 2, 1)$.

<details>
<summary>Solution</summary>

$(1, t, 2) = k(u, 2, 1)$: $k = 2$, $u = \frac12$, $t = 4$: direction $(1, 4, 2)$.

</details>

### 2. The common perpendicular

Find the common perpendicular of $r: (0, 0, 0) + t(1, 0, 0)$ and $s: (0, 2, 3) + u(1, 1, 0)$, and its length.

<details>
<summary>Solution</summary>

$\overrightarrow{RS} = (u - t, 2 + u, 3)$: $u = t$, $u - t + 2 + u = 0$: $u = t = -2$. $R(-2, 0, 0)$, $S(-2, 0, 3)$: vertical, length 3.

</details>

### 3. A right angle

Find the line through $P(2, 3, 1)$ that meets $r: \frac{x}1 = \frac{y - 1}2 = \frac{z}{2}$ at a right angle, and the distance from $P$ to $r$.

<details>
<summary>Solution</summary>

$(t - 2, 2t - 2, 2t - 1)\cdot(1, 2, 2) = 9t - 8$: $t = \frac89$. $\left(-\frac{10}9, -\frac29, \frac79\right)$: direction $(10, 2, -7)$, distance $\frac{\sqrt{153}}9 = 1.37$.

</details>

### 4. Parallel to a plane

Find the line through $A(1, 0, 2)$ that's parallel to $2x - y + z = 0$ and touches $(0, 1, 0) + t(1, 1, 3)$.

<details>
<summary>Solution</summary>

$\overrightarrow{AR} = (t - 1, 1 + t, 3t - 2)$: $2t - 2 - 1 - t + 3t - 2 = 4t - 5 = 0$: $t = \frac54$: $\left(\frac14, \frac94, \frac74\right)$: $(1, 9, 7)$.

</details>

### 5. Three lines

Find a line that meets the three lines $r: (t, 0, 0)$, $s: (0, 1, u)$ and $w: (1, v, 1)$. How many are there?

<details>
<summary>Solution</summary>

$R(t, 0, 0)$, $S(0, 1, u)$: $(t - ts, s, us)$ with $x = 1$, $z = 1$: $t(1 - s) = 1$, $us = 1$: for each $s \ne 0, 1$ there's one: $t = \frac1{1 - s}$, $u = \frac1s$. Infinitely many. With $s = 2$: $t = -1$, $u = \frac12$: from $(-1, 0, 0)$ to $(0, 1, 0.5)$ to $(1, 2, 1)$.

</details>
