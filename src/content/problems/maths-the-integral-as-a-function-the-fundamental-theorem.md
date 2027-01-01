---
topic: "maths-the-integral-as-a-function-the-fundamental-theorem"
---

### 1. Just differentiate

Find $F'(x)$: (a) $\displaystyle\int_0^x\frac{t}{1 + t^3}\,dt$; (b) $\displaystyle\int_x^1\ln(1 + t^2)\,dt$; (c) $\displaystyle\int_0^{\ln x}e^{t^2}\,dt$; (d) $\displaystyle\int_{-x}^{x}\cos(t^2)\,dt$.

<details>
<summary>Solution</summary>

(a) $\frac x{1 + x^3}$. (b) $-\ln(1 + x^2)$. (c) $\frac{e^{\ln^2x}}x$. (d) $\cos x^2 + \cos x^2 = 2\cos x^2$.

</details>

### 2. Extremes

Find the extremes and the inflection points of $F(x) = \displaystyle\int_0^x(4 - t^2)e^{-t}\,dt$.

<details>
<summary>Solution</summary>

$F' = (4 - x^2)e^{-x}$: minimum at $-2$, maximum at 2. $F'' = (x^2 - 2x - 4)e^{-x}$: inflections at $1 \pm \sqrt5$.

</details>

### 3. A limit

Calculate $\displaystyle\lim_{x\to0}\frac{\int_0^x(e^{t^2} - 1)\,dt}{x - \sin x}$.

<details>
<summary>Solution</summary>

$\frac{e^{x^2} - 1}{1 - \cos x} \to \frac{x^2}{x^2/2} = 2$.

</details>

### 4. Find the function

$f$ is continuous and $\displaystyle\int_0^{x}f(t)\,dt = x\sin x + k$ for all $x$. Find $k$ and $f$. Then find $\displaystyle\int_0^{\pi}f$.

<details>
<summary>Solution</summary>

$x = 0$: $k = 0$. $f = \sin x + x\cos x$. $\pi\sin\pi = 0$.

</details>

### 5. The product trap

$G(x) = \displaystyle\int_0^x(x - t)f(t)\,dt$ with a continuous $f$. Show that $G''(x) = f(x)$. What does $G$ mean if $f$ is an acceleration?

<details>
<summary>Solution</summary>

$G = x\int_0^xf - \int_0^xtf(t)\,dt$: $G' = \int_0^xf + xf(x) - xf(x) = \int_0^xf$, $G'' = f$. $G'$ is the velocity and $G$ the position, if both begin at 0.

</details>
