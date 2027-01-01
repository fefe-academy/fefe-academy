---
topic: "maths-the-intermediate-value-theorem-and-weierstrasss-theorem"
---

### 1. A value in between

Show that $f(x) = \sqrt x + x^2$ takes the value 10 somewhere in $[1, 4]$. Find it to one decimal.

<details>
<summary>Solution</summary>

Continuous for $x \ge 0$; $f(1) = 2$, $f(4) = 18$. $f(2.8) = 9.51$, $f(2.9) = 10.11$: $x \approx 2.9$.

</details>

### 2. Absolute extremes

Find the absolute maximum and minimum of $f(x) = x\,e^{-x}$ on $[0, 3]$, and of $g(x) = x^{2/3}$ on $[-1, 8]$.

<details>
<summary>Solution</summary>

$f' = (1 - x)e^{-x}$: $f(0) = 0$, $f(1) = 0.368$, $f(3) = 0.149$: max at 1, min at 0. $g$ has no derivative at 0: $g(-1) = 1$, $g(0) = 0$, $g(8) = 4$: max 4, min 0.

</details>

### 3. Two curves

Show that the curves $y = e^x$ and $y = 3 - x^2$ meet at least twice, and find intervals of length 1 for both points.

<details>
<summary>Solution</summary>

$f(x) = e^x + x^2 - 3$ is continuous; $f(-2) = 1.14$, $f(-1) = -1.63$, $f(0) = -2$, $f(1) = 0.72$: in $(-2, -1)$ and $(0, 1)$.

</details>

### 4. A trap

$f(x) = \frac{x^2 - 2}{x - 1}$ has $f(0) = 2$ and $f(3) = 3.5$. Does it take the value 0 in $[0, 3]$? Does it take the value 2.5? Can you use the theorem?

<details>
<summary>Solution</summary>

No: it isn't continuous at 1. But you can calculate: 0 at $\sqrt2$, although 0 isn't between 2 and 3.5. $x^2 - 2 = 2.5x - 2.5$: $x^2 - 2.5x + 0.5 = 0$: $x = 0.22$ and $2.28$: yes, twice.

</details>

### 5. A fixed point

$f$ is continuous on $[0, 1]$ and all its values lie in $[0, 1]$. Show that there's a $c$ with $f(c) = c$. What does this say about a city map that's lying on the ground somewhere in the city?

<details>
<summary>Solution</summary>

$g(x) = f(x) - x$: $g(0) = f(0) \ge 0$, $g(1) = f(1) - 1 \le 0$: a zero, or one of the ends is one. In two dimensions, the same holds (Brouwer): one point of the map lies exactly above the place it shows.

</details>
