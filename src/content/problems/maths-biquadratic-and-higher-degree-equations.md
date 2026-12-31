---
topic: "maths-biquadratic-and-higher-degree-equations"
---

### 1. Biquadratic

Solve: (a) $x^4 - 10x^2 + 9 = 0$, (b) $4x^4 - 17x^2 + 4 = 0$, (c) $x^4 - 5x^2 = 0$.

<details>
<summary>Solution</summary>

(a) $t = 1, 9$: $x = \pm 1, \pm 3$. (b) $t = \frac{17 \pm 15}{8}$, so $t = 4$ or $t = \frac{1}{4}$: $x = \pm 2, \pm \frac{1}{2}$. (c) $x^2(x^2 - 5) = 0$: $x = 0, \pm\sqrt{5}$.

</details>

### 2. Degree four

Solve $x^4 + x^3 - 7x^2 - x + 6 = 0$.

<details>
<summary>Solution</summary>

$x = 1$ and $x = -1$ are roots. Dividing by both leaves $x^2 + x - 6 = 0$, with $x = 2$ and $x = -3$. The solutions are $-3$, $-1$, 1 and 2.

</details>

### 3. Change of variable

Solve $\left(x + \dfrac{1}{x}\right)^2 - 7\left(x + \dfrac{1}{x}\right) + 10 = 0$.

<details>
<summary>Solution</summary>

$t^2 - 7t + 10 = 0$ gives $t = 2$ or $t = 5$.

$x + \frac{1}{x} = 2$ leads to $x^2 - 2x + 1 = 0$ and $x = 1$. $x + \frac{1}{x} = 5$ leads to $x^2 - 5x + 1 = 0$ and $x = \frac{5 \pm \sqrt{21}}{2}$.

</details>

### 4. The lid of a tank

A closed tank is a box with a square base. Its height is 3 m more than the side of the base, and its volume is 50 m³. Find its dimensions.

<details>
<summary>Solution</summary>

$x^2(x + 3) = 50$, so $x^3 + 3x^2 - 50 = 0$. The candidates that divide 50 are 1, 2, 5, 10... For $x = 3$ the value is 4 and for $x = 2$ it is $-30$, so there is no integer root. The solution lies between 2 and 3. By trial, $x = 2.9$ gives $-0.4$ and $x = 2.91$ gives $0.05$.

The base measures about 2.91 m and the height 5.91 m. Not every cubic has a tidy solution, and a careful table of values is a legitimate method.

</details>

### 5. How many solutions?

For which values of $k$ does $x^4 - 6x^2 + k = 0$ have exactly four real solutions? Exactly three? None?

<details>
<summary>Solution</summary>

With $t = x^2$: $t^2 - 6t + k = 0$, and $t = 3 \pm \sqrt{9 - k}$.

Four solutions need two different positive values of $t$. That requires $9 - k > 0$ and a positive product, $k > 0$. So $0 < k < 9$.

Three solutions need $t = 0$ and a positive $t$, so $k = 0$. There are none when $k > 9$. For $k = 9$ and for $k < 0$ there are two.

</details>
