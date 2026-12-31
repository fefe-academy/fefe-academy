---
topic: "maths-binomial-normal-and-the-continuity-correction"
---

### 1. Choose the model

The mass of a bag of rice follows $N(1{,}000, 10)$ g. (a) What is the probability that a bag weighs less than 985 g? (b) You buy 4 bags. What is the probability that none weighs less than 985 g?

<details>
<summary>Solution</summary>

(a) $z = -1.5$: 0.0668. (b) $0.9332^4 = 0.758$.

</details>

### 2. Many trials

A die is rolled 180 times. Find the probability of getting (a) more than 35 sixes, (b) between 25 and 35 sixes, both included.

<details>
<summary>Solution</summary>

$\mu = 30$, $\sigma = 5$. (a) From 35.5: $z = 1.1$, $1 - 0.8643 = 0.136$. (b) From 24.5 to 35.5: $2 \times 0.8643 - 1 = 0.729$.

</details>

### 3. Two unknowns

In a factory, 15.87% of the pieces are longer than 82 mm and 2.28% are shorter than 70 mm. The lengths are normal. Find the mean and the deviation, and the probability that out of 10 pieces exactly 8 are longer than the mean.

<details>
<summary>Solution</summary>

$82 = \mu + \sigma$ and $70 = \mu - 2\sigma$: $\sigma = 4$ and $\mu = 78$ mm. Being longer than the mean has a probability of 0.5: $\binom{10}{8} \times 0.5^{10} = \frac{45}{1{,}024} = 0.044$.

</details>

### 4. The election

A party has 48% of the votes in a big city. In a sample of 400 voters, what is the probability that a majority votes for it?

<details>
<summary>Solution</summary>

$\mu = 192$, $\sigma = \sqrt{400 \times 0.48 \times 0.52} = 9.99$. A majority means 201 or more: $z = \frac{200.5 - 192}{9.99} = 0.85$. $P = 1 - 0.8023 = 0.198$. One sample out of five would give the wrong winner.

</details>

### 5. The cost of quality

The diameter of a bolt follows $N(12, \sigma)$ mm, and it is good if it measures between 11.9 and 12.1 mm. (a) If $\sigma = 0.06$, how many of 10,000 are bad? (b) To what must $\sigma$ be reduced so that only 1 in 100 is bad?

<details>
<summary>Solution</summary>

(a) $z = \pm 1.67$: $2(1 - 0.9525) = 0.095$, about 950 bolts. (b) 0.5% on each side means $z = 2.576$: $\sigma = \frac{0.1}{2.576} = 0.039$ mm.

</details>
