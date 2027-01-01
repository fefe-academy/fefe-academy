---
topic: "maths-the-counting-principle-and-trees"
---

### 1. Warm up

**a)** How many results are there with a die and two coins? **b)** How many words with 5 letters out of 26, real or not? **c)** With 5 different letters? **d)** How many ways are there to answer a quiz with 10 questions and 4 answers each?

<details>
<summary>Solution</summary>

a) 24. b) 11,881,376. c) 7,893,600. d) 1,048,576.

</details>

### 2. Numbers

From the digits 0, 1, 2, 3, 4, 5, how many four-digit numbers can you make: **a)** with repeating, **b)** without, **c)** without and odd, **d)** without and divisible by 5?

<details>
<summary>Solution</summary>

a) $5 \cdot 6^3 = 1080$. b) $5 \cdot 5 \cdot 4 \cdot 3 = 300$. c) Last 3, first 4, then $4 \cdot 3$: 144. d) Ends in 0: 60; ends in 5: $4 \cdot 4 \cdot 3 = 48$: 108.

</details>

### 3. Divisors

$360 = 2^3 \cdot 3^2 \cdot 5$. How many divisors does it have? How many of them are even? Explain with boxes.

<details>
<summary>Solution</summary>

For each prime, choose an exponent: $4 \cdot 3 \cdot 2 = 24$. Even: $3 \cdot 3 \cdot 2 = 18$.

</details>

### 4. Palindromes

A palindrome reads the same from both sides, like 47,274. How many five-digit ones are there? How many have exactly the digits of a single number, like 33,333? How many five-digit numbers contain the digit 5 at least once?

<details>
<summary>Solution</summary>

$9 \cdot 10 \cdot 10 = 900$. 9. $90000 - 8 \cdot 9^4 = 37512$.

</details>

### 5. No two together

How many rows of 8 coins (heads or tails) have no two heads next to each other? Find a rule like the one for the stairs.

<details>
<summary>Solution</summary>

It ends in T (anything before) or in TH… so $a_n = a_{n-1} + a_{n-2}$ with $a_1 = 2$, $a_2 = 3$: 2, 3, 5, 8, 13, 21, 34, 55. So 55 of 256.

</details>
