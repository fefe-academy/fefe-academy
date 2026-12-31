---
topic: "maths-confidence-intervals-and-sample-size"
---

### 1. A mean

The time that a page takes to load has $\sigma = 0.6$ s. In 64 measurements the mean is 2.3 s. Find the intervals at 90% and at 99%.

<details>
<summary>Solution</summary>

$\frac{0.6}{8} = 0.075$. At 90%: $2.3 \pm 0.123$, (2.18, 2.42). At 99%: $2.3 \pm 0.193$, (2.11, 2.49).

</details>

### 2. A sample size

How many measurements are needed in the last problem for a margin of 0.1 s at 95%?

<details>
<summary>Solution</summary>

$\left(\frac{1.96 \times 0.6}{0.1}\right)^2 = 138.3$: 139 measurements.

</details>

### 3. From the ends

A sample of 225 loaves of bread gave the 95% interval (396.08, 403.92) g for the mean. Find the sample mean and $\sigma$. What would the margin be with 900 loaves?

<details>
<summary>Solution</summary>

$\bar{x} = 400$ g, $E = 3.92$. $\sigma = \frac{3.92 \times 15}{1.96} = 30$ g. With 900, half: 1.96 g.

</details>

### 4. A proportion

In a sample of 400 light bulbs, 32 are faulty. (a) Find the 95% interval for the proportion. (b) The maker says that 5% are faulty. Is that credible? (c) How many bulbs should be checked for a margin of 1 point, using this result?

<details>
<summary>Solution</summary>

(a) $\hat{p} = 0.08$: $0.08 \pm 1.96\sqrt{\frac{0.0736}{400}} = 0.08 \pm 0.0266$, from 5.3% to 10.7%. (b) 5% lies outside the interval, so it isn't credible at that level. (c) $n = \frac{1.96^2 \times 0.0736}{0.01^2} = 2{,}827.4$: 2,828.

</details>

### 5. The elevator

The mass of the people who use an elevator has a mean of 72 kg and a deviation of 14 kg. The elevator admits 25 people. What is the probability that together they exceed 1,900 kg? What load should it bear so that this happens only once in 200 full trips?

<details>
<summary>Solution</summary>

The total exceeds 1,900 when the mean exceeds 76 kg. $\bar{X} \sim N\left(72, \frac{14}{5}\right) = N(72, 2.8)$. $z = \frac{4}{2.8} = 1.43$, and $P = 0.076$.

For 0.005, $z = 2.576$: the mean is $72 + 2.576 \times 2.8 = 79.2$ kg, and the load is $25 \times 79.2 = 1{,}980$ kg.

</details>
