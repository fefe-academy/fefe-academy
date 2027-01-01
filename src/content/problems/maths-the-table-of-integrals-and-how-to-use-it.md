---
topic: "maths-the-table-of-integrals-and-how-to-use-it"
---

### 1. Straight from the table

Calculate: (a) $\displaystyle\int\left(3\sqrt x - \frac2{x^3}\right)dx$; (b) $\displaystyle\int e^{-4x}\,dx$; (c) $\displaystyle\int\frac{dx}{5x + 2}$; (d) $\displaystyle\int\sin(2x - 1)\,dx$.

<details>
<summary>Solution</summary>

(a) $2x\sqrt x + \frac1{x^2} + C$. (b) $-\frac14e^{-4x} + C$. (c) $\frac15\ln|5x + 2| + C$. (d) $-\frac12\cos(2x - 1) + C$.

</details>

### 2. See the derivative

Calculate: (a) $\displaystyle\int x^2e^{x^3}\,dx$; (b) $\displaystyle\int\frac{\cos x}{\sin^3x}\,dx$; (c) $\displaystyle\int\frac{x + 1}{x^2 + 2x + 7}\,dx$; (d) $\displaystyle\int\frac{\sqrt{\ln x}}x\,dx$.

<details>
<summary>Solution</summary>

(a) $\frac13e^{x^3} + C$. (b) $-\frac1{2\sin^2x} + C$. (c) $\frac12\ln(x^2 + 2x + 7) + C$. (d) $\frac23(\ln x)^{3/2} + C$.

</details>

### 3. Split it

Calculate $\displaystyle\int\frac{3x - 4}{x^2 + 4}\,dx$ and $\displaystyle\int\frac{x^2 + 2}{x^2 + 1}\,dx$.

<details>
<summary>Solution</summary>

$\frac32\ln(x^2 + 4) - 2\arctan\frac x2 + C$. $x + \arctan x + C$.

</details>

### 4. With a condition

Find $f$ if $f''(x) = 6x + e^{-x}$, $f'(0) = 1$ and $f(0) = 4$.

<details>
<summary>Solution</summary>

$f' = 3x^2 - e^{-x} + 2$; $f = x^3 + e^{-x} + 2x + 3$.

</details>

### 5. In disguise

Calculate $\displaystyle\int\frac{dx}{1 + e^x}$, $\displaystyle\int\frac{dx}{\sqrt{9 - 4x^2}}$ and $\displaystyle\int\frac{\sin2x}{1 + \sin^2x}\,dx$.

<details>
<summary>Solution</summary>

Multiply by $e^{-x}$: $-\ln(1 + e^{-x}) + C$. $\frac12\arcsin\frac{2x}3 + C$. The top's the derivative of the bottom: $\ln(1 + \sin^2x) + C$.

</details>
