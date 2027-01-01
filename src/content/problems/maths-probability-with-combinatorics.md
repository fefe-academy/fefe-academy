---
topic: "maths-probability-with-combinatorics"
---

### 1. The box

A box has 6 red, 5 blue and 4 green balls. You take 3 at once. Find the probability of (a) three of different colors, (b) three of the same color, (c) at least one red one.

<details>
<summary>Solution</summary>

$\binom{15}3 = 455$. (a) $\frac{120}{455} = 0.264$. (b) $\frac{20 + 10 + 4}{455} = 0.0747$. (c) $1 - \frac{84}{455} = 0.815$.

</details>

### 2. Books

On a shelf, 4 math books, 3 novels and 2 comics are lined up at random. What's the probability that (a) the math books stand together, (b) each kind stands together?

<details>
<summary>Solution</summary>

(a) $\frac{6!\,4!}{9!} = \frac1{21}$. (b) $\frac{3!\,4!\,3!\,2!}{9!} = \frac1{210}$.

</details>

### 3. Poker

Find the probability of (a) four of a kind, (b) a flush (five of one suit, including straight flushes), (c) exactly one pair.

<details>
<summary>Solution</summary>

(a) $\frac{13\cdot48}{2{,}598{,}960} = 0.00024$. (b) $\frac{4\cdot1287}{\dots} = 0.00198$. (c) $\frac{13\cdot6\cdot\binom{12}3\cdot4^3}{\dots} = 0.423$.

</details>

### 4. An elevator

Seven people enter an elevator and get off at random at one of ten floors. What's the probability that they all get off at different floors? That at least two get off at the same one?

<details>
<summary>Solution</summary>

$\frac{10\cdot9\cdot8\cdot7\cdot6\cdot5\cdot4}{10^7} = 0.0605$; $0.9395$.

</details>

### 5. The mixed-up letters

Four letters are put into four addressed envelopes at random. What's the probability that (a) all are right, (b) exactly two, (c) none?

<details>
<summary>Solution</summary>

(a) $\frac1{24}$. (b) $\frac{\binom42}{24} = \frac14$. (c) $24 - 1 - 6 - 8 = 9$ (exactly one: $4\cdot2 = 8$; exactly three is impossible): $\frac9{24} = 0.375$.

</details>
