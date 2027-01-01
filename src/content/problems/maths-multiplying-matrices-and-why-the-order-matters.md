---
topic: "maths-multiplying-matrices-and-why-the-order-matters"
---

### 1. Both ways

$A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$, $B = \begin{pmatrix} 2 & -1 \\ 1 & 4 \end{pmatrix}$. Calculate $AB$, $BA$ and $AB - BA$.

<details>
<summary>Solution</summary>

$AB = \begin{pmatrix} 4 & 7 \\ 3 & 12 \end{pmatrix}$, $BA = \begin{pmatrix} 2 & 1 \\ 1 & 14 \end{pmatrix}$, $AB - BA = \begin{pmatrix} 2 & 6 \\ 2 & -2 \end{pmatrix}$.

</details>

### 2. Three sizes

$A$ is $2\times3$, $B$ is $3\times3$ and $C$ is $3\times2$. Which of these exist, and what size are they: $AB$, $BA$, $ABC$, $CA$, $B^2$, $A^2$?

<details>
<summary>Solution</summary>

$AB$: $2\times3$. $BA$: doesn't exist. $ABC$: $2\times2$. $CA$: $3\times3$. $B^2$: $3\times3$. $A^2$: doesn't exist, since only square matrices can be squared.

</details>

### 3. Who commutes?

Find all matrices that commute with $A = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$AX = \begin{pmatrix} 2a & 2b \\ 5c & 5d \end{pmatrix}$, $XA = \begin{pmatrix} 2a & 5b \\ 2c & 5d \end{pmatrix}$. So $2b = 5b$ and $5c = 2c$: $b = c = 0$. Exactly the diagonal matrices.

</details>

### 4. An equation for a and b

Find $a$ and $b$ so that $A = \begin{pmatrix} a & 1 \\ b & -2 \end{pmatrix}$ satisfies $A^2 = I$. Then find them for $A^2 = 0$.

<details>
<summary>Solution</summary>

$A^2 = \begin{pmatrix} a^2 + b & a - 2 \\ b(a - 2) & b + 4 \end{pmatrix}$. In both cases $a = 2$. For $I$: $b + 4 = 1$ gives $b = -3$, and $a^2 + b = 1$ fits. So $a = 2$, $b = -3$. For $0$: $a = 2$, $b = -4$.

</details>

### 5. From a relation to a power

$A$ satisfies $A^2 = 3A - 2I$. Write $A^3$ and $A^4$ as $pA + qI$. Check with $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$A^3 = 3A^2 - 2A = 3(3A - 2I) - 2A = 7A - 6I$. $A^4 = 7A^2 - 6A = 15A - 14I$. Check: $A^2 = \begin{pmatrix} 1 & 3 \\ 0 & 4 \end{pmatrix} = 3A - 2I$. ✓ $A^4 = \begin{pmatrix} 1 & 15 \\ 0 & 16 \end{pmatrix}$. ✓

</details>
