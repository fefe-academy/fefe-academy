---
topic: "maths-parts-twice-and-parts-in-a-circle"
---

### 1. Once

Calculate $\displaystyle\int xe^{-2x}\,dx$ and $\displaystyle\int\sqrt x\ln x\,dx$.

<details>
<summary>Solution</summary>

$-\frac{(2x + 1)e^{-2x}}4 + C$. $\frac23x^{3/2}\ln x - \frac49x^{3/2} + C$.

</details>

### 2. Twice

Calculate $\displaystyle\int(x^2 - 3x)\cos2x\,dx$.

<details>
<summary>Solution</summary>

Table: $\frac{x^2 - 3x}2\sin2x + \frac{2x - 3}4\cos2x - \frac14\sin2x + C$.

</details>

### 3. In a circle

Calculate $\displaystyle\int_0^{\pi}e^{-x}\sin x\,dx$.

<details>
<summary>Solution</summary>

$-\frac{e^{-x}(\sin x + \cos x)}2$: $\frac{e^{-\pi} + 1}2 = 0.522$.

</details>

### 4. Arcs

Calculate $\displaystyle\int x\arctan x\,dx$ and $\displaystyle\int_0^1\arcsin x\,dx$.

<details>
<summary>Solution</summary>

$\frac{x^2}2\arctan x - \frac12\int\frac{x^2}{1 + x^2}\,dx = \frac{(x^2 + 1)\arctan x - x}2 + C$. $\left[x\arcsin x + \sqrt{1 - x^2}\right]_0^1 = \frac\pi2 - 1 = 0.571$.

</details>

### 5. A staircase

Let $I_n = \displaystyle\int_0^1x^ne^x\,dx$. Show that $I_n = e - nI_{n-1}$, and calculate $I_4$. Why must $I_n$ go to 0?

<details>
<summary>Solution</summary>

$u = x^n$: $\left[x^ne^x\right]_0^1 - nI_{n-1}$. $I_0 = e - 1$, $I_1 = 1$, $I_2 = e - 2$, $I_3 = 6 - 2e$, $I_4 = 9e - 24 = 0.465$. $0 < I_n < e\int_0^1x^n\,dx = \frac e{n + 1}$.

</details>
