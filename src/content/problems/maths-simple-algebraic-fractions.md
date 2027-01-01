---
topic: "maths-simple-algebraic-fractions"
---

### 1. Simplify

**a)** $\dfrac{5x^3}{15x^2}$; **b)** $\dfrac{x^2 - 16}{2x + 8}$; **c)** $\dfrac{x^2 + 6x + 9}{x^2 - 9}$.

<details>
<summary>Solution</summary>

a) $\frac{x}{3}$. b) $\frac{(x + 4)(x - 4)}{2(x + 4)} = \frac{x - 4}{2}$. c) $\frac{(x + 3)^2}{(x + 3)(x - 3)} = \frac{x + 3}{x - 3}$.

</details>

### 2. Forbidden numbers

For which values of $x$ is $\dfrac{x - 2}{x^3 - 4x}$ not defined? Simplify it. Is the simplified fraction defined for the same numbers?

<details>
<summary>Solution</summary>

$x^3 - 4x = x(x + 2)(x - 2)$, so 0, 2 and $-2$ are forbidden. Simplified: $\dfrac{1}{x(x + 2)}$. That one would be fine at $x = 2$, where it's $\frac{1}{8}$. But the original isn't defined there, so you have to write $x \neq 2$ beside it.

</details>

### 3. Plus and minus

Work out $\dfrac{4}{x + 3} - \dfrac{1}{x - 2}$ and $\dfrac{x}{x + 1} + \dfrac{1}{x}$.

<details>
<summary>Solution</summary>

$\dfrac{4(x - 2) - (x + 3)}{(x + 3)(x - 2)} = \dfrac{3x - 11}{(x + 3)(x - 2)}$.

$\dfrac{x^2 + x + 1}{x(x + 1)}$.

</details>

### 4. A long one

Simplify $\left(\dfrac{1}{x - 1} - \dfrac{1}{x + 1}\right) \cdot \dfrac{x^2 - 1}{4}$.

<details>
<summary>Solution</summary>

The bracket: $\dfrac{x + 1 - (x - 1)}{(x - 1)(x + 1)} = \dfrac{2}{x^2 - 1}$. Times $\dfrac{x^2 - 1}{4}$, that's $\dfrac{1}{2}$. It's always a half, whatever $x$ is, except for 1 and $-1$.

</details>

### 5. A telescope

Show that $\dfrac{1}{n(n + 1)} = \dfrac{1}{n} - \dfrac{1}{n + 1}$. Use it to work out

$$
\frac{1}{1 \cdot 2} + \frac{1}{2 \cdot 3} + \frac{1}{3 \cdot 4} + \dots + \frac{1}{99 \cdot 100}
$$

<details>
<summary>Solution</summary>

$\dfrac{1}{n} - \dfrac{1}{n + 1} = \dfrac{n + 1 - n}{n(n + 1)} = \dfrac{1}{n(n+1)}$.

So the sum is $\left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \dots + \left(\frac{1}{99} - \frac{1}{100}\right)$. Everything in the middle cancels, like the tubes of a telescope sliding into each other. What's left is $1 - \frac{1}{100} = 0.99$.

</details>
