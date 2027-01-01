---
topic: "maths-proof-by-induction"
---

### 1. Sums

Prove by induction: **a)** $2 + 4 + \dots + 2n = n(n + 1)$, **b)** $1 + 2 + 4 + \dots + 2^{n - 1} = 2^n - 1$, **c)** $\frac{1}{1 \cdot 2} + \frac{1}{2 \cdot 3} + \dots + \frac{1}{n(n + 1)} = \frac{n}{n + 1}$.

<details>
<summary>Solution</summary>

a) $k(k + 1) + 2(k + 1) = (k + 1)(k + 2)$. b) $2^k - 1 + 2^k = 2^{k + 1} - 1$. c) $\frac{k}{k + 1} + \frac{1}{(k + 1)(k + 2)} = \frac{k^2 + 2k + 1}{(k + 1)(k + 2)} = \frac{k + 1}{k + 2}$.

</details>

### 2. Divisible

Prove: **a)** $5^n - 1$ is divisible by 4. **b)** $10^n + 3 \cdot 4^{n + 2} + 5$ is divisible by 9.

<details>
<summary>Solution</summary>

a) $5^{k + 1} - 1 = 5(5^k - 1) + 4$. b) $n = 1$: $10 + 192 + 5 = 207 = 9 \cdot 23$. New minus old: $9 \cdot 10^k + 9 \cdot 4^{k + 2}$.

</details>

### 3. The cubes

Prove $1^3 + 2^3 + \dots + n^3 = \left(\frac{n(n + 1)}{2}\right)^2$.

<details>
<summary>Solution</summary>

$\frac{k^2(k + 1)^2}{4} + (k + 1)^3 = \frac{(k + 1)^2(k^2 + 4k + 4)}{4} = \frac{(k + 1)^2(k + 2)^2}{4}$.

</details>

### 4. A derivative

With $(x)' = 1$ and the product rule $(fg)' = f'g + fg'$, prove that $(x^n)' = nx^{n - 1}$ for all $n \ge 1$.

<details>
<summary>Solution</summary>

$(x^{k + 1})' = (x \cdot x^k)' = x^k + x \cdot kx^{k - 1} = (k + 1)x^k$.

</details>

### 5. Stamps

Show that every amount from 12 cents on can be paid with stamps of 4 and 5 cents. (You need more than one base case.)

<details>
<summary>Solution</summary>

12 = 4·3, 13 = 4·2 + 5, 14 = 4 + 5·2, 15 = 5·3. From each of these, adding a 4 gives the next group of four, and so on.

</details>
