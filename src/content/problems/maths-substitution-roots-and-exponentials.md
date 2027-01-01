---
topic: "maths-substitution-roots-and-exponentials"
---

### 1. Roots

Calculate $\displaystyle\int\frac{x}{\sqrt{x - 1}}\,dx$ and $\displaystyle\int\frac{\sqrt x}{x + 1}\,dx$.

<details>
<summary>Solution</summary>

$t = \sqrt{x - 1}$: $\int2(t^2 + 1)\,dt = \frac23(x - 1)^{3/2} + 2\sqrt{x - 1} + C$. $t = \sqrt x$: $\int\frac{2t^2}{t^2 + 1}\,dt = 2\sqrt x - 2\arctan\sqrt x + C$.

</details>

### 2. Exponentials

Calculate $\displaystyle\int\frac{e^{3x}}{e^{2x} + 1}\,dx$.

<details>
<summary>Solution</summary>

$t = e^x$: $\int\frac{t^2}{t^2 + 1}\,dt = e^x - \arctan e^x + C$.

</details>

### 3. With limits

Calculate $\displaystyle\int_1^{e}\frac{dx}{x(1 + \ln x)^2}$ and $\displaystyle\int_0^{4}\frac{dx}{1 + \sqrt x}$.

<details>
<summary>Solution</summary>

$t = 1 + \ln x$, 1 to 2: $\left[-\frac1t\right] = \frac12$. $\left[2t - 2\ln(1 + t)\right]_0^2 = 4 - 2\ln3 = 1.80$.

</details>

### 4. A trigonometric costume

Calculate $\displaystyle\int\frac{x^2}{\sqrt{1 - x^2}}\,dx$.

<details>
<summary>Solution</summary>

$x = \sin t$: $\int\sin^2t\,dt = \frac t2 - \frac{\sin2t}4 = \frac{\arcsin x - x\sqrt{1 - x^2}}2 + C$.

</details>

### 5. Two in one

Calculate $\displaystyle\int\frac{dx}{x\sqrt{x^2 - 1}}$ for $x > 1$ in two ways: with $t = \sqrt{x^2 - 1}$ and with $x = \frac1t$. Show that the results fit together.

<details>
<summary>Solution</summary>

$t\,dt = x\,dx$: $\int\frac{dt}{t^2 + 1} = \arctan\sqrt{x^2 - 1} + C$. $x = \frac1t$: $-\int\frac{dt}{\sqrt{1 - t^2}} = -\arcsin\frac1x + C$. At $x = 2$: $\frac\pi3$ and $-\frac\pi6$: they differ by $\frac\pi2$, also at $x = \sqrt2$: $\frac\pi4$ and $-\frac\pi4$.

</details>
