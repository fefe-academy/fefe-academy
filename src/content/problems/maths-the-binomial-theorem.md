---
topic: "maths-the-binomial-theorem"
---

### 1. Expand

**a)** $(x - 3)^4$, **b)** $(2a + b)^5$, **c)** $(\sqrt 2 + 1)^6$.

<details>
<summary>Solution</summary>

a) $x^4 - 12x^3 + 54x^2 - 108x + 81$. b) $32a^5 + 80a^4b + 80a^3b^2 + 40a^2b^3 + 10ab^4 + b^5$. c) $99 + 70\sqrt 2$.

</details>

### 2. Single terms

**a)** The term with $x^6$ in $(2x - 1)^{10}$. **b)** The middle term of $\left(x + \frac 1x\right)^8$. **c)** The term without $x$ in $\left(3x^2 - \frac{1}{2x}\right)^6$.

<details>
<summary>Solution</summary>

a) $\binom{10}{4} \cdot 64 = 13440$. b) 70. c) $12 - 3k = 0$, $k = 4$: $15 \cdot 9 \cdot \frac{1}{16} = \frac{135}{16}$.

</details>

### 3. Find n

In $(1 + x)^n$, the coefficients of $x^2$ and $x^3$ are in the ratio 1 : 4. Find $n$. And in $(1 + ax)^n$, the first terms are $1 + 12x + 64x^2$. Find $a$ and $n$.

<details>
<summary>Solution</summary>

$\frac{n - 2}{3} = 4$, $n = 14$. $na = 12$, $\frac{n(n - 1)}{2}a^2 = 64$: $144 - 12a = 128$, $a = \frac 43$, $n = 9$.

</details>

### 4. Sums

Find without calculating term by term: **a)** $\binom{10}{1} + \binom{10}{2} + \dots + \binom{10}{9}$, **b)** $\binom 90 + \binom 92 + \binom 94 + \binom 96 + \binom 98$, **c)** $\sum_{k = 0}^{5}\binom 5k(-3)^k$.

<details>
<summary>Solution</summary>

a) $1024 - 2 = 1022$. b) Half of $2^9$: 256. c) $(1 - 3)^5 = -32$.

</details>

### 5. A committee with a chair

Show in two ways that $\sum_{k = 1}^{n}k\binom nk = n \cdot 2^{n - 1}$: once by counting committees with a chair, and once with a derivative of $(1 + x)^n$.

<details>
<summary>Solution</summary>

Choose the committee first, then its chair: $k\binom nk$. Or the chair first ($n$), and then any subset of the others ($2^{n - 1}$). Derivative: $n(1 + x)^{n - 1} = \sum k\binom nk x^{k - 1}$, with $x = 1$.

</details>
