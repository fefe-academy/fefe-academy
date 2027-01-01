---
topic: "maths-the-regression-line-reading-it-and-using-it"
---

### 1. Find the line

The cars: $\bar x = 5$, $\bar y = 10$, $\sigma_x^2 = 5.2$, $\sigma_{xy} = -8.4$ (years, thousands). Find the line. What does a six-year-old car cost? What does the slope mean? When's the value zero, and do you believe it?

<details>
<summary>Solution</summary>

$y = -1.615x + 18.08$. 8,385. It loses 1,615 a year. After 11.2 years. Not really: old cars lose value more slowly.

</details>

### 2. From two lines

The line of $y$ on $x$ is $y = 2x + 1$, and the one of $x$ on $y$ is $x = 0.4y + 0.6$. Find $\bar x$, $\bar y$ and $r$.

<details>
<summary>Solution</summary>

They meet at the centroid: $x = 0.8x + 0.4 + 0.6$, $x = 5$, $y = 11$. $r^2 = 0.8$, $r = 0.894$.

</details>

### 3. The footprint

Ten people: foot $\bar x = 26$ cm, $\sigma_x = 2$; height $\bar y = 171$ cm, $\sigma_y = 9$; $r = 0.85$. Find the line. How tall is somebody with 29 cm feet? How tall would a giant with a 45 cm foot be, and can you trust that?

<details>
<summary>Solution</summary>

$b = r\frac{\sigma_y}{\sigma_x} = 3.825$. $y = 171 + 3.825(x - 26)$. 182.5 cm. 244 cm: no, it's far outside the data.

</details>

### 4. All by yourself

$(1, 8)$, $(2, 7)$, $(3, 5)$, $(4, 5)$, $(5, 2)$, $(6, 3)$. Find $r$ and the line. Which point has the largest residual?

<details>
<summary>Solution</summary>

$\bar x = 3.5$, $\bar y = 5$, $\sigma_x^2 = 2.917$, $\sigma_y^2 = \frac{176}{6} - 25 = 4.333$, $\sigma_{xy} = \frac{85}{6} - 17.5 = -3.333$. $r = -0.938$. $y = -1.143x + 9$. $(5, 2)$: $2 - 3.29 = -1.29$.

</details>

### 5. Why squares?

Take only points with the same $x$, with the values $y = 2, 3, 10$. Which number $c$ makes the sum of the squares $(2-c)^2 + (3-c)^2 + (10-c)^2$ the smallest? Which one makes the sum of the distances the smallest? What does that tell you?

<details>
<summary>Solution</summary>

$3c^2 - 30c + 113$: $c = 5$, the mean. The distances: $c = 3$, the median. So squares lead to the mean, and outliers pull hard on a regression line, too.

</details>
