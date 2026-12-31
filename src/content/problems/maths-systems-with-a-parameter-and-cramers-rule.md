---
topic: "maths-systems-with-a-parameter-and-cramers-rule"
---

### 1. Cramer

Solve with Cramer's rule: $\begin{cases} 2x - y + z = 3 \\ x + y - z = 0 \\ 3x + 2y + z = 8 \end{cases}$

<details>
<summary>Solution</summary>

$|A| = (2 + 3 + 2) - (3 - 4 - 1) = 9$. $|A_x| = \begin{vmatrix} 3 & -1 & 1 \\ 0 & 1 & -1 \\ 8 & 2 & 1 \end{vmatrix} = (3 + 8 + 0) - (8 - 6 + 0) = 9$, so $x = 1$. Then $y = z - 1$ from the second and $2y + z = 5$ from the third: $3z = 7$, $z = \frac{7}{3}$, $y = \frac{4}{3}$.

</details>

### 2. Discuss

Discuss for the values of $a$: $\begin{cases} x + y + az = 1 \\ x + ay + z = 1 \\ 2x + y + z = a \end{cases}$

<details>
<summary>Solution</summary>

$|A| = (a + 2 + a) - (2a^2 + 1 + 1) = -2a^2 + 2a = -2a(a - 1)$.

If $a \neq 0$ and $a \neq 1$: one solution.

$a = 0$: $x + y = 1$, $x + z = 1$, $2x + y + z = 0$. The sum of the first two says $2x + y + z = 2$, a contradiction. No solution.

$a = 1$: $x + y + z = 1$ twice, and $2x + y + z = 1$. So $x = 0$ and $y + z = 1$: infinitely many, $(0, 1 - \lambda, \lambda)$.

</details>

### 3. Two letters

Discuss for the values of $a$ and $b$: $\begin{cases} x + 2y + 3z = 1 \\ x + ay + 4z = 2 \\ 2x + 4y + 6z = b \end{cases}$

<details>
<summary>Solution</summary>

The third row of $A$ is twice the first, so $|A| = 0$ always. If $b \neq 2$, the first and third equations contradict each other, and there is no solution.

If $b = 2$, the third is redundant. $R_2 - R_1$: $(a - 2)y + z = 1$. The rank is 2 for every $a$, because of the coefficient of $z$. There are infinitely many solutions with one parameter.

</details>

### 4. The menu

A diner sells three menus. Table 1 orders one of each and pays 41 dollars. Table 2 orders 2 of A, 1 of B and 3 of C, and pays 87. Table 3 orders 1 of A, 2 of B and $k$ of C. For which $k$ can you not find the prices? With $k = 1$, table 3 pays 54 dollars. Find the prices.

<details>
<summary>Solution</summary>

$|A| = \begin{vmatrix} 1 & 1 & 1 \\ 2 & 1 & 3 \\ 1 & 2 & k \end{vmatrix} = (k + 3 + 4) - (1 + 6 + 2k) = -k$. It is zero for $k = 0$. In that case the order of table 3 is three times that of table 1 minus that of table 2, so it brings no new information.

For $k = 1$, subtract table 1 from table 3: $b = 13$. Then $a + c = 28$ and $2a + 3c = 74$, so $c = 18$ and $a = 10$. The menus cost 10, 13 and 18 dollars.

</details>

### 5. The unknown solution

For which values of $m$ does the solution of $\begin{cases} x + my = 1 \\ mx + y = m^2 \end{cases}$ satisfy $x > 0$ and $y < 0$?

<details>
<summary>Solution</summary>

$|A| = 1 - m^2$. For $m \neq \pm 1$: $x = \dfrac{1 - m^3}{1 - m^2} = \dfrac{1 + m + m^2}{1 + m}$ and $y = \dfrac{m^2 - m}{1 - m^2} = -\dfrac{m}{1 + m}$.

$1 + m + m^2$ is always positive, so $x > 0$ when $m > -1$. Then $y < 0$ needs $m > 0$. For $m = 1$ both equations are $x + y = 1$, with infinitely many solutions, some of which have $x > 0$ and $y < 0$. For $m = -1$ there is none.

The answer is $m > 0$, with the case $m = 1$ explained apart.

</details>
