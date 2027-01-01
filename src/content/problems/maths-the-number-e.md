---
topic: "maths-the-number-e"
---

### 1. Limits with e

**a)** $\left(1 + \frac 1n\right)^{3n}$, **b)** $\left(1 - \frac 2n\right)^{n}$, **c)** $\left(1 + \frac{1}{n}\right)^{n + 7}$, **d)** $\left(\frac{2n + 3}{2n}\right)^{4n}$, **e)** $\left(1 + \frac{1}{n^2}\right)^n$.

<details>
<summary>Solution</summary>

$e^3$; $e^{-2}$; $e$; $e^6$; $e^{1/n} \to 1$.

</details>

### 2. Money

At which yearly rate does continuous interest give the same as 6% paid once a year? How much is 2,500 after 8 years at 3% continuously? When does it reach 4,000?

<details>
<summary>Solution</summary>

$\ln 1.06 = 5.83\%$. $2500e^{0.24} = 3178.12$. $t = \frac{\ln 1.6}{0.03} = 15.7$ years.

</details>

### 3. Equations

**a)** $e^{x} = 20$, **b)** $\ln(2x - 1) = 3$, **c)** $e^{2x} - 5e^x + 6 = 0$, **d)** $\ln x + \ln(x - 3) = \ln 10$.

<details>
<summary>Solution</summary>

a) 2.996. b) $\frac{e^3 + 1}{2} = 10.54$. c) $e^x = 2$ or 3: $\ln 2$, $\ln 3$. d) $x^2 - 3x - 10 = 0$: 5.

</details>

### 4. How good is the series?

How many terms of $1 + 1 + \frac{1}{2!} + \dots$ do you need for an error of less than $10^{-6}$? (The rest after $\frac{1}{n!}$ is less than $\frac{1}{n \cdot n!}$.)

<details>
<summary>Solution</summary>

$n = 9$: $\frac{1}{9 \cdot 362880} = 3.1 \cdot 10^{-7}$. $n = 8$: $3.1 \cdot 10^{-6}$, too much. So up to $\frac{1}{9!}$: 10 terms.

</details>

### 5. Why e is irrational

Suppose $e = \frac pq$. Multiply $e = 1 + 1 + \frac{1}{2!} + \dots$ by $q!$. Show that the part after $\frac{1}{q!}$ would have to be a whole number, but lies between 0 and 1.

<details>
<summary>Solution</summary>

$q! \cdot e$ and all the terms up to $\frac{q!}{q!}$ are whole. The rest: $\frac{1}{q + 1} + \frac{1}{(q + 1)(q + 2)} + \dots < \frac{1}{q + 1} + \frac{1}{(q + 1)^2} + \dots = \frac 1q \le 1$, and it's more than 0. Contradiction.

</details>
