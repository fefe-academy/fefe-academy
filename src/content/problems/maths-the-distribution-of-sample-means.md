---
topic: "maths-the-distribution-of-sample-means"
---

### 1. Averages

Apples weigh $N(160, 20)$ g. Find the probability that (a) one apple weighs over 170 g, (b) the average of 16 apples is over 170 g.

<details>
<summary>Solution</summary>

(a) $z = 0.5$: 30.9%. (b) $\sigma_{\bar X} = 5$: $z = 2$: 2.3%.

</details>

### 2. A truck

A truck may carry 5 tons. It's loaded with 60 crates with a mean of 80 kg and a standard deviation of 12 kg. How likely is it to be overloaded? How many crates are possible with a risk of at most 0.1% ($z = 3.09$)?

<details>
<summary>Solution</summary>

$N(4800, 92.95)$: $z = 2.15$: 1.6%. 59: $4720 + 3.09\cdot92.2 = 5005$; 58: $4640 + 282 = 4922$: 58.

</details>

### 3. Surveys

30% of the people know a brand. In a sample of 200, what's the probability that the share is over 35%? How large must the sample be so that this has a probability of under 1%?

<details>
<summary>Solution</summary>

$\sigma = 0.0324$: $z = 1.54$: 6.2%. $\frac{0.05}{\sqrt{0.21/n}} > 2.33$: $n > 456$: 457.

</details>

### 4. From the average to the single ones

The average of 36 measurements lies between 48.04 and 51.96 in 95% of the cases, symmetrically. Find $\mu$ and $\sigma$ of the single measurements.

<details>
<summary>Solution</summary>

$\mu = 50$; $1.96\cdot\frac\sigma6 = 1.96$: $\sigma = 6$.

</details>

### 5. A casino's sleep

On red, you win a dollar with $\frac{18}{37}$ and lose one otherwise. What's the chance of being ahead after 1 game, 100 games and 10,000 games?

<details>
<summary>Solution</summary>

$\mu = -\frac1{37} = -0.027$, $\sigma \approx 1$. One: 48.6%. 100: $N(-2.7, 10)$: $P(S \ge 1) = P(Z > 0.37) = 35.6\%$ (the sum's even: $S \ge 2$, with the correction at 1). 10,000: $N(-270, 100)$: $z = 2.7$: 0.35%.

</details>
