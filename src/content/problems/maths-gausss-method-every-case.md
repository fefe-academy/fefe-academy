---
topic: "maths-gausss-method-every-case"
---

### 1. Three unknowns

Solve $\begin{cases} 2x + y - z = 1 \\ x - y + 2z = 5 \\ 3x + 2y + z = 10 \end{cases}$.

<details>
<summary>Solution</summary>

$x = 1$, $y = 2$, $z = 3$.

</details>

### 2. One parameter

Solve $\begin{cases} x - y + 2z = 1 \\ 2x + y + z = 5 \\ x + 2y - z = 4 \end{cases}$. Which solution has $x = 0$?

<details>
<summary>Solution</summary>

$R_3 = R_2 - R_1$. $3y - 3z = 3$: $y = 1 + t$, $x = 2 - t$, $z = t$. $x = 0$: $t = 2$: $(0, 3, 2)$.

</details>

### 3. Four unknowns

Solve $\begin{cases} x + y + z + w = 10 \\ x - y + z - w = -2 \\ x + y - z - w = -4 \\ x - y - z + w = 0 \end{cases}$.

<details>
<summary>Solution</summary>

Add all: $4x = 4$, $x = 1$. First plus second: $2x + 2z = 8$: $z = 3$. First plus third: $2x + 2y = 6$: $y = 2$. $w = 4$.

</details>

### 4. A detective

The system $\begin{cases} x + 2y - z = 4 \\ 3x + y + z = 7 \\ 5x + 5y - z = c \end{cases}$ has a solution. Find $c$, and give all the solutions in which $x$, $y$ and $z$ are whole numbers from 0 to 10.

<details>
<summary>Solution</summary>

$R_3 = 2R_1 + R_2$: $c = 15$. $4x + 3y = 11$: $(2, 1)$ is the only pair of nonnegative whole numbers: $z = 0$. $(2, 1, 0)$.

</details>

### 5. A curve through points

Find all the cubics $y = ax^3 + bx^2 + cx + d$ through $(0, 1)$, $(1, 3)$ and $(-1, 1)$. Which of them has a horizontal tangent at $x = 1$?

<details>
<summary>Solution</summary>

$d = 1$; $a + b + c = 2$; $-a + b - c = 0$: $b = 1$, $a + c = 1$: $y = ax^3 + x^2 + (1 - a)x + 1$. $y'(1) = 3a + 2 + 1 - a = 0$: $a = -1.5$: $y = -1.5x^3 + x^2 + 2.5x + 1$.

</details>
