---
topic: "maths-counting-problems-which-formula-do-i-need"
---

### 1. Decide and calculate

**a)** 5 cards out of 52. **b)** A PIN with 4 digits. **c)** 6 books on a shelf. **d)** 4 of 12 songs for the radio, in order. **e)** 20 coin tosses, how many with exactly 8 heads?

<details>
<summary>Solution</summary>

a) 2,598,960. b) 10,000. c) 720. d) 11,880. e) 125,970.

</details>

### 2. The committee

From 6 teachers, 8 students and 4 parents, a committee of 5 is chosen. How many are there with **a)** 2 teachers, 2 students, 1 parent, **b)** no parents, **c)** at least one of each group?

<details>
<summary>Solution</summary>

a) $15 \cdot 28 \cdot 4 = 1680$. b) $\binom{14}{5} = 2002$. c) All 8,568; without teachers $\binom{12}{5} = 792$; without students $\binom{10}{5} = 252$; without parents 2,002; only students 56, only teachers 6, only parents 0. $8568 - 3046 + 62 = 5584$.

</details>

### 3. Solve for n

**a)** At a party, there were 78 handshakes. How many people were there? **b)** $\binom n3 = 2\binom n2$. **c)** With $n$ letters, there are 8 times as many words with 3 letters as with 2. (Repeating's allowed.)

<details>
<summary>Solution</summary>

a) $n(n - 1) = 156$: 13. b) $\frac{n - 2}{3} = 2$: 8. c) $n^3 = 8n^2$: 8.

</details>

### 4. In a row

5 math books, 3 history books and 2 atlases stand on a shelf. In how many ways, **a)** if each kind stands together, **b)** if only the math books stand together, **c)** if the atlases are at the two ends?

<details>
<summary>Solution</summary>

a) $3! \cdot 5! \cdot 3! \cdot 2! = 8640$. b) $6! \cdot 5! = 86400$. c) $2 \cdot 8! = 80640$.

</details>

### 5. Nobody gets their own

Four friends draw names for gifts, and nobody may draw themselves. How many ways are there? (Take all, minus those where somebody has their own, and watch out for counting twice.) What fraction's that?

<details>
<summary>Solution</summary>

$24 - 4 \cdot 6 + 6 \cdot 2 - 4 \cdot 1 + 1 = 9$. $\frac{9}{24} = 37.5\%$.

</details>
