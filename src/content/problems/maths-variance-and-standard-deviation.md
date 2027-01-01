---
topic: "maths-variance-and-standard-deviation"
---

### 1. By hand

Find the mean, the variance and the standard deviation of 2, 4, 4, 5, 7, 8 in both ways.

<details>
<summary>Solution</summary>

Mean 5. Deviations $-3, -1, -1, 0, 2, 3$; squares 9, 1, 1, 0, 4, 9, together 24: $\sigma^2 = 4$, $\sigma = 2$. Shortcut: $\frac{4 + 16 + 16 + 25 + 49 + 64}{6} - 25 = 29 - 25 = 4$.

</details>

### 2. From the table

Number of mistakes in 20 dictations: 0 (2), 1 (5), 2 (6), 3 (4), 4 (3). Find $\bar{x}$ and $\sigma$.

<details>
<summary>Solution</summary>

$\bar{x} = \frac{5 + 12 + 12 + 12}{20} = 2.05$. $\frac{5 + 24 + 36 + 48}{20} = 5.65$. $\sigma^2 = 5.65 - 4.2025 = 1.4475$, $\sigma \approx 1.20$.

</details>

### 3. With classes

Mass of 50 apples in grams: $[100, 120)$: 8, $[120, 140)$: 17, $[140, 160)$: 15, $[160, 180)$: 10. Estimate $\bar{x}$ and $\sigma$. What share of the apples is in the classes that lie completely within $\bar{x} \pm 2\sigma$?

<details>
<summary>Solution</summary>

$\bar{x} = \frac{880 + 2210 + 2250 + 1700}{50} = 140.8$ g. $\frac{96800 + 287300 + 337500 + 289000}{50} = 20{,}212$; $\sigma^2 = 20212 - 19824.64 = 387.36$; $\sigma \approx 19.7$ g. $\bar{x} \pm 2\sigma$: from 101.4 to 180.2. Completely inside: the last three classes, 42 apples, 84%. Most of the first class is in there as well.

</details>

### 4. Build a list

Find five whole numbers with the mean 10 and the standard deviation 2. Then change them so that the mean is 50 and $\sigma$ is 6.

<details>
<summary>Solution</summary>

The squared deviations must add up to $5 \cdot 4 = 20$, and the deviations to 0. $-3, -1, 0, 1, 3$: $9 + 1 + 0 + 1 + 9 = 20$. So 7, 9, 10, 11, 13. Multiply by 3 and add 20: 41, 47, 50, 53, 59.

</details>

### 5. Why the shortcut works

Show that $\frac{\sum (x_i - \bar{x})^2}{N} = \frac{\sum x_i^2}{N} - \bar{x}^2$. Then use it: for ten numbers, $\sum x_i = 60$ and $\sum x_i^2 = 410$. Find $\bar{x}$ and $\sigma$. Could $\sum x_i^2$ have been 350?

<details>
<summary>Solution</summary>

$(x_i - \bar{x})^2 = x_i^2 - 2\bar{x}x_i + \bar{x}^2$. Take the mean of each part: $\frac{\sum x_i^2}{N} - 2\bar{x} \cdot \bar{x} + \bar{x}^2 = \frac{\sum x_i^2}{N} - \bar{x}^2$.

$\bar{x} = 6$, $\sigma^2 = 41 - 36 = 5$, $\sigma \approx 2.24$. With 350: $35 - 36 = -1$. Impossible.

</details>
