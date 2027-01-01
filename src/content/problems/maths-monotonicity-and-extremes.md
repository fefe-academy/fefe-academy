---
topic: "maths-monotonicity-and-extremes"
---

### 1. A polynomial

Study the monotonicity and the extremes of $f(x) = 3x^5 - 5x^3 + 1$.

<details>
<summary>Solution</summary>

$f' = 15x^2(x - 1)(x + 1)$: rises on $(-\infty, -1)$ and $(1, \infty)$, falls on $(-1, 1)$. Maximum $(-1, 3)$, minimum $(1, -1)$. At 0: a flat spot, no extreme.

</details>

### 2. With a gap

Study $f(x) = \dfrac{x^2 + 3}{x - 1}$.

<details>
<summary>Solution</summary>

$f' = \frac{(x + 1)(x - 3)}{(x - 1)^2}$: maximum $(-1, -2)$, minimum $(3, 6)$; falls on $(-1, 1)$ and $(1, 3)$.

</details>

### 3. Exponential

Find the extremes of $f(x) = (x^2 - 3)e^x$. Are they absolute?

<details>
<summary>Solution</summary>

$f' = (x^2 + 2x - 3)e^x = (x + 3)(x - 1)e^x$: maximum $(-3, 6e^{-3}) = (-3, 0.299)$, minimum $(1, -2e)$. The minimum's absolute ($f \to 0$ on the left, $+\infty$ on the right); the maximum isn't.

</details>

### 4. A proof with a derivative

Show that $e^x \ge 1 + x$ for all $x$, and that $e^\pi > \pi^e$ follows from it.

<details>
<summary>Solution</summary>

$f = e^x - 1 - x$: $f' = e^x - 1$: minimum $f(0) = 0$. Put in $x = \frac\pi e - 1$: $e^{\pi/e - 1} > \frac\pi e$, so $e^{\pi/e} > \pi$, and $e^\pi > \pi^e$.

</details>

### 5. Parameters and cases

$f(x) = x^3 - 3ax + 2$ with a real number $a$. Find its extremes depending on $a$. For which $a$ does the curve touch the horizontal axis?

<details>
<summary>Solution</summary>

$f' = 3(x^2 - a)$. $a \le 0$: none. $a > 0$: maximum $2 + 2a\sqrt a$ at $-\sqrt a$, minimum $2 - 2a\sqrt a$ at $\sqrt a$. Touching: $a\sqrt a = 1$: $a = 1$.

</details>
