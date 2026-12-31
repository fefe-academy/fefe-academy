---
topic: "maths-piecewise-functions-and-the-absolute-value"
---

### 1. Evaluate and draw

For $f(x) = \begin{cases} 3 - x & x < 1 \\ 2x & x \geq 1 \end{cases}$, find $f(-2)$, $f(1)$ and $f(4)$. Is it continuous? What is its range?

<details>
<summary>Solution</summary>

$f(-2) = 5$, $f(1) = 2$, $f(4) = 8$. At $x = 1$ both pieces reach 2, so it is continuous. The lowest value is 2, so the range is $[2, \infty)$.

</details>

### 2. Two parameters

Find $a$ and $b$ so that this function is continuous: $f(x) = \begin{cases} x^2 + a & x < 0 \\ 3x - 2 & 0 \leq x \leq 2 \\ b - x & x > 2 \end{cases}$

<details>
<summary>Solution</summary>

At 0: $a = -2$. At 2: $4 = b - 2$, so $b = 6$.

</details>

### 3. Without the bars

Write $f(x) = |2x - 6| + x$ as a piecewise function and find its lowest value.

<details>
<summary>Solution</summary>

For $x \geq 3$: $2x - 6 + x = 3x - 6$. For $x < 3$: $-2x + 6 + x = 6 - x$. The first piece grows and the second falls, so the lowest value is at the border, $f(3) = 3$.

</details>

### 4. The tax

A tax is 10% of the first 20,000 dollars of income and 25% of the rest. Write the tax $T$ as a function of the income $x$. Who earns 50,000 dollars, how much do they pay, and which income pays 5,000?

<details>
<summary>Solution</summary>

$T(x) = 0.10x$ up to 20,000, and $T(x) = 2{,}000 + 0.25(x - 20{,}000)$ above.

$T(50{,}000) = 2{,}000 + 7{,}500 = 9{,}500$ dollars. For 5,000: $0.25(x - 20{,}000) = 3{,}000$, so $x = 32{,}000$ dollars.

</details>

### 5. Two absolute values

Solve $|x - 1| + |x + 3| = 6$, and explain the result with distances.

<details>
<summary>Solution</summary>

The contents change sign at 1 and $-3$.

- $x < -3$: $1 - x - x - 3 = 6$, so $x = -4$. It is valid.
- $-3 \leq x \leq 1$: $1 - x + x + 3 = 4$, which is never 6.
- $x > 1$: $2x + 2 = 6$, so $x = 2$. It is valid.

The equation asks for the points whose distances to 1 and to $-3$ add up to 6. Between them the sum is always 4. You must go 1 unit beyond either end, which adds that unit twice.

</details>
