---
topic: "maths-trees-for-two-draws-with-and-without-replacement"
---

### 1. Two cards

Two cards are drawn from a deck of 52. Find the probability of two aces **a)** with and **b)** without replacement. **c)** And the probability that both have the same suit, without replacement?

<details>
<summary>Solution</summary>

a) $\frac{1}{169} \approx 0.59\%$. b) $\frac{4}{52} \cdot \frac{3}{51} = \frac{1}{221} \approx 0.45\%$. c) Whatever the first one is, 12 of the other 51 fit: $\frac{12}{51} = \frac{4}{17} \approx 23.5\%$.

</details>

### 2. Free throws

A player hits 80% of her first free throws. If she's hit the first, she hits the second with 85%, and if she's missed, with 70%. Find P(both), P(none) and P(exactly one).

<details>
<summary>Solution</summary>

$0.8 \cdot 0.85 = 0.68$. $0.2 \cdot 0.3 = 0.06$. $0.8 \cdot 0.15 + 0.2 \cdot 0.7 = 0.26$. Together 1.

</details>

### 3. How many times?

How many times do you have to throw a die, so that the chance of at least one 6 is more than 90%?

<details>
<summary>Solution</summary>

$1 - \left(\frac{5}{6}\right)^n > 0.9$, so $\left(\frac{5}{6}\right)^n < 0.1$. $n = 12$: 0.112. $n = 13$: 0.0935. So 13 times.

</details>

### 4. The unknown bag

In a bag, there are 6 red marbles and some blue ones. If you draw two without replacement, the chance that both are red is $\frac{1}{3}$. How many blue ones are there?

<details>
<summary>Solution</summary>

$\frac{6}{n} \cdot \frac{5}{n - 1} = \frac{1}{3}$: $n(n - 1) = 90$, $n^2 - n - 90 = 0$, $n = 10$. Four blue ones.

</details>

### 5. The best distribution

You've got 10 white and 10 black marbles, and two bags. You may put all of them into the bags as you like. Then somebody picks a bag at random, and a marble from it at random. If it's white, you win. How do you distribute them? What's the largest chance?

<details>
<summary>Solution</summary>

Put **one white** marble into the first bag, and all the others into the second. $\frac{1}{2} \cdot 1 + \frac{1}{2} \cdot \frac{9}{19} = \frac{14}{19} \approx 73.7\%$. If you'd shared them evenly, you'd have only 50%. In the first bag, white's certain, and the second is still nearly half.

</details>
