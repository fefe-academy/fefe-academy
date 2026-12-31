---
topic: "maths-finding-the-coefficients-of-a-function"
---

### 1. A cubic

Find the cubic that passes through (0, 5), has a relative minimum at $(1, 1)$ and has its inflection point at $x = -\frac{2}{3}$.

<details>
<summary>Solution</summary>

$d = 5$. $f(1) = a + b + c + 5 = 1$. $f'(1) = 3a + 2b + c = 0$. $f''\left(-\frac{2}{3}\right) = -4a + 2b = 0$, so $b = 2a$.

$3a + c = -4$ and $7a + c = 0$: $a = 1$, $c = -7$, $b = 2$. $f(x) = x^3 + 2x^2 - 7x + 5$, and $f''(1) = 10 > 0$ confirms the minimum.

</details>

### 2. With a logarithm

Find $a$ and $b$ so that $f(x) = a\ln x + bx^2 + x$ has extremes at $x = 1$ and $x = 2$. Classify them.

<details>
<summary>Solution</summary>

$f'(x) = \frac{a}{x} + 2bx + 1$. $a + 2b + 1 = 0$ and $\frac{a}{2} + 4b + 1 = 0$. Subtracting twice the second from the first: $-6b - 1 = 0$, so $b = -\frac{1}{6}$ and $a = -\frac{2}{3}$.

$f''(x) = \frac{2}{3x^2} - \frac{1}{3}$. $f''(1) = \frac{1}{3} > 0$: minimum. $f''(2) = -\frac{1}{6} < 0$: maximum.

</details>

### 3. A symmetric quartic

Find the even polynomial of degree 4 that passes through (0, 3) and has a minimum at $(2, -5)$.

<details>
<summary>Solution</summary>

$f(x) = ax^4 + bx^2 + 3$. $16a + 4b + 3 = -5$ and $32a + 4b = 0$. Then $b = -8a$ and $-16a = -8$, so $a = \frac{1}{2}$ and $b = -4$. $f(x) = \frac{1}{2}x^4 - 4x^2 + 3$, with $f''(2) = 24 - 8 > 0$.

</details>

### 4. The roller coaster

A piece of track must go down smoothly from the point (0, 20) to the point (30, 2), with a horizontal tangent at both ends. Find the cubic that does it and its steepest slope.

<details>
<summary>Solution</summary>

$d = 20$ and $c = 0$. $27{,}000a + 900b + 20 = 2$ and $2{,}700a + 60b = 0$, so $b = -45a$. Then $27{,}000a - 40{,}500a = -18$, so $a = \frac{1}{750}$ and $b = -\frac{3}{50}$.

$f'(x) = \frac{x^2}{250} - \frac{3x}{25}$ is steepest in the middle, at $x = 15$: $0.9 - 1.8 = -0.9$. The track falls 0.9 m for each meter there, at an angle of 42°.

</details>

### 5. From the area

Find the parabola $y = ax^2 + bx + c$ that passes through the origin, has its maximum at $x = 3$, and encloses with the x-axis an area of 72.

<details>
<summary>Solution</summary>

$c = 0$. The maximum is at $x = 3$, so $b = -6a$ and $y = ax(x - 6)$, with roots 0 and 6. The area is $\int_0^6 (ax^2 - 6ax)\,dx = a(72 - 108) = -36a = 72$, so $a = -2$. The parabola is $y = -2x^2 + 12x$, and $a < 0$ confirms the maximum.

</details>
