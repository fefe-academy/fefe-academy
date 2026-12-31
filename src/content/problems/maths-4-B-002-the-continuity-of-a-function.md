---
topic: "maths-4-b-002-the-continuity-of-a-function"
---

### 1. Make it continuous

Find $a$ so that $f(x) = \begin{cases} x^2 + a & x \le 1 \\ 3x - 1 & x > 1 \end{cases}$ is continuous.

<details>
<summary>Solution</summary>

From the left, $1 + a$. From the right, 2. They must be equal: $a = 1$.

</details>

### 2. Name the discontinuities

Study $f(x) = \frac{x^2 - x - 6}{x^2 - 9}$.

<details>
<summary>Solution</summary>

$\frac{(x - 3)(x + 2)}{(x - 3)(x + 3)}$. At $x = 3$ the limit is $\frac{5}{6}$, but there's no value: a removable discontinuity, a hole. At $x = -3$ the denominator goes to 0 and the numerator doesn't: an infinite one, with a vertical asymptote.

</details>

### 3. There is a solution

Prove that $x^3 + x - 5 = 0$ has a solution between 1 and 2, and find it to one decimal place.

<details>
<summary>Solution</summary>

$f(x) = x^3 + x - 5$ is a polynomial, continuous everywhere. $f(1) = -3$ and $f(2) = 5$ have opposite signs, so by Bolzano's theorem it takes the value 0 in between. $f(1.5) = -0.125$ and $f(1.6) = 0.696$: the solution is between 1.5 and 1.6. $f(1.55) = 0.27 > 0$, so it is closer to 1.5: $x \approx 1.5$.

</details>
