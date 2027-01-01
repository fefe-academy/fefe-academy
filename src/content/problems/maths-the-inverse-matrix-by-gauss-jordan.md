---
topic: "maths-the-inverse-matrix-by-gauss-jordan"
---

### 1. Two by two

Find the inverse of $A = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$ with Gauss-Jordan, and check it.

<details>
<summary>Solution</summary>

$A^{-1} = \begin{pmatrix} 1 & -2 \\ -0.5 & 1.5 \end{pmatrix}$.

</details>

### 2. Three by three

Find the inverse of $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 2 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$A^{-1} = \frac13\begin{pmatrix} 2 & -2 & 1 \\ 1 & 2 & -1 \\ -1 & 1 & 1 \end{pmatrix}$.

</details>

### 3. When does it exist?

For which values of $k$ does $\begin{pmatrix} 1 & 0 & k \\ 0 & 1 & 1 \\ k & 1 & 2 \end{pmatrix}$ have an inverse?

<details>
<summary>Solution</summary>

$R_3 - kR_1 - R_2$: $(0, 0, 2 - k^2 - 1)$. So $1 - k^2 \ne 0$: for all $k$ except 1 and $-1$.

</details>

### 4. Undo two actions

$A^{-1} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ and $B^{-1} = \begin{pmatrix} 3 & 0 \\ 1 & 1 \end{pmatrix}$. Find $(AB)^{-1}$, $(BA)^{-1}$ and $(2A)^{-1}$.

<details>
<summary>Solution</summary>

$(AB)^{-1} = B^{-1}A^{-1} = \begin{pmatrix} 3 & 6 \\ 1 & 3 \end{pmatrix}$. $(BA)^{-1} = A^{-1}B^{-1} = \begin{pmatrix} 5 & 2 \\ 1 & 1 \end{pmatrix}$. $(2A)^{-1} = \begin{pmatrix} 0.5 & 1 \\ 0 & 0.5 \end{pmatrix}$.

</details>

### 5. From an equation

$A^3 = 0$. Show that $I - A$ has the inverse $I + A + A^2$. Use it to invert $\begin{pmatrix} 1 & -2 & -3 \\ 0 & 1 & -4 \\ 0 & 0 & 1 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$(I - A)(I + A + A^2) = I - A^3 = I$. Here $A = \begin{pmatrix} 0 & 2 & 3 \\ 0 & 0 & 4 \\ 0 & 0 & 0 \end{pmatrix}$, $A^2 = \begin{pmatrix} 0 & 0 & 8 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$, $A^3 = 0$: inverse $\begin{pmatrix} 1 & 2 & 11 \\ 0 & 1 & 4 \\ 0 & 0 & 1 \end{pmatrix}$.

</details>
