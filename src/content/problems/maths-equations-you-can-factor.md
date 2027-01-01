---
topic: "maths-equations-you-can-factor"
---

### 1. Read them off

Solve: **a)** $(x + 7)(x - 1)(5x - 2) = 0$; **b)** $x^2(x - 8) = 0$; **c)** $(x^2 + 4)(x - 6) = 0$.

<details>
<summary>Solution</summary>

a) $-7, \; 1, \; \frac{2}{5}$. b) 0 (double) and 8. c) Only 6, because $x^2 + 4$ is never zero.

</details>

### 2. Take out, then look

Solve: **a)** $2x^3 - 18x = 0$; **b)** $x^3 - 8x^2 + 16x = 0$; **c)** $x^4 = x^2$.

<details>
<summary>Solution</summary>

a) $2x(x^2 - 9) = 0$: $0, 3, -3$. b) $x(x - 4)^2 = 0$: 0 and 4. c) $x^2(x^2 - 1) = 0$: $0, 1, -1$.

</details>

### 3. Groups and hunters

Solve: **a)** $x^3 - 5x^2 - 4x + 20 = 0$; **b)** $x^3 - 7x - 6 = 0$.

<details>
<summary>Solution</summary>

a) $x^2(x - 5) - 4(x - 5) = (x - 5)(x^2 - 4) = 0$: $5, 2, -2$.

b) Try $-1$: $1, -1, -6, 0$. Then $x^2 - x - 6 = 0$: 3 and $-2$. So $-1, 3, -2$.

</details>

### 4. A box with a volume

The edges of a box are three consecutive whole numbers, and its volume is 210 cm³. Find the edges with an equation, and show that there's only one solution.

<details>
<summary>Solution</summary>

With $x$ in the middle: $(x - 1)x(x + 1) = x^3 - x = 210$. Divisors of 210: try 6: $216 - 6 = 210$. It works. Divide $x^3 - x - 210$ by $x - 6$: $1, 6, 35, 0$. What's left is $x^2 + 6x + 35 = 0$ with $\Delta = 36 - 140 < 0$, so there's nothing more. The edges are 5, 6 and 7 cm.

</details>

### 5. Built backward

Find an equation of degree 3 with whole-number coefficients that has the solutions 1, $-2$ and $\frac{3}{2}$. Then change only one number in it so that 0 becomes a solution. Does the new equation still have the old ones?

<details>
<summary>Solution</summary>

$(x - 1)(x + 2)(2x - 3) = (x^2 + x - 2)(2x - 3) = 2x^3 - x^2 - 7x + 6 = 0$.

For 0 to be a solution, the constant has to be 0: $2x^3 - x^2 - 7x = 0$. Now $x(2x^2 - x - 7) = 0$, and the other two are $\frac{1 \pm \sqrt{57}}{4}$, about 2.14 and $-1.64$. All the old solutions have moved. Every coefficient has a say in every solution.

</details>
