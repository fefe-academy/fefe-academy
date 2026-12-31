---
topic: "maths-exponential-and-logarithmic-equations"
---

### 1. Same base

Solve: (a) $2^{x^2 - 3x} = \dfrac{1}{4}$, (b) $\sqrt{5^{x + 1}} = 125$.

<details>
<summary>Solution</summary>

(a) $x^2 - 3x = -2$, so $x = 1$ or $x = 2$. (b) $\frac{x + 1}{2} = 3$, so $x = 5$.

</details>

### 2. Change of variable

Solve $2^{2x + 1} - 9 \times 2^x + 4 = 0$.

<details>
<summary>Solution</summary>

$2t^2 - 9t + 4 = 0$ gives $t = \frac{9 \pm 7}{4}$, so $t = 4$ or $t = \frac{1}{2}$. Then $x = 2$ or $x = -1$.

</details>

### 3. Logarithms

Solve $\log(3x + 1) - \log(2x - 3) = 1 - \log 5$.

<details>
<summary>Solution</summary>

The right side is $\log \frac{10}{5} = \log 2$. So $3x + 1 = 2(2x - 3)$, and $x = 7$. Both contents, 22 and 11, are positive.

</details>

### 4. Two countries

Country A has 40 million people and grows by 0.5% a year. Country B has 25 million and grows by 2.1% a year. When will they have the same population?

<details>
<summary>Solution</summary>

$40 \times 1.005^t = 25 \times 1.021^t$, so $\left(\frac{1.021}{1.005}\right)^t = 1.6$.

$t = \frac{\ln 1.6}{\ln 1.01592} = 29.8$. In about 30 years, if the rates stay the same.

</details>

### 5. Two different bases

Solve $3^{x + 1} = 2^{2x - 1}$. Give the exact answer and an approximate value.

<details>
<summary>Solution</summary>

Take logarithms: $(x + 1)\ln 3 = (2x - 1)\ln 2$. Collect the terms with $x$:


$$
x(2\ln 2 - \ln 3) = \ln 3 + \ln 2 \quad \Rightarrow \quad x = \frac{\ln 6}{\ln \frac{4}{3}} = 6.23
$$


Check: $3^{7.23} = 2{,}810$ and $2^{11.46} = 2{,}810$, approximately.

</details>
