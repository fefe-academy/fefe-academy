---
topic: "maths-dividing-polynomials-with-long-division"
---

### 1. Two warm-ups

Divide: **a)** $(x^2 + 7x + 10) \div (x + 2)$; **b)** $(3x^2 - 4x + 1) \div (x - 3)$.

<details>
<summary>Solution</summary>

a) $x + 5$, remainder 0.

b) $3x$, then $5x + 1$ is left, so $+5$, and the remainder is 16. Quotient $3x + 5$.

</details>

### 2. With a gap

Divide $(x^4 - 16) \div (x - 2)$.

<details>
<summary>Solution</summary>

$x^3 + 2x^2 + 4x + 8$, remainder 0. Each step leaves twice what the last one left: $2x^3, \; 4x^2, \; 8x, \; 16$.

</details>

### 3. Of degree two

Divide $(2x^4 - 3x^3 + x - 7) \div (x^2 - 2)$.

<details>
<summary>Solution</summary>

$2x^2$: what's left is $-3x^3 + 4x^2 + x$. $-3x$: what's left is $4x^2 - 5x - 7$. $+4$: what's left is $-5x + 1$.

Quotient $2x^2 - 3x + 4$, remainder $-5x + 1$.

</details>

### 4. Find a and b

$x^3 + ax^2 + bx - 6$ can be divided by $x^2 - 1$ without a remainder. Find $a$ and $b$, and the quotient.

<details>
<summary>Solution</summary>

The quotient starts with $x$ and must end with $+6$, because $-1 \cdot 6 = -6$. So it's $(x^2 - 1)(x + 6) = x^3 + 6x^2 - x - 6$. That means $a = 6$ and $b = -1$.

</details>

### 5. The box

A box has the volume $2x^3 + 9x^2 + 7x - 6$. Its height is $x + 2$ and its width is $x + 3$. Find the length. What's the smallest whole $x$ for which the box exists, and how big is it then?

<details>
<summary>Solution</summary>

Base and height: $(x + 2)(x + 3) = x^2 + 5x + 6$. Divide: $2x^3 \div x^2 = 2x$, and $-x^2 - 5x - 6$ is left. That's $-1$ times the divisor. So the length is $2x - 1$.

It has to be positive, so $x > \frac{1}{2}$, and the smallest whole number is $x = 1$: 3 by 4 by 1, with a volume of 12. Check: $2 + 9 + 7 - 6 = 12$.

</details>
