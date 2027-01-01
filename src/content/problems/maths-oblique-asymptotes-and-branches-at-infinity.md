---
topic: "maths-oblique-asymptotes-and-branches-at-infinity"
---

### 1. By division

Find all the asymptotes of $f(x) = \dfrac{x^2 - 3x + 4}{x - 1}$, and say where the curve runs.

<details>
<summary>Solution</summary>

$x - 2 + \frac2{x - 1}$: $y = x - 2$, above on the right, below on the left. $x = 1$: $-\infty$ from the left, $+\infty$ from the right.

</details>

### 2. Both sides

Find the asymptotes of $f(x) = \sqrt{4x^2 - 8x + 5}$.

<details>
<summary>Solution</summary>

$\sqrt{(2x - 2)^2 + 1}$: right $y = 2x - 2$, left $y = -2x + 2$. Always above them.

</details>

### 3. Exponential

Find the asymptotes of $f(x) = \dfrac{2x e^x + 1}{e^x + 1}$.

<details>
<summary>Solution</summary>

Right: $2x$: $f - 2x = \frac{1 - 2x}{e^x + 1} \to 0$: $y = 2x$. Left: $f \to 1$: $y = 1$.

</details>

### 4. Find the function

$f(x) = \dfrac{ax^3 + bx^2}{x^2 + c}$ has the vertical asymptotes $x = \pm3$ and the oblique one $y = 2x - 1$. Find $a$, $b$, $c$. Where does the curve cut the oblique asymptote?

<details>
<summary>Solution</summary>

$c = -9$, $a = 2$, $b = -1$. $2x^3 - x^2 = (2x - 1)(x^2 - 9) + 18x - 9$: at $x = \frac12$.

</details>

### 5. A hidden line

Find the asymptotes of $f(x) = \sqrt[3]{x^3 - 3x^2}$ and of $g(x) = x\ln\left(e + \frac1x\right)$ for $x > 0$.

<details>
<summary>Solution</summary>

$m = 1$; $n = \lim x\left(\sqrt[3]{1 - \frac3x} - 1\right) = -1$: $y = x - 1$. $g$: $m = \ln e = 1$; $n = \lim x\ln\left(1 + \frac1{ex}\right) = \frac1e$: $y = x + \frac1e$. At 0: $g \to 0$.

</details>
