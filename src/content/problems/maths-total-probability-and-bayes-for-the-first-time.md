---
topic: "maths-total-probability-and-bayes-for-the-first-time"
---

### 1. Umbrellas

It rains on 30% of the days. The forecast says "rain" on 80% of the rainy days and on 15% of the dry ones. Today, it says "rain". How likely is rain? And if it doesn't say anything about rain?

<details>
<summary>Solution</summary>

$P(\text{says rain}) = 0.24 + 0.105 = 0.345$: 69.6%. $\frac{0.06}{0.655} = 9.2\%$.

</details>

### 2. Three routes

A courier takes route A on 50% of the days, B on 35% and C on 15%. They're late in 10%, 20% and 40% of the cases. How often are they late? Today they are: which route is the most likely? And which if they're on time?

<details>
<summary>Solution</summary>

$0.05 + 0.07 + 0.06 = 0.18$. A 27.8%, B 38.9%, C 33.3%: B. On time: A with $\frac{0.45}{0.82} = 54.9\%$.

</details>

### 3. Moving balls

Bag 1: 4 red, 2 blue. Bag 2: 1 red, 3 blue. A ball is moved from 1 to 2, and then one's drawn from 2. What's the probability that it's red? If it's red, what color was the moved one probably?

<details>
<summary>Solution</summary>

$\frac 23 \cdot \frac 25 + \frac 13 \cdot \frac 15 = \frac 13$. Red with $\frac{4/15}{1/3} = 0.8$.

</details>

### 4. A multiple-choice test

Each question has 4 answers. A student knows the answer to 70% of the questions, and otherwise guesses. They got one right. What's the probability that they knew it? How many answers would a question need for this to be over 98%?

<details>
<summary>Solution</summary>

$0.7 + 0.3 \cdot 0.25 = 0.775$: 90.3%. $\frac{0.7}{0.7 + 0.3/n} > 0.98$: $n > 21$.

</details>

### 5. The false coin

Nine of ten coins are fair, and one has heads on both sides. You take one at random and toss it $n$ times: always heads. After how many tosses is the probability that it's the false one larger than 99%?

<details>
<summary>Solution</summary>

$\frac{0.1}{0.1 + 0.9 \cdot 2^{-n}} > 0.99$: $2^n > 891$: 10.

</details>
