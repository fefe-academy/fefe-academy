---
topic: "maths-average-rate-of-change-and-a-first-derivative"
---

### 1. Averages

A tank holds $V(t) = 200 - 8t + 0.1t^2$ liters after $t$ minutes. Find the average rate of change from 0 to 10 min and from 10 to 20 min. What do they tell you?

<details>
<summary>Solution</summary>

$V(0) = 200$, $V(10) = 130$, $V(20) = 80$. The rates are $-7$ and $-5$ L/min. The tank is emptying, and more slowly as time passes.

</details>

### 2. By the definition

Find the derivative of $f(x) = 3x^2 - 2x + 1$ at $x = 1$ with the definition.

<details>
<summary>Solution</summary>

$f(1 + h) = 3(1 + 2h + h^2) - 2 - 2h + 1 = 2 + 4h + 3h^2$, and $f(1) = 2$. The quotient is $4 + 3h$, which approaches 4. So $f'(1) = 4$.

</details>

### 3. The tangent

Find the tangent to $f(x) = x^3$ at $x = 2$. Where else does it meet the curve?

<details>
<summary>Solution</summary>

$f(2) = 8$ and $f'(2) = 3 \times 4 = 12$, so $y = 12x - 16$. For the crossings, $x^3 - 12x + 16 = 0$. Since $x = 2$ is a double root, it factors as $(x - 2)^2(x + 4)$. It meets the curve again at $(-4, -64)$.

</details>

### 4. A hyperbola

Use the definition to find the derivative of $f(x) = \dfrac{1}{x}$.

<details>
<summary>Solution</summary>

$$
\frac{1}{h}\left(\frac{1}{x + h} - \frac{1}{x}\right) = \frac{1}{h} \times \frac{x - (x + h)}{x(x + h)} = \frac{-1}{x(x + h)} \quad \rightarrow \quad -\frac{1}{x^2}
$$


It is always negative, so the function decreases on both branches. It fits the pattern $nx^{n-1}$ with $n = -1$.

</details>

### 5. The braking car

After the driver brakes, a car travels $s(t) = 24t - 3t^2$ meters in $t$ seconds. (a) What was its speed at the beginning? (b) When does it stop, and after how many meters? (c) How fast was it moving after half of that distance?

<details>
<summary>Solution</summary>

(a) $s'(t) = 24 - 6t$, so 24 m/s at $t = 0$. (b) $24 - 6t = 0$ at $t = 4$ s, and $s(4) = 48$ m.

(c) $24t - 3t^2 = 24$ gives $t^2 - 8t + 8 = 0$ and $t = 4 - 2\sqrt{2} = 1.17$ s. The speed is $24 - 6 \times 1.172 = 17.0$ m/s. After half of the distance the car keeps 71% of its speed, which is why braking late is so dangerous.

</details>
