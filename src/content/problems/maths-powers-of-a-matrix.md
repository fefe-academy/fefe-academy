---
topic: "maths-powers-of-a-matrix"
---

### 1. A cycle

Find $A^{50}$ for $A = \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$A^2 = \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$ and $A^3 = A^2A = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I$. So $A^6 = I$. $50 = 6 \times 8 + 2$, and $A^{50} = A^2$.

</details>

### 2. A pattern

Find $A^n$ for $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ and prove it.

<details>
<summary>Solution</summary>

$A^2 = 2A$, $A^3 = 4A$. It seems that $A^n = 2^{n-1}A$. For $n = 1$ it is true. If it holds for $n$, then $A^{n+1} = 2^{n-1}A \cdot A = 2^{n-1} \times 2A = 2^nA$.

</details>

### 3. Identity plus something

Find $A^n$ for $A = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, and $A^{-1}$ from the same formula.

<details>
<summary>Solution</summary>

$N = A - I$ has only a 2 in the corner, and $N^2 = 0$. So $A^n = I + nN$, with $2n$ in the corner. With $n = -1$ the corner is $-2$, and multiplying by $A$ confirms that it is the inverse.

</details>

### 4. From an equation

A square matrix satisfies $A^2 + A + I = 0$. Prove that $A^3 = I$, and write $A^{-1}$ and $A^{2{,}000}$ in terms of $A$.

<details>
<summary>Solution</summary>

Multiply by $A$: $A^3 + A^2 + A = 0$. Subtract the original equation: $A^3 - I = 0$.

$A \cdot A^2 = I$, so $A^{-1} = A^2 = -A - I$. $2{,}000 = 3 \times 666 + 2$, so $A^{2{,}000} = A^2 = -A - I$.

</details>

### 5. Rotations

Let $R = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$. Prove by induction that $R^n$ is the same matrix with $n\theta$. For which angles is $R^{12} = I$?

<details>
<summary>Solution</summary>

For $n = 1$ it is true. If it holds for $n$, the upper left entry of $R^nR$ is $\cos n\theta\cos\theta - \sin n\theta\sin\theta = \cos(n + 1)\theta$, and the lower left one is $\sin n\theta\cos\theta + \cos n\theta\sin\theta = \sin(n + 1)\theta$. The other two are found in the same way.

$R^{12} = I$ when $12\theta = 360°k$, so for the multiples of 30°.

</details>
