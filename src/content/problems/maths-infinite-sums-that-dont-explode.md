---
topic: "maths-infinite-sums-that-dont-explode"
---

### 1. Does it have a sum?

Find the infinite sum, if it exists: **a)** $20 + 10 + 5 + \dots$; **b)** $3 - 6 + 12 - \dots$; **c)** $10 + 9 + 8.1 + \dots$; **d)** $6 - 2 + \frac{2}{3} - \dots$

<details>
<summary>Solution</summary>

a) $\frac{20}{0.5} = 40$. b) $r = -2$: no sum. c) $r = 0.9$: $\frac{10}{0.1} = 100$. d) $r = -\frac{1}{3}$: $\frac{6}{4/3} = 4.5$.

</details>

### 2. From decimal to fraction

Write $0.\overline{36}$ and $0.2\overline{7}$ as fractions with the help of infinite sums.

<details>
<summary>Solution</summary>

$\frac{36/100}{99/100} = \frac{36}{99} = \frac{4}{11}$.

$0.2 + (0.07 + 0.007 + \dots) = \frac{2}{10} + \frac{7/100}{9/10} = \frac{2}{10} + \frac{7}{90} = \frac{25}{90} = \frac{5}{18}$.

</details>

### 3. Find the ratio

An infinite geometric sum is 15, and its first term is 9. What are the ratio and the third term?

<details>
<summary>Solution</summary>

$\frac{9}{1 - r} = 15$, so $1 - r = 0.6$ and $r = 0.4$. Third term: $9 \cdot 0.16 = 1.44$.

</details>

### 4. Squares inside squares

A square has a side of 10 cm. Join the midpoints of its sides, and you get a smaller, tilted square. Do the same with that one, and so on forever. What's the sum of all the areas? And of all the perimeters?

<details>
<summary>Solution</summary>

Each area is half of the one before: $\frac{100}{1 - \frac{1}{2}} = 200$ cm².

Each side is $\frac{1}{\sqrt{2}}$ of the one before, because the area is half. So the perimeters add up to

$$
\frac{40}{1 - \frac{1}{\sqrt{2}}} = \frac{40\sqrt{2}}{\sqrt{2} - 1} = 40\sqrt{2}(\sqrt{2} + 1) = 80 + 40\sqrt{2} \approx 136.6 \text{ cm}
$$

</details>

### 5. Achilles and the tortoise

Achilles runs at 10 m/s, and a tortoise crawls at 0.1 m/s with a lead of 100 m. When Achilles has run the 100 m, the tortoise is a little farther on. When he gets there, it's moved again, and so on. Add up all those times. Check your answer with an equation.

<details>
<summary>Solution</summary>

The first stretch takes 10 s. In that time, the tortoise moves 1 m, and that takes 0.1 s. Then 0.01 m, 0.001 s. So $10 + 0.1 + 0.001 + \dots = \frac{10}{1 - 0.01} = \frac{1000}{99} \approx 10.101$ s.

Equation: $10t = 100 + 0.1t$, so $9.9t = 100$ and $t \approx 10.101$ s. He catches it after about 101 m, whatever Zeno says.

</details>
