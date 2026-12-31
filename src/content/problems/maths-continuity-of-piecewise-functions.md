---
topic: "maths-continuity-of-piecewise-functions"
---

### 1. Study it

Study the continuity of $f(x) = \begin{cases} \dfrac{x}{x - 2} & x < 1 \\ \ln x - 1 & 1 \leq x \leq e \\ x - e & x > e \end{cases}$

<details>
<summary>Solution</summary>

The first piece fails at 2, which isn't less than 1, so there is no problem. At 1: $\frac{1}{-1} = -1$ and $\ln 1 - 1 = -1$, so it is continuous. At $e$: $1 - 1 = 0$ and $e - e = 0$, continuous. The function is continuous everywhere.

</details>

### 2. A parameter in a logarithm

Find $a$ so that $f(x) = \begin{cases} e^{ax} & x \leq 0 \\ x + 2a & x > 0 \end{cases}$ is continuous.

<details>
<summary>Solution</summary>

From the left, $e^0 = 1$. From the right, $2a$. So $a = \frac{1}{2}$.

</details>

### 3. Fill the hole

Which value must you give to $f(x) = \dfrac{x^3 - 8}{x^2 - 4}$ at $x = 2$ to make it continuous there? Can it be repaired at $x = -2$?

<details>
<summary>Solution</summary>

$\dfrac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} \to \dfrac{12}{4} = 3$, so $f(2) = 3$. At $-2$ it is $\frac{-16}{0}$, an infinite discontinuity, and it can't be repaired.

</details>

### 4. A solution exists

Prove that $x^3 + 2x - 5 = 0$ has exactly one real solution, and find it to one decimal.

<details>
<summary>Solution</summary>

$f(1) = -2$ and $f(2) = 7$, and a polynomial is continuous, so there is a solution between 1 and 2. Both $x^3$ and $2x$ always increase, so $f$ does as well, and it can cross the axis only once.

$f(1.3) = -0.203$ and $f(1.4) = 0.544$. $f(1.35) = 0.16$, so the solution is between 1.3 and 1.35: 1.3 to one decimal.

</details>

### 5. The monk

A monk climbs a mountain path from 6 a.m. to 6 p.m. The next day the monk comes down the same path during the same hours, at different speeds and with stops. Prove that there is a point of the path that the monk passes at the same time of day on both days.

<details>
<summary>Solution</summary>

Let $u(t)$ be the distance from the bottom at time $t$ on the first day and $d(t)$ on the second. Both are continuous. Define $f(t) = u(t) - d(t)$.

At 6 a.m., $f = 0 - L < 0$. At 6 p.m., $f = L - 0 > 0$. By Bolzano's theorem, $f(t) = 0$ at some moment, and there $u(t) = d(t)$. Imagine two monks on the same day, one going up and the other coming down. They must meet.

</details>
