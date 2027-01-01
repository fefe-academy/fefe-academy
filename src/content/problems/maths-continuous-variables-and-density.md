---
topic: "maths-continuous-variables-and-density"
---

### 1. Find k

Find $k$ so that it's a density, and then $P(X \le 1)$: **a)** $f(x) = k(3 - x)$ on $[0, 3]$, **b)** $f(x) = kx^2$ on $[0, 2]$, **c)** $f(x) = ke^{-2x}$ for $x \ge 0$.

<details>
<summary>Solution</summary>

a) $\frac 29$; $1 - \frac 49 = \frac 59$. b) $\frac 38$; $\frac 18$. c) 2; $1 - e^{-2} = 0.865$.

</details>

### 2. Waiting for the train

The train comes at a random moment between 8:00 and 8:20. You arrive at 8:05. What's the probability that it's gone? If it isn't, how long will you wait on average? With how much probability more than 10 minutes?

<details>
<summary>Solution</summary>

$\frac 14$. Uniform from 0 to 15: 7.5 minutes. $\frac 13$.

</details>

### 3. A roof

$f$ rises from $(0, 0)$ straight to $(2, h)$ and falls to $(6, 0)$. Find $h$, $P(X \le 2)$, $P(X > 4)$ and the median.

<details>
<summary>Solution</summary>

$3h = 1$: $\frac 13$. $\frac 13$. $\frac 12 \cdot 2 \cdot \frac 16 = \frac 16$. Right of $m$: $\frac{(6 - m)^2}{24} = \frac 12$: $m = 6 - \sqrt{12} = 2.54$.

</details>

### 4. A mean and a deviation

For $f(x) = \frac 34x(2 - x)$ on $[0, 2]$, find $\mu$, $\sigma$ and the probability of being less than $\sigma$ away from $\mu$.

<details>
<summary>Solution</summary>

$\mu = 1$ (symmetry). $\frac 34\left(\frac{2 \cdot 16}{4} - \frac{32}{5}\right) = 1.2$: $\sigma^2 = 0.2$, $\sigma = 0.447$. $P = 2 \cdot \frac 34\left(\sigma - \frac{\sigma^3}{3}\right) = 0.626$.

</details>

### 5. A dart

A dart hits a round board with the radius 20 cm at a random point. $X$ is its distance from the center. Find $F(x)$, $f(x)$, the mean and the probability of hitting the bull's-eye with a radius of 2 cm.

<details>
<summary>Solution</summary>

$F(x) = \frac{x^2}{400}$, $f(x) = \frac{x}{200}$, $\mu = \int_0^{20}\frac{x^2}{200}\,dx = 13.3$ cm. $\frac{4}{400} = 1\%$.

</details>
