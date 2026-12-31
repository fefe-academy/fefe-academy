---
topic: "maths-regression-and-prediction"
---

### 1. By hand

For the points (1, 9), (2, 7), (4, 6), (5, 3), (8, 0), find the means, the covariance, $r$ and the regression line of $y$ on $x$.

<details>
<summary>Solution</summary>

$\bar{x} = 4$, $\bar{y} = 5$. $\sum x^2 = 110$, $\sum y^2 = 175$, $\sum xy = 9 + 14 + 24 + 15 + 0 = 62$.

$\sigma_x^2 = 22 - 16 = 6$, $\sigma_y^2 = 35 - 25 = 10$, $\sigma_{xy} = 12.4 - 20 = -7.6$. $r = \frac{-7.6}{\sqrt{60}} = -0.981$.

$y - 5 = -1.267(x - 4)$, or $y = -1.27x + 10.07$.

</details>

### 2. Match them

Four scatter plots have the coefficients 0.95, 0.5, 0 and $-0.8$. Which one belongs to (a) the age of a car and its price, (b) the height of a person and the last digit of their phone number, (c) the length of a spring and the weight that hangs from it, (d) the hours of study and the result of a test?

<details>
<summary>Solution</summary>

(a) $-0.8$: older cars are cheaper, with many exceptions. (b) 0. (c) 0.95, a physical law with small errors. (d) 0.5: it helps, but other things count too.

</details>

### 3. From the line

In a set of data, $\bar{x} = 12$, $\bar{y} = 30$, $\sigma_x = 2$, $\sigma_y = 5$ and $r = 0.8$. Find the regression line of $y$ on $x$ and predict $y$ for $x = 15$. What fraction of the variation is explained?

<details>
<summary>Solution</summary>

$\sigma_{xy} = 0.8 \times 2 \times 5 = 8$. The slope is $\frac{8}{4} = 2$: $y = 2x + 6$. For 15, $y = 36$. $r^2 = 0.64$: 64%.

</details>

### 4. The two lines

The regression lines of a set of data are $y = 1.6x + 3$ for $y$ on $x$ and $x = 0.4y + 2$ for $x$ on $y$. Find the means and the correlation coefficient.

<details>
<summary>Solution</summary>

The lines cross at the means: $x = 0.4(1.6x + 3) + 2 = 0.64x + 3.2$, so $\bar{x} = 8.89$ and $\bar{y} = 17.2$.

The product of the slopes is $\dfrac{\sigma_{xy}^2}{\sigma_x^2\sigma_y^2} = r^2 = 1.6 \times 0.4 = 0.64$. The slopes are positive, so $r = 0.8$.

</details>

### 5. A curve in disguise

A culture of bacteria has 100, 210, 390, 820 and 1,600 cells (in thousands) at the hours 0, 1, 2, 3 and 4. A line fits badly. Take $z = \log y$ and find the regression line of $z$ on $t$. Predict the number at $t = 5$ and find the doubling time.

<details>
<summary>Solution</summary>

$z = 2.000, 2.322, 2.591, 2.914, 3.204$. $\bar{t} = 2$, $\bar{z} = 2.606$, $\sigma_t^2 = 2$. $\sum tz = 0 + 2.322 + 5.182 + 8.742 + 12.816 = 29.062$, so $\sigma_{tz} = 5.812 - 5.212 = 0.600$. The slope is 0.300: $z = 0.300t + 2.006$.

At $t = 5$, $z = 3.506$ and $y = 10^{3.506} = 3{,}210$ thousand. It doubles when $z$ grows by $\log 2 = 0.301$, which takes almost exactly 1 hour.

</details>
