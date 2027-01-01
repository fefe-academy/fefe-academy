---
topic: "maths-determinants-without-expanding-proofs-and-tricks"
---

### 1. Show that they're zero

Without expanding: (a) $\begin{vmatrix} 5 & 7 & 12 \\ 1 & 9 & 10 \\ 4 & 3 & 7 \end{vmatrix}$; (b) $\begin{vmatrix} x & x + 1 & x + 2 \\ x + 3 & x + 4 & x + 5 \\ x + 6 & x + 7 & x + 8 \end{vmatrix}$.

<details>
<summary>Solution</summary>

(a) $C_3 = C_1 + C_2$. (b) $C_2 - C_1$ and $C_3 - C_2$ are both columns of ones: two equal columns.

</details>

### 2. An equation

Solve $\begin{vmatrix} 1 & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x^2 \end{vmatrix} = 0$.

<details>
<summary>Solution</summary>

Subtract the first row: $(x - 1)(x^2 - 1) = (x - 1)^2(x + 1) = 0$: $x = 1$, $x = -1$.

</details>

### 3. With cubes

Show that $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^3 & b^3 & c^3 \end{vmatrix} = (b - a)(c - a)(c - b)(a + b + c)$. When is it zero although $a$, $b$, $c$ are all different?

<details>
<summary>Solution</summary>

Subtract the first column, take out $b - a$ and $c - a$: $\begin{vmatrix} 1 & 1 \\ b^2 + ab + a^2 & c^2 + ac + a^2 \end{vmatrix} = c^2 - b^2 + a(c - b) = (c - b)(a + b + c)$. If $a + b + c = 0$.

</details>

### 4. Divisible by 13

130, 247 and 598 are multiples of 13. Prove, without calculating it, that $\begin{vmatrix} 1 & 3 & 0 \\ 2 & 4 & 7 \\ 5 & 9 & 8 \end{vmatrix}$ is a multiple of 13. Is the same true for 31 and the numbers 155, 217 and 403?

<details>
<summary>Solution</summary>

$C_3 + 10C_2 + 100C_1$: the last column is 130, 247, 598. Take out 13; the rest has whole entries. The value is 26. Yes, $155 = 5\cdot31$, $217 = 7\cdot31$, $403 = 13\cdot31$: $\begin{vmatrix} 1 & 5 & 5 \\ 2 & 1 & 7 \\ 4 & 0 & 3 \end{vmatrix} = 93$.

</details>

### 5. A circle of letters

Factor $\begin{vmatrix} a & b & c \\ c & a & b \\ b & c & a \end{vmatrix}$. Show that it's $a^3 + b^3 + c^3 - 3abc$, and deduce that for positive numbers the average of three cubes is at least $abc$.

<details>
<summary>Solution</summary>

Every row adds up to $a + b + c$: $(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$. The second factor is $\frac12[(a - b)^2 + (b - c)^2 + (c - a)^2] \ge 0$. So $a^3 + b^3 + c^3 \ge 3abc$ for positive $a$, $b$, $c$.

</details>
