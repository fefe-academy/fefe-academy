---
topic: "maths-geometric-sequences-and-their-sums"
---

### 1. Terms and sums

In the sequence 3, 6, 12, ..., find the 10th term and the sum of the first 10 terms.

<details>
<summary>Solution</summary>

$a_{10} = 3 \times 2^9 = 1{,}536$. $S_{10} = 3 \times \frac{2^{10} - 1}{2 - 1} = 3{,}069$.

</details>

### 2. Find the sequence

In a geometric sequence with positive terms, $a_3 = 18$ and $a_5 = 40.5$. Find the ratio, the first term and the sum of the first five.

<details>
<summary>Solution</summary>

$r^2 = \frac{40.5}{18} = 2.25$, so $r = 1.5$. Then $a_1 = \frac{18}{2.25} = 8$. The terms are 8, 12, 18, 27 and 40.5, with a sum of 105.5.

</details>

### 3. Dark glass

A sheet of dark glass lets through 70% of the light. How many sheets must you stack so that less than 5% gets through?

<details>
<summary>Solution</summary>

You need $0.7^n < 0.05$. $0.7^8 = 0.0576$ and $0.7^9 = 0.0404$, so 9 sheets.

</details>

### 4. Squares inside squares

A square has a side of 8 cm. You join the midpoints of its sides to make a smaller square, do the same inside that one, and continue forever. What is the sum of all the areas? And of all the perimeters?

<details>
<summary>Solution</summary>

Each new square has half the area of the one before, so $r = \frac{1}{2}$ and the sum of the areas is $\frac{64}{1 - \frac{1}{2}} = 128$ cm².

The sides, and with them the perimeters, are multiplied by $\frac{1}{\sqrt{2}}$. The first perimeter is 32 cm:


$$
\frac{32}{1 - \frac{1}{\sqrt{2}}} = 32(2 + \sqrt{2}) = 109.3 \text{ cm}
$$

</details>

### 5. Three numbers

Three numbers in a geometric sequence have a sum of 26 and a product of 216. Find them.

<details>
<summary>Solution</summary>

Call them $\frac{a}{r}$, $a$ and $ar$. Their product is $a^3 = 216$, so $a = 6$. The sum gives $\frac{6}{r} + 6 + 6r = 26$. Multiply by $r$ and simplify: $6r^2 - 20r + 6 = 0$, or $3r^2 - 10r + 3 = 0$.

The solutions are $r = 3$ and $r = \frac{1}{3}$. Both give the same numbers, in opposite orders: 2, 6 and 18.

</details>
