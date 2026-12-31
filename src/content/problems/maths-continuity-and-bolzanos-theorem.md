---
topic: "maths-continuity-and-bolzanos-theorem"
---

### 1. Existence and uniqueness

Prove that $x^3 + 3x = 5$ has exactly one real solution, and give it to one decimal.

<details>
<summary>Solution</summary>

$f(x) = x^3 + 3x - 5$ is a polynomial, so it is continuous. $f(1) = -1$ and $f(2) = 9$: there is a solution in $(1, 2)$. $f'(x) = 3x^2 + 3 > 0$, so it is the only one. $f(1.1) = -0.369$ and $f(1.2) = 0.328$; $f(1.15) = -0.03$. The solution is 1.2 to one decimal, since it lies between 1.15 and 1.2.

</details>

### 2. With an exponential

Prove that the graphs of $y = e^{-x}$ and $y = x^2$ cross exactly once for $x > 0$. Do they cross for $x < 0$?

<details>
<summary>Solution</summary>

$h(x) = x^2 - e^{-x}$ is continuous. $h(0) = -1$ and $h(1) = 0.63$. For $x > 0$, $h'(x) = 2x + e^{-x} > 0$. So there is one crossing.

For $x < 0$: $h(-1) = 1 - 2.72 = -1.7$, $h(-2) = 4 - 7.4 = -3.4$, $h(-3) = 9 - 20.1 = -11$. It is always negative, because $e^{t} > t^2$ for every $t > 0$. There is no crossing.

</details>

### 3. Check the hypotheses

$f(x) = \dfrac{x^2 + 1}{x - 2}$ satisfies $f(0) = -\frac{1}{2}$ and $f(3) = 10$. Does it have a zero in $(0, 3)$?

<details>
<summary>Solution</summary>

It doesn't. $x^2 + 1$ is never zero. The theorem can't be used because $f$ isn't continuous at $x = 2$.

</details>

### 4. Counting roots

For which values of $k$ does $x^3 - 3x + k = 0$ have three different real roots?

<details>
<summary>Solution</summary>

$f'(x) = 3(x^2 - 1)$: maximum at $-1$, with $f(-1) = 2 + k$, and minimum at 1, with $f(1) = k - 2$. For three crossings the maximum must be positive and the minimum negative: $-2 < k < 2$.

</details>

### 5. Half the distance

A runner covers 10 km in exactly 50 minutes, at a variable speed. Prove that there is some stretch of exactly 5 km that took exactly 25 minutes.

<details>
<summary>Solution</summary>

Let $T(x)$ be the time in which the runner reaches kilometer $x$, a continuous function. Define $g(x) = T(x + 5) - T(x)$ for $x$ in $[0, 5]$, the time for the 5 km that begin at $x$.

$g(0) + g(5) = T(5) - T(0) + T(10) - T(5) = 50$. So either both are 25, or one is less and the other more. In that case, by the intermediate value theorem, $g(c) = 25$ for some $c$ in $(0, 5)$.

</details>
