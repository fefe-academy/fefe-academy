---
topic: "maths-the-rank-of-a-matrix"
---

### 1. By elimination

Find the rank of $\begin{pmatrix} 1 & 0 & 2 & 1 \\ 3 & 1 & 1 & 0 \\ 5 & 1 & 5 & 2 \\ 2 & 1 & -1 & -1 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$R_2 - 3R_1 = (0, 1, -5, -3)$, $R_3 - 5R_1 = (0, 1, -5, -3)$, $R_4 - 2R_1 = (0, 1, -5, -3)$. Three equal rows leave one. The rank is 2.

</details>

### 2. With a parameter

Discuss the rank of $\begin{pmatrix} 1 & 1 & a \\ 1 & a & 1 \\ 2 & a + 1 & 2 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$|A| = 2a + 2 + a(a + 1) - 2a^2 - (a + 1) - 2 = -a^2 + 2a - 1 = -(a - 1)^2$.

If $a \neq 1$, the rank is 3. If $a = 1$, all the rows are proportional to (1, 1, 1), and the rank is 1.

</details>

### 3. Not square

Discuss the rank of $\begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & t & 2 \\ 1 & 3 & 1 & 3 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$R_3 - R_1 - R_2 = (0, 0, 1 - t, 0)$. If $t \neq 1$, the rank is 3. If $t = 1$, the last row vanishes and the rank is 2.

</details>

### 4. Independent vectors

For which $k$ are the vectors $(1, k, 2)$, $(k, 1, 2)$, $(1, 1, 1)$ linearly dependent?

<details>
<summary>Solution</summary>

The determinant of the three must be zero: $\begin{vmatrix} 1 & k & 2 \\ k & 1 & 2 \\ 1 & 1 & 1 \end{vmatrix} = 1 + 2k + 2k - 2 - 2 - k^2 = -(k^2 - 4k + 3)$. It vanishes for $k = 1$ and $k = 3$.

</details>

### 5. A column times a row

Let $C$ be a column of $n$ numbers and $F$ a row of $n$ numbers, neither of them all zeros. What is the rank of the matrix $CF$? What can you say about the rank of $I + CF$ for order 2 if $FC = -1$?

<details>
<summary>Solution</summary>

Each row of $CF$ is a multiple of $F$, so the rank is 1.

For $I + CF$, multiply by $C$: $(I + CF)C = C + C(FC) = C - C = 0$. A matrix that sends a nonzero column to zero has no inverse, so its determinant is zero and its rank is less than 2. It can't be 0, because then $CF = -I$ would have rank 2, which is impossible. So the rank is 1.

</details>
