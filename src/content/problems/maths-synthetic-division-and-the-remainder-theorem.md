---
topic: "maths-synthetic-division-and-the-remainder-theorem"
---

### 1. Divide

Find the quotient and the remainder of $x^4 - 3x^2 + 5x - 2$ divided by $x + 2$.

<details>
<summary>Solution</summary>

The coefficients are $1, 0, -3, 5, -2$, with $-2$ on the left. The bottom row is $1, -2, 1, 3, -8$. The quotient is $x^3 - 2x^2 + x + 3$ and the remainder is $-8$.

</details>

### 2. Factor

Factor $x^4 - x^3 - 7x^2 + x + 6$.

<details>
<summary>Solution</summary>

The candidates are the divisors of 6. $x = 1$ and $x = -1$ both give zero. Dividing by each in turn leaves $x^2 - x - 6 = (x - 3)(x + 2)$. So the result is $(x - 1)(x + 1)(x - 3)(x + 2)$.

</details>

### 3. A fractional root

Factor $2x^3 - 3x^2 - 11x + 6$.

<details>
<summary>Solution</summary>

$x = 3$ is a root: $54 - 27 - 33 + 6 = 0$. The quotient is $2x^2 + 3x - 2$, with roots $\frac{1}{2}$ and $-2$. Then $2x^3 - 3x^2 - 11x + 6 = 2(x - 3)\left(x - \frac{1}{2}\right)(x + 2) = (x - 3)(2x - 1)(x + 2)$.

</details>

### 4. Two conditions

Find $a$ and $b$ if $x^3 + ax^2 + bx - 4$ is divisible by $x - 2$ and leaves a remainder of $-6$ when it is divided by $x + 1$.

<details>
<summary>Solution</summary>

$P(2) = 0$: $8 + 4a + 2b - 4 = 0$, so $2a + b = -2$. $P(-1) = -6$: $-1 + a - b - 4 = -6$, so $a - b = -1$. Adding, $3a = -3$. So $a = -1$ and $b = 0$.

</details>

### 5. The remainder of a larger division

A polynomial $P(x)$ leaves a remainder of 3 when it is divided by $x - 1$ and of 9 when it is divided by $x - 4$. What is the remainder when it is divided by $(x - 1)(x - 4)$?

<details>
<summary>Solution</summary>

The divisor has degree 2, so the remainder has degree 1 at most. Write it as $mx + n$:


$$
P(x) = (x - 1)(x - 4)Q(x) + mx + n
$$


At $x = 1$ and $x = 4$ the product vanishes, so $m + n = 3$ and $4m + n = 9$. Subtract: $3m = 6$, $m = 2$ and $n = 1$. The remainder is $2x + 1$.

</details>
