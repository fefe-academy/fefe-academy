---
topic: "maths-total-probability-and-bayes-the-problems"
---

### 1. The late student

Eva goes to work by bicycle on 60% of the days, by bus on 30% and on foot on the rest. She is late on 5%, 20% and 10% of them. (a) On how many of 220 working days is she late? (b) She has arrived on time. What is the probability that she came by bus?

<details>
<summary>Solution</summary>

(a) $0.03 + 0.06 + 0.01 = 0.10$: 22 days. (b) $\frac{0.30 \times 0.80}{0.90} = 0.267$.

</details>

### 2. With a table

In a group of 300 people, 180 wear glasses, 120 are over 50, and 90 are over 50 and wear glasses. Find the probability that a person (a) is under 50 and has no glasses, (b) wears glasses if they are under 50. Is wearing glasses independent of age here?

<details>
<summary>Solution</summary>

Under 50 with glasses: 90. Under 50 without: $180 - 90 = 90$. (a) $\frac{90}{300} = 0.30$. (b) $\frac{90}{180} = 0.50$. The total with glasses is 60%, so they aren't independent.

</details>

### 3. Letters again

$P(A) = 0.7$, $P(B) = 0.5$ and $P(\bar{A} \cup \bar{B}) = 0.6$. Find $P(A \cap B)$, $P(A \cup B)$ and $P(\bar{A}|B)$.

<details>
<summary>Solution</summary>

$\bar{A} \cup \bar{B}$ is the opposite of $A \cap B$, so $P(A \cap B) = 0.4$. $P(A \cup B) = 0.8$. $P(\bar{A}|B) = \frac{0.5 - 0.4}{0.5} = 0.2$.

</details>

### 4. Two boxes

Box 1 has 4 white and 2 black balls. Box 2 has 3 white and 3 black. You move one ball from box 1 to box 2 without looking, and then take one from box 2. It is white. What is the probability that the ball you moved was white?

<details>
<summary>Solution</summary>

$P(W_2) = \frac{4}{6} \times \frac{4}{7} + \frac{2}{6} \times \frac{3}{7} = \frac{16 + 6}{42} = \frac{22}{42}$. The answer is $\frac{16}{22} = \frac{8}{11} = 0.727$.

</details>

### 5. The honest coin?

You have three coins. One is normal, one has two heads, and one gives heads with a probability of $\frac{3}{4}$. You choose one at random and toss it three times. You get three heads. What is the probability that it is the coin with two heads? And that the fourth toss is heads?

<details>
<summary>Solution</summary>

The paths: $\frac{1}{3} \times \frac{1}{8}$, $\frac{1}{3} \times 1$ and $\frac{1}{3} \times \frac{27}{64}$. Without the common third: $\frac{8}{64}, \frac{64}{64}, \frac{27}{64}$, which add up to $\frac{99}{64}$.

For the two-headed coin: $\frac{64}{99} = 0.646$.

The fourth toss: $\frac{8}{99} \times \frac{1}{2} + \frac{64}{99} \times 1 + \frac{27}{99} \times \frac{3}{4} = \frac{4 + 64 + 20.25}{99} = 0.891$.

</details>
