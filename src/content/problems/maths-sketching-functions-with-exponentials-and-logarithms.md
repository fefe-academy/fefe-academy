---
topic: "maths-sketching-functions-with-exponentials-and-logarithms"
---

### 1. Draw it

Investigate **a)** $f(x) = x^2e^{-x}$, **b)** $f(x) = (x - 1)e^x$, **c)** $f(x) = e^x - x$.

<details>
<summary>Solution</summary>

a) Minimum $(0, 0)$, maximum $(2, 0.54)$, inflections at $2 \pm\sqrt 2$, $y = 0$ on the right. b) Zero 1, minimum $(0, -1)$, inflection $(-1, -0.74)$, $y = 0$ on the left. c) Minimum $(0, 1)$, oblique asymptote $y = -x$ on the left.

</details>

### 2. With logarithms

Investigate **a)** $f(x) = x^2\ln x$, **b)** $f(x) = \ln(4 - x^2)$, **c)** $f(x) = x - \ln x$.

<details>
<summary>Solution</summary>

a) $x > 0$, limit 0 at 0, minimum $\left(e^{-1/2}, -\frac{1}{2e}\right)$, inflection at $e^{-3/2}$. b) $-2 < x < 2$, asymptotes $\pm 2$, maximum $(0, \ln 4)$, zeros $\pm\sqrt 3$. c) $x > 0$, $+\infty$ at 0, minimum $(1, 1)$.

</details>

### 3. From conditions

$f(x) = (ax + b)e^{-x}$ has a maximum at $(2, 3e^{-2})$. Find $a$ and $b$, and the inflection point.

<details>
<summary>Solution</summary>

$f' = (a - ax - b)e^{-x}$: $b = -a$; $2a + b = 3$: $a = 3$, $b = -3$. $f'' = 3(x - 3)e^{-x}$: $(3, 6e^{-3})$.

</details>

### 4. An epidemic

The number of new cases per day is $N(t) = 50t^2e^{-t/5}$. When's the peak, and how high is it? When does the increase begin to slow down?

<details>
<summary>Solution</summary>

$N' = 50te^{-t/5}\left(2 - \frac t5\right)$: $t = 10$: $5000e^{-2} = 677$. $N'' = 0$: $t^2 - 20t + 50 = 0$: $t = 2.93$.

</details>

### 5. How many solutions?

For which $k$ does $e^x = kx$ have none, one or two solutions? (Look at $\frac{e^x}{x}$.)

<details>
<summary>Solution</summary>

$\left(\frac{e^x}{x}\right)' = \frac{e^x(x - 1)}{x^2}$: for $x > 0$, minimum $e$ at 1; for $x < 0$, it takes every negative value once. $k < 0$: one. $0 \le k < e$: none. $k = e$: one. $k > e$: two.

</details>
