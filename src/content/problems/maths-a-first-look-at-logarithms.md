---
topic: "maths-a-first-look-at-logarithms"
---

### 1. By hand

Find without a calculator: (a) $\log_2 64$, (b) $\log_{10} 0.001$, (c) $\log_3 \sqrt{3}$, (d) $\log_{\frac{1}{2}} 8$.

<details>
<summary>Solution</summary>

(a) 6. (b) $-3$. (c) $\frac{1}{2}$. (d) $-3$, because $\left(\frac{1}{2}\right)^{-3} = 2^3 = 8$.

</details>

### 2. Find x

Solve: (a) $\log_x 49 = 2$, (b) $\log_5 x = -1$, (c) $10^x = 250$.

<details>
<summary>Solution</summary>

(a) $x^2 = 49$, and the base must be positive, so $x = 7$. (b) $x = 5^{-1} = 0.2$. (c) $x = \log 250 = 2.40$.

</details>

### 3. Bacteria

A colony of bacteria doubles every 20 minutes. It starts with 300. When will there be a million?

<details>
<summary>Solution</summary>

After $n$ doublings there are $300 \times 2^n$. You need $2^n = \frac{1{,}000{,}000}{300} = 3{,}333$, so $n = \frac{\log 3{,}333}{\log 2} = 11.70$. The time is $11.70 \times 20 = 234$ minutes, almost 4 hours.

</details>

### 4. How many digits?

How many digits does $2^{100}$ have? Use $\log 2 = 0.30103$.

<details>
<summary>Solution</summary>

$\log 2^{100} = 100 \times 0.30103 = 30.103$, because 100 equal factors add their logarithms 100 times. So $2^{100}$ is between $10^{30}$ and $10^{31}$. A number in that range has 31 digits.

</details>

### 5. Two violins

One violin produces a sound level of 70 dB at your seat. The level is $10 \log \frac{I}{I_0}$, where $I$ is the intensity. What level do two equal violins produce? How many violins do you need to reach 90 dB?

<details>
<summary>Solution</summary>

Two violins double the intensity. The logarithm of a product is a sum, so the level rises by $10 \log 2 = 3$ dB, to 73 dB.

To go from 70 to 90 dB you need 20 dB more. That means $\log(\text{factor}) = 2$, so the factor is 100. You need 100 violins.

</details>
