---
topic: "maths-4-b-001-limits-what-they-mean-and-how-to-find-them"
---

### 1. Three limits

Find: a) $\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$; b) $\lim_{x \to \infty} \frac{3x^2 - x}{2x^2 + 5}$; c) $\lim_{x \to 0} \frac{\sin 3x}{x}$.

<details>
<summary>Solution</summary>

a) Factor: $x + 2 \to 4$. b) The highest powers decide: $\frac{3}{2}$. c) $3 \cdot \frac{\sin 3x}{3x} \to 3$.

</details>

### 2. With roots

Find $\lim_{x \to \infty} \left(\sqrt{x^2 + 6x} - x\right)$.

<details>
<summary>Solution</summary>

It is $\infty - \infty$. Multiply and divide by the conjugate: $\frac{x^2 + 6x - x^2}{\sqrt{x^2 + 6x} + x} = \frac{6x}{\sqrt{x^2 + 6x} + x}$. Divide by $x$: $\frac{6}{\sqrt{1 + 6/x} + 1} \to 3$.

</details>

### 3. One to the infinity

Find $\lim_{x \to \infty} \left(\frac{x + 3}{x - 1}\right)^{2x}$.

<details>
<summary>Solution</summary>

The base goes to 1 and the exponent to infinity. The limit is $e^L$, with $L = \lim 2x\left(\frac{x + 3}{x - 1} - 1\right) = \lim \frac{8x}{x - 1} = 8$. The answer is $e^8$.

</details>
