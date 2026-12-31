---
topic: "maths-the-product-and-quotient-rules"
---

### 1. Products

Differentiate and factor: (a) $(x^2 - 3)e^x$, (b) $x^3\ln x$, (c) $\sin x\cos x$.

<details>
<summary>Solution</summary>

(a) $(x^2 + 2x - 3)e^x = (x + 3)(x - 1)e^x$. (b) $3x^2\ln x + x^2 = x^2(3\ln x + 1)$. (c) $\cos^2 x - \sin^2 x = \cos 2x$.

</details>

### 2. Quotients

Differentiate: (a) $\dfrac{x}{x^2 + 1}$, (b) $\dfrac{e^x}{x}$, (c) $\dfrac{1 + \sin x}{\cos x}$.

<details>
<summary>Solution</summary>

(a) $\dfrac{1 - x^2}{(x^2 + 1)^2}$. (b) $\dfrac{e^x(x - 1)}{x^2}$. (c) $\dfrac{\cos^2 x + (1 + \sin x)\sin x}{\cos^2 x} = \dfrac{1 + \sin x}{\cos^2 x} = \dfrac{1}{1 - \sin x}$.

</details>

### 3. The slopes

At which points does $f(x) = \dfrac{x^2}{x - 1}$ have a horizontal tangent? At which ones is the slope $\dfrac{3}{4}$?

<details>
<summary>Solution</summary>

$f'(x) = \dfrac{2x(x - 1) - x^2}{(x - 1)^2} = \dfrac{x^2 - 2x}{(x - 1)^2}$. It is zero at $x = 0$ and $x = 2$: the points (0, 0) and (2, 4).

$4(x^2 - 2x) = 3(x - 1)^2$ gives $x^2 - 2x - 3 = 0$: $x = 3$ and $x = -1$.

</details>

### 4. The medicine

The amount of a drug in the blood, in mg, after $t$ hours is $C(t) = \dfrac{40t}{t^2 + 4}$. How fast is it changing after 1 hour and after 4 hours? When does it stop growing?

<details>
<summary>Solution</summary>

$C'(t) = \dfrac{40(t^2 + 4) - 80t^2}{(t^2 + 4)^2} = \dfrac{40(4 - t^2)}{(t^2 + 4)^2}$.

$C'(1) = \frac{120}{25} = 4.8$ mg/h, and $C'(4) = \frac{-480}{400} = -1.2$ mg/h. It stops growing at $t = 2$ h, with $C(2) = 10$ mg.

</details>

### 5. Three factors

Find a rule for the derivative of $fgh$. Use it for $x e^x\sin x$, and find the slope at $x = 0$ and at $x = \pi$.

<details>
<summary>Solution</summary>

$(fg)h$ gives $(f'g + fg')h + fgh' = f'gh + fg'h + fgh'$. Each factor takes its turn.

$e^x\sin x + xe^x\sin x + xe^x\cos x = e^x(\sin x + x\sin x + x\cos x)$. At 0 it is 0. At $\pi$ it is $-\pi e^\pi = -72.7$.

</details>
