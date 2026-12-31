---
topic: "maths-matrix-equations"
---

### 1. Isolate

Solve for $X$ with letters: (a) $AXB = C + AB$, (b) $XA + X = B$, (c) $(X - A)^{-1} = B$.

<details>
<summary>Solution</summary>

(a) $X = A^{-1}(C + AB)B^{-1} = A^{-1}CB^{-1} + I$. (b) $X = B(A + I)^{-1}$. (c) $X - A = B^{-1}$, so $X = A + B^{-1}$.

</details>

### 2. With numbers

Solve $AX + B = C$ for $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$, $B = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, $C = \begin{pmatrix} 4 \\ 10 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$C - B = \begin{pmatrix} 3 \\ 8 \end{pmatrix}$ and $A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$. $X = \begin{pmatrix} 9 - 8 \\ -15 + 16 \end{pmatrix} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$.

</details>

### 3. Order three

Solve $XA = A + X$ for $A = \begin{pmatrix} 2 & 0 & 1 \\ 0 & 2 & 0 \\ 0 & 1 & 2 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$X(A - I) = A$, so $X = A(A - I)^{-1}$. $A - I = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$ has determinant 1 and inverse $\begin{pmatrix} 1 & 1 & -1 \\ 0 & 1 & 0 \\ 0 & -1 & 1 \end{pmatrix}$.

A shortcut: $A = (A - I) + I$, so $X = I + (A - I)^{-1} = \begin{pmatrix} 2 & 1 & -1 \\ 0 & 2 & 0 \\ 0 & -1 & 2 \end{pmatrix}$.

</details>

### 4. A system

Find $X$ and $Y$ if $3X + 2Y = \begin{pmatrix} 7 & 1 \\ 4 & 8 \end{pmatrix}$ and $X - Y = \begin{pmatrix} -1 & 2 \\ 3 & 1 \end{pmatrix}$.

<details>
<summary>Solution</summary>

Add twice the second to the first: $5X = \begin{pmatrix} 5 & 5 \\ 10 & 10 \end{pmatrix}$, so $X = \begin{pmatrix} 1 & 1 \\ 2 & 2 \end{pmatrix}$ and $Y = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$.

</details>

### 5. The square root of a matrix

Find all the matrices $X$ of the form $\begin{pmatrix} a & b \\ 0 & c \end{pmatrix}$ with $X^2 = \begin{pmatrix} 4 & 5 \\ 0 & 9 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$X^2 = \begin{pmatrix} a^2 & b(a + c) \\ 0 & c^2 \end{pmatrix}$. So $a = \pm 2$, $c = \pm 3$ and $b = \frac{5}{a + c}$.

There are four: with $a = 2, c = 3$, $b = 1$. With $a = -2, c = -3$, $b = -1$. With $a = 2, c = -3$, $b = -5$. With $a = -2, c = 3$, $b = 5$. A matrix can have more than two square roots.

</details>
