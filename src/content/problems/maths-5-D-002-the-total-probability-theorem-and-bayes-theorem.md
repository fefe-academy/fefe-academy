---
topic: "maths-5-d-002-the-total-probability-theorem-and-bayes-theorem"
---

### 1. The spam filter

40% of the mail is spam. The word "free" appears in 30% of spam and in 2% of the rest. A mail has it. What is the probability that it's spam?

<details>
<summary>Solution</summary>

Total: $0.4 \times 0.3 + 0.6 \times 0.02 = 0.12 + 0.012 = 0.132$. $\frac{0.12}{0.132} = 0.909$.

</details>

### 2. Two tests

A disease affects 1 in 1,000. The test finds 99% of the sick and gives a false alarm in 2% of the healthy. You test positive. And if a second, independent test is positive too?

<details>
<summary>Solution</summary>

First: $\frac{0.001 \times 0.99}{0.001 \times 0.99 + 0.999 \times 0.02} = \frac{0.00099}{0.02097} = 4.7\%$. Now that is your starting point: $\frac{0.0472 \times 0.99}{0.0472 \times 0.99 + 0.9528 \times 0.02} = 71\%$. The first test isn't bad. The disease is just very rare, so most of the alarms come from the healthy.

</details>
