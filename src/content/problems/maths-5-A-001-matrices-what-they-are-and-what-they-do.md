---
topic: "maths-5-a-001-matrices-what-they-are-and-what-they-do"
---

### 1. Multiply

With $A = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ and $B = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$, find $AB$ and $BA$.

<details>
<summary>Solution</summary>

$AB = \begin{pmatrix} 7 & 9 \\ -2 & -4 \end{pmatrix}$ and $BA = \begin{pmatrix} 3 & 5 \\ 2 & 0 \end{pmatrix}$. They're different.

</details>

### 2. A power by pattern

$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Find $A^2$, $A^3$ and guess $A^n$. Prove it.

<details>
<summary>Solution</summary>

$A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, $A^3 = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$. It seems that $A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$. By induction: $A^n \cdot A = \begin{pmatrix} 1 & 1 + n \\ 0 & 1 \end{pmatrix}$, which is the same formula with $n + 1$.

</details>

### 3. Which ones commute?

Find all the matrices that commute with $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.

<details>
<summary>Solution</summary>

With $X = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$: $AX = \begin{pmatrix} a + c & b + d \\ c & d \end{pmatrix}$ and $XA = \begin{pmatrix} a & a + b \\ c & c + d \end{pmatrix}$. Compare: $c = 0$ and $d = a$. They are $\begin{pmatrix} a & b \\ 0 & a \end{pmatrix}$, with any $a$ and $b$.

</details>
