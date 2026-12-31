---
topic: "maths-the-normal-distribution-and-its-table"
---

### 1. Reading the table

With $P(Z \leq 0.5) = 0.6915$ and $P(Z \leq 2) = 0.9772$, find (a) $P(Z > -0.5)$, (b) $P(0.5 < Z < 2)$, (c) $P(-2 < Z < -0.5)$.

<details>
<summary>Solution</summary>

(a) 0.6915, by symmetry. (b) $0.9772 - 0.6915 = 0.2857$. (c) The same, by symmetry: 0.2857.

</details>

### 2. Heights

The heights in a group follow $N(172, 8)$ cm. (a) What fraction is taller than 180 cm? (b) Between 160 and 176 cm? (c) How tall must a door be so that 99.4% pass without bending?

<details>
<summary>Solution</summary>

(a) $z = 1$: 0.1587. (b) $z_1 = -1.5$, $z_2 = 0.5$: $0.6915 - 0.0668 = 0.6247$. (c) $z = 2.5$: $172 + 20 = 192$ cm.

</details>

### 3. Two students

Ana got 78 on a test with a mean of 70 and a deviation of 5. Leo got 85 on another with a mean of 73 and a deviation of 10. Who did better compared with their group?

<details>
<summary>Solution</summary>

Ana: $z = 1.6$. Leo: $z = 1.2$. Ana did, since she is farther above the mean in standard units.

</details>

### 4. Two unknowns

In a normal distribution, 6.68% of the values are above 65 and 30.85% are below 45. Find the mean and the standard deviation.

<details>
<summary>Solution</summary>

$P(Z > z) = 0.0668$ gives $z = 1.5$. $P(Z < z) = 0.3085$ gives $z = -0.5$. So $65 = \mu + 1.5\sigma$ and $45 = \mu - 0.5\sigma$. Subtracting, $\sigma = 10$, and $\mu = 50$.

</details>

### 5. The seeds

A company sells bags of 200 seeds and says that 90% germinate. (a) What is the probability that more than 190 seeds germinate in a bag? (b) The company returns the money if fewer than 170 germinate. In how many of 10,000 bags will it happen?

<details>
<summary>Solution</summary>

$\mu = 180$, $\sigma = \sqrt{18} = 4.243$.

(a) $P(X \geq 191)$, from 190.5: $z = 2.47$, and the probability is $1 - 0.9932 = 0.0068$.

(b) $P(X \leq 169)$, up to 169.5: $z = -2.47$. It is also 0.0068, about 68 bags.

</details>
