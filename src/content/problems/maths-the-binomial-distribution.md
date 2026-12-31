---
topic: "maths-the-binomial-distribution"
---

### 1. Direct

In a city it rains on 1 day out of 4 in April. Suppose that the days are independent. In a week, find the probability of (a) exactly 2 rainy days, (b) no rain, (c) at most 1 rainy day.

<details>
<summary>Solution</summary>

$X \sim B(7, 0.25)$. (a) $21 \times 0.0625 \times 0.2373 = 0.311$. (b) $0.75^7 = 0.133$. (c) $0.1335 + 7 \times 0.25 \times 0.75^6 = 0.1335 + 0.3115 = 0.445$.

</details>

### 2. A test at random

A test has 12 questions with 4 options each. You answer at random. What is the probability of getting at least 10 right? How many do you expect?

<details>
<summary>Solution</summary>

$66 \times 0.25^{10} \times 0.75^2 + 12 \times 0.25^{11} \times 0.75 + 0.25^{12} = 3.76 \times 10^{-5}$. You expect 3.

</details>

### 3. Overbooking

A small plane has 18 seats. Each passenger shows up with a probability of 0.9, and the airline sells 20 tickets. What is the probability that somebody is left without a seat?

<details>
<summary>Solution</summary>

That happens with 19 or 20 passengers: $20 \times 0.9^{19} \times 0.1 + 0.9^{20} = 0.2702 + 0.1216 = 0.392$. It is almost 40%.

</details>

### 4. Find n and p

A binomial variable has a mean of 12 and a standard deviation of 3. Find $n$ and $p$, and $P(X = 12)$.

<details>
<summary>Solution</summary>

$np = 12$ and $np(1 - p) = 9$, so $1 - p = 0.75$, $p = 0.25$ and $n = 48$. $P(X = 12) = \binom{48}{12} \times 0.25^{12} \times 0.75^{36} = 0.132$.

</details>

### 5. Best of five

Team A beats team B in any single game with a probability of 0.6. They play until one of them has won three games. What is the probability that A wins the series?

<details>
<summary>Solution</summary>

A may win in 3, 4 or 5 games, and it must win the last one. Before it, A has won exactly two:


$$
0.6^3 + \binom{3}{2}0.6^2 \times 0.4 \times 0.6 + \binom{4}{2}0.6^2 \times 0.4^2 \times 0.6 = 0.216 + 0.2592 + 0.20736 = 0.683
$$


A longer series favors the better team: from 60% in one game to 68% in the series.

</details>
