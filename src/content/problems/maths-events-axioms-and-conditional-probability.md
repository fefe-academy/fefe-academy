---
topic: "maths-events-axioms-and-conditional-probability"
---

### 1. From three numbers

$P(A) = 0.6$, $P(B) = 0.5$, $P(A \cap B) = 0.35$. Find $P(A \cup B)$, $P(\bar A \cap \bar B)$, $P(A \cap \bar B)$, $P(A \mid B)$, $P(B \mid A)$, $P(\bar A \mid \bar B)$. Are they independent?

<details>
<summary>Solution</summary>

0.75, 0.25, 0.25, 0.7, 0.583, 0.5. $0.3 \ne 0.35$: no.

</details>

### 2. Languages

In a class, 60% learn French, 45% German and 20% neither. Somebody's chosen. Find the probability that they learn **a)** both, **b)** only one, **c)** German, given that they learn French, **d)** French, given that they learn exactly one.

<details>
<summary>Solution</summary>

a) 0.25. b) 0.55. c) 0.417. d) $\frac{0.35}{0.55} = 0.636$.

</details>

### 3. Independent?

$P(A) = 0.4$, $P(A \cup B) = 0.7$. Find $P(B)$ if they're **a)** incompatible, **b)** independent, **c)** if $A \subset B$.

<details>
<summary>Solution</summary>

a) 0.3. b) $0.4 + 0.6p = 0.7$: 0.5. c) 0.7.

</details>

### 4. Until it works

Somebody has 5 similar keys and tries them one after another. What's the probability that the right one is **a)** the first, **b)** the third, **c)** among the first three? What if they're so tired that they don't put the wrong ones aside?

<details>
<summary>Solution</summary>

a) $\frac 15$. b) $\frac 45 \cdot \frac 34 \cdot \frac 13 = \frac 15$. c) $\frac 35$. Then: $\frac 15$, $\frac{16}{125}$, $1 - \left(\frac 45\right)^3 = 0.488$.

</details>

### 5. Three events

Two coins are tossed. $A$: the first is heads, $B$: the second is heads, $C$: both show the same. Show that every two of them are independent, but not all three together.

<details>
<summary>Solution</summary>

$P(A) = P(B) = P(C) = \frac 12$, each pair: $\frac 14$. All three: $\frac 14 \ne \frac 18$.

</details>
