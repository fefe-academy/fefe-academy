---
topic: "maths-integration-by-parts"
---

### 1. Basic

Integrate: (a) $xe^{3x}$, (b) $x^2\ln x$, (c) $(2x - 1)\sin x$.

<details>
<summary>Solution</summary>

(a) $\frac{xe^{3x}}{3} - \frac{e^{3x}}{9} + C$. (b) $\frac{x^3}{3}\ln x - \frac{x^3}{9} + C$. (c) $-(2x - 1)\cos x + 2\sin x + C$.

</details>

### 2. An inverse tangent

Calculate $\displaystyle\int_0^1\tan^{-1}x\,dx$.

<details>
<summary>Solution</summary>

$u = \tan^{-1}x$, $dv = dx$: $\left[x\tan^{-1}x\right]_0^1 - \displaystyle\int_0^1\frac{x}{1 + x^2}\,dx = \frac{\pi}{4} - \frac{1}{2}\ln 2 = 0.439$.

</details>

### 3. Twice

Calculate $\displaystyle\int_0^{\pi}x^2\cos x\,dx$.

<details>
<summary>Solution</summary>

$\left[x^2\sin x\right]_0^\pi - \displaystyle\int_0^\pi 2x\sin x\,dx = 0 - \left(\left[-2x\cos x\right]_0^\pi + \int_0^\pi 2\cos x\,dx\right) = -(2\pi + 0) = -2\pi$.

</details>

### 4. It comes back

Calculate $\displaystyle\int e^{2x}\cos x\,dx$.

<details>
<summary>Solution</summary>

With $u = \cos x$, $v = \frac{e^{2x}}{2}$: $I = \frac{e^{2x}\cos x}{2} + \frac{1}{2}\displaystyle\int e^{2x}\sin x\,dx$. Again: $\displaystyle\int e^{2x}\sin x\,dx = \frac{e^{2x}\sin x}{2} - \frac{1}{2}I$.

$I = \frac{e^{2x}\cos x}{2} + \frac{e^{2x}\sin x}{4} - \frac{I}{4}$, so $\frac{5}{4}I = \frac{e^{2x}(2\cos x + \sin x)}{4}$ and $I = \frac{e^{2x}(2\cos x + \sin x)}{5} + C$.

</details>

### 5. A formula for all n

Let $I_n = \displaystyle\int_0^1 x^ne^x\,dx$. Find a relation between $I_n$ and $I_{n-1}$, and use it to calculate $I_3$.

<details>
<summary>Solution</summary>

$u = x^n$, $dv = e^x\,dx$: $I_n = \left[x^ne^x\right]_0^1 - n\displaystyle\int_0^1x^{n-1}e^x\,dx = e - nI_{n-1}$.

$I_0 = e - 1$, $I_1 = e - (e - 1) = 1$, $I_2 = e - 2$, $I_3 = e - 3(e - 2) = 6 - 2e = 0.563$.

</details>
