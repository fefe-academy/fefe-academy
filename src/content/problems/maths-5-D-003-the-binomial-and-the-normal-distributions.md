---
topic: "maths-5-d-003-the-binomial-and-the-normal-distributions"
---

### 1. The factory

4% of the screws from a machine are faulty. In a box of 20, what is the probability of finding none? And more than one?

<details>
<summary>Solution</summary>

None: $0.96^{20} = 0.442$. Exactly one: $20 \times 0.04 \times 0.96^{19} = 0.368$. More than one: $1 - 0.442 - 0.368 = 0.190$.

</details>

### 2. The heights

Heights follow a normal distribution with a mean of 172 cm and a deviation of 8. What percentage measure between 164 and 184? How tall are the tallest 5%?

<details>
<summary>Solution</summary>

$z_1 = -1$ and $z_2 = 1.5$. $P = 0.9332 - 0.1587 = 0.7745$: 77%. For the tallest 5%, $z = 1.645$: $172 + 1.645 \times 8 = 185$ cm.

</details>

### 3. From the binomial to the normal

A plane has 180 seats and the airline sells 190 tickets, because each passenger fails to appear with a probability of 8%. What is the risk of not having enough seats?

<details>
<summary>Solution</summary>

Those who appear: $B(190, 0.92)$. $\mu = 174.8$ and $\sigma = \sqrt{190 \times 0.92 \times 0.08} = 3.74$. There aren't enough seats with 181 or more; with the correction, from 180.5: $z = \frac{180.5 - 174.8}{3.74} = 1.52$. $P = 1 - 0.9357 = 0.064$. About 6% of the flights.

</details>
