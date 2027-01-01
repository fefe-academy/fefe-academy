---
topic: "maths-lhopital-with-powers-and-logarithms"
---

### 1. Products

Calculate $\displaystyle\lim_{x\to0^+}x^3\ln x$, $\displaystyle\lim_{x\to+\infty}x\,e^{-2x}$ and $\displaystyle\lim_{x\to0^+}\sin x\cdot\ln x$.

<details>
<summary>Solution</summary>

All three are 0. First: $\frac{1/x}{-3/x^4} = -\frac{x^3}3$. Second: $\frac x{e^{2x}} \to \frac1{2e^{2x}}$. Third: $\approx x\ln x$.

</details>

### 2. Differences

Calculate $\displaystyle\lim_{x\to0}\left(\frac1x - \frac1{e^x - 1}\right)$ and $\displaystyle\lim_{x\to1}\left(\frac x{x - 1} - \frac1{\ln x}\right)$.

<details>
<summary>Solution</summary>

$\frac{e^x - 1 - x}{x(e^x - 1)} \to \frac{e^x - 1}{e^x - 1 + xe^x} \to \frac{e^x}{2e^x + xe^x} = \frac12$. Second: $\frac{x\ln x - x + 1}{(x - 1)\ln x} \to \frac{\ln x}{\ln x + 1 - 1/x} \to \frac{1/x}{1/x + 1/x^2} = \frac12$.

</details>

### 3. Powers

Calculate $\displaystyle\lim_{x\to0^+}(1 + 3x)^{2/x}$, $\displaystyle\lim_{x\to+\infty}(x + e^x)^{1/x}$ and $\displaystyle\lim_{x\to0^+}x^{1/\ln x}$.

<details>
<summary>Solution</summary>

$e^6$. $\ln L = \lim\frac{\ln(x + e^x)}x = 1$: $e$. The last one: $\ln L = \frac{\ln x}{\ln x} = 1$: $e$, for every $x$.

</details>

### 4. Parameters

Find $a$ and $b$ so that $\displaystyle\lim_{x\to0}\frac{\cos x - a - bx^2}{x^4}$ is finite, and calculate it.

<details>
<summary>Solution</summary>

$a = 1$. Then $\frac{-\sin x - 2bx}{4x^3}$, $\frac{-\cos x - 2b}{12x^2}$: $b = -\frac12$. $\frac{\sin x}{24x} \to \frac1{24}$.

</details>

### 5. Which one's bigger?

Show that $x^{\ln x}$ grows more slowly than $e^{x}$ but faster than $x^{100}$.

<details>
<summary>Solution</summary>

$\ln\frac{x^{\ln x}}{e^x} = (\ln x)^2 - x \to -\infty$, since $\frac{(\ln x)^2}x \to \frac{2\ln x}x \to 0$. So the quotient goes to 0. $\ln\frac{x^{\ln x}}{x^{100}} = \ln x(\ln x - 100) \to +\infty$.

</details>
