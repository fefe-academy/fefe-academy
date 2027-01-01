---
topic: "maths-logarithmic-functions-and-scales"
---

### 1. Domain, root, asymptote

Find all three for **a)** $y = \log_3(x + 9)$, **b)** $y = \log(2x - 1) - 1$, **c)** $y = 2 - \log_2 x$.

<details>
<summary>Solution</summary>

a) $x > -9$; $x = -8$; $x = -9$. b) $x > \frac 12$; $2x - 1 = 10$, $x = 5.5$; $x = \frac 12$. c) $x > 0$; $x = 4$; $x = 0$.

</details>

### 2. A rock concert

At 2 m from a loudspeaker, it's 110 dB. **a)** What's the intensity there? **b)** It decreases with the square of the distance. How loud is it at 20 m? **c)** At which distance is it 80 dB?

<details>
<summary>Solution</summary>

a) $10^{-12} \cdot 10^{11} = 0.1$ W/m². b) A hundredth: 90 dB. c) A thousandth: $2\sqrt{1000} = 63$ m.

</details>

### 3. Energy

For the energy $E$ of an earthquake in joules: $\log E = 4.8 + 1.5M$. **a)** How much energy has one with $M = 6$? **b)** A bomb has $6.3 \cdot 10^{13}$ J. Which magnitude is that? **c)** What does $+0.2$ mean for the energy?

<details>
<summary>Solution</summary>

a) $10^{13.8} = 6.3 \cdot 10^{13}$ J. b) 6. c) $10^{0.3} = 2$: twice as much.

</details>

### 4. A straight line

Measured: $t = 0, 2, 4, 6$ and $N = 50, 112, 252, 566$. Show with logarithms that it's exponential. Find the formula and $N(10)$.

<details>
<summary>Solution</summary>

Logarithms: 1.699, 2.049, 2.401, 2.753: steps of 0.351. Slope 0.1756 per unit: $b = 10^{0.1756} = 1.498$. $N = 50 \cdot 1.5^t$; $N(10) \approx 2880$.

</details>

### 5. How slowly?

Show that $\log_2 x$ goes up by 1 when $x$ doubles. By how much does $x$ have to grow so that it goes up by 1, starting at $x = 1000$? And when is $\log_2 x < \sqrt x$ for large numbers? Test 4, 16, 64, 1024.

<details>
<summary>Solution</summary>

$\log_2(2x) = 1 + \log_2 x$. By 1,000. 4: $2 = 2$; 16: $4 = 4$; 64: $6 < 8$; 1024: $10 < 32$. From 16 on, the root wins forever.

</details>
