---
topic: "maths-factoring-polynomials-a-first-method"
---

### 1. The first two tools

Factor: **a)** $8x^3 - 12x^2$; **b)** $x^3 - 25x$; **c)** $3x^2 + 24x + 48$; **d)** $x^4 - x^2$.

<details>
<summary>Solution</summary>

a) $4x^2(2x - 3)$. b) $x(x + 5)(x - 5)$. c) $3(x + 4)^2$. d) $x^2(x + 1)(x - 1)$.

</details>

### 2. Product and sum

Factor: **a)** $x^2 + 11x + 24$; **b)** $x^2 - 5x - 14$; **c)** $x^2 - 12x + 35$.

<details>
<summary>Solution</summary>

a) $(x + 3)(x + 8)$. b) $(x - 7)(x + 2)$. c) $(x - 5)(x - 7)$.

</details>

### 3. Find the roots

Factor $x^3 - 2x^2 - 11x + 12$, and give its roots.

<details>
<summary>Solution</summary>

Try 1: $1, -1, -12, 0$. What's left is $x^2 - x - 12 = (x - 4)(x + 3)$. So it's $(x - 1)(x - 4)(x + 3)$, with the roots 1, 4 and $-3$.

</details>

### 4. All the tools

Factor completely: $3x^5 - 3x^4 - 15x^3 + 3x^2 + 12x$.

<details>
<summary>Solution</summary>

Common factor $3x$: $3x(x^4 - x^3 - 5x^2 + x + 4)$.

Try 1: $1, 0, -5, -4, 0$. What's left is $x^3 - 5x - 4$. Try $-1$: $1, -1, -4, 0$. Now there's $x^2 - x - 4$. It has no whole-number roots: no two whole numbers have the product $-4$ and the sum $-1$. So

$$
3x(x - 1)(x + 1)(x^2 - x - 4)
$$

With square roots, that last one could be taken apart as well: its roots are $\frac{1 \pm \sqrt{17}}{2}$.

</details>

### 5. A number trick

Show that $n^3 - n$ is divisible by 6 for every whole number $n$.

<details>
<summary>Solution</summary>

$n^3 - n = n(n^2 - 1) = (n - 1) \cdot n \cdot (n + 1)$. Those are three whole numbers in a row. One of them is divisible by 3, and at least one of them is even. So the product can be divided by 6. For $n = 7$: $343 - 7 = 336 = 6 \cdot 56$.

</details>
