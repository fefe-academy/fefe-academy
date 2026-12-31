---
topic: "maths-gaussian-elimination-with-three-unknowns"
---

### 1. One solution

Solve $\begin{cases} x + 2y - z = 3 \\ 2x + y + z = 9 \\ 3x - y + 2z = 8 \end{cases}$

<details>
<summary>Solution</summary>

$R_2 - 2R_1$: $-3y + 3z = 3$, so $-y + z = 1$. $R_3 - 3R_1$: $-7y + 5z = -1$. Then $R_3 - 7R_2$: $-2z = -8$ and $z = 4$. So $y = 3$ and $x = 3 - 6 + 4 = 1$.

Check: $2 + 3 + 4 = 9$ and $3 - 3 + 8 = 8$.

</details>

### 2. Classify

Solve if possible: $\begin{cases} x - y + 2z = 1 \\ 2x + y - z = 4 \\ 4x - y + 3z = 6 \end{cases}$

<details>
<summary>Solution</summary>

$R_2 - 2R_1$: $3y - 5z = 2$. $R_3 - 4R_1$: $3y - 5z = 2$. The last row becomes zeros. With $z = \lambda$: $y = \frac{2 + 5\lambda}{3}$ and $x = 1 + y - 2\lambda = \frac{5 - \lambda}{3}$.

There are infinitely many solutions: $\left(\frac{5 - \lambda}{3}, \frac{2 + 5\lambda}{3}, \lambda\right)$.

</details>

### 3. The three-digit number

The digits of a number add up to 15. If you reverse them, the number is 396 smaller. The digit of the tens is the average of the other two. Find the number.

<details>
<summary>Solution</summary>

$a + b + c = 15$, $100a + 10b + c - (100c + 10b + a) = 396$, so $99(a - c) = 396$ and $a - c = 4$. And $2b = a + c$, so $3b = 15$ and $b = 5$. Then $a + c = 10$, so $a = 7$ and $c = 3$. The number is 753, and $753 - 357 = 396$.

</details>

### 4. The parabola

Find the parabola $y = ax^2 + bx + c$ that passes through (1, 2), (2, 3) and (4, 11).

<details>
<summary>Solution</summary>

$a + b + c = 2$, $4a + 2b + c = 3$, $16a + 4b + c = 11$. Subtract the first from the second: $3a + b = 1$. Subtract the second from the third: $12a + 2b = 8$, so $6a + b = 4$. Then $3a = 3$, $a = 1$, $b = -2$, $c = 3$: $y = x^2 - 2x + 3$.

</details>

### 5. With a parameter

Discuss the system for the values of $m$, and solve it when it has infinitely many solutions: $\begin{cases} x + y + z = 2 \\ x + 2y - z = 1 \\ 2x + 3y + mz = 3 \end{cases}$

<details>
<summary>Solution</summary>

$R_2 - R_1$: $y - 2z = -1$. $R_3 - 2R_1$: $y + (m - 2)z = -1$. Then $R_3 - R_2$: $mz = 0$.

If $m \neq 0$, $z = 0$, $y = -1$, $x = 3$: one solution, whatever the value of $m$.

If $m = 0$, the last row is zeros and there are infinitely many: $z = \lambda$, $y = 2\lambda - 1$, $x = 3 - 3\lambda$.

</details>
