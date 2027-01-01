---
topic: "maths-homogeneous-systems"
---

### 1. Yes or no?

Does $\begin{cases} x + 2y + 3z = 0 \\ 2x + 3y + z = 0 \\ 3x + y + 2z = 0 \end{cases}$ have solutions other than zero?

<details>
<summary>Solution</summary>

$|A| = 6 + 6 + 6 - 27 - 8 - 1 = -18 \ne 0$: no.

</details>

### 2. Find m

For which $m$ does $\begin{cases} mx + y + z = 0 \\ x + my + z = 0 \\ 2x + 2y + (m + 1)z = 0 \end{cases}$ have infinitely many solutions? Solve it for each of these values.

<details>
<summary>Solution</summary>

$C_1 - C_2$ gives a factor $m - 1$: $|A| = (m-1)\left[(m + 1)(m + 1) - 4\right] = (m - 1)(m + 3)(m - 1)$. $m = 1$: $x + y + z = 0$: $(-s - t, s, t)$. $m = -3$: $-3x + y + z = 0$, $x - 3y + z = 0$: $x = y$, $z = 2x$: $(t, t, 2t)$.

</details>

### 3. A reaction

Balance $a\,\text{Fe}_2\text{O}_3 + b\,\text{CO} \to c\,\text{Fe} + d\,\text{CO}_2$ with a homogeneous system.

<details>
<summary>Solution</summary>

$2a = c$, $3a + b = 2d$, $b = d$. $b = 3a$: with $a = 1$: $c = 2$, $b = d = 3$. $\text{Fe}_2\text{O}_3 + 3\,\text{CO} \to 2\,\text{Fe} + 3\,\text{CO}_2$.

</details>

### 4. A given solution

$\begin{cases} x + ay - z = 0 \\ bx + y + 2z = 0 \end{cases}$ has the solution $(1, 1, 3)$. Find $a$ and $b$ and all the solutions. Add a third equation so that only the trivial one is left.

<details>
<summary>Solution</summary>

$1 + a - 3 = 0$: $a = 2$. $b + 1 + 6 = 0$: $b = -7$. Solutions $(t, t, 3t)$. For example $x + y + z = 0$: $5t = 0$.

</details>

### 5. Traffic in a circle

At each of three crossings in a one-way circle, as many cars arrive as leave. Of the cars at crossing A, half go to B and half to C; from B, all go to C; from C, a third go to A and two thirds to B. Find the ratio of the numbers of cars, and why there has to be a solution.

<details>
<summary>Solution</summary>

$a = \frac13c$, $b = \frac12a + \frac23c$, $c = \frac12a + b$. With $c = 6$: $a = 2$, $b = 5$: $c = 1 + 5$ ✓. $2 : 5 : 6$. The three equations add up to $0 = 0$, so the determinant is zero.

</details>
