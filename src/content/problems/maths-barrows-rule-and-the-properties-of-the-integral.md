---
topic: "maths-barrows-rule-and-the-properties-of-the-integral"
---

### 1. Straightforward

Calculate $\displaystyle\int_1^2\frac{x^3 - 4}{x^2}\,dx$ and $\displaystyle\int_0^{\pi/3}\tan x\,dx$.

<details>
<summary>Solution</summary>

$\left[\frac{x^2}2 + \frac4x\right]_1^2 = 4 - 4.5 = -0.5$. $\left[-\ln\cos x\right] = \ln2$.

</details>

### 2. With rules only

$\int_{-2}^{2}f = 10$, $f$ is even, and $\int_0^{6}f = 1$. Find $\int_2^6f$, $\int_{-6}^{-2}f$ and $\int_{-2}^2(f(x) + x^3 - 1)\,dx$.

<details>
<summary>Solution</summary>

$\int_0^2f = 5$: $\int_2^6f = -4$; by symmetry also $-4$. $10 + 0 - 4 = 6$.

</details>

### 3. Absolute value

Calculate $\displaystyle\int_0^{4}|x^2 - 4x + 3|\,dx$.

<details>
<summary>Solution</summary>

Zeros 1 and 3: $\frac43 + \frac43 + \frac43 = 4$.

</details>

### 4. Find the error

$\displaystyle\int_0^\pi\frac{dx}{\cos^2x} = [\tan x]_0^\pi = 0$. But the function is never below 1. What's wrong?

<details>
<summary>Solution</summary>

$\cos\frac\pi2 = 0$: the function isn't bounded at $\frac\pi2$, so the rule doesn't apply. The area's infinite.

</details>

### 5. Two conditions

$f(x) = a\sin x + bx$ has $\int_0^\pi f = 4 + \pi^2$ and $f'(0) = 4$. Find $a$ and $b$. Then calculate $\displaystyle\int_{-\pi}^{\pi}f^2$.

<details>
<summary>Solution</summary>

$2a + \frac{b\pi^2}2 = 4 + \pi^2$, $a + b = 4$: $a = b = 2$. $f^2 = 4(\sin^2x + 2x\sin x + x^2)$: $4\left(\pi + 4\pi + \frac{2\pi^3}3\right) = 20\pi + \frac{8\pi^3}3 = 145.5$.

</details>
