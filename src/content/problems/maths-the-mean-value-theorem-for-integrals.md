---
topic: "maths-the-mean-value-theorem-for-integrals"
---

### 1. Average and place

Find the average of $f(x) = \sqrt x$ on $[0, 9]$ and the place where it's taken.

<details>
<summary>Solution</summary>

$\frac19\cdot18 = 2$; $c = 4$.

</details>

### 2. Coffee

Coffee cools as $T(t) = 20 + 60e^{-t/20}$ °C ($t$ in minutes). What's its average temperature in the first half hour? When does it have this temperature?

<details>
<summary>Solution</summary>

$20 + \frac{1200}{30}(1 - e^{-1.5}) = 51.1$ °C. $e^{-t/20} = 0.518$: 13.2 minutes.

</details>

### 3. Does it apply?

$f(x) = \frac1{x^2}$ on $[-1, 2]$, $g(x) = |x|$ on $[-1, 2]$. For which one does the theorem hold? Find $c$.

<details>
<summary>Solution</summary>

$f$ isn't continuous at 0: no. $g$: $\int = \frac12 + 2 = 2.5$, average $\frac56$: $c = \pm\frac56$, both in the interval.

</details>

### 4. Find the number

The average of $f(x) = 3x^2 - 2x$ on $[0, b]$ is 6. Find $b$, and then $c$.

<details>
<summary>Solution</summary>

$b^2 - b = 6$: $b = 3$. $3c^2 - 2c - 6 = 0$: $c = \frac{1 + \sqrt{19}}3 = 1.79$.

</details>

### 5. A proof

$f$ is continuous on $[0, 1]$ and $\displaystyle\int_0^1f(x)\,dx = \frac12$. Show that there's a $c$ with $f(c) = c$.

<details>
<summary>Solution</summary>

$g(x) = f(x) - x$ is continuous, and $\int_0^1g = \frac12 - \frac12 = 0$. So its average is 0, and there's a $c$ with $g(c) = 0\cdot1 = 0$.

</details>
