---
topic: "maths-combinatorics-for-probability"
---

### 1. A bag

There are 5 red, 4 blue and 3 green balls in a bag. You draw 3 at once. Find the probability of **a)** three different colors, **b)** all the same color, **c)** exactly two red ones, **d)** at least one green one.

<details>
<summary>Solution</summary>

Out of 220: a) $\frac{60}{220} = \frac{3}{11}$. b) $\frac{10 + 4 + 1}{220} = \frac{3}{44}$. c) $\frac{10 \cdot 7}{220} = \frac{7}{22}$. d) $1 - \frac{84}{220} = \frac{34}{55}$.

</details>

### 2. Cards

Five cards from 52. Find the probability of **a)** all hearts, **b)** exactly two aces, **c)** a flush in any suit, **d)** no card higher than 9 (2 to 9).

<details>
<summary>Solution</summary>

a) $\frac{1287}{2598960} = 0.0005$. b) $\frac{6 \cdot 17296}{2598960} = 0.040$. c) 0.00198. d) $\frac{\binom{32}{5}}{\binom{52}{5}} = \frac{201376}{2598960} = 0.0775$.

</details>

### 3. Words

The letters of BANANA are shuffled. How many words are there? What's the probability that it starts with B? That no two A's are next to each other?

<details>
<summary>Solution</summary>

$\frac{720}{6 \cdot 2} = 60$. $\frac 16$. Arrange B, N, N: 3 ways; put 3 A's into 4 gaps: 4: $\frac{12}{60} = 0.2$.

</details>

### 4. Secret Santa

Four friends draw names from a hat. What's the probability that nobody draws their own? (List or use inclusion and exclusion.)

<details>
<summary>Solution</summary>

$24\left(1 - 1 + \frac 12 - \frac 16 + \frac{1}{24}\right) = 9$: $\frac{9}{24} = 0.375$.

</details>

### 5. An elevator

Seven people get into an elevator on the ground floor of a building with 10 upper floors. Each gets off at random. What's the probability that **a)** all get off on different floors, **b)** exactly two get off on the 10th, **c)** the elevator stops at most at two floors?

<details>
<summary>Solution</summary>

a) $\frac{604800}{10^7} = 0.0605$. b) $21 \cdot \frac{9^5}{10^7} = 0.124$. c) $\frac{10 + 45(2^7 - 2)}{10^7} = 0.00057$.

</details>
