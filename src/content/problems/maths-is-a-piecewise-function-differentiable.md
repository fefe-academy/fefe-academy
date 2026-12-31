---
topic: "maths-is-a-piecewise-function-differentiable"
---

### 1. Study it

Study the continuity and the differentiability of $f(x) = \begin{cases} e^x & x < 0 \\ x + 1 & 0 \leq x < 2 \\ x^2 - 1 & x \geq 2 \end{cases}$

<details>
<summary>Solution</summary>

At 0: both reach 1, and the slopes are $e^0 = 1$ and 1. It is differentiable. At 2: both reach 3, and the slopes are 1 and 4. It is continuous but not differentiable. Everywhere else it is differentiable.

</details>

### 2. Two parameters

Find $a$ and $b$ so that $f(x) = \begin{cases} a\sin x + b & x \leq 0 \\ x^2 + 3x - 2 & x > 0 \end{cases}$ is differentiable for all real numbers.

<details>
<summary>Solution</summary>

Heights: $b = -2$. Slopes: $a\cos 0 = 3$, so $a = 3$.

</details>

### 3. An absolute value

Where is $f(x) = x^2 - 2|x - 1|$ differentiable? Find its relative extremes.

<details>
<summary>Solution</summary>

For $x < 1$: $f = x^2 + 2x - 2$, with $f' = 2x + 2$. For $x > 1$: $f = x^2 - 2x + 2$, with $f' = 2x - 2$. At 1 the slopes are 4 and 0. It isn't differentiable there.

$f' = 0$ at $x = -1$: minimum, with $f(-1) = -3$. At $x = 1$ the function increases on both sides, so there is no extreme.

</details>

### 4. The ramp

A skate ramp is horizontal at a height of 2 m for $x \leq 0$, and ends in a straight slope that falls 1 m for each meter, for $x \geq 2$. Join them with a parabola $y = ax^2 + bx + c$ on $[0, 2]$ with no corners. What is the equation of the straight slope?

<details>
<summary>Solution</summary>

At 0: $c = 2$ and $b = 0$. At 2 the slope must be $-1$: $4a = -1$, so $a = -\frac{1}{4}$. The parabola reaches $2 - 1 = 1$ m at $x = 2$. The slope is $y - 1 = -(x - 2)$, or $y = 3 - x$.

</details>

### 5. Three conditions

Find $a$, $b$ and $c$ so that $f(x) = \begin{cases} ax^2 + bx & x < 1 \\ c\sqrt{x + 3} & x \geq 1 \end{cases}$ is differentiable, and its graph has a horizontal tangent at $x = -1$.

<details>
<summary>Solution</summary>

Heights at 1: $a + b = 2c$. Slopes at 1: $2a + b = \dfrac{c}{2\sqrt{4}} = \dfrac{c}{4}$. Tangent at $-1$: $-2a + b = 0$, so $b = 2a$.

Then $3a = 2c$ and $4a = \frac{c}{4}$, which means $c = 1.5a$ and $c = 16a$. Both hold only for $a = 0$. The only solution is $a = b = c = 0$, the zero function. There is no interesting one, and it is worth knowing that the conditions can be too demanding.

</details>
