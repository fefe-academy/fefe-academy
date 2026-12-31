---
topic: "maths-permutations-and-arrangements"
---

### 1. Choose the formula

Find the number of (a) ways to appoint a president, a secretary and a treasurer from 12 people, (b) words of 5 letters with the letters A, B, C, (c) orders of the letters of MISSISSIPPI.

<details>
<summary>Solution</summary>

(a) $12 \times 11 \times 10 = 1{,}320$. (b) $3^5 = 243$. (c) $\frac{11!}{4! \times 4! \times 2!} = 34{,}650$.

</details>

### 2. Numbers

With the digits 1, 2, 3, 4, 5 and 6, without repeating, how many four-digit numbers can you make? How many are even? How many are greater than 5,000?

<details>
<summary>Solution</summary>

All: $6 \times 5 \times 4 \times 3 = 360$. Even: the last digit has 3 options, and the others $5 \times 4 \times 3$: 180. Greater than 5,000: the first digit is 5 or 6: $2 \times 5 \times 4 \times 3 = 120$.

</details>

### 3. The photo

Four girls and three boys line up for a photo. How many orders are there if (a) there are no conditions, (b) the boys stand together, (c) girls and boys alternate, (d) there is a girl at each end?

<details>
<summary>Solution</summary>

(a) $7! = 5{,}040$. (b) $5! \times 3! = 720$. (c) It must start with a girl: $4! \times 3! = 144$. (d) $4 \times 3$ for the ends and $5!$ for the rest: 1,440.

</details>

### 4. An equation

Find $n$ if the number of ordered choices of 3 objects out of $n$ is 20 times $n$.

<details>
<summary>Solution</summary>

$n(n - 1)(n - 2) = 20n$. Since $n$ isn't zero, $(n - 1)(n - 2) = 20$, so $n^2 - 3n - 18 = 0$ and $n = 6$. The other solution, $-3$, makes no sense.

</details>

### 5. In alphabetical order

All the orders of the letters A, B, C, D and E are listed alphabetically, from ABCDE to EDCBA. In which position is DBEAC?

<details>
<summary>Solution</summary>

Before it come all the words that start with A, B or C: $3 \times 4! = 72$. Next come those that start with DA: $3! = 6$. After DB, the third letters A and C come before E: $2 \times 2! = 4$. After DBE, the letters left are A and C in alphabetical order, so nothing else comes before it.

The number of words before it is $72 + 6 + 4 = 82$, and DBEAC is number 83.

</details>
