---
topic: "maths-integrals-of-rational-functions"
---

### 1. Simple roots

Calculate $\displaystyle\int\frac{4x - 2}{x^3 - x}\,dx$.

<details>
<summary>Solution</summary>

$x(x - 1)(x + 1)$: $4x - 2 = A(x^2 - 1) + Bx(x + 1) + Cx(x - 1)$. $x = 0$: $A = 2$. $x = 1$: $B = 1$. $x = -1$: $C = -3$.

$2\ln|x| + \ln|x - 1| - 3\ln|x + 1| + C$.

</details>

### 2. A definite one

Calculate $\displaystyle\int_3^4\frac{x^2 + 1}{x^2 - 3x + 2}\,dx$.

<details>
<summary>Solution</summary>

Divide: $1 + \dfrac{3x - 1}{(x - 1)(x - 2)} = 1 - \dfrac{2}{x - 1} + \dfrac{5}{x - 2}$.

$\left[x - 2\ln(x - 1) + 5\ln(x - 2)\right]_3^4 = 1 - 2\ln\frac{3}{2} + 5\ln 2 = 3.65$.

</details>

### 3. No real roots

Calculate $\displaystyle\int\frac{2x + 3}{x^2 - 4x + 13}\,dx$.

<details>
<summary>Solution</summary>

$2x + 3 = (2x - 4) + 7$, and $x^2 - 4x + 13 = (x - 2)^2 + 9$. The result is $\ln(x^2 - 4x + 13) + \frac{7}{3}\tan^{-1}\frac{x - 2}{3} + C$.

</details>

### 4. With a substitution

Calculate $\displaystyle\int\frac{e^x}{e^{2x} - 3e^x + 2}\,dx$.

<details>
<summary>Solution</summary>

$u = e^x$: $\displaystyle\int\frac{du}{(u - 1)(u - 2)} = \int\left(\frac{1}{u - 2} - \frac{1}{u - 1}\right)du = \ln\left|\frac{e^x - 2}{e^x - 1}\right| + C$.

</details>

### 5. The logistic curve

A rumor spreads in a town of 1,000 people at the rate $\dfrac{dN}{dt} = 0.001N(1{,}000 - N)$ per day. At the beginning 10 people know it. Find $N(t)$ and the time it takes to reach half of the town.

<details>
<summary>Solution</summary>

$\displaystyle\int\frac{dN}{N(1{,}000 - N)} = \int 0.001\,dt$. The left side is $\frac{1}{1{,}000}\ln\frac{N}{1{,}000 - N}$, so $\ln\frac{N}{1{,}000 - N} = t + C$. With $N(0) = 10$, $C = \ln\frac{1}{99}$.

$\dfrac{N}{1{,}000 - N} = \dfrac{e^t}{99}$, and $N(t) = \dfrac{1{,}000}{1 + 99e^{-t}}$. For $N = 500$, $e^t = 99$ and $t = 4.6$ days.

</details>
