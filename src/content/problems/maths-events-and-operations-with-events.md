---
topic: "maths-events-and-operations-with-events"
---

### 1. Cards

From a deck of 40 cards (four suits, numbers 1 to 7, jack, knight, king), one is drawn. $A$ = "hearts", $B$ = "a face card". How many outcomes do $A \cap B$, $A \cup B$, $\overline{B}$ and $A - B$ have?

<details>
<summary>Solution</summary>

$A$: 10, $B$: 12. $A \cap B$: 3. $A \cup B$: 19. $\overline{B}$: 28. $A - B$: 7.

</details>

### 2. In words

$A$ = "the bus is late", $B$ = "I've forgotten my umbrella". Say in words: $A \cap \overline{B}$, $\overline{A \cup B}$, $\overline{A \cap B}$. Write with symbols: "exactly one of the two happens".

<details>
<summary>Solution</summary>

The bus is late, but I've got my umbrella. The bus is on time, and I've got my umbrella. At least one of the two doesn't happen. $(A \cap \overline{B}) \cup (\overline{A} \cap B)$.

</details>

### 3. Two dice

Two dice are thrown, a red one and a blue one. How many outcomes are there? List $A$ = "the sum is 5" and $B$ = "the red one shows a 1 or a 2". Find $A \cap B$ and the number of outcomes in $A \cup B$.

<details>
<summary>Solution</summary>

36. $A = \{(1,4), (2,3), (3,2), (4,1)\}$. $B$ has 12. $A \cap B = \{(1,4), (2,3)\}$. $4 + 12 - 2 = 14$.

</details>

### 4. Three circles

Of 100 students, 45 learn English, 38 French and 30 German. 15 learn English and French, 12 English and German, 10 French and German, and 6 all three. How many learn exactly one language? How many none?

<details>
<summary>Solution</summary>

Middle 6. Only two: $9$, $6$, $4$. Only English: $45 - 9 - 6 - 6 = 24$. Only French: $38 - 9 - 4 - 6 = 19$. Only German: $30 - 6 - 4 - 6 = 14$. Exactly one: 57. Total: $57 + 19 + 6 = 82$. None: 18.

</details>

### 5. At least and at most

In a group of 50 people, 35 can swim and 28 can ride a bike. What's the smallest and the largest number of people who can do both? When does each happen? Write a rule for $N$ people with $a$ and $b$.

<details>
<summary>Solution</summary>

Largest: 28, if everybody who rides a bike can swim as well. Smallest: $35 + 28 - 50 = 13$, if everybody can do at least one. Rule: between $\max(0, \; a + b - N)$ and $\min(a, b)$.

</details>
