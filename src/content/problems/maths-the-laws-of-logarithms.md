---
topic: "maths-the-laws-of-logarithms"
---

### 1. With two known values

With $\log 2 = 0.3010$ and $\log 3 = 0.4771$, find $\log 45$ and $\log \sqrt{0.8}$.

<details>
<summary>Solution</summary>

$45 = 9 \times 5$: $2 \times 0.4771 + 0.6990 = 1.6532$.

$0.8 = \frac{8}{10}$: $\frac{1}{2}(3 \times 0.3010 - 1) = \frac{-0.0970}{2} = -0.0485$.

</details>

### 2. Expand

Expand $\ln \dfrac{e^2 x^5}{\sqrt[3]{x + 1}}$.

<details>
<summary>Solution</summary>

$2 + 5\ln x - \frac{1}{3}\ln(x + 1)$. The first term is 2 because $\ln e^2 = 2$. The sum $x + 1$ stays inside.

</details>

### 3. Condense

Write $\log A = 2 - 3\log x + \frac{1}{2}\log(x + 4)$ in a form without logarithms.

<details>
<summary>Solution</summary>

$\log A = \log 100 - \log x^3 + \log \sqrt{x + 4}$, so $A = \dfrac{100\sqrt{x + 4}}{x^3}$.

</details>

### 4. Exact values

Calculate without a calculator: (a) $\log_6 4 + \log_6 9$, (b) $\log_2 3 \times \log_3 8$, (c) $5^{2\log_5 3}$.

<details>
<summary>Solution</summary>

(a) $\log_6 36 = 2$. (b) Change base: $\frac{\ln 3}{\ln 2} \times \frac{\ln 8}{\ln 3} = \frac{\ln 8}{\ln 2} = \log_2 8 = 3$. (c) $5^{\log_5 9} = 9$.

</details>

### 5. With letters

If $\log_a b = 3$, find $\log_{ab} \dfrac{a}{\sqrt{b}}$.

<details>
<summary>Solution</summary>

Work in base $a$, where $\log_a a = 1$ and $\log_a b = 3$:


$$
\log_{ab} \frac{a}{\sqrt{b}} = \frac{\log_a a - \frac{1}{2}\log_a b}{\log_a a + \log_a b} = \frac{1 - 1.5}{1 + 3} = -\frac{1}{8}
$$


Check with $a = 2$, $b = 8$: the base is 16 and the number is $\frac{2}{\sqrt{8}} = 2^{-1/2}$, and $16^{-1/8} = 2^{-1/2}$.

</details>
