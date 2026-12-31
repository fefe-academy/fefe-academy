---
topic: "maths-4-b-003-the-derivative-and-the-rate-of-change"
---

### 1. From the definition

Find the derivative of $f(x) = x^2 - 3x$ at $x = 2$ with the definition.

<details>
<summary>Solution</summary>

$\frac{f(2 + h) - f(2)}{h} = \frac{(4 + 4h + h^2 - 6 - 3h) - (-2)}{h} = \frac{h + h^2}{h} = 1 + h \to 1$.

</details>

### 2. The tangent line

Find the tangent to $y = x^3 - 2x$ at $x = 1$. Does it touch the curve anywhere else?

<details>
<summary>Solution</summary>

$y(1) = -1$, $y' = 3x^2 - 2$, $y'(1) = 1$. Tangent: $y = x - 2$. They meet when $x^3 - 3x + 2 = 0$, which is $(x - 1)^2(x + 2) = 0$. Yes, it cuts it at $(-2, -4)$.

</details>

### 3. The balloon

A round balloon is filled with 100 cm³ of air each second. How fast is its radius growing when it measures 10 cm?

<details>
<summary>Solution</summary>

$V = \frac{4}{3}\pi r^3$, so $\frac{dV}{dt} = 4\pi r^2 \frac{dr}{dt}$. $\frac{dr}{dt} = \frac{100}{4\pi \times 100} = 0.080$ cm/s. At 20 cm it would be four times slower.

</details>
