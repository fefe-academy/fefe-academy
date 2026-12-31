---
topic: "maths-limits-at-infinity"
---

### 1. Compare degrees

Calculate for $x \to \infty$: (a) $\dfrac{3x^2 - 5}{x^3 + 1}$, (b) $\dfrac{(2x - 1)^2}{3x^2 + x}$, (c) $\dfrac{\sqrt{x} + 3x}{\sqrt{4x^2 + 1}}$.

<details>
<summary>Solution</summary>

(a) 0. (b) $\frac{4}{3}$. (c) The top behaves like $3x$ and the bottom like $2x$: $\frac{3}{2}$.

</details>

### 2. Conjugate

Calculate $\lim\limits_{x \to \infty}\left(\sqrt{4x^2 + 3x - 1} - \sqrt{4x^2 - 5x}\right)$.

<details>
<summary>Solution</summary>

$\dfrac{8x - 1}{\sqrt{4x^2 + 3x - 1} + \sqrt{4x^2 - 5x}} \to \dfrac{8}{2 + 2} = 2$.

</details>

### 3. The number e

Calculate (a) $\lim\limits_{x \to \infty}\left(1 - \dfrac{2}{x}\right)^{3x}$, (b) $\lim\limits_{x \to \infty}\left(\dfrac{2x + 1}{2x - 3}\right)^{x + 5}$.

<details>
<summary>Solution</summary>

(a) $3x \times \left(-\frac{2}{x}\right) = -6$: $e^{-6}$. (b) $(x + 5) \times \dfrac{4}{2x - 3} \to 2$: $e^2$.

</details>

### 4. The population of a lake

The number of fish in a lake after $t$ years is $N(t) = \dfrac{12{,}000}{1 + 5e^{-0.4t}}$. How many are there at the start and in the long run? When does it reach 90% of the final number?

<details>
<summary>Solution</summary>

$N(0) = \frac{12{,}000}{6} = 2{,}000$. For $t \to \infty$ the exponential goes to 0 and $N \to 12{,}000$.

$1 + 5e^{-0.4t} = \frac{1}{0.9}$, so $e^{-0.4t} = 0.02222$ and $t = \frac{3.807}{0.4} = 9.5$ years.

</details>

### 5. A parameter in the exponent

Find $k$ so that $\lim\limits_{x \to \infty}\left(\dfrac{x + k}{x - k}\right)^x = 9$.

<details>
<summary>Solution</summary>

$x\left(\dfrac{x + k}{x - k} - 1\right) = \dfrac{2kx}{x - k} \to 2k$. So $e^{2k} = 9$, and $k = \frac{\ln 9}{2} = \ln 3 = 1.099$.

</details>
