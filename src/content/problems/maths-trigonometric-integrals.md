---
topic: "maths-trigonometric-integrals"
---

### 1. Odd or even

Calculate $\displaystyle\int\cos^3x\,dx$ and $\displaystyle\int\cos^2(3x)\,dx$.

<details>
<summary>Solution</summary>

$\sin x - \frac{\sin^3x}3 + C$. $\frac x2 + \frac{\sin6x}{12} + C$.

</details>

### 2. Fractions

Calculate $\displaystyle\int\frac{\sin^3x}{\cos^2x}\,dx$.

<details>
<summary>Solution</summary>

$u = \cos x$: $-\int\frac{1 - u^2}{u^2}\,du = \frac1{\cos x} + \cos x + C$.

</details>

### 3. Two angles

Calculate $\displaystyle\int_0^{\pi}\sin2x\sin3x\,dx$ and $\displaystyle\int_0^\pi\sin2x\cos3x\,dx$.

<details>
<summary>Solution</summary>

First: $\frac12\int(\cos x - \cos5x)\,dx = 0$. Second: $\frac12\int(\sin5x - \sin x)\,dx = \frac12\left(\frac25 - 2\right) = -\frac45$.

</details>

### 4. The kettle

$P(t) = P_0\sin^2(100\pi t)$ with $P_0 = 4$ kW. How much energy does the kettle use in one second? How long does 0.1 kWh take?

<details>
<summary>Solution</summary>

Average 2 kW: 2 kJ in a second. $0.1/2 = 0.05$ h = 3 minutes.

</details>

### 5. A reduction formula

Let $I_n = \displaystyle\int_0^{\pi/2}\cos^nx\,dx$. Show by parts that $I_n = \frac{n - 1}nI_{n-2}$, and calculate $I_6$ and $I_7$.

<details>
<summary>Solution</summary>

$u = \cos^{n-1}x$: $I_n = (n - 1)\int\cos^{n-2}x\sin^2x\,dx = (n - 1)(I_{n-2} - I_n)$. $I_0 = \frac\pi2$, $I_1 = 1$: $I_6 = \frac56\cdot\frac34\cdot\frac12\cdot\frac\pi2 = \frac{5\pi}{32}$; $I_7 = \frac67\cdot\frac45\cdot\frac23 = \frac{16}{35}$.

</details>
