---
topic: "maths-probability-problems-with-everything"
---

### 1. Two languages

$P(A) = 0.7$, $P(B) = 0.5$, $P(A \cup B) = 0.85$. Find $P(A \cap B)$, $P(A|B)$, $P(\bar A|\bar B)$, and say if they're independent.

<details>
<summary>Solution</summary>

0.35; 0.7; $\frac{0.15}{0.5} = 0.3$. Yes: $0.7 \cdot 0.5 = 0.35$.

</details>

### 2. A key ring

You've got 5 keys, and one fits. You try them one after another without repeating. **a)** What's the chance that the third one fits? **b)** That you need at most 2? **c)** How many tries do you need on average? And if you always mix them again?

<details>
<summary>Solution</summary>

a) $\frac 45 \cdot \frac 34 \cdot \frac 13 = \frac 15$. b) $\frac 25$. c) 3. Mixed again: 5.

</details>

### 3. The match

Team A wins each game with a probability of 0.6. It's "best of five": whoever wins 3 games first. What's the chance that A wins the match? And that it takes all five games?

<details>
<summary>Solution</summary>

3:0: $0.216$; 3:1: $3 \cdot 0.6^3 \cdot 0.4 = 0.2592$; 3:2: $6 \cdot 0.6^3 \cdot 0.16 = 0.2074$: 68.3%. Five games: $\binom 42 \cdot 0.36 \cdot 0.16 = 34.6\%$.

</details>

### 4. Two children

A family has two children. **a)** The older one's a girl. What's the chance that both are? **b)** At least one of them's a girl. And now? **c)** You ring the bell, and a girl opens the door. (One of the two children opens by chance.)

<details>
<summary>Solution</summary>

a) $\frac 12$. b) $\frac 13$: GG, GB, BG. c) $\frac{\frac 14}{\frac 14 + \frac 12 \cdot \frac 12} = \frac 12$. How you found out makes all the difference.

</details>

### 5. The gambler's end

You have 2 dollars, and your friend has 1. You toss a coin, and the loser gives the winner 1 dollar, until somebody has nothing. What's the chance that you win everything? (Let $p$ be the chance with 2 dollars and $q$ the one with 1.)

<details>
<summary>Solution</summary>

$p = \frac 12 + \frac 12 q$, $q = \frac 12 p$: $p = \frac 12 + \frac 14 p$: $p = \frac 23$. Exactly your part of all the money.

</details>
