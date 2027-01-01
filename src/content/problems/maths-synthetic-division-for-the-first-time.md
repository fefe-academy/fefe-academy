---
topic: "maths-synthetic-division-for-the-first-time"
---

### 1. Three quick ones

Find the quotient and the remainder: **a)** $(x^2 - 3x + 8) \div (x - 4)$; **b)** $(2x^3 + x^2 - 5) \div (x + 1)$; **c)** $(x^5 - 1) \div (x - 1)$.

<details>
<summary>Solution</summary>

a) $1, 1, 12$: $x + 1$, remainder 12.

b) $2, -1, 1, -6$: $2x^2 - x + 1$, remainder $-6$.

c) $1, 1, 1, 1, 1, 0$: $x^4 + x^3 + x^2 + x + 1$, remainder 0.

</details>

### 2. Without dividing

Find the remainder of $3x^4 - 2x^3 + x - 10$ divided by **a)** $x - 2$; **b)** $x + 1$.

<details>
<summary>Solution</summary>

a) $P(2) = 48 - 16 + 2 - 10 = 24$. b) $P(-1) = 3 + 2 - 1 - 10 = -6$.

</details>

### 3. Find k

Dividing $2x^3 - kx^2 + 3x - 1$ by $x - 2$ leaves the remainder 9. Find $k$.

<details>
<summary>Solution</summary>

$P(2) = 16 - 4k + 6 - 1 = 21 - 4k = 9$, so $k = 3$.

</details>

### 4. Fall apart

Show that 1 and $-3$ are roots of $x^3 + 4x^2 + x - 6$, and write it as a product of three factors.

<details>
<summary>Solution</summary>

With 1: $1, 5, 6, 0$. With $-3$ on the quotient: $1, 2, 0$. So what's left is $x + 2$:

$$
x^3 + 4x^2 + x - 6 = (x - 1)(x + 3)(x + 2)
$$

Check with $x = 2$: $8 + 16 + 2 - 6 = 20 = 1 \cdot 5 \cdot 4$.

</details>

### 5. A divisor with a number in front

Divide $6x^3 - 7x^2 + 5x + 1$ by $2x - 1$ with synthetic division. (Think about $2x - 1 = 2\left(x - \frac{1}{2}\right)$.)

<details>
<summary>Solution</summary>

Divide by $x - \frac{1}{2}$ first: $6, \; -7 + 3 = -4, \; 5 - 2 = 3, \; 1 + \frac{3}{2} = \frac{5}{2}$. So

$$
P(x) = \left(x - \tfrac{1}{2}\right)(6x^2 - 4x + 3) + \tfrac{5}{2} = (2x - 1)(3x^2 - 2x + \tfrac{3}{2}) + \tfrac{5}{2}
$$

The quotient has to be halved, and the remainder stays the same: quotient $3x^2 - 2x + \frac{3}{2}$, remainder $\frac{5}{2}$.

Check with $x = 1$: $5 = 1 \cdot 2.5 + 2.5$.

</details>
