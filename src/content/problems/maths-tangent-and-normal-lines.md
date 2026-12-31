---
topic: "maths-tangent-and-normal-lines"
---

### 1. Tangent and normal

Find the tangent and the normal to $f(x) = x\ln x$ at $x = e$.

<details>
<summary>Solution</summary>

$f(e) = e$, $f'(x) = \ln x + 1$ and $f'(e) = 2$. Tangent: $y = 2x - e$. Normal: $y - e = -\frac{1}{2}(x - e)$, or $y = -\frac{x}{2} + \frac{3e}{2}$.

</details>

### 2. Perpendicular

At which points of $f(x) = \dfrac{1}{x}$ is the tangent perpendicular to the line $y = 4x$?

<details>
<summary>Solution</summary>

$-\frac{1}{x^2} = -\frac{1}{4}$, so $x = \pm 2$: the points $\left(2, \frac{1}{2}\right)$ and $\left(-2, -\frac{1}{2}\right)$.

</details>

### 3. From outside

Find the tangent to $f(x) = e^x$ that passes through the origin.

<details>
<summary>Solution</summary>

$y - e^a = e^a(x - a)$. With (0, 0): $-e^a = -ae^a$, so $a = 1$. The tangent is $y = ex$.

</details>

### 4. Smooth pieces

Find $a$ and $b$ so that $f(x) = \begin{cases} x^2 + ax + b & x \leq 1 \\ \dfrac{4}{x} & x > 1 \end{cases}$ is differentiable at 1.

<details>
<summary>Solution</summary>

Heights: $1 + a + b = 4$. Slopes: $2 + a = -4$. So $a = -6$ and $b = 9$. The first piece is $(x - 3)^2$, which has a height of 4 and a slope of $-4$ at 1.

</details>

### 5. A common tangent

Find the line that is tangent to both parabolas $y = x^2$ and $y = -x^2 + 6x - 5$.

<details>
<summary>Solution</summary>

At $a$ on the first: $y = 2ax - a^2$. For it to touch the second, $-x^2 + 6x - 5 = 2ax - a^2$ must have a double solution: $x^2 + (2a - 6)x + 5 - a^2 = 0$, with discriminant $(2a - 6)^2 - 4(5 - a^2) = 0$. So $8a^2 - 24a + 16 = 0$, and $a = 1$ or $a = 2$.

There are two common tangents, $y = 2x - 1$ and $y = 4x - 4$. The first touches the second parabola at (2, 3) and the other at (1, 0).

</details>
