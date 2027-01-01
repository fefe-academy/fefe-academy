---
topic: "maths-limits-review-every-indeterminate-form"
---

### 1. Seven in a row

Name the form and calculate: (a) $\displaystyle\lim_{x\to2}\frac{x^2 - 4}{x^3 - 8}$; (b) $\displaystyle\lim_{x\to+\infty}\frac{2x^2 - x}{5x^2 + 3}$; (c) $\displaystyle\lim_{x\to0}\frac{\tan 3x}{\sin 2x}$; (d) $\displaystyle\lim_{x\to+\infty}\left(\frac{x + 3}{x}\right)^{2x}$.

<details>
<summary>Solution</summary>

(a) $\frac00$: $\frac4{12} = \frac13$. (b) $\frac\infty\infty$: $\frac25$. (c) $\frac00$: $\frac32$. (d) $1^\infty$: $e^6$.

</details>

### 2. Roots

Calculate $\displaystyle\lim_{x\to0}\frac{\sqrt{1 + x} - \sqrt{1 - x}}{3x}$ and $\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2 - 3x} + x\right)$.

<details>
<summary>Solution</summary>

$\frac{2x}{3x(\dots)} \to \frac13$. Conjugate: $\frac{-3x}{\sqrt{x^2 - 3x} - x} \to \frac{-3x}{-2x} = \frac32$.

</details>

### 3. Find the numbers

Find $a$ and $b$ so that $\displaystyle\lim_{x\to+\infty}\left(\frac{x^2 + 1}{x + 1} - ax - b\right) = 0$. Find $c$ so that $\displaystyle\lim_{x\to0}(1 + cx)^{3/x} = e^{-12}$.

<details>
<summary>Solution</summary>

$\frac{x^2 + 1}{x + 1} = x - 1 + \frac2{x + 1}$: $a = 1$, $b = -1$. $3c = -12$: $c = -4$.

</details>

### 4. Exponents

Calculate $\displaystyle\lim_{x\to0}(1 + \sin 2x)^{1/x}$, $\displaystyle\lim_{x\to0^+}(\sin x)^{x}$ and $\displaystyle\lim_{x\to+\infty}\left(\frac{x^2 + x}{x^2 - 1}\right)^{x}$.

<details>
<summary>Solution</summary>

$e^2$. $\ln L = \lim x\ln(\sin x) = 0$: 1. $x\cdot\frac{x + 1}{x^2 - 1} = \frac x{x - 1} \to 1$: $e$.

</details>

### 5. A hard one

Calculate $\displaystyle\lim_{x\to0}\left(\frac{\sin x}x\right)^{1/x^2}$ and $\displaystyle\lim_{x\to0}\frac{e^x - e^{-x} - 2x}{x - \sin x}$.

<details>
<summary>Solution</summary>

$\frac1{x^2}\cdot\frac{\sin x - x}x \to -\frac16$: $e^{-1/6} = 0.846$. Second: top $\approx\frac{x^3}3$, bottom $\approx\frac{x^3}6$: 2.

</details>
