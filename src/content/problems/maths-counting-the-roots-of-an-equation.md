---
topic: "maths-counting-the-roots-of-an-equation"
---

### 1. How many?

How many solutions does $x^4 - 4x + 1 = 0$ have? Between which whole numbers?

<details>
<summary>Solution</summary>

$f' = 4(x^3 - 1)$: minimum $f(1) = -2$, both ends $+\infty$: two. $f(0) = 1$, $f(2) = 9$: in $(0, 1)$ and $(1, 2)$.

</details>

### 2. A parameter

For which $k$ does $x^3 - 6x^2 + 9x = k$ have exactly three solutions?

<details>
<summary>Solution</summary>

$g' = 3(x - 1)(x - 3)$: maximum $g(1) = 4$, minimum $g(3) = 0$: $0 < k < 4$.

</details>

### 3. A product

Discuss the number of solutions of $x^2e^{-x} = k$.

<details>
<summary>Solution</summary>

$g' = x(2 - x)e^{-x}$: minimum 0 at 0, maximum $4e^{-2} = 0.541$ at 2; left end $+\infty$, right end 0. $k < 0$: 0. $k = 0$: 1. $0 < k < 0.541$: 3. $k = 0.541$: 2. $k > 0.541$: 1.

</details>

### 4. Prove it

Show that $x^7 + x^3 + x = c$ has exactly one solution for every real $c$. Then show that $\sin x = x$ has only the solution 0.

<details>
<summary>Solution</summary>

$f' = 7x^6 + 3x^2 + 1 > 0$ and the limits are $\mp\infty$: one. $g = x - \sin x$: $g' = 1 - \cos x \ge 0$, and it's zero only at isolated points: strictly increasing, $g(0) = 0$.

</details>

### 5. Newton's turn

Show that $x\ln x = 2$ has exactly one solution and find it to three decimals with Newton's method from $x_0 = 2$.

<details>
<summary>Solution</summary>

For $x \le 1$, $x\ln x \le 0$. For $x > 1$: derivative $\ln x + 1 > 0$, limit $+\infty$: one. $x_1 = 2 - \frac{1.3863 - 2}{1.6931} = 2.3625$, $x_2 = 2.3458$, $x_3 = 2.3457$: 2.346.

</details>
