---
topic: "maths-sequences-that-look-back-recursion-and-fibonacci"
---

### 1. Follow the steps

Write down the first five terms: **a)** $a_1 = 100, \; a_n = \frac{a_{n-1}}{2}$; **b)** $b_1 = 1, \; b_n = b_{n-1} + n$; **c)** $c_1 = 2, \; c_2 = 3, \; c_n = c_{n-1} \cdot c_{n-2}$.

<details>
<summary>Solution</summary>

a) $100, 50, 25, 12.5, 6.25$. b) $1, 3, 6, 10, 15$. c) $2, 3, 6, 18, 108$.

</details>

### 2. Both kinds

Give a recursive and an explicit rule for 50, 46, 42, 38… and for 5, 15, 45, 135…

<details>
<summary>Solution</summary>

First: $a_1 = 50, \; a_n = a_{n-1} - 4$, and $a_n = 54 - 4n$. Second: $a_1 = 5, \; a_n = 3a_{n-1}$, and $a_n = 5 \cdot 3^{n-1}$.

</details>

### 3. The pond

A pond has 800 fish. Every year 25% of them die or are caught, and 120 young ones are put in. Write the recursive rule, and work out the first three years. At what number would the population stop changing?

<details>
<summary>Solution</summary>

$a_n = 0.75a_{n-1} + 120$: 720, then 660, then 615.

It stops changing when $x = 0.75x + 120$, so $0.25x = 120$ and $x = 480$. It gets closer and closer to that from above.

</details>

### 4. A surprising sum

Add the first 2, 3, 4, 5 and 6 Fibonacci numbers. Compare each result with the sequence. What do you suspect, and can you explain it?

<details>
<summary>Solution</summary>

2, 4, 7, 12, 20. Each is one less than a Fibonacci number, two places farther on: $3 - 1, \; 5 - 1, \; 8 - 1, \; 13 - 1, \; 21 - 1$. So $F_1 + \dots + F_n = F_{n+2} - 1$.

Why: $F_1 = F_3 - F_2$, $F_2 = F_4 - F_3$, and so on up to $F_n = F_{n+2} - F_{n+1}$. Add them all up, and nearly everything cancels. Only $F_{n+2} - F_2 = F_{n+2} - 1$ is left.

</details>

### 5. The tower

In a famous puzzle, a stack of disks of different sizes has to be moved from one peg to another. There are three pegs, you may move one disk at a time, and a bigger disk may never lie on a smaller one. Let $H_n$ be the smallest number of moves for $n$ disks. Explain why $H_n = 2H_{n-1} + 1$, work out the first five, and guess an explicit formula.

<details>
<summary>Solution</summary>

To move the biggest disk, all the others have to be out of the way, stacked on the third peg: $H_{n-1}$ moves. Then the biggest moves once. Then the others go on top of it: $H_{n-1}$ moves again. Altogether $2H_{n-1} + 1$.

$H_1 = 1$, then 3, 7, 15, 31. That's $H_n = 2^n - 1$. It fits with the step: $2(2^{n-1} - 1) + 1 = 2^n - 1$. For 64 disks, at one move a second, it would take about 585 billion years.

</details>
