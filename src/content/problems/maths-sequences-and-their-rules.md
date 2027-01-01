---
topic: "maths-sequences-and-their-rules"
---

### 1. First five

Write down the first five terms: **a)** $a_n = 10 - 3n$; **b)** $b_n = n(n + 1)$; **c)** $c_n = \left(-\frac{1}{2}\right)^n$.

<details>
<summary>Solution</summary>

a) $7, 4, 1, -2, -5$. b) $2, 6, 12, 20, 30$. c) $-\frac{1}{2}, \frac{1}{4}, -\frac{1}{8}, \frac{1}{16}, -\frac{1}{32}$.

</details>

### 2. Find the formula

Find $a_n$: **a)** 1, 7, 13, 19…; **b)** 5, 10, 20, 40…; **c)** 0, 3, 8, 15, 24…; **d)** $\frac{2}{3}, \frac{4}{9}, \frac{6}{27}, \frac{8}{81}, \dots$

<details>
<summary>Solution</summary>

a) $6n - 5$. b) $5 \cdot 2^{n-1}$. c) $n^2 - 1$. d) $\frac{2n}{3^n}$.

</details>

### 3. Tables in a row

At a square table, 4 people can sit. Push two together in a row, and there's room for 6. With three, for 8. Find the rule. How many tables do you need for 50 people?

<details>
<summary>Solution</summary>

Each table adds 2 places, one on each long side, and there are always 2 at the ends: $a_n = 2n + 2$. Then $2n + 2 = 50$ gives $n = 24$ tables.

</details>

### 4. When does it pass?

For which $n$ is $a_n = \frac{n}{n+1}$ greater than 0.99 for the first time? Does it ever reach 1?

<details>
<summary>Solution</summary>

$\frac{n}{n+1} > 0.99$ means $n > 0.99n + 0.99$, so $0.01n > 0.99$ and $n > 99$. The first one is $n = 100$: $\frac{100}{101} \approx 0.9901$. It never reaches 1, because the top is always one smaller than the bottom.

</details>

### 5. Three rules for one beginning

Show that both $a_n = 2^{n}$ and $b_n = n^2 - n + 2$ begin with 2, 4, 8. Where do they part? Find a third rule of the form $c_n = 2n + k(n-1)(n-2)$ that also gives 2, 4, 8.

<details>
<summary>Solution</summary>

$b_1 = 2$, $b_2 = 4$, $b_3 = 8$. But $b_4 = 14$, while $a_4 = 16$.

For $c$: the last part is zero for $n = 1$ and $n = 2$, so those give 2 and 4, whatever $k$ is. For $n = 3$: $6 + 2k = 8$, so $k = 1$. Then $c_n = 2n + (n-1)(n-2)$, and if you multiply it out, you'll get $n^2 - n + 2$. It's $b_n$ again in different clothes! If you allow a further factor $(n-3)$, though, you can make the fourth term anything you like.

</details>
