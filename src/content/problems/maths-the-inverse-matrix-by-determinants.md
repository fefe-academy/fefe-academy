---
topic: "maths-the-inverse-matrix-by-determinants"
---

### 1. Order two and order three

Find the inverse of (a) $\begin{pmatrix} 4 & 3 \\ 2 & 2 \end{pmatrix}$, (b) $\begin{pmatrix} 1 & 0 & 1 \\ 2 & 1 & 0 \\ 0 & 1 & -1 \end{pmatrix}$.

<details>
<summary>Solution</summary>

(a) $\frac{1}{2}\begin{pmatrix} 2 & -3 \\ -2 & 4 \end{pmatrix}$.

(b) $|A| = (-1 + 2 + 0) - 0 = 1$. The cofactors by rows are $(-1, 2, 2)$, $(1, -1, -1)$, $(-1, 2, 1)$. The inverse is $\begin{pmatrix} -1 & 1 & -1 \\ 2 & -1 & 2 \\ 2 & -1 & 1 \end{pmatrix}$.

</details>

### 2. With a parameter

For which $m$ is $A = \begin{pmatrix} 1 & m & 0 \\ 1 & 0 & 2 \\ 0 & 1 & m \end{pmatrix}$ invertible? Find the inverse for $m = 1$.

<details>
<summary>Solution</summary>

$|A| = 0 + 0 + 0 - (0 + 2 + m^2) = -(m^2 + 2)$, which is never zero, so it is always invertible.

For $m = 1$, $|A| = -3$. The cofactors are $(-2, -1, 1)$, $(-1, 1, -1)$, $(2, -2, -1)$. The inverse is $-\frac{1}{3}\begin{pmatrix} -2 & -1 & 2 \\ -1 & 1 & -2 \\ 1 & -1 & -1 \end{pmatrix}$.

</details>

### 3. The secret message

The letters A to Z are the numbers 1 to 26. A pair of letters is written as a column and multiplied by $\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$. You receive the columns $\begin{pmatrix} 51 \\ 33 \end{pmatrix}$ and $\begin{pmatrix} 23 \\ 14 \end{pmatrix}$. What is the word?

<details>
<summary>Solution</summary>

The inverse is $\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$. First pair: $102 - 99 = 3$ and $-51 + 66 = 15$, which are C and O. Second pair: $46 - 42 = 4$ and $-23 + 28 = 5$, which are D and E. The word is CODE.

</details>

### 4. Proof

$A$ is a square matrix with $A^2 = A$, and it is not the identity. Prove that it has no inverse.

<details>
<summary>Solution</summary>

Suppose it had one. Multiply $A^2 = A$ by $A^{-1}$: $A^{-1}A^2 = A^{-1}A$, so $A = I$. That contradicts the statement. So the inverse doesn't exist, and $|A| = 0$.

</details>

### 5. The determinant of the adjugate

$A$ has order 3 and $|A| = 5$. Find $|\operatorname{adj} A|$ and $\operatorname{adj}(\operatorname{adj} A)$ in terms of $A$.

<details>
<summary>Solution</summary>

$A \cdot \operatorname{adj} A = |A|I$. Take determinants: $5 \times |\operatorname{adj} A| = 5^3$, so $|\operatorname{adj} A| = 25$.

Call $B = \operatorname{adj} A = 5A^{-1}$. Then $\operatorname{adj} B = |B|B^{-1} = 25 \times \frac{1}{5}A = 5A$.

</details>
