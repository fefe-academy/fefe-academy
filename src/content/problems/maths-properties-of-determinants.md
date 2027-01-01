---
topic: "maths-properties-of-determinants"
---

### 1. With hardly any work

Calculate $\begin{vmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 7 & 1 & 5 \end{vmatrix}$, $\begin{vmatrix} 3 & 8 & 9 \\ 0 & 2 & 7 \\ 0 & 0 & 5 \end{vmatrix}$ and $\begin{vmatrix} 0 & 0 & 2 \\ 0 & 3 & 1 \\ 4 & 5 & 6 \end{vmatrix}$.

<details>
<summary>Solution</summary>

0 (proportional rows). 30. In the third, swap columns 1 and 3: $-\begin{vmatrix} 2 & 0 & 0 \\ 1 & 3 & 0 \\ 6 & 5 & 4 \end{vmatrix} = -24$.

</details>

### 2. Powers and inverses

$A$ is $3\times3$ with $|A| = -2$. Find $|A^3|$, $|4A^{-1}|$, $|(2A)^{-1}|$ and $|A^tA|$.

<details>
<summary>Solution</summary>

$-8$; $64\cdot(-\frac12) = -32$; $\frac{1}{8\cdot(-2)} = -\frac1{16}$; 4.

</details>

### 3. Zeros first

Calculate $\begin{vmatrix} 3 & 1 & 2 & 4 \\ 1 & 1 & 1 & 1 \\ 2 & 5 & 1 & 3 \\ 4 & 2 & 3 & 7 \end{vmatrix}$.

<details>
<summary>Solution</summary>

Subtract the first column from the others: the second row becomes $1, 0, 0, 0$. Expand: $-\begin{vmatrix} -2 & -1 & 1 \\ 3 & -1 & 1 \\ -2 & -1 & 3 \end{vmatrix} = -10$.

</details>

### 4. Unknown letters

$\begin{vmatrix} x & y & z \\ 1 & 0 & 2 \\ 3 & 1 & 1 \end{vmatrix} = 5$. Find $\begin{vmatrix} 3 & 1 & 1 \\ x & y & z \\ 2 & 0 & 4 \end{vmatrix}$ and $\begin{vmatrix} x + 1 & y & z + 2 \\ 2x + 1 & 2y & 2z + 2 \\ x + 3 & y + 1 & z + 1 \end{vmatrix}$.

<details>
<summary>Solution</summary>

First: take a 2 out of the third row; two swaps bring the rows to the order $x, 1, 3$: $2\cdot5 = 10$. Second: with $R = (x,y,z)$, $S$, $T$: $|R + S,\, 2R + S,\, R + T|$. $R_2 - R_1 = R$; then $R_1 \to S$, $R_3 \to T$: $|S, R, T| = -5$.

</details>

### 5. Possible or not?

Is there a real $3\times3$ matrix with $A^2 = -I$? Is there a $2\times2$ one? What does $|A - A^t|$ have to be for every $3\times3$ matrix $A$? And what values can $|A|$ have if $A^3 = 4A$?

<details>
<summary>Solution</summary>

$|A|^2 = |-I| = -1$: impossible for order 3. For order 2, $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ works. $A - A^t$ is antisymmetric of odd order, so its determinant is 0. Last one, for order 3: $|A|^3 = 4^3|A|$: $|A| = 0$ or $\pm8$.

</details>
