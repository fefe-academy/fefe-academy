---
topic: "maths-sketching-polynomial-and-rational-functions"
---

### 1. A cubic

Study and sketch $f(x) = x^3 - 12x + 4$: extremes, inflection point and number of roots.

<details>
<summary>Solution</summary>

$f'(x) = 3(x^2 - 4)$: maximum at $(-2, 20)$ and minimum at $(2, -12)$. $f''(x) = 6x$: inflection at (0, 4), halfway between them. The maximum is above the axis and the minimum below it, so there are three roots.

</details>

### 2. From the graph of the derivative

The derivative of $f$ is a parabola that opens downward and crosses the x-axis at $-1$ and 5. Describe $f$: extremes, inflection point and curvature.

<details>
<summary>Solution</summary>

$f'$ is negative before $-1$, positive between $-1$ and 5, and negative after. So $f$ has a minimum at $x = -1$ and a maximum at $x = 5$. $f'$ grows up to its vertex, at $x = 2$, and then falls. So $f$ is concave up for $x < 2$ and down for $x > 2$, with an inflection point at $x = 2$.

</details>

### 3. A rational function

Study and sketch $f(x) = \dfrac{x^2 - 3x + 4}{x - 3}$.

<details>
<summary>Solution</summary>

Domain: all except 3. The numerator has no real roots, so there are no crossings with the x-axis. With the y-axis: $\left(0, -\frac{4}{3}\right)$. Dividing, $f(x) = x + \dfrac{4}{x - 3}$: asymptotes $x = 3$ and $y = x$.

$f'(x) = 1 - \dfrac{4}{(x - 3)^2} = 0$ gives $x = 1$ and $x = 5$: maximum at $(1, -1)$ and minimum at $(5, 7)$. $f''(x) = \dfrac{8}{(x - 3)^3}$: down before 3 and up after it.

</details>

### 4. Find the cubic

Find the cubic $f(x) = ax^3 + bx^2 + cx + d$ that has an inflection point at (0, 1) and a relative minimum at $(2, -3)$.

<details>
<summary>Solution</summary>

$f(0) = 1$: $d = 1$. $f''(0) = 0$: $b = 0$. $f'(2) = 0$: $12a + c = 0$. $f(2) = -3$: $8a + 2c + 1 = -3$. With $c = -12a$, $-16a = -4$, so $a = \frac{1}{4}$ and $c = -3$.

$f(x) = \frac{1}{4}x^3 - 3x + 1$, and $f''(2) = 3 > 0$ confirms the minimum.

</details>

### 5. How many solutions?

Use a graph to find how many real solutions $x^3 - 3x^2 = k$ has, depending on $k$. For which $k$ are all of them positive?

<details>
<summary>Solution</summary>

The graph of $x^3 - 3x^2$ has a maximum of 0 at $x = 0$ and a minimum of $-4$ at $x = 2$. A horizontal line at height $k$ cuts it once if $k > 0$ or $k < -4$, twice if $k = 0$ or $k = -4$, and three times if $-4 < k < 0$.

For $x < 0$ the function is negative and takes every negative value. So for any $k < 0$ there is a negative solution. For $k > 0$ the only solution is greater than 3. All the solutions are positive exactly when $k > 0$.

</details>
