---
topic: "maths-4-e-002-the-regression-line-and-the-coefficient-of-correlation"
---

### 1. The two lines

$\bar{x} = 10$, $\bar{y} = 50$, $\sigma_x = 2$, $\sigma_y = 8$ and $r = 0.75$. Find the regression line of $y$ on $x$. What $y$ do you expect for $x = 13$? How far can you trust it?

<details>
<summary>Solution</summary>

Slope: $r\frac{\sigma_y}{\sigma_x} = 0.75 \times 4 = 3$. $y = 50 + 3(x - 10) = 3x + 20$. For 13: 59. $r^2 = 0.56$: $x$ explains 56% of the variation of $y$. It's a fair guess, not a certainty.

</details>

### 2. A point that spoils it

Four points lie exactly on $y = 2x$: $x = 1, 2, 3, 4$. A fifth, $(5, 0)$, is a mistake of writing. Find $r$ with and without it.

<details>
<summary>Solution</summary>

Without it, $r = 1$. With it: $\bar{x} = 3$, $\bar{y} = 4$, $\sum xy = 2 + 8 + 18 + 32 + 0 = 60$. $\sigma_{xy} = 12 - 12 = 0$, so $r = 0$. One wrong point has erased a perfect relationship. Always draw the points before you calculate.

</details>
