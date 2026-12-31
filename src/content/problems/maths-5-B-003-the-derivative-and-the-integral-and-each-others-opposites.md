---
topic: "maths-5-b-003-the-derivative-and-the-integral-and-each-others-opposites"
---

### 1. Differentiate an integral

$F(x) = \int_0^x \sqrt{1 + t^3}\,dt$. Find $F(0)$, $F'(2)$ and the derivative of $G(x) = F(x^2)$.

<details>
<summary>Solution</summary>

$F(0) = 0$: there's no width. By the fundamental theorem, $F'(x) = \sqrt{1 + x^3}$ and $F'(2) = 3$. With the chain rule, $G'(x) = 2x\sqrt{1 + x^6}$.

</details>

### 2. A limit with an integral

Find $\lim_{x \to 0} \frac{\int_0^x \sin t^2\,dt}{x^3}$.

<details>
<summary>Solution</summary>

$\frac{0}{0}$. L'Hôpital, with the fundamental theorem above: $\frac{\sin x^2}{3x^2} \to \frac{1}{3}$.

</details>

### 3. From speed to distance

A car brakes with $v(t) = 30 - 6t$ (m/s). How far does it go before it stops? And between $t = 1$ and $t = 3$?

<details>
<summary>Solution</summary>

It stops at $t = 5$. $\int_0^5 (30 - 6t)\,dt = [30t - 3t^2]_0^5 = 75$ m. Between 1 and 3: $(90 - 27) - (30 - 3) = 36$ m.

</details>
