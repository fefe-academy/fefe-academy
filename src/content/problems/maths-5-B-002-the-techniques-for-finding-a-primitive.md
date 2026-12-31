---
topic: "maths-5-b-002-the-techniques-for-finding-a-primitive"
---

### 1. Choose the method

Find: a) $\int x e^{x^2}\,dx$; b) $\int x e^x\,dx$; c) $\int \frac{dx}{x^2 - 1}$.

<details>
<summary>Solution</summary>

a) Substitution, $t = x^2$: $\frac{1}{2}e^{x^2} + C$.

b) By parts, with $u = x$: $xe^x - e^x + C$.

c) Partial fractions: $\frac{1}{x^2 - 1} = \frac{1/2}{x - 1} - \frac{1/2}{x + 1}$, so $\frac{1}{2}\ln\left|\frac{x - 1}{x + 1}\right| + C$.

</details>

### 2. The integral that comes back

Find $\int e^x \cos x\,dx$.

<details>
<summary>Solution</summary>

By parts twice. $I = e^x \sin x - \int e^x \sin x\,dx = e^x \sin x + e^x \cos x - \int e^x \cos x\,dx$. The same integral has come back: $2I = e^x(\sin x + \cos x)$, so $I = \frac{e^x(\sin x + \cos x)}{2} + C$.

</details>

### 3. Which antiderivative?

Find the function with $f'(x) = \frac{\ln x}{x}$ and $f(e) = 2$.

<details>
<summary>Solution</summary>

With $t = \ln x$: $f(x) = \frac{(\ln x)^2}{2} + C$. $f(e) = \frac{1}{2} + C = 2$, so $C = \frac{3}{2}$. $f(x) = \frac{(\ln x)^2 + 3}{2}$.

</details>
