---
topic: "maths-events-and-the-axioms-of-probability"
---

### 1. Two circles

$P(A) = 0.45$, $P(B) = 0.3$, $P(\bar A \cap \bar B) = 0.4$. Find $P(A \cup B)$, $P(A \cap B)$, $P(A - B)$ and $P(A|B)$.

<details>
<summary>Solution</summary>

0.6; 0.15; 0.3; 0.5.

</details>

### 2. Independent?

$P(A) = 0.6$, $P(B) = x$, $P(A \cup B) = 0.8$. For which $x$ are $A$ and $B$ (a) incompatible, (b) independent?

<details>
<summary>Solution</summary>

(a) 0.2. (b) $0.6 + x - 0.6x = 0.8$: $x = 0.5$.

</details>

### 3. In words

In a class, 55% play an instrument, 40% are in a sports club, and 30% of those in a sports club play an instrument. How many do neither? What part of the musicians is in a sports club?

<details>
<summary>Solution</summary>

$P(\cap) = 0.12$; $\cup = 0.83$: 17%. $\frac{0.12}{0.55} = 21.8\%$.

</details>

### 4. A proof

Show that $P(A|B) + P(\bar A|B) = 1$. Is $P(A|B) + P(A|\bar B) = 1$ also true?

<details>
<summary>Solution</summary>

$\frac{P(A \cap B) + P(\bar A \cap B)}{P(B)} = \frac{P(B)}{P(B)} = 1$. The other one isn't: for a die with $A = \Omega$, it gives 2.

</details>

### 5. Bounds

$P(A) = 0.8$, $P(B) = 0.7$. Between which values can $P(A \cap B)$, $P(A \cup B)$ and $P(A|B)$ lie? When does each of them reach its limits?

<details>
<summary>Solution</summary>

$0.5 \le P(A \cap B) \le 0.7$ ($A \cup B = \Omega$; $B \subseteq A$). $0.8 \le P(A \cup B) \le 1$. $\frac57 \le P(A|B) \le 1$.

</details>
