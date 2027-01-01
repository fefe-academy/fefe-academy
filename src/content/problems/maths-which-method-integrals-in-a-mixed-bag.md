---
topic: "maths-which-method-integrals-in-a-mixed-bag"
---

### 1. Five quick ones

Calculate: (a) $\displaystyle\int\frac{e^x}{\sqrt{1 - e^{2x}}}\,dx$; (b) $\displaystyle\int\frac{x^2 + 1}{x + 1}\,dx$; (c) $\displaystyle\int x\sin x^2\,dx$; (d) $\displaystyle\int x\sin2x\,dx$; (e) $\displaystyle\int\frac{dx}{x^2 + x}$.

<details>
<summary>Solution</summary>

(a) $\arcsin e^x$. (b) $\frac{x^2}2 - x + 2\ln|x + 1|$. (c) $-\frac12\cos x^2$. (d) $-\frac x2\cos2x + \frac14\sin2x$. (e) $\ln\left|\frac x{x + 1}\right|$. Each with $+\,C$.

</details>

### 2. Two at once

Calculate $\displaystyle\int\frac{\ln(x + 1)}{x^2}\,dx$.

<details>
<summary>Solution</summary>

Parts: $-\frac{\ln(x + 1)}x + \int\frac{dx}{x(x + 1)} = -\frac{\ln(x + 1)}x + \ln\left|\frac x{x + 1}\right| + C$.

</details>

### 3. Three ways

Calculate $\displaystyle\int\frac{x}{\sqrt{x + 1}}\,dx$ (a) by substitution, (b) by parts, (c) by rewriting the top.

<details>
<summary>Solution</summary>

(a) $t = \sqrt{x + 1}$: $\frac23t^3 - 2t$. (b) $2x\sqrt{x + 1} - \frac43(x + 1)^{3/2}$. (c) $\sqrt{x + 1} - \frac1{\sqrt{x + 1}}$. All of them give $\frac23(x - 2)\sqrt{x + 1} + C$.

</details>

### 4. A chain

Calculate $\displaystyle\int\frac{\sqrt{1 + \sqrt x}}{\sqrt x}\,dx$ and $\displaystyle\int\sin\sqrt x\,dx$.

<details>
<summary>Solution</summary>

$u = 1 + \sqrt x$: $\frac43(1 + \sqrt x)^{3/2} + C$. $t = \sqrt x$: $2\int t\sin t\,dt = 2\sin\sqrt x - 2\sqrt x\cos\sqrt x + C$.

</details>

### 5. The hardest in the bag

Calculate $\displaystyle\int\frac{x\,e^x}{(x + 1)^2}\,dx$ and $\displaystyle\int_0^{\pi/2}\frac{\sin x}{\sin x + \cos x}\,dx$.

<details>
<summary>Solution</summary>

$u = xe^x$, $dv = \frac{dx}{(x + 1)^2}$: $-\frac{xe^x}{x + 1} + \int e^x\,dx = \frac{e^x}{x + 1} + C$. Second: with $x \to \frac\pi2 - x$, sine and cosine swap; both integrals are equal and add up to $\frac\pi2$: $\frac\pi4$.

</details>
