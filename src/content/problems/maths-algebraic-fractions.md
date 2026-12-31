---
topic: "maths-algebraic-fractions"
---

### 1. Simplify

Simplify: (a) $\dfrac{2x^2 - 8x}{x^2 - 16}$, (b) $\dfrac{x^3 - 2x^2 + x}{x^2 - x}$.

<details>
<summary>Solution</summary>

(a) $\frac{2x(x - 4)}{(x - 4)(x + 4)} = \frac{2x}{x + 4}$. (b) $\frac{x(x - 1)^2}{x(x - 1)} = x - 1$.

</details>

### 2. Add

Calculate $\dfrac{1}{x} + \dfrac{2}{x + 1} - \dfrac{3x + 2}{x^2 + x}$.

<details>
<summary>Solution</summary>

The common denominator is $x(x + 1)$. The top is $(x + 1) + 2x - (3x + 2) = -1$. The result is $-\dfrac{1}{x(x + 1)}$.

</details>

### 3. All together

Simplify $\left(\dfrac{x}{x - 3} - \dfrac{x}{x + 3}\right) \div \dfrac{6}{x^2 - 6x + 9}$.

<details>
<summary>Solution</summary>

The parentheses give $\frac{x(x + 3) - x(x - 3)}{(x - 3)(x + 3)} = \frac{6x}{(x - 3)(x + 3)}$. Now multiply by $\frac{(x - 3)^2}{6}$:


$$
\frac{x(x - 3)}{x + 3}
$$

</details>

### 4. Two resistors

The total resistance $R$ of two resistors in parallel satisfies $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$. If $R_1 = x$ and $R_2 = x + 4$, write $R$ as a single fraction. For which $x$ is $R = 1.5$?

<details>
<summary>Solution</summary>

$\frac{1}{R} = \frac{2x + 4}{x(x + 4)}$, so $R = \dfrac{x(x + 4)}{2(x + 2)}$.

$x^2 + 4x = 3(x + 2)$ gives $x^2 + x - 6 = 0$, with solutions 2 and $-3$. A resistance is positive, so $x = 2$: the resistors are 2 and 6, and $\frac{12}{8} = 1.5$.

</details>

### 5. A telescoping sum

Split $\dfrac{1}{n(n + 1)}$ into two fractions, and use it to find $\dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \dfrac{1}{3 \times 4} + \cdots + \dfrac{1}{99 \times 100}$.

<details>
<summary>Solution</summary>

$1 = A(n + 1) + Bn$. With $n = 0$, $A = 1$, and with $n = -1$, $B = -1$. So $\frac{1}{n(n + 1)} = \frac{1}{n} - \frac{1}{n + 1}$.

The sum becomes $\left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \cdots + \left(\frac{1}{99} - \frac{1}{100}\right)$. Everything cancels except the ends: $1 - \frac{1}{100} = \frac{99}{100}$.

</details>
