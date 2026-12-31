---
topic: "maths-domain-range-and-symmetry"
---

### 1. Domains

Find the domain of (a) $\dfrac{x}{x^2 - 3x}$, (b) $\sqrt{9 - x^2}$, (c) $\ln(x + 5) + \dfrac{1}{x}$.

<details>
<summary>Solution</summary>

(a) $x(x - 3) \neq 0$: all reals except 0 and 3. (b) $x^2 \leq 9$: $[-3, 3]$. (c) $x > -5$ and $x \neq 0$: $(-5, 0) \cup (0, \infty)$.

</details>

### 2. Ranges

Find the range of (a) $x^2 - 6x + 11$, (b) $3 - 2\sqrt{x}$, (c) $\dfrac{4}{x^2 + 2}$.

<details>
<summary>Solution</summary>

(a) The vertex is at $x = 3$ with a value of 2: $[2, \infty)$. (b) $\sqrt{x} \geq 0$, so the values go from 3 down: $(-\infty, 3]$. (c) The denominator is at least 2 and grows without limit, so $0 < y \leq 2$: $(0, 2]$.

</details>

### 3. Symmetry

Classify as even, odd or neither: (a) $\dfrac{x^3}{x^2 + 1}$, (b) $x^2 + |x| - 4$, (c) $(x - 1)^2$, (d) $x\sin x$.

<details>
<summary>Solution</summary>

(a) Odd. (b) Even. (c) Neither: $f(-1) = 4$ and $f(1) = 0$. (d) Even, because the product of two odd functions doesn't change sign.

</details>

### 4. A root of a fraction

Find the domain of $f(x) = \sqrt{\dfrac{x - 2}{x + 3}}$.

<details>
<summary>Solution</summary>

The fraction must be zero or positive. The critical points are $-3$ and 2, with signs $+$, $-$, $+$. The domain is $(-\infty, -3) \cup [2, \infty)$.

</details>

### 5. Any function

Show that any function $f$ defined for all real numbers can be written as the sum of an even function and an odd one. Apply it to $f(x) = x^3 + 2x^2 - x + 5$ and to $f(x) = 2^x$.

<details>
<summary>Solution</summary>

Take $e(x) = \dfrac{f(x) + f(-x)}{2}$ and $o(x) = \dfrac{f(x) - f(-x)}{2}$. Replacing $x$ with $-x$ leaves $e$ as it is and changes the sign of $o$. Their sum is $f(x)$.

For the polynomial, the even part is $2x^2 + 5$ and the odd part is $x^3 - x$. For the exponential they are $\dfrac{2^x + 2^{-x}}{2}$ and $\dfrac{2^x - 2^{-x}}{2}$.

</details>
