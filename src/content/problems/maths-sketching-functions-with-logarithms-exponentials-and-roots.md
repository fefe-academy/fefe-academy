---
topic: "maths-sketching-functions-with-logarithms-exponentials-and-roots"
---

### 1. A logarithm

Sketch $f(x) = \ln(x^2 + 1)$: symmetry, extremes, inflection points, branches.

<details>
<summary>Solution</summary>

Even, defined everywhere, minimum $(0, 0)$. $f'' = \frac{2(1 - x^2)}{(x^2 + 1)^2}$: inflection at $(\pm1, \ln2)$. $+\infty$ at both ends, $\frac fx \to 0$: flattening branches.

</details>

### 2. A product

Sketch $f(x) = (x + 1)e^{-x}$.

<details>
<summary>Solution</summary>

Zero $-1$. Left $-\infty$, right $0^+$. $f' = -xe^{-x}$: maximum $(0, 1)$. $f'' = (x - 1)e^{-x}$: inflection $\left(1, \frac2e\right)$.

</details>

### 3. With a root

Sketch $f(x) = \sqrt{\dfrac{x}{x - 1}}$.

<details>
<summary>Solution</summary>

Domain $x \le 0$ or $x > 1$. Zero 0. $x \to 1^+$: $+\infty$; $\pm\infty$: $y = 1$ (below on the left, above on the right). $f' = -\frac1{2(x - 1)^2}\sqrt{\frac{x - 1}x} < 0$: falling; vertical tangent at 0.

</details>

### 4. Everything

Sketch $f(x) = \dfrac{x}{\ln x}$ completely.

<details>
<summary>Solution</summary>

$x > 0$, $x \ne 1$. $0^+$: 0. $1^-$: $-\infty$; $1^+$: $+\infty$; $+\infty$: $+\infty$, $\frac fx \to 0$. $f' = \frac{\ln x - 1}{\ln^2x}$: falls on $(0, 1)$ and $(1, e)$; minimum $(e, e)$. $f'' = \frac{2 - \ln x}{x\ln^3x}$: inflection $\left(e^2, \frac{e^2}2\right) = (7.39, 3.69)$. At 0, $f' \to 0$: starts out horizontally.

</details>

### 5. From the picture to the formula

A curve has the domain $x > -2$, a vertical asymptote there, a zero at $x = -1$, a maximum at $x = 0$ and the form $f(x) = \ln(x + a) + bx + c$. Find $a$, $b$, $c$ and the second zero with two decimals.

<details>
<summary>Solution</summary>

$a = 2$. $f'(0) = \frac12 + b = 0$: $b = -\frac12$. $f(-1) = 0 + \frac12 + c = 0$: $c = -\frac12$. $\ln(x + 2) = \frac{x + 1}2$: $x = 1.51$.

</details>
