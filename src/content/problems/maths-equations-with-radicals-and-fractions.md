---
topic: "maths-equations-with-radicals-and-fractions"
---

### 1. One root

Solve: (a) $\sqrt{3x + 1} = x - 1$, (b) $x - \sqrt{x} = 2$.

<details>
<summary>Solution</summary>

(a) $3x + 1 = x^2 - 2x + 1$, so $x^2 - 5x = 0$: $x = 0$ or $x = 5$. With 0, $1 = -1$ fails. With 5, $4 = 4$ works. The solution is 5.

(b) $\sqrt{x} = x - 2$, so $x = x^2 - 4x + 4$ and $x^2 - 5x + 4 = 0$: $x = 1$ or $x = 4$. Only 4 works.

</details>

### 2. Two roots

Solve $\sqrt{5x + 4} - \sqrt{x} = 4$.

<details>
<summary>Solution</summary>

$5x + 4 = 16 + 8\sqrt{x} + x$, so $4x - 12 = 8\sqrt{x}$ and $x - 3 = 2\sqrt{x}$. Square again: $x^2 - 6x + 9 = 4x$, so $x^2 - 10x + 9 = 0$, with $x = 1$ and $x = 9$.

Check: with 9, $7 - 3 = 4$ works. With 1, $3 - 1 = 2$ fails. The solution is 9.

</details>

### 3. With fractions

Solve $\dfrac{x}{x + 2} + \dfrac{4}{x - 2} = \dfrac{4x + 9}{x^2 - 4}$.

<details>
<summary>Solution</summary>

$x(x - 2) + 4(x + 2) = 4x + 9$, so $x^2 + 2x + 8 = 4x + 9$ and $x^2 - 2x - 1 = 0$. The solutions are $x = 1 \pm \sqrt{2}$, and neither makes a denominator zero.

</details>

### 4. Two pumps

Two pumps working together empty a pool in 6 hours. Alone, one of them needs 5 hours more than the other. How long does each need?

<details>
<summary>Solution</summary>

$\frac{1}{x} + \frac{1}{x + 5} = \frac{1}{6}$. Multiply by $6x(x + 5)$: $6(2x + 5) = x^2 + 5x$, so $x^2 - 7x - 30 = 0$, with $x = 10$ and $x = -3$.

The faster pump needs 10 hours and the slower one 15. Check: $\frac{1}{10} + \frac{1}{15} = \frac{1}{6}$.

</details>

### 5. The lifeguard

A lifeguard stands on the shore, at point $A$. A swimmer is 60 m out from the shore, in front of a point $B$ that is 100 m away from $A$ along the beach. The lifeguard runs along the beach at 5 m/s, enters the water at a distance $x$ from $B$ and swims straight at 2 m/s. The rescue takes 50 s. Where does the lifeguard enter the water?

<details>
<summary>Solution</summary>

$$
\frac{100 - x}{5} + \frac{\sqrt{x^2 + 3{,}600}}{2} = 50
$$


Multiply by 10: $200 - 2x + 5\sqrt{x^2 + 3{,}600} = 500$, so $5\sqrt{x^2 + 3{,}600} = 300 + 2x$. Square both sides:


$$
25x^2 + 90{,}000 = 90{,}000 + 1{,}200x + 4x^2 \quad \Rightarrow \quad 21x^2 = 1{,}200x
$$


So $x = 0$ or $x = 57.1$ m, and both pass the check. The lifeguard can run all the way to $B$ and swim 60 m, or enter 57.1 m before. Entering somewhere in between is even faster.

</details>
