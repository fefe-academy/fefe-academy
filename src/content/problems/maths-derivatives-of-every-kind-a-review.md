---
topic: "maths-derivatives-of-every-kind-a-review"
---

### 1. Warm up

Differentiate: (a) $(x^2 - 3x)^5$; (b) $\sqrt{1 + e^{2x}}$; (c) $\ln(\sin 3x)$; (d) $\arctan(x^2)$.

<details>
<summary>Solution</summary>

(a) $5(2x - 3)(x^2 - 3x)^4$. (b) $\frac{e^{2x}}{\sqrt{1 + e^{2x}}}$. (c) $3\cot3x$. (d) $\frac{2x}{1 + x^4}$.

</details>

### 2. Simplify the result

Differentiate and factor: $f(x) = (x + 2)^3(x - 1)^4$ and $g(x) = \dfrac{\ln x}{x^2}$.

<details>
<summary>Solution</summary>

$f' = (x + 2)^2(x - 1)^3[3(x - 1) + 4(x + 2)] = (x + 2)^2(x - 1)^3(7x + 5)$. $g' = \frac{1 - 2\ln x}{x^3}$.

</details>

### 3. Find the numbers

$f(x) = (ax + b)e^{-x}$ has $f(0) = 2$ and $f'(0) = 3$. Find $a$ and $b$. What's $f''(0)$?

<details>
<summary>Solution</summary>

$b = 2$; $f' = (a - ax - b)e^{-x}$: $a - 2 = 3$: $a = 5$. $f'' = (ax + b - 2a)e^{-x}$: $2 - 10 = -8$.

</details>

### 4. Prove an identity

Show that $f(x) = \arctan\dfrac{1 + x}{1 - x} - \arctan x$ is constant for $x < 1$, and find the constant.

<details>
<summary>Solution</summary>

$\left(\frac{1 + x}{1 - x}\right)' = \frac2{(1 - x)^2}$; divided by $1 + \frac{(1 + x)^2}{(1 - x)^2} = \frac{2 + 2x^2}{(1 - x)^2}$: $\frac1{1 + x^2}$. So $f' = 0$, $f(0) = \frac\pi4$.

</details>

### 5. The nth derivative

Find the $n$th derivative of $f(x) = \dfrac{2x}{x^2 - 1}$. (Write it as a sum of two fractions first.)

<details>
<summary>Solution</summary>

$\frac1{x - 1} + \frac1{x + 1}$: $f^{(n)} = (-1)^nn!\left[\frac1{(x - 1)^{n+1}} + \frac1{(x + 1)^{n+1}}\right]$.

</details>
