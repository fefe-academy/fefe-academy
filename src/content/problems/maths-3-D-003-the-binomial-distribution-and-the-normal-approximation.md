---
topic: "maths-3-d-003-the-binomial-distribution-and-the-normal-approximation"
---

### 1. Free throws

A player scores 80% of her free throws. In 5 throws, what is the probability of exactly 4? And of at least 4?

<details>
<summary>Solution</summary>

$\binom{5}{4} \cdot 0.8^4 \cdot 0.2 = 5 \times 0.4096 \times 0.2 = 0.410$. All five: $0.8^5 = 0.328$. At least 4: 0.737.

</details>

### 2. A hundred coins

You toss a coin 100 times. Use the normal curve to estimate the probability of getting 60 heads or more.

<details>
<summary>Solution</summary>

Mean: $np = 50$. Deviation: $\sqrt{100 \times 0.5 \times 0.5} = 5$. With the correction for continuity, take 59.5: $z = \frac{59.5 - 50}{5} = 1.9$. The table gives $P(Z < 1.9) = 0.9713$, so $P = 0.029$, about 3%.

</details>
