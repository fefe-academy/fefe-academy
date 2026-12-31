---
topic: "maths-concavity-and-inflection-points"
---

### 1. Find them

Study the concavity and the inflection points of $f(x) = \dfrac{x}{x^2 + 3}$.

<details>
<summary>Solution</summary>

$f'(x) = \dfrac{3 - x^2}{(x^2 + 3)^2}$ and $f''(x) = \dfrac{2x(x^2 - 9)}{(x^2 + 3)^3}$. The signs are $-$, $+$, $-$, $+$, with changes at $-3$, 0 and 3. The inflection points are $\left(-3, -\frac{1}{4}\right)$, (0, 0) and $\left(3, \frac{1}{4}\right)$. They lie on one line.

</details>

### 2. With a logarithm

Find the inflection point of $f(x) = \dfrac{\ln x}{x}$.

<details>
<summary>Solution</summary>

$f'(x) = \dfrac{1 - \ln x}{x^2}$, $f''(x) = \dfrac{2\ln x - 3}{x^3}$. It is zero at $x = e^{3/2} = 4.48$ and changes from $-$ to $+$. The height is $\dfrac{3}{2e^{3/2}} = 0.335$.

</details>

### 3. The tangent at the inflection point

Find the tangent to $f(x) = x^3 - 3x^2 + 4$ at its inflection point. Prove that it doesn't meet the curve anywhere else.

<details>
<summary>Solution</summary>

$f'' = 6x - 6 = 0$ at $x = 1$: the point is (1, 2), with slope $f'(1) = -3$. The tangent is $y = -3x + 5$.

$x^3 - 3x^2 + 4 = -3x + 5$ gives $x^3 - 3x^2 + 3x - 1 = (x - 1)^3 = 0$. The only solution is 1, a triple one.

</details>

### 4. The epidemic

The total number of cases in a town after $t$ days is $N(t) = \dfrac{6{,}000}{1 + 99e^{-0.2t}}$. When is the peak of new cases? How many new cases are there per day at that moment?

<details>
<summary>Solution</summary>

At the inflection point $N = 3{,}000$, so $99e^{-0.2t} = 1$ and $t = \frac{\ln 99}{0.2} = 23.0$ days.

$N' = \dfrac{6{,}000 \times 99 \times 0.2e^{-0.2t}}{(1 + 99e^{-0.2t})^2}$. With $99e^{-0.2t} = 1$: $\dfrac{6{,}000 \times 0.2}{4} = 300$ cases per day.

</details>

### 5. The number of inflection points

For which values of $a$ does $f(x) = x^4 + ax^3 + 6x^2 + 1$ have no inflection points?

<details>
<summary>Solution</summary>

$f''(x) = 12x^2 + 6ax + 12 = 6(2x^2 + ax + 2)$. There is no change of sign if the discriminant isn't positive: $a^2 - 16 \leq 0$, so $-4 \leq a \leq 4$. For $a = \pm 4$ there is a double root, and the sign doesn't change either.

</details>
