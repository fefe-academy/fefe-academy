---
topic: "maths-5-a-003-the-determinant-and-what-it-decides"
---

### 1. Sarrus

Find $\begin{vmatrix} 2 & 1 & 3 \\ 0 & -1 & 4 \\ 1 & 2 & 5 \end{vmatrix}$.

<details>
<summary>Solution</summary>

$(2)(-1)(5) + (1)(4)(1) + (3)(0)(2) - (3)(-1)(1) - (2)(4)(2) - (1)(0)(5) = -10 + 4 + 0 + 3 - 16 - 0 = -19$.

</details>

### 2. With properties

$A$ is a $3 \times 3$ matrix with $|A| = 4$. Find $|2A|$, $|A^{-1}|$, $|A^2|$ and $|A^T|$.

<details>
<summary>Solution</summary>

$|2A| = 2^3 \times 4 = 32$, because the 2 multiplies each of the three rows. $|A^{-1}| = \frac{1}{4}$. $|A^2| = 16$. $|A^T| = 4$.

</details>

### 3. For which values is there an inverse?

For which $m$ does $A = \begin{pmatrix} m & 1 & 0 \\ 1 & m & 1 \\ 0 & 1 & m \end{pmatrix}$ have no inverse? Find its rank for those values.

<details>
<summary>Solution</summary>

$|A| = m^3 - 2m = m(m^2 - 2)$. It is zero for $m = 0$ and $m = \pm\sqrt{2}$. In the three cases, the minor made of rows 1, 2 and columns 2, 3 is $\begin{vmatrix} 1 & 0 \\ m & 1 \end{vmatrix} = 1 \neq 0$, so the rank is 2.

</details>
