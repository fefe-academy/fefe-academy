---
topic: "maths-finding-the-domain-of-a-function"
---

### 1. Direct domains

Find the domain of (a) $\dfrac{x - 1}{x^3 - 4x}$, (b) $\sqrt{x^2 - 2x - 15}$, (c) $\dfrac{1}{\ln(x + 1)}$.

<details>
<summary>Solution</summary>

(a) $x(x - 2)(x + 2) \neq 0$: all except $-2$, 0, 2. (b) $(-\infty, -3] \cup [5, \infty)$. (c) $x > -1$ and $x + 1 \neq 1$: $(-1, 0) \cup (0, \infty)$.

</details>

### 2. Several conditions

Find the domain of $f(x) = \sqrt{9 - x^2} + \ln(x - 1) - \dfrac{1}{x - 2}$.

<details>
<summary>Solution</summary>

$-3 \leq x \leq 3$, $x > 1$ and $x \neq 2$. The domain is $(1, 2) \cup (2, 3]$.

</details>

### 3. A logarithm of a fraction

Find the domain of $f(x) = \ln\dfrac{x^2 - 1}{x + 4}$.

<details>
<summary>Solution</summary>

$\dfrac{(x - 1)(x + 1)}{x + 4} > 0$. From the right, the signs are $+$, $-$ in $(-1, 1)$, $+$ in $(-4, -1)$, and $-$ before $-4$. The domain is $(-4, -1) \cup (1, \infty)$.

</details>

### 4. Find the parameter

For which values of $m$ is the domain of $f(x) = \ln(x^2 + mx + 4)$ all the real numbers?

<details>
<summary>Solution</summary>

The quadratic must be positive for every $x$, so it can't have real roots: $m^2 - 16 < 0$, and $-4 < m < 4$.

</details>

### 5. Inside out

Find the domain of $f(x) = \sqrt{\log_{1/2}(x^2 - 3)}$.

<details>
<summary>Solution</summary>

You need $\log_{1/2}(x^2 - 3) \geq 0$. With a base smaller than 1, the logarithm is decreasing, and it is positive when its content is between 0 and 1. So $0 < x^2 - 3 \leq 1$, and $3 < x^2 \leq 4$.

The domain is $[-2, -\sqrt{3}) \cup (\sqrt{3}, 2]$.

</details>
