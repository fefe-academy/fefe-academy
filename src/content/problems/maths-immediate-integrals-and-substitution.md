---
topic: "maths-immediate-integrals-and-substitution"
---

### 1. Immediate

Integrate: (a) $\dfrac{4x^3 - \sqrt{x} + 2}{x}$, (b) $\sin^3 x\cos x$, (c) $\dfrac{1}{x\ln x}$, (d) $\tan x$.

<details>
<summary>Solution</summary>

(a) $\frac{4x^3}{3} - 2\sqrt{x} + 2\ln|x| + C$. (b) $\frac{\sin^4 x}{4} + C$. (c) $\ln|\ln x| + C$. (d) $-\ln|\cos x| + C$.

</details>

### 2. Inverse tangent

Calculate $\displaystyle\int \frac{dx}{x^2 + 9}$ and $\displaystyle\int \frac{x + 2}{x^2 + 9}\,dx$.

<details>
<summary>Solution</summary>

$\dfrac{1}{9}\displaystyle\int \frac{dx}{(x/3)^2 + 1} = \frac{1}{3}\tan^{-1}\frac{x}{3} + C$. The second splits: $\frac{1}{2}\ln(x^2 + 9) + \frac{2}{3}\tan^{-1}\frac{x}{3} + C$.

</details>

### 3. Definite

Calculate $\displaystyle\int_0^{\pi/2}\frac{\cos x}{(1 + \sin x)^2}\,dx$.

<details>
<summary>Solution</summary>

$u = 1 + \sin x$, from 1 to 2: $\displaystyle\int_1^2 u^{-2}\,du = \left[-\frac{1}{u}\right]_1^2 = \frac{1}{2}$.

</details>

### 4. With a root

Calculate $\displaystyle\int_1^9\frac{dx}{x + \sqrt{x}}$.

<details>
<summary>Solution</summary>

$u = \sqrt{x}$, $dx = 2u\,du$, from 1 to 3: $\displaystyle\int_1^3\frac{2u}{u^2 + u}\,du = \int_1^3\frac{2}{u + 1}\,du = 2\ln\frac{4}{2} = 2\ln 2 = 1.386$.

</details>

### 5. An exponential in the denominator

Calculate $\displaystyle\int\frac{dx}{1 + e^x}$.

<details>
<summary>Solution</summary>

Multiply top and bottom by $e^{-x}$: $\displaystyle\int\frac{e^{-x}}{e^{-x} + 1}\,dx = -\ln(1 + e^{-x}) + C$.

You can also write $\dfrac{1}{1 + e^x} = 1 - \dfrac{e^x}{1 + e^x}$ and get $x - \ln(1 + e^x) + C$. Both answers are equal, because $\ln(1 + e^{-x}) = \ln(1 + e^x) - x$.

</details>
