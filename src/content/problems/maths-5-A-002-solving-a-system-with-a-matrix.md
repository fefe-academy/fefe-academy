---
topic: "maths-5-a-002-solving-a-system-with-a-matrix"
---

### 1. Gauss

Solve $\begin{cases} x + y + z = 2 \\ 2x + 3y + 5z = 11 \\ x - 5y + 6z = 29 \end{cases}$

<details>
<summary>Solution</summary>

Second minus twice the first: $y + 3z = 7$. Third minus the first: $-6y + 5z = 27$. Add six times the previous one: $23z = 69$, so $z = 3$. $y = -2$ and $x = 1$.

</details>

### 2. Discuss it

Study the system $\begin{cases} x + y + az = 1 \\ x + ay + z = 1 \\ ax + y + z = 1 \end{cases}$ for each value of $a$.

<details>
<summary>Solution</summary>

The determinant of the coefficients is $-(a - 1)^2(a + 2)$.

- If $a \neq 1$ and $a \neq -2$: one solution. By symmetry, $x = y = z = \frac{1}{a + 2}$.
- If $a = 1$: the three equations are the same, $x + y + z = 1$. Infinitely many solutions, with two parameters.
- If $a = -2$: add the three equations and you get $0 = 3$. No solution.

</details>

### 3. An equation with matrices

Solve $AX + B = C$ with $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ and $C = \begin{pmatrix} 4 & 2 \\ 9 & 6 \end{pmatrix}$.

<details>
<summary>Solution</summary>

$AX = C - B$, so $X = A^{-1}(C - B)$: the inverse goes on the left. $|A| = 1$ and $A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$. $C - B = \begin{pmatrix} 3 & 2 \\ 9 & 5 \end{pmatrix}$. $X = \begin{pmatrix} 0 & 1 \\ 3 & 0 \end{pmatrix}$.

</details>
