---
topic: "maths-when-the-binomial-looks-normal"
---

### 1. Warm up

$X \sim B(100, 0.4)$. Find with the normal distribution: $P(X \le 45)$, $P(X > 50)$, $P(35 \le X \le 45)$, $P(X = 40)$.

<details>
<summary>Solution</summary>

$\mu = 40$, $\sigma = 4.90$. $z = 1.12$: 0.869. $z = 2.14$: 0.016. $2 \cdot 0.869 - 1 = 0.738$. $\pm 0.10$: 0.081.

</details>

### 2. Seeds

90% of the seeds of a kind germinate. 400 are planted. What's the probability that at least 350 germinate? That more than 370 do? How many can you promise with 95% certainty ($z = 1.645$)?

<details>
<summary>Solution</summary>

$\mu = 360$, $\sigma = 6$. $z = -1.75$: 0.960. $z = 1.75$: 0.040. $360 - 1.645 \cdot 6 = 350.1$: 350.

</details>

### 3. Is the die loaded?

A die shows a six 130 times in 600 rolls. How likely is it that a fair die shows at least that many? What do you conclude?

<details>
<summary>Solution</summary>

$\mu = 100$, $\sigma = 9.13$: $z = \frac{29.5}{9.13} = 3.23$: 0.0006. It's very probably loaded.

</details>

### 4. How many tickets?

A hotel has 150 rooms, and 10% of the guests don't come. How many reservations can it accept if the risk of having too few rooms is supposed to be under 5%?

<details>
<summary>Solution</summary>

$150.5 \ge 0.9n + 1.645\sqrt{0.09n}$: $n = 160$: $144 + 6.24 = 150.24$: fits. $n = 161$: 151.16: too many. 160.

</details>

### 5. A close election

Two candidates are at 52% and 48%. How many people do you have to ask so that the right one's ahead in the poll with a probability of 95%? Compare it with 51% and 49%.

<details>
<summary>Solution</summary>

$\frac{0.02}{\sqrt{0.2496/n}} = 1.645$: $n = 1689$. With 51%: $\frac{0.01}{\sqrt{0.2499/n}}$: 6,762: four times as many.

</details>
