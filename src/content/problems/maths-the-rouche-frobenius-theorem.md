---
topic: "maths-the-rouche-frobenius-theorem"
---

### 1. Classify and solve

Classify and solve $\begin{cases} x + 2y + z = 4 \\ 3x + 5y - z = 7 \\ 2x + 3y - 2z = 3 \end{cases}$

<details>
<summary>Solution</summary>

$R_3 = R_2 - R_1$ on both sides, so both ranks are 2: infinitely many solutions. With $z = \lambda$: $x + 2y = 4 - \lambda$ and $3x + 5y = 7 + \lambda$. Then $y = 3(4 - \lambda) - (7 + \lambda) = 5 - 4\lambda$ and $x = -6 + 7\lambda$.

Check with $\lambda = 1$: $1 + 2 + 1 = 4$ and $3 + 5 - 1 = 7$.

</details>

### 2. Without solving

How many solutions does $\begin{cases} x - y + 2z = 3 \\ 2x + y - z = 1 \\ 4x - y + 3z = 6 \end{cases}$ have?

<details>
<summary>Solution</summary>

$|A| = (3 + 4 - 4) - (8 + 1 - 6) = 0$, and $\begin{vmatrix} 1 & -1 \\ 2 & 1 \end{vmatrix} = 3$, so the rank of $A$ is 2. In $A^*$, $R_3 - 2R_1 - R_2$ is $(0, 0, 0 \mid -1)$. The rank of $A^*$ is 3, so there is no solution.

</details>

### 3. Homogeneous

For which $k$ does $\begin{cases} x + ky + z = 0 \\ 2x - y + 3z = 0 \\ x + y + 2z = 0 \end{cases}$ have solutions other than zero? Find them.

<details>
<summary>Solution</summary>

$|A| = (-2 + 3k + 2) - (-1 + 4k + 3) = -k - 2 = 0$, so $k = -2$.

With $z = \lambda$, from the second and third equations: $2x - y = -3\lambda$ and $x + y = -2\lambda$. Adding, $x = -\frac{5\lambda}{3}$ and $y = -\frac{\lambda}{3}$. The solutions are the multiples of $(-5, -1, 3)$.

</details>

### 4. Four equations

Find $a$ so that this system has a solution, and solve it: $x + y = 3$, $x - y + z = 0$, $2x + z = 3$, $y + az = 5$.

<details>
<summary>Solution</summary>

The third equation is the sum of the first two on both sides, so it adds nothing. With $z = 3 - 2x$ and $y = 3 - x$, the last gives $3 - x + a(3 - 2x) = 5$, so $x(1 + 2a) = 3a - 2$.

If $a \neq -\frac{1}{2}$ there is one solution, $x = \frac{3a - 2}{1 + 2a}$. If $a = -\frac{1}{2}$, it says $0 = -3.5$, and there is none.

</details>

### 5. Balance a reaction

Use a homogeneous system to balance $x\,\text{C}_3\text{H}_8 + y\,\text{O}_2 \to z\,\text{CO}_2 + t\,\text{H}_2\text{O}$. Why are there infinitely many solutions, and which one do we choose?

<details>
<summary>Solution</summary>

Carbon: $3x - z = 0$. Hydrogen: $8x - 2t = 0$. Oxygen: $2y - 2z - t = 0$. There are three independent equations with four unknowns, so one parameter is free. A balanced reaction can always be multiplied by any number.

With $x = 1$: $z = 3$, $t = 4$, $y = 5$. We choose the smallest whole numbers: $\text{C}_3\text{H}_8 + 5\,\text{O}_2 \to 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$.

</details>
