---
topic: "maths-discussing-a-system-with-a-parameter-harder-cases"
---

### 1. One parameter

Discuss $\begin{cases} x + y + z = 3 \\ x + 2y + mz = 4 \\ x + 3y + 5z = 5 \end{cases}$ and solve it when it has infinitely many solutions.

<details>
<summary>Solution</summary>

$|A| = 10 + m + 3 - 2 - 5 - 3m = 6 - 2m$. $m \ne 3$: one, $(2, 1, 0)$. $m = 3$: $R_3 = 2R_2 - R_1$, also on the right ($8 - 3 = 5$): infinitely many: $y + 2z = 1$: $(2 + t,\; 1 - 2t,\; t)$.

</details>

### 2. Two parameters

Discuss $\begin{cases} x + 2y + z = 1 \\ 2x + y + 3z = 3 \\ x + 5y + az = b \end{cases}$ for all $a$ and $b$.

<details>
<summary>Solution</summary>

Staircase: $(0, -3, 1\,|\,1)$, $(0, 3, a - 1\,|\,b - 1)$, sum: $(0, 0, a\,|\,b)$. $a \ne 0$: one. $a = b = 0$: infinitely many. $a = 0$, $b \ne 0$: none.

</details>

### 3. Too many equations

For which $k$ does $\begin{cases} x - y = 1 \\ 2x + y = k \\ kx + y = 7 \end{cases}$ have a solution? Find it.

<details>
<summary>Solution</summary>

$x = \frac{k + 1}3$, $y = \frac{k - 2}3$: $k(k + 1) + k - 2 = 21$: $k^2 + 2k - 23 = 0$, $k = -1 \pm 2\sqrt6$: $3.90$ or $-5.90$. For $k = 3.90$: $(1.63, 0.63)$.

</details>

### 4. Square in a corner

Discuss $\begin{cases} x + y + z = 1 \\ x + my + z = 1 \\ x + y + m^2z = m \end{cases}$ and solve it in every case where that's possible.

<details>
<summary>Solution</summary>

Staircase: $(m - 1)y = 0$, $(m^2 - 1)z = m - 1$. $m \ne \pm1$: $y = 0$, $z = \frac1{m + 1}$, $x = \frac m{m + 1}$. $m = 1$: $(1 - s - t, s, t)$. $m = -1$: $0 = -2$: none.

</details>

### 5. Design it

Find $a$, $b$, $c$ so that the system $\begin{cases} x + y + z = 1 \\ x + 2y - z = 0 \\ ax + by + cz = 2 \end{cases}$ has exactly the solutions of the line $(2 - 3t,\; -1 + 2t,\; t)$. Then change one number so that there's no solution.

<details>
<summary>Solution</summary>

The third must be a combination: $\lambda R_1 + \mu R_2$ with right side $\lambda = 2$. For example $\mu = 1$: $3x + 4y + z = 2$. Check: $6 - 9t - 4 + 8t + t = 2$ ✓. Any $\mu$ works. With $3x + 4y + z = 5$, there's none.

</details>
