---
topic: "maths-conditional-probability-with-tables-and-trees"
---

### 1. Two dice

You roll two dice and the sum is 8. What is the probability that one of them shows a 3? Are "sum 8" and "the first shows a 3" independent?

<details>
<summary>Solution</summary>

There are five ways to make 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2). Two contain a 3, so it is $\frac{2}{5}$.

$P(\text{sum 8}) = \frac{5}{36}$ and $P(\text{first 3}) = \frac{1}{6}$. Their product is $\frac{5}{216}$, but $P(\text{both}) = \frac{1}{36} = \frac{6}{216}$. They aren't independent.

</details>

### 2. Complete the table

Of 150 students, 90 play a sport, 60 play an instrument and 25 do neither. What is the probability that (a) a student does both, (b) a student who plays an instrument also plays a sport?

<details>
<summary>Solution</summary>

At least one: 125. Both: $90 + 60 - 125 = 25$. (a) $\frac{25}{150} = \frac{1}{6}$. (b) $\frac{25}{60} = \frac{5}{12}$.

</details>

### 3. Rain and delays

It rains on 20% of the days. When it rains the train is late with a probability of 0.35, and when it doesn't, with a probability of 0.10. (a) What is the probability that it is late? (b) The train is late. What is the probability that it is raining?

<details>
<summary>Solution</summary>

(a) $0.20 \times 0.35 + 0.80 \times 0.10 = 0.07 + 0.08 = 0.15$. (b) $\frac{0.07}{0.15} = 0.467$.

</details>

### 4. The second test

In the example of the disease, the person with a positive result takes a second, independent test of the same kind, and it is positive too. What is the probability of being sick now?

<details>
<summary>Solution</summary>

Start from the first result: $P(S) = 0.141$. After a second positive,


$$
\frac{0.141 \times 0.98}{0.141 \times 0.98 + 0.859 \times 0.03} = \frac{0.1382}{0.1382 + 0.0258} = 0.84
$$


Two positive tests take it from 0.5% to 84%.

</details>

### 5. With letters

Two events satisfy $P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cup B) = 0.7$. Find $P(A \cap B)$, $P(A|B)$, and the probability that neither happens. Are they independent? What is $P(B|\text{not } A)$?

<details>
<summary>Solution</summary>

$P(A \cap B) = 0.5 + 0.4 - 0.7 = 0.2$. $P(A|B) = \frac{0.2}{0.4} = 0.5$. Neither: $1 - 0.7 = 0.3$.

They are independent, because $P(A|B) = P(A)$. If $A$ doesn't happen, $B$ still happens with $\frac{0.4 - 0.2}{0.5} = 0.4$, the same as $P(B)$.

</details>
