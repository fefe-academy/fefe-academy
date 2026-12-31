---
topic: "maths-determinants-up-to-order-four"
---

### 1. Zeros first

Calculate $\begin{vmatrix} 2 & 0 & 1 & 3 \\ 1 & 1 & 0 & 2 \\ 0 & 3 & 1 & 1 \\ 4 & 1 & 2 & 0 \end{vmatrix}$.

<details>
<summary>Solution</summary>

Use the 1 in row 1, column 3: $R_3 - R_1$ gives $(-2, 3, 0, -2)$, and $R_4 - 2R_1$ gives $(0, 1, 0, -6)$. Expand along column 3, with sign $+$:

$\begin{vmatrix} 1 & 1 & 2 \\ -2 & 3 & -2 \\ 0 & 1 & -6 \end{vmatrix} = (-18 + 0 - 4) - (0 - 2 + 12) = -32$.

</details>

### 2. With properties

$A$ and $B$ have order 3, with $|A| = -2$ and $|B| = 3$. Find $|A^2B|$, $|3A|$, $|A^{-1}B^T|$ and $|-B|$.

<details>
<summary>Solution</summary>

$4 \times 3 = 12$. $27 \times (-2) = -54$. $-\frac{1}{2} \times 3 = -\frac{3}{2}$. $(-1)^3 \times 3 = -3$.

</details>

### 3. An equation

Solve $\begin{vmatrix} x & 2 & 3 \\ 2 & x & 3 \\ 2 & 3 & x \end{vmatrix} = 0$.

<details>
<summary>Solution</summary>

Each row adds up to $x + 5$. Take it out and subtract the first row from the others: $(x + 5)\begin{vmatrix} 1 & 2 & 3 \\ 0 & x - 2 & 0 \\ 0 & 1 & x - 3 \end{vmatrix} = (x + 5)(x - 2)(x - 3)$. The solutions are $-5$, 2 and 3.

</details>

### 4. Vandermonde

Show that $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (b - a)(c - a)(c - b)$.

<details>
<summary>Solution</summary>

Subtract the first column from the others and expand along the first row:


$$
\begin{vmatrix} b - a & c - a \\ b^2 - a^2 & c^2 - a^2 \end{vmatrix} = (b - a)(c - a)\begin{vmatrix} 1 & 1 \\ b + a & c + a \end{vmatrix} = (b - a)(c - a)(c - b)
$$

</details>

### 5. Order n

Calculate the determinant of the matrix of order $n$ that has $x$ on the diagonal and 1 everywhere else.

<details>
<summary>Solution</summary>

Every row adds up to $x + n - 1$. Add all the columns to the first and take that factor out, so the first column is all ones. Subtract the first row from the rest. The matrix becomes triangular, with $1, x - 1, \ldots, x - 1$ on the diagonal.

The determinant is $(x + n - 1)(x - 1)^{n-1}$. For $n = 3$ it is $(x + 2)(x - 1)^2$, as in the lesson.

</details>
