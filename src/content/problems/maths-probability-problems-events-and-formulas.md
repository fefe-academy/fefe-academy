---
topic: "maths-probability-problems-events-and-formulas"
---

### 1. A factory

60% of the phones come from plant A, the rest from B. 3% of those from A and 5% of those from B are returned. What part is returned? A phone comes back: from which plant is it more likely? What part of the good phones comes from B?

<details>
<summary>Solution</summary>

0.038. A: $\frac{0.018}{0.038} = 47\%$: so B, 53%. $\frac{0.38}{0.962} = 39.5\%$.

</details>

### 2. An urn with a letter

An urn has 5 white and $n$ black balls. You take two without replacement, and both are white with a probability of $\frac5{18}$. Find $n$. What's the probability of two different colors?

<details>
<summary>Solution</summary>

$\frac{20}{(5 + n)(4 + n)} = \frac5{18}$: $(5 + n)(4 + n) = 72$: $n = 4$. $2\cdot\frac59\cdot\frac48 = \frac59$.

</details>

### 3. A game

Two people take turns rolling a die. Whoever rolls the first six wins. What's the first one's chance? And with three players, each one's?

<details>
<summary>Solution</summary>

$p = \frac16 + \frac{25}{36}p$: $\frac6{11} = 0.545$. Three: $\frac{36}{91}$, $\frac{30}{91}$, $\frac{25}{91}$.

</details>

### 4. Spam

40% of the mails are spam. The word "free" is in 30% of the spam and in 2% of the others; the word "meeting" is in 1% and 15%. A mail contains "free" but not "meeting". How likely is it spam, if the words are independent within each group?

<details>
<summary>Solution</summary>

$0.4\cdot0.3\cdot0.99 = 0.1188$; $0.6\cdot0.02\cdot0.85 = 0.0102$: 92.1%.

</details>

### 5. Who's lying?

Anna tells the truth in 80% of the cases, Bea in 60%, independently. A die is rolled, and both say: "It was a six." What's the probability that it really was? (Whoever lies about another number picks one of the five wrong ones at random.)

<details>
<summary>Solution</summary>

True: $\frac16\cdot0.8\cdot0.6 = 0.08$. False: $\frac56\cdot\frac{0.2}5\cdot\frac{0.4}5 = 0.00267$. $\frac{0.08}{0.08267} = 96.8\%$.

</details>
