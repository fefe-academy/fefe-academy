---
topic: "maths-antiderivatives-running-the-derivative-backward"
---

### 1. Warm up

**a)** $\int(x^3 - 6x + 2)\,dx$, **b)** $\int\left(\frac{4}{x^2} + \frac 3x\right)dx$, **c)** $\int\sqrt[3] x\,dx$, **d)** $\int(1 - \cos x)\,dx$, **e)** $\int\frac{(x + 1)^2}{x}\,dx$.

<details>
<summary>Solution</summary>

a) $\frac{x^4}{4} - 3x^2 + 2x$. b) $-\frac 4x + 3\ln|x|$. c) $\frac 34x\sqrt[3] x$. d) $x - \sin x$. e) $\frac{x^2}{2} + 2x + \ln|x|$ (all $+ C$).

</details>

### 2. With repairs

**a)** $\int\sin 5x\,dx$, **b)** $\int(2x + 3)^4\,dx$, **c)** $\int\frac{6}{3x - 1}\,dx$, **d)** $\int\frac{1}{\sqrt{x + 4}}\,dx$, **e)** $\int xe^{x^2}\,dx$.

<details>
<summary>Solution</summary>

a) $-\frac 15\cos 5x$. b) $\frac{(2x + 3)^5}{10}$. c) $2\ln|3x - 1|$. d) $2\sqrt{x + 4}$. e) $\frac 12e^{x^2}$ (all $+ C$).

</details>

### 3. Find the function

**a)** $f'(x) = 4x - \frac{1}{x^2}$, $f(1) = 6$. **b)** $f''(x) = 12x^2 - 2$, and the tangent at $x = 1$ is $y = 3x + 1$. **c)** $f'(x) = e^{2x} + 1$, through the origin.

<details>
<summary>Solution</summary>

a) $2x^2 + \frac 1x + 3$. b) $f' = 4x^3 - 2x + 1$; $f = x^4 - x^2 + x + 3$. c) $\frac{e^{2x}}{2} + x - \frac 12$.

</details>

### 4. Braking

A car brakes from 30 m/s with $a(t) = -2t$ (m/s²). When does it stop? How far does it go?

<details>
<summary>Solution</summary>

$v = 30 - t^2$: $t = 5.48$ s. $s = 30t - \frac{t^3}{3} = 109.5$ m.

</details>

### 5. Two kinds of answers

Somebody finds $\int\sin x\cos x\,dx = \frac{\sin^2 x}{2} + C$, and somebody else $-\frac{\cos 2x}{4} + C$. Who's right? By how much do the two differ?

<details>
<summary>Solution</summary>

Both: the derivatives are $\sin x\cos x$ and $\frac{\sin 2x}{2}$, the same. $\frac{\sin^2 x}{2} + \frac{\cos 2x}{4} = \frac{\sin^2 x}{2} + \frac{1 - 2\sin^2 x}{4} = \frac 14$.

</details>
