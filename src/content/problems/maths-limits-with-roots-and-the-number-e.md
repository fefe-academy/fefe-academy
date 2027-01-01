---
topic: "maths-limits-with-roots-and-the-number-e"
---

### 1. Roots to infinity

**a)** $\lim\left(\sqrt{x + 5} - \sqrt x\right)$, **b)** $\lim\left(\sqrt{9x^2 - 6x} - 3x\right)$, **c)** $\lim\left(2x - \sqrt{x^2 + 7}\right)$, **d)** $\lim_{x \to -\infty}\left(\sqrt{x^2 + 8x} + x\right)$.

<details>
<summary>Solution</summary>

a) 0. b) $-1$. c) $\infty$. d) $\frac{8x}{\sqrt{x^2 + 8x} - x} \to -4$.

</details>

### 2. Roots at a number

**a)** $\lim_{x \to 5}\frac{x - 5}{\sqrt{x - 1} - 2}$, **b)** $\lim_{x \to 0}\frac{\sqrt{1 + x} - \sqrt{1 - x}}{x}$, **c)** $\lim_{x \to 2}\frac{\sqrt{x + 7} - 3}{x^2 - 4}$.

<details>
<summary>Solution</summary>

a) 4. b) 1. c) $\frac{1}{6 \cdot 4} = \frac{1}{24}$.

</details>

### 3. The number e

**a)** $\lim\left(\frac{x - 1}{x + 4}\right)^{2x}$, **b)** $\lim\left(\frac{x^2 + 3}{x^2}\right)^{x}$, **c)** $\lim_{x \to 0}(1 - 4x)^{1/x}$, **d)** $\lim_{x \to 1}x^{\frac{2}{x - 1}}$, **e)** $\lim\left(\frac{2x + 1}{x + 5}\right)^x$.

<details>
<summary>Solution</summary>

a) $e^{-10}$. b) $e^0 = 1$. c) $e^{-4}$. d) $e^2$. e) $\infty$.

</details>

### 4. Parameters

**a)** For which $a$ is $\lim_{x \to \infty}\left(\sqrt{x^2 + ax} - x\right) = 4$? **b)** For which $k$ is $\lim_{x \to \infty}\left(\frac{x + 3}{x + 1}\right)^{kx} = e^{-6}$? **c)** For which $a$ and $b$ is $\lim_{x \to 1}\frac{\sqrt{ax + b} - 2}{x - 1} = 1$?

<details>
<summary>Solution</summary>

a) 8. b) $2k = -6$: $-3$. c) $a + b = 4$; $\frac{a}{4} = 1$: $a = 4$, $b = 0$.

</details>

### 5. Both at once

Find $\lim_{x \to \infty}\left(\sqrt{x^2 + 2x} - x\right)^{x}$.

<details>
<summary>Solution</summary>

$\frac{2}{\sqrt{1 + \frac 2x} + 1} \to 1$: $1^\infty$. $f - 1 = \sqrt{x^2 + 2x} - (x + 1) = \frac{-1}{\sqrt{x^2 + 2x} + x + 1}$; times $x$: $-\frac 12$: $e^{-1/2}$.

</details>
