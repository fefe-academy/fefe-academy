---
topic: "maths-linear-programming-by-hand"
---

### 1. Corners

Find the maximum and the minimum of $F = 3x - 2y$ on the region $x + y \leq 8$, $x \leq 6$, $y \geq 1$, $x \geq 0$.

<details>
<summary>Solution</summary>

Corners: (0, 1), (6, 1), (6, 2), (0, 8). $F$: $-2$, 16, 14, $-16$. The maximum is 16 at (6, 1), and the minimum $-16$ at (0, 8).

</details>

### 2. Two juices

A company makes two juices. A bottle of T has 0.6 L of orange and 0.4 L of mango, and a bottle of S has 0.8 L of orange and 0.2 L of mango. There are 4,800 L of orange and 2,000 L of mango. The profits are 1.20 and 1.00 dollars per bottle. How many of each should be made?

<details>
<summary>Solution</summary>

$0.6x + 0.8y \leq 4{,}800$, $0.4x + 0.2y \leq 2{,}000$. Corners: (0, 0), (5,000, 0), (0, 6,000) and the crossing: from the second, $y = 10{,}000 - 2x$, so $0.6x + 8{,}000 - 1.6x = 4{,}800$, $x = 3{,}200$, $y = 3{,}600$.

$F$: 0, 6,000, 6,000 and 7,440. They should make 3,200 of T and 3,600 of S.

</details>

### 3. The trucks

A company must move at least 900 boxes with trucks of type A, for 60 boxes and 200 dollars per trip, and type B, for 40 boxes and 150 dollars. It has 10 trucks of A and 12 of B, one trip each. Find the cheapest plan.

<details>
<summary>Solution</summary>

$60x + 40y \geq 900$, $x \leq 10$, $y \leq 12$. Corners: (10, 7.5), (10, 12), (7, 12). Costs: 3,125, 3,800 and 3,200. The best corner isn't whole.

Integer candidates: (10, 8) costs 3,200. (9, 9): $540 + 360 = 900$ boxes, and it costs 3,150. (8, 11): $480 + 440 = 920$, costs 3,250. (7, 12) costs 3,200. The cheapest is 9 trucks of A and 9 of B, for 3,150 dollars. Rounding to (10, 8) would have been more expensive.

</details>

### 4. Infinitely many

For the region $x + 2y \leq 10$, $x + y \leq 6$, $x, y \geq 0$, for which values of $a$ does $F = ax + 2y$ have its maximum along a whole side?

<details>
<summary>Solution</summary>

Corners: (0, 0), (6, 0), (2, 4), (0, 5). $F$ is parallel to $x + 2y = 10$ if $a = 1$: values 10 at (2, 4) and (0, 5), and 6 at (6, 0). It is parallel to $x + y = 6$ if $a = 2$: 12 at (6, 0) and (2, 4), and 10 at (0, 5). Also, for $a = 0$ the maximum is 10 at (0, 5) only.

The answer is $a = 1$ or $a = 2$.

</details>

### 5. The investor

An investor has up to 100,000 dollars for two funds. Fund P yields 4% and is safe. Fund Q yields 7%, and its share can't exceed that of P. At least 20,000 must go to P and at most 45,000 to Q. How should the money be divided, and what is the yield? What would one more dollar of the limit on Q be worth?

<details>
<summary>Solution</summary>

In thousands: $x + y \leq 100$, $y \leq x$, $x \geq 20$, $0 \leq y \leq 45$. $F = 0.04x + 0.07y$. Corners: (20, 0), (100, 0), (55, 45), (45, 45), (20, 20). $F$: 0.8, 4, 5.35, 4.95, 2.2.

The best is 55,000 in P and 45,000 in Q, with a yield of 5,350 dollars. If the limit on Q rose by one dollar, that dollar would move from P to Q and add $0.07 - 0.04 = 0.03$ dollars.

</details>
