---
topic: "maths-limits-at-a-point"
---

### 1. Factor

Calculate (a) $\lim\limits_{x \to -1}\dfrac{x^2 + 4x + 3}{x^2 - 1}$, (b) $\lim\limits_{x \to 3}\dfrac{x^3 - 27}{x - 3}$.

<details>
<summary>Solution</summary>

(a) $\dfrac{(x + 1)(x + 3)}{(x + 1)(x - 1)} \to \dfrac{2}{-2} = -1$. (b) $x^2 + 3x + 9 \to 27$.

</details>

### 2. Conjugate

Calculate $\lim\limits_{x \to 0}\dfrac{x}{\sqrt{1 + 3x} - \sqrt{1 - x}}$.

<details>
<summary>Solution</summary>

Multiply by the conjugate: the denominator becomes $(1 + 3x) - (1 - x) = 4x$. So $\dfrac{x(\sqrt{1 + 3x} + \sqrt{1 - x})}{4x} \to \dfrac{2}{4} = \dfrac{1}{2}$.

</details>

### 3. One-sided limits

Study $\lim\limits_{x \to 2}\dfrac{x^2 - 5x + 6}{(x - 2)^2}$.

<details>
<summary>Solution</summary>

Factor: $\dfrac{(x - 2)(x - 3)}{(x - 2)^2} = \dfrac{x - 3}{x - 2}$. At 2 it is $\frac{-1}{0}$. From the right, the denominator is positive and it goes to $-\infty$. From the left it goes to $+\infty$. The limit doesn't exist.

</details>

### 4. With a cosine

Calculate $\lim\limits_{x \to 0}\dfrac{1 - \cos x}{x^2}$.

<details>
<summary>Solution</summary>

Multiply top and bottom by $1 + \cos x$: $\dfrac{1 - \cos^2 x}{x^2(1 + \cos x)} = \left(\dfrac{\sin x}{x}\right)^2 \times \dfrac{1}{1 + \cos x} \to 1 \times \dfrac{1}{2} = \dfrac{1}{2}$.

</details>

### 5. Two parameters

Find $a$ and $b$ so that $\lim\limits_{x \to 2}\dfrac{x^2 + ax + b}{x - 2} = 7$.

<details>
<summary>Solution</summary>

The denominator goes to zero and the limit is finite, so the top must be zero too: $4 + 2a + b = 0$. Then $x^2 + ax + b = (x - 2)(x - r)$, and the limit is $2 - r = 7$, so $r = -5$.

$(x - 2)(x + 5) = x^2 + 3x - 10$: $a = 3$ and $b = -10$.

</details>
