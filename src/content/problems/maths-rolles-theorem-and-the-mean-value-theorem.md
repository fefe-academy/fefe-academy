---
topic: "maths-rolles-theorem-and-the-mean-value-theorem"
---

### 1. Find the point

Check the mean value theorem for $f(x) = \dfrac{x}{x + 1}$ on $[0, 3]$ and find $c$.

<details>
<summary>Solution</summary>

It is continuous and differentiable except at $-1$, which is outside. The average is $\frac{3/4}{3} = \frac{1}{4}$. $f'(c) = \dfrac{1}{(c + 1)^2} = \dfrac{1}{4}$, so $c + 1 = \pm 2$. Only $c = 1$ is inside.

</details>

### 2. Rolle with parameters

Find $a$, $b$ and $c$ so that $f(x) = \begin{cases} x^2 + ax & 0 \leq x < 1 \\ bx + c & 1 \leq x \leq 3 \end{cases}$ satisfies the hypotheses of Rolle's theorem on $[0, 3]$. Where is the derivative zero?

<details>
<summary>Solution</summary>

Continuity: $1 + a = b + c$. Slopes: $2 + a = b$. Ends: $f(0) = 0 = 3b + c$.

From the first two, $c = -1$. Then $b = \frac{1}{3}$ and $a = -\frac{5}{3}$. In the first piece, $2x - \frac{5}{3} = 0$ at $x = \frac{5}{6}$.

</details>

### 3. A single root

Prove that $e^x + x^3 = 0$ has exactly one real solution.

<details>
<summary>Solution</summary>

$f(x) = e^x + x^3$ is continuous, $f(-1) = 0.37 - 1 < 0$ and $f(0) = 1 > 0$, so there is a root in $(-1, 0)$. If there were two, by Rolle's theorem $f'(x) = e^x + 3x^2$ would vanish somewhere. It is always positive. So there is only one.

</details>

### 4. An inequality

Prove that $|\sin a - \sin b| \leq |a - b|$ for any real numbers $a$ and $b$.

<details>
<summary>Solution</summary>

If $a = b$, both sides are zero. If not, the mean value theorem for the sine gives $\dfrac{\sin a - \sin b}{a - b} = \cos c$. Its absolute value is at most 1. Multiply by $|a - b|$.

</details>

### 5. Racing horses

Two horses start a race together and finish in a tie. Prove that at some moment of the race they were running at the same speed.

<details>
<summary>Solution</summary>

Let $s_1(t)$ and $s_2(t)$ be their positions, and $f = s_1 - s_2$. $f$ is continuous and differentiable, with $f(0) = 0$ and $f(T) = 0$. By Rolle's theorem $f'(c) = 0$ for some $c$, so $s_1'(c) = s_2'(c)$: the same speed.

</details>
