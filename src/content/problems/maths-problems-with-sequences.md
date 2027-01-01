---
topic: "maths-problems-with-sequences"
---

### 1. Two savings plans

Plan A: \$50 in the first month, and every month \$10 more. Plan B: \$50 in the first month, and every month 10% more. How much is in each after 12 months?

<details>
<summary>Solution</summary>

A: $a_{12} = 160$, $S = \frac{12 \cdot 210}{2} = 1{,}260$ dollars.

B: $S = \frac{50(1.1^{12} - 1)}{0.1} \approx 1{,}069.21$ dollars. After one year, A is ahead. After a few years, B will have overtaken it.

</details>

### 2. A seat in the stadium

The first row of a block has 18 seats, and each row behind it has 3 more. The last row has 75. How many rows are there, and how many seats?

<details>
<summary>Solution</summary>

$\frac{75 - 18}{3} + 1 = 20$ rows. $\frac{20 \cdot 93}{2} = 930$ seats.

</details>

### 3. The pump

A vacuum pump removes 20% of the air that's in the bottle with each stroke. What part is left after 10 strokes? After how many strokes is less than 1% left? Will it ever be empty?

<details>
<summary>Solution</summary>

$0.8^{10} \approx 0.107$, so about 10.7%. Keep trying: $0.8^{20} \approx 0.0115$, and $0.8^{21} \approx 0.0092$. So 21 strokes. And no, every stroke leaves 80% of what was there, so this pump will never make a perfect vacuum.

</details>

### 4. Three numbers

Three numbers form an arithmetic sequence. Their sum is 36, and if you add 1 to the first, 4 to the second and 43 to the third, you get a geometric sequence. Find the numbers.

<details>
<summary>Solution</summary>

The middle one is $36 \div 3 = 12$. So they're $12 - d, \; 12, \; 12 + d$. After adding: $13 - d, \; 16, \; 55 + d$. In a geometric sequence, the square of the middle one is the product of the others:

$$
(13 - d)(55 + d) = 256 \quad\Rightarrow\quad 715 - 42d - d^2 = 256 \quad\Rightarrow\quad d^2 + 42d - 459 = 0
$$


$$
d = \frac{-42 \pm \sqrt{1764 + 1836}}{2} = \frac{-42 \pm 60}{2}
$$

So $d = 9$ or $d = -51$. The numbers are **3, 12, 21** (then 4, 16, 64), or 63, 12, $-39$ (then 64, 16, 4).

</details>

### 5. The snowflake's edge

Take an equilateral triangle with sides of 9 cm. Divide each side into three parts, and build a small equilateral triangle outward on the middle part. Do the same with every new side, again and again. How does the perimeter change? How does the area change? What happens in the end?

<details>
<summary>Solution</summary>

*Perimeter.* Each side is replaced by 4 pieces that are a third as long. So the perimeter is multiplied by $\frac{4}{3}$ each time: 27, 36, 48, 64… It grows without any limit.

*Area.* Call the first triangle's area 1. In the first step, 3 triangles of $\frac{1}{9}$ are added, which is $\frac{1}{3}$. After that there are 4 times as many new triangles each time, each of them 9 times smaller, so the ratio is $\frac{4}{9}$:

$$
1 + \frac{\frac{1}{3}}{1 - \frac{4}{9}} = 1 + \frac{1}{3} \cdot \frac{9}{5} = 1.6
$$

So you get a shape with an endless border around an area that's only 1.6 times as big as the triangle.

</details>
