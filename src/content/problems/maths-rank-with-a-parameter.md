---
topic: "maths-rank-with-a-parameter"
---

### 1. A warm-up

Find the rank of $A = \begin{pmatrix} 1 & 0 & m \\ 0 & 2 & 1 \\ 1 & 2 & 3 \end{pmatrix}$ for each $m$.

<details>
<summary>Solution</summary>

$|A| = 1(6 - 2) + m(0 - 2) = 4 - 2m$. Rank 3 if $m \ne 2$. For $m = 2$, $R_3 = R_1 + R_2$: rank 2.

</details>

### 2. A double root

Find the rank of $A = \begin{pmatrix} 2 & m & m \\ m & 2 & m \\ m & m & 2 \end{pmatrix}$.

<details>
<summary>Solution</summary>

Each row adds up to $2 + 2m$: $|A| = (2 + 2m)(2 - m)^2$. $m \ne -1, 2$: 3. $m = -1$: 2. $m = 2$: 1.

</details>

### 3. Not square

Find the rank of $A = \begin{pmatrix} 1 & 2 & m & 1 \\ 2 & m & 8 & 2 \\ 1 & 1 & 1 & 1 \end{pmatrix}$.

<details>
<summary>Solution</summary>

Columns 1 and 4 are the same. So only columns 1, 2, 3: $m - 8 + 16 - m^2 + 2m - 4 = -m^2 + 3m + 4$: zero for $m = 4$ and $m = -1$. There, rank 2 (the minor $\begin{vmatrix} 1 & 2 \\ 1 & 1 \end{vmatrix} = -1$). Otherwise 3.

</details>

### 4. Vectors in a plane

For which $a$ are $(1, a, 2)$, $(a, 1, 1)$ and $(3, 3, 3)$ linearly dependent? For each of these values, write the third as a combination of the other two.

<details>
<summary>Solution</summary>

$|A| = 3\begin{vmatrix} 1 & a & 2 \\ a & 1 & 1 \\ 1 & 1 & 1 \end{vmatrix} = 3(1 + a + 2a - 2 - 1 - a^2) = -3(a^2 - 3a + 2)$: $a = 1$ and $a = 2$. $a = 1$: $(1,1,2)$, $(1,1,1)$: $(3,3,3) = 0\cdot u + 3v$. $a = 2$: $(1,2,2)$, $(2,1,1)$: $u + v = (3,3,3)$.

</details>

### 5. Rank of a product

$A = \begin{pmatrix} 1 \\ 2 \\ m \end{pmatrix}$ and $B = \begin{pmatrix} 3 & 1 & -1 \end{pmatrix}$. What's the rank of $AB$? And of $AB + kI$, depending on $k$ and $m$?

<details>
<summary>Solution</summary>

$AB$: all rows are multiples of $B$: rank 1. $|AB + kI| = k^2(k + BA) = k^2(k + 5 - m)$. So: $k \ne 0$ and $k \ne m - 5$: 3. $k = m - 5 \ne 0$: 2. $k = 0$: 1.

</details>
