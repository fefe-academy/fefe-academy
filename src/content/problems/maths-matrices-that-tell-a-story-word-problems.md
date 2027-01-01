---
topic: "maths-matrices-that-tell-a-story-word-problems"
---

### 1. Three menus

A school kitchen cooks three menus. Per portion: 80, 60, 100 g of pasta and 50, 90, 40 g of vegetables. On Monday: 120, 80, 50 portions, on Tuesday: 100, 100, 60. Set up the matrices and find how many kilograms of each are needed each day.

<details>
<summary>Solution</summary>

$\begin{pmatrix} 120 & 80 & 50 \\ 100 & 100 & 60 \end{pmatrix}\begin{pmatrix} 80 & 50 \\ 60 & 90 \\ 100 & 40 \end{pmatrix} = \begin{pmatrix} 19400 & 15200 \\ 20000 & 16400 \end{pmatrix}$ g. Monday: 19.4 kg of pasta and 15.2 kg of vegetables; Tuesday: 20 kg and 16.4 kg.

</details>

### 2. Two phone companies

Each year, 20% of company A's customers go to B, and 30% of B's go to A. Now each has 50%. Find the shares after one and two years, and the final balance.

<details>
<summary>Solution</summary>

$T = \begin{pmatrix} 0.8 & 0.3 \\ 0.2 & 0.7 \end{pmatrix}$: $(0.55, 0.45)$, then $(0.575, 0.425)$. Balance: $0.2a = 0.3b$: $a = 0.6$, $b = 0.4$.

</details>

### 3. Messages

In a group of four, A can write to B and C, B to C, C to A and D, and D to B. Write the matrix. In how many ways can a message get from A to D in exactly two steps, and in exactly three?

<details>
<summary>Solution</summary>

$M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$. $(M^2)_{14} = 1$ (A-C-D), $(M^3)_{14} = 1$ (A-B-C-D).

</details>

### 4. Back in time

A rental company has two stations. Each month, 70% of the bikes from station 1 come back to it and 30% end up at station 2; of those from station 2, 60% return and 40% end up at station 1. Today there are 150 and 120. How many were there a month ago? And two months ago?

<details>
<summary>Solution</summary>

$T = \begin{pmatrix} 0.7 & 0.4 \\ 0.3 & 0.6 \end{pmatrix}$, $|T| = 0.3$, $T^{-1} = \frac1{0.3}\begin{pmatrix} 0.6 & -0.4 \\ -0.3 & 0.7 \end{pmatrix}$: $(140, 130)$. Two months ago: $(106.7, 163.3)$, which isn't a whole number, so the percentages can only have been approximate.

</details>

### 5. A population that stays alive

For the fish with $L = \begin{pmatrix} 0 & f \\ 0.5 & 0.4 \end{pmatrix}$, which $f$ makes the population stay exactly constant? What's the ratio of young to adults then? What happens with $f = 3$ in the long run?

<details>
<summary>Solution</summary>

$LX = X$: $y = fa$ and $0.5y + 0.4a = a$: $0.5f = 0.6$, $f = 1.2$, ratio $1.2 : 1$. With $f = 3$: $\lambda^2 - 0.4\lambda - 1.5 = 0$, $\lambda = 1.44$: it grows by about 44% a year.

</details>
