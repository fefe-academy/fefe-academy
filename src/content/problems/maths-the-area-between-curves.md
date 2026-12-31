---
topic: "maths-the-area-between-curves"
---

### 1. Two curves

Find the area between $y = x^2 - 4x + 3$ and $y = 3 - x$.

<details>
<summary>Solution</summary>

$x^2 - 3x = 0$: 0 and 3. The line is on top. $\displaystyle\int_0^3(3x - x^2)\,dx = \frac{27}{2} - 9 = \frac{9}{2}$.

</details>

### 2. With the axis

Find the area enclosed by $y = x^3 - x^2 - 2x$ and the x-axis.

<details>
<summary>Solution</summary>

Roots: $-1$, 0, 2. A primitive is $F = \frac{x^4}{4} - \frac{x^3}{3} - x^2$. From $-1$ to 0: $0 - \left(\frac{1}{4} + \frac{1}{3} - 1\right) = \frac{5}{12}$. From 0 to 2: $4 - \frac{8}{3} - 4 = -\frac{8}{3}$. The area is $\frac{5}{12} + \frac{8}{3} = \frac{37}{12}$.

</details>

### 3. Exponentials

Find the area of the region enclosed by $y = e^x$, $y = e^{-x}$ and $x = \ln 3$.

<details>
<summary>Solution</summary>

They cross at 0. $\displaystyle\int_0^{\ln 3}(e^x - e^{-x})\,dx = \left[e^x + e^{-x}\right]_0^{\ln 3} = 3 + \frac{1}{3} - 2 = \frac{4}{3}$.

</details>

### 4. Cut in half

The line $y = k$ divides the region between $y = x^2$ and $y = 9$ into two parts of equal area. Find $k$.

<details>
<summary>Solution</summary>

The total is $\frac{6^3}{6} = 36$. The lower part lies between $-\sqrt{k}$ and $\sqrt{k}$: $\frac{(2\sqrt{k})^3}{6} = \frac{4k\sqrt{k}}{3} = 18$. So $k^{3/2} = 13.5$ and $k = 5.67$.

</details>

### 5. Two tangents

Find the area between the parabola $y = x^2 - 4x + 5$ and its tangents at $x = 1$ and $x = 4$.

<details>
<summary>Solution</summary>

$y' = 2x - 4$. At 1: height 2, slope $-2$: $y = -2x + 4$. At 4: height 5, slope 4: $y = 4x - 11$. They cross at $x = 2.5$.

The difference with the first tangent is $x^2 - 2x + 1 = (x - 1)^2$, and with the second, $(x - 4)^2$. The area is $\displaystyle\int_1^{2.5}(x - 1)^2\,dx + \int_{2.5}^4(x - 4)^2\,dx = \frac{1.5^3}{3} + \frac{1.5^3}{3} = 2.25$.

</details>
