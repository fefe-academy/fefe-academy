---
topic: "maths-a-full-curve-sketch"
---

### 1. An exponential

Study and sketch $f(x) = xe^{-x}$.

<details>
<summary>Solution</summary>

Domain $\mathbb{R}$, crossing at (0, 0). At $+\infty$ it goes to 0, so $y = 0$ is an asymptote on the right. At $-\infty$ it goes to $-\infty$. $f' = e^{-x}(1 - x)$: maximum at $(1, e^{-1}) = (1, 0.37)$. $f'' = e^{-x}(x - 2)$: inflection at $(2, 2e^{-2}) = (2, 0.27)$, concave down before and up after.

</details>

### 2. A logarithm in a fraction

Study and sketch $f(x) = \dfrac{\ln x}{x}$. Use the graph to decide which is larger, $e^\pi$ or $\pi^e$.

<details>
<summary>Solution</summary>

Domain $(0, \infty)$. $x = 0$ is an asymptote with $-\infty$, and $y = 0$ on the right. It crosses at (1, 0). $f' = \dfrac{1 - \ln x}{x^2}$: maximum at $\left(e, \frac{1}{e}\right)$. Inflection at $x = e^{3/2}$.

The maximum is at $e$, so $\dfrac{\ln e}{e} > \dfrac{\ln\pi}{\pi}$. Then $\pi\ln e > e\ln\pi$, and $e^\pi > \pi^e$.

</details>

### 3. With a square

Study and sketch $f(x) = \dfrac{x^2 - 1}{x^2 + 1}$.

<details>
<summary>Solution</summary>

Domain $\mathbb{R}$, even, crossings at $(\pm 1, 0)$ and $(0, -1)$. $y = 1$ is an asymptote on both sides, from below. $f' = \dfrac{4x}{(x^2 + 1)^2}$: minimum at $(0, -1)$. $f'' = \dfrac{4(1 - 3x^2)}{(x^2 + 1)^3}$: inflection at $x = \pm\frac{1}{\sqrt{3}}$, with a height of $-\frac{1}{2}$. The range is $[-1, 1)$.

</details>

### 4. From the study to the function

A rational function has the domain $\mathbb{R}$ except 2, a slant asymptote $y = x + 1$, and passes through $(0, -1)$. Besides the asymptote it has only a constant divided by $x - 2$. Find it and its extremes.

<details>
<summary>Solution</summary>

$f(x) = x + 1 + \dfrac{k}{x - 2}$. $f(0) = 1 - \frac{k}{2} = -1$, so $k = 4$. $f'(x) = 1 - \dfrac{4}{(x - 2)^2} = 0$ at $x = 0$ and $x = 4$: maximum at $(0, -1)$ and minimum at $(4, 7)$.

</details>

### 5. A family

Study $f(x) = x^3 - 3ax$ for the different values of $a$. How many crossings, extremes and inflection points does it have? Where do the extremes lie as $a$ changes?

<details>
<summary>Solution</summary>

It is odd for all $a$, with an inflection point at the origin. $f' = 3(x^2 - a)$.

If $a \leq 0$ it always increases and crosses the axis once. If $a > 0$, there are three crossings, at 0 and $\pm\sqrt{3a}$, a maximum at $x = -\sqrt{a}$ and a minimum at $x = \sqrt{a}$.

At the extremes $a = x^2$, so $y = x^3 - 3x^3 = -2x^3$. All the extremes of the family lie on the curve $y = -2x^3$.

</details>
