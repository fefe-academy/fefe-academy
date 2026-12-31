---
topic: "maths-5-d-001-compound-experiments-and-conditional-probability"
---

### 1. Two boxes

Box A has 3 white balls and 2 black. Box B, 1 white and 4 black. You toss a coin to choose a box, and take out two balls without replacement. What is the probability that both are black?

<details>
<summary>Solution</summary>

From A: $\frac{2}{5} \cdot \frac{1}{4} = \frac{1}{10}$. From B: $\frac{4}{5} \cdot \frac{3}{4} = \frac{3}{5}$. In all: $\frac{1}{2} \cdot \frac{1}{10} + \frac{1}{2} \cdot \frac{3}{5} = 0.35$.

</details>

### 2. From the parts to the whole

$P(A) = 0.6$, $P(B \mid A) = 0.5$ and $P(B \mid \bar{A}) = 0.25$. Find $P(B)$, $P(A \cap B)$, $P(A \cup B)$ and $P(A \mid \bar{B})$.

<details>
<summary>Solution</summary>

$P(A \cap B) = 0.3$. $P(B) = 0.3 + 0.4 \times 0.25 = 0.4$. $P(A \cup B) = 0.6 + 0.4 - 0.3 = 0.7$. $P(A \mid \bar{B}) = \frac{0.6 - 0.3}{0.6} = 0.5$.

</details>
