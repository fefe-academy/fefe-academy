---
topic: "maths-the-transpose-symmetric-and-antisymmetric-matrices"
---

### 1. Splitting a 3 by 3

Write $A = \begin{pmatrix} 2 & 5 & 0 \\ 1 & 3 & -2 \\ 4 & 6 & 1 \end{pmatrix}$ as the sum of a symmetric and an antisymmetric matrix.

<details>
<summary>Solution</summary>

$S = \begin{pmatrix} 2 & 3 & 2 \\ 3 & 3 & 2 \\ 2 & 2 & 1 \end{pmatrix}$, $T = \begin{pmatrix} 0 & 2 & -2 \\ -2 & 0 & -4 \\ 2 & 4 & 0 \end{pmatrix}$.

</details>

### 2. Two conditions

Find all matrices $X$ that are symmetric, with $X\begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 4 \\ 7 \end{pmatrix}$ and with 5 as the sum of the diagonal.

<details>
<summary>Solution</summary>

$X = \begin{pmatrix} a & b \\ b & d \end{pmatrix}$: $a + 2b = 4$, $b + 2d = 7$, $a + d = 5$. From the first two: $a = 4 - 2b$, $d = \frac{7 - b}{2}$; sum: $4 - 2b + 3.5 - 0.5b = 5$, $b = 1$: $a = 2$, $d = 3$. $X = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$.

</details>

### 3. Prove it

$A$ and $B$ are antisymmetric matrices of the same size. Show that $AB - BA$ is antisymmetric, and that $AB + BA$ is symmetric.

<details>
<summary>Solution</summary>

$(AB)^t = B^tA^t = (-B)(-A) = BA$. So $(AB - BA)^t = BA - AB = -(AB - BA)$, and $(AB + BA)^t = BA + AB$.

</details>

### 4. An orthogonal matrix

For which $a > 0$ and $b$ is $A = \frac13\begin{pmatrix} 2 & -2 & 1 \\ 1 & 2 & b \\ 2 & 1 & -2 \end{pmatrix}\cdot a$ orthogonal? Write down $A^{-1}$.

<details>
<summary>Solution</summary>

Each row has to have length 1: first row $\frac a3\sqrt{9} = a$: $a = 1$. Second row: $1 + 4 + b^2 = 9$, $b = \pm2$. First times second row: $2 - 4 + b = 0$: $b = 2$. Third with the others: $4 - 2 - 2 = 0$ ✓, $2 + 2 - 4 = 0$ ✓. $A^{-1} = A^t = \frac13\begin{pmatrix} 2 & 1 & 2 \\ -2 & 2 & 1 \\ 1 & 2 & -2 \end{pmatrix}$.

</details>

### 5. Odd sizes

$A$ is an antisymmetric $3\times3$ matrix. Show that its determinant is zero. Use that $|A^t| = |A|$. Does the same hold for a $2\times2$ matrix?

<details>
<summary>Solution</summary>

$|A| = |A^t| = |-A| = (-1)^3|A| = -|A|$, so $|A| = 0$. For $2\times2$, the factor is $(-1)^2 = 1$, and nothing follows: $\begin{vmatrix} 0 & 3 \\ -3 & 0 \end{vmatrix} = 9$.

</details>
