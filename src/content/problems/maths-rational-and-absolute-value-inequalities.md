---
topic: "maths-rational-and-absolute-value-inequalities"
---

### 1. A fraction

Solve $\dfrac{2x + 1}{x - 3} \geq 1$.

<details>
<summary>Solution</summary>

$\dfrac{2x + 1 - x + 3}{x - 3} = \dfrac{x + 4}{x - 3} \geq 0$. The solution is $(-\infty, -4] \cup (3, \infty)$.

</details>

### 2. Bars

Solve (a) $|5 - 2x| \geq 9$, (b) $2 < |x - 1| < 6$.

<details>
<summary>Solution</summary>

(a) $5 - 2x \geq 9$ gives $x \leq -2$, and $5 - 2x \leq -9$ gives $x \geq 7$: $(-\infty, -2] \cup [7, \infty)$. (b) The distance to 1 is between 2 and 6: $(-5, -1) \cup (3, 7)$.

</details>

### 3. Even and odd exponents

Solve $\dfrac{x^2(x - 5)}{(x + 2)^3} < 0$.

<details>
<summary>Solution</summary>

From the right: positive after 5, negative from 0 to 5, still negative from $-2$ to 0 because of the even exponent, and positive before $-2$. At 0 the fraction is zero, which doesn't count. The solution is $(-2, 0) \cup (0, 5)$.

</details>

### 4. A sum of distances

Solve $|x - 2| + |x + 4| \leq 10$.

<details>
<summary>Solution</summary>

For $x > 2$: $2x + 2 \leq 10$, so $x \leq 4$. For $-4 \leq x \leq 2$: the sum is 6, always true. For $x < -4$: $-2x - 2 \leq 10$, so $x \geq -6$. All together, $[-6, 4]$.

</details>

### 5. A tolerance

An electric resistor of $R$ ohms is connected in parallel with one of 20 ohms, and the total is $\dfrac{20R}{R + 20}$. The total must differ from 8 ohms by less than 0.5. Which values of $R$ are acceptable?

<details>
<summary>Solution</summary>

$\left|\dfrac{20R}{R + 20} - 8\right| < 0.5$, so $7.5 < \dfrac{20R}{R + 20} < 8.5$. Since $R > 0$, the denominator is positive and you can multiply.

$7.5R + 150 < 20R$ gives $R > 12$. $20R < 8.5R + 170$ gives $R < 14.8$. The resistor must have between 12 and 14.8 ohms.

</details>
