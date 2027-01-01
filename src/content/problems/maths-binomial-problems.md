---
topic: "maths-binomial-problems"
---

### 1. Translate

$X \sim B(6, 0.3)$. Find $P(X = 2)$, $P(X < 2)$, $P(X \ge 2)$ and $P(1 \le X \le 3)$.

<details>
<summary>Solution</summary>

0.324; $0.118 + 0.303 = 0.420$; 0.580; $0.303 + 0.324 + 0.185 = 0.812$.

</details>

### 2. Guessing

A test has 12 questions with 4 answers each, one of them right. What's the probability of getting at least 6 right by guessing? How many are expected?

<details>
<summary>Solution</summary>

$B(12, 0.25)$: $P(X \ge 6) = 0.0544$. 3.

</details>

### 3. How many?

A goalkeeper saves 25% of the penalties. How many penalties are needed so that he saves at least one with over 95%? At least two with over 90%?

<details>
<summary>Solution</summary>

$0.75^n < 0.05$: 11. $0.75^n + n\cdot0.25\cdot0.75^{n-1} < 0.1$: $n = 15$: 0.0802; $n = 14$: 0.1010: so 15.

</details>

### 4. From one term

For a binomial distribution with $n = 5$, $P(X = 2) = 2P(X = 1)$. Find $p$, $\mu$ and $P(X \ge 1)$.

<details>
<summary>Solution</summary>

$10p^2q^3 = 10pq^4$: $p = q = 0.5$; 2.5; $\frac{31}{32}$.

</details>

### 5. Best of seven

Team A wins each game with 0.55. The first to win 4 games takes the series. What's A's chance? How much does a longer series help compared with a single game?

<details>
<summary>Solution</summary>

Imagine that all 7 are played: $P(X \ge 4)$ for $B(7, 0.55)$ = 0.608. Compared with 0.55: five points more.

</details>
