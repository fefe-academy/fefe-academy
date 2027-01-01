---
topic: "maths-kinds-of-discontinuity"
---

### 1. Classify

Find and classify the discontinuities: **a)** $\frac{x + 2}{x^2 - 4}$, **b)** $\frac{x^2 - x}{x}$, **c)** $\frac{|x - 1|}{x - 1} \cdot x$, **d)** $\frac{1}{e^x - 1}$.

<details>
<summary>Solution</summary>

a) $-2$: removable, $-\frac 14$; 2: infinite. b) 0: removable, $-1$. c) 1: jump from $-1$ to 1. d) 0: infinite.

</details>

### 2. Make it continuous

**a)** $f(x) = \begin{cases} 3x - k & x < 2 \\ x^2 + k & x \ge 2 \end{cases}$; **b)** $f(x) = \begin{cases} \frac{x^2 - 5x + 6}{x - 2} & x \ne 2 \\ k & x = 2 \end{cases}$; **c)** $f(x) = \begin{cases} \ln(x + e) & x \le 0 \\ x^2 + kx + 1 & x > 0 \end{cases}$.

<details>
<summary>Solution</summary>

a) $6 - k = 4 + k$: 1. b) $-1$. c) $1 = 1$: every $k$.

</details>

### 3. Two parameters

Find $a$ and $b$ so that $f(x) = \begin{cases} x^2 + a & x < -1 \\ bx + 1 & -1 \le x \le 3 \\ \sqrt{x + 1} + a & x > 3 \end{cases}$ is continuous everywhere.

<details>
<summary>Solution</summary>

$1 + a = 1 - b$: $b = -a$. $3b + 1 = 2 + a$: $-3a + 1 = 2 + a$: $a = -\frac 14$, $b = \frac 14$.

</details>

### 4. The parking garage

A garage charges 2 dollars for each started hour, and 12 dollars at most. Draw the price for 0 to 10 hours. Where's it discontinuous, and how large are the jumps? Write it with the function $\lceil x\rceil$, "rounded up".

<details>
<summary>Solution</summary>

$\min(2\lceil x\rceil, 12)$: jumps of 2 at 0, 1, 2, 3, 4, 5. From there on, it's constant.

</details>

### 5. A strange function

$f(x) = x$ if $x$ is rational, and $f(x) = 1 - x$ if it's irrational. Show that it's continuous at exactly one point.

<details>
<summary>Solution</summary>

Near $a$, there are always rational and irrational numbers, so the values approach $a$ and $1 - a$. A limit exists only if $a = 1 - a$: $a = \frac 12$. There, $|f(x) - \frac 12| = |x - \frac 12| \to 0$: continuous.

</details>
