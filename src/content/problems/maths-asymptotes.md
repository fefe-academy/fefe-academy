---
topic: "maths-asymptotes"
---

### 1. All three kinds

Find the asymptotes of (a) $\dfrac{3x - 1}{x + 2}$, (b) $\dfrac{x^2 + 1}{x^2 - 9}$, (c) $\dfrac{x}{x^2 + 4}$.

<details>
<summary>Solution</summary>

(a) $x = -2$ and $y = 3$. (b) $x = \pm 3$ and $y = 1$. (c) No vertical one, since $x^2 + 4$ is never zero, and $y = 0$.

</details>

### 2. A hole or an asymptote

Study $f(x) = \dfrac{x^2 - 4}{x^3 - 2x^2}$.

<details>
<summary>Solution</summary>

$\dfrac{(x - 2)(x + 2)}{x^2(x - 2)}$. At 2 the limit is $\frac{4}{4} = 1$, so there is a hole at (2, 1). At 0, $\frac{2}{0}$ with a positive denominator: $+\infty$ on both sides, and $x = 0$ is an asymptote. The horizontal one is $y = 0$.

</details>

### 3. Slant

Find the asymptotes of $f(x) = \dfrac{x^3}{x^2 - 1}$ and the side from which the curve approaches the slant one.

<details>
<summary>Solution</summary>

Vertical: $x = 1$ and $x = -1$. Dividing, $f(x) = x + \dfrac{x}{x^2 - 1}$, so $y = x$. The difference is positive for large positive $x$, and the curve is above. For large negative $x$ it is below.

</details>

### 4. A root

Find the asymptotes of $f(x) = \sqrt{x^2 - 4x}$ on both sides.

<details>
<summary>Solution</summary>

On the right, $m = 1$ and $n = \lim\left(\sqrt{x^2 - 4x} - x\right) = \lim\dfrac{-4x}{\sqrt{x^2 - 4x} + x} = -2$: $y = x - 2$.

On the left, $m = -1$ and $n = \lim\left(\sqrt{x^2 - 4x} + x\right) = 2$: $y = -x + 2$.

</details>

### 5. Find the function

Find $a$, $b$ and $c$ so that $f(x) = \dfrac{ax^2 + bx + 1}{x - c}$ has the asymptotes $x = 2$ and $y = 3x - 1$.

<details>
<summary>Solution</summary>

$c = 2$. Dividing by $x - 2$, the quotient is $ax + (b + 2a)$. So $a = 3$ and $b + 6 = -1$, which gives $b = -7$. The remainder is $1 + 2 \times (-1) = -1$, not zero, so $x = 2$ really is an asymptote.

</details>
