---
topic: "maths-increasing-decreasing-maximum-and-minimum"
---

### 1. Study it

Find the intervals and the relative extremes of $f(x) = x^4 - 8x^2 + 3$.

<details>
<summary>Solution</summary>

$f'(x) = 4x(x - 2)(x + 2)$. The signs are $-$, $+$, $-$, $+$. It decreases on $(-\infty, -2)$ and $(0, 2)$, and increases on $(-2, 0)$ and $(2, \infty)$. Minima at $(\pm 2, -13)$, maximum at (0, 3).

</details>

### 2. With an exponential

Find the extremes of $f(x) = x^2e^{-x}$.

<details>
<summary>Solution</summary>

$f'(x) = xe^{-x}(2 - x)$. Negative before 0, positive between 0 and 2, negative after. Minimum at (0, 0), and maximum at $\left(2, 4e^{-2}\right) = (2, 0.54)$.

</details>

### 3. Find the coefficients

$f(x) = x^3 + ax^2 + bx + c$ has a relative maximum at $x = -1$, a relative minimum at $x = 3$, and passes through (0, 2). Find $a$, $b$ and $c$.

<details>
<summary>Solution</summary>

$f'(x) = 3x^2 + 2ax + b$ has the roots $-1$ and 3, so it is $3(x + 1)(x - 3) = 3x^2 - 6x - 9$. Then $a = -3$, $b = -9$ and $c = 2$.

</details>

### 4. The box

From a sheet of cardboard of 24 by 24 cm you cut equal squares at the corners and fold up the sides. Which size of square gives the box with the largest volume?

<details>
<summary>Solution</summary>

$V(x) = x(24 - 2x)^2$ on $(0, 12)$. $V'(x) = (24 - 2x)^2 - 4x(24 - 2x) = (24 - 2x)(24 - 6x)$. In the domain, the only zero is $x = 4$, where $V'$ changes from $+$ to $-$. The squares measure 4 cm, and the volume is $4 \times 16^2 = 1{,}024$ cm³.

</details>

### 5. The largest rectangle

A rectangle has two corners on the x-axis and the other two on the parabola $y = 12 - x^2$, above the axis. Find its largest possible area. Is it a square?

<details>
<summary>Solution</summary>

With the upper right corner at $(x, 12 - x^2)$, the area is $A = 2x(12 - x^2) = 24x - 2x^3$, with $0 < x < \sqrt{12}$. $A' = 24 - 6x^2 = 0$ gives $x = 2$, and $A'' = -12x < 0$.

The rectangle measures 4 by 8, with an area of 32. It isn't a square.

</details>
