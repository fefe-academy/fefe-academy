---
topic: "maths-lhopitals-rule"
---

### 1. Quotients

Calculate (a) $\lim\limits_{x \to 0}\dfrac{x - \sin x}{x^3}$, (b) $\lim\limits_{x \to 1}\dfrac{\ln x}{x^2 - 1}$, (c) $\lim\limits_{x \to \infty}\dfrac{(\ln x)^2}{x}$.

<details>
<summary>Solution</summary>

(a) $\dfrac{1 - \cos x}{3x^2} \to \dfrac{\sin x}{6x} \to \dfrac{1}{6}$. (b) $\dfrac{1/x}{2x} \to \dfrac{1}{2}$. (c) $\dfrac{2\ln x}{x} \to \dfrac{2}{x} \to 0$.

</details>

### 2. Difference

Calculate $\lim\limits_{x \to 0}\left(\dfrac{1}{x} - \dfrac{1}{e^x - 1}\right)$.

<details>
<summary>Solution</summary>

$\dfrac{e^x - 1 - x}{x(e^x - 1)} \to \dfrac{e^x - 1}{e^x - 1 + xe^x} \to \dfrac{e^x}{2e^x + xe^x} \to \dfrac{1}{2}$.

</details>

### 3. Powers

Calculate (a) $\lim\limits_{x \to 0}(1 + \sin 2x)^{1/x}$, (b) $\lim\limits_{x \to \infty}x^{1/x}$.

<details>
<summary>Solution</summary>

(a) $\dfrac{\ln(1 + \sin 2x)}{x} \to \dfrac{2\cos 2x}{1 + \sin 2x} \to 2$: $e^2$. (b) $\dfrac{\ln x}{x} \to 0$: $e^0 = 1$.

</details>

### 4. A parameter

Find $a$ so that $\lim\limits_{x \to 0}\dfrac{e^{ax} - 1 - ax}{x^2} = 8$.

<details>
<summary>Solution</summary>

$\dfrac{ae^{ax} - a}{2x} \to \dfrac{a^2e^{ax}}{2} \to \dfrac{a^2}{2} = 8$. So $a = \pm 4$.

</details>

### 5. Two parameters

Find $a$ and $b$ so that $\lim\limits_{x \to 0}\dfrac{\cos x + ax^2 + b}{x\sin x} = 2$.

<details>
<summary>Solution</summary>

The top must vanish at 0: $1 + b = 0$, so $b = -1$. Differentiate: $\dfrac{-\sin x + 2ax}{\sin x + x\cos x}$, still $\frac{0}{0}$. Again: $\dfrac{-\cos x + 2a}{2\cos x - x\sin x} \to \dfrac{2a - 1}{2} = 2$. So $a = \frac{5}{2}$.

</details>
