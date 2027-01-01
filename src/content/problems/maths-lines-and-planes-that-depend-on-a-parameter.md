---
topic: "maths-lines-and-planes-that-depend-on-a-parameter"
---

### 1. Line and plane

Discuss the position of $r: (a, 1, 0) + t(1, 2, b)$ and $\pi: 3x - y + z = 5$ for all $a$ and $b$.

<details>
<summary>Solution</summary>

$3 - 2 + b = 0$: $b = -1$. $3a - 1 = 5$: $a = 2$. $b \ne -1$: they cross. $b = -1$, $a = 2$: inside. $b = -1$, $a \ne 2$: parallel.

</details>

### 2. Two lines

For which $k$ do $(0, 1, 2) + t(1, 1, 0)$ and $(2, k, 1) + u(0, 1, 1)$ cross? Where?

<details>
<summary>Solution</summary>

$\overrightarrow{PQ} = (2, k - 1, -1)$, $\vec d\times\vec e = (1, -1, 1)$: $2 - k + 1 - 1 = 2 - k$: $k = 2$. $t = 2$: $(2, 3, 2)$, $u = 1$ ✓.

</details>

### 3. Two planes

Find $a$ and $b$ so that $ax + 2y - z = 3$ and $6x + by - 3z = 1$ are (a) parallel, (b) perpendicular with $b = 3$.

<details>
<summary>Solution</summary>

(a) Factor 3: $a = 2$, $b = 6$, and $9 \ne 1$: parallel and different. (b) $6a + 6 + 3 = 0$: $a = -1.5$.

</details>

### 4. A pencil

Find the plane that contains $\begin{cases} x - y = 2 \\ y + 2z = 1\end{cases}$ and is perpendicular to $x + y + z = 0$.

<details>
<summary>Solution</summary>

$(1, -1 + \lambda, 2\lambda)\cdot(1, 1, 1) = 3\lambda = 0$: $\lambda = 0$: $x - y = 2$. Check: $1 - 1 = 0$ ✓. The missing one, $(0, 1, 2)$: $3 \ne 0$: no.

</details>

### 5. Three planes with a letter

Discuss the position of $x + 2y - z = 1$, $2x + my + z = 2$, $3x + 6y - 3z = m - 1$.

<details>
<summary>Solution</summary>

The third normal is three times the first. $m - 1 = 3$: $m = 4$: the first and third are the same; the second has the normal $(2, 4, 1)$, not parallel: a line. $m \ne 4$: two parallel planes, and the second cuts both (its normal is never parallel to $(1, 2, -1)$): no common point, two parallel lines.

</details>
