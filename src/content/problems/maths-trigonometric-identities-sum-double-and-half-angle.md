---
topic: "maths-trigonometric-identities-sum-double-and-half-angle"
---

### 1. Exact values

Find the exact value of (a) $\cos 75°$, (b) $\tan 15°$.

<details>
<summary>Solution</summary>

(a) $\cos 45°\cos 30° - \sin 45°\sin 30° = \frac{\sqrt{6} - \sqrt{2}}{4}$.

(b) $\dfrac{1 - \frac{\sqrt{3}}{3}}{1 + \frac{\sqrt{3}}{3}} = \dfrac{3 - \sqrt{3}}{3 + \sqrt{3}} = \dfrac{(3 - \sqrt{3})^2}{6} = 2 - \sqrt{3}$.

</details>

### 2. From two ratios

$\alpha$ is in the second quadrant with $\sin\alpha = \frac{3}{5}$, and $\beta$ is acute with $\cos\beta = \frac{5}{13}$. Find $\sin(\alpha + \beta)$, $\cos(\alpha - \beta)$ and $\sin 2\alpha$.

<details>
<summary>Solution</summary>

$\cos\alpha = -\frac{4}{5}$ and $\sin\beta = \frac{12}{13}$.

$\sin(\alpha + \beta) = \frac{3}{5} \times \frac{5}{13} - \frac{4}{5} \times \frac{12}{13} = \frac{15 - 48}{65} = -\frac{33}{65}$.

$\cos(\alpha - \beta) = -\frac{4}{5} \times \frac{5}{13} + \frac{3}{5} \times \frac{12}{13} = \frac{-20 + 36}{65} = \frac{16}{65}$.

$\sin 2\alpha = 2 \times \frac{3}{5} \times \left(-\frac{4}{5}\right) = -\frac{24}{25}$.

</details>

### 3. Prove it

Prove that $\dfrac{1 - \cos 2\alpha}{\sin 2\alpha} = \tan\alpha$ and that $(\sin\alpha + \cos\alpha)^2 = 1 + \sin 2\alpha$.

<details>
<summary>Solution</summary>

First: $\dfrac{1 - (1 - 2\sin^2\alpha)}{2\sin\alpha\cos\alpha} = \dfrac{2\sin^2\alpha}{2\sin\alpha\cos\alpha} = \tan\alpha$.

Second: expand to $\sin^2\alpha + 2\sin\alpha\cos\alpha + \cos^2\alpha$. The squares add up to 1 and the middle term is $\sin 2\alpha$.

</details>

### 4. The angle between two lines

Use the tangent of a difference to find the angle between the lines $y = 4x - 1$ and $y = \frac{3}{5}x + 2$.

<details>
<summary>Solution</summary>

$\tan\theta = \dfrac{4 - \frac{3}{5}}{1 + 4 \times \frac{3}{5}} = \dfrac{17/5}{17/5} = 1$. The angle is 45°.

</details>

### 5. The triple angle

Show that $\cos 3\alpha = 4\cos^3\alpha - 3\cos\alpha$. Then use $\alpha = 20°$ to prove that $\cos 20°$ is a root of $8x^3 - 6x - 1$.

<details>
<summary>Solution</summary>

$$
\cos(2\alpha + \alpha) = (2\cos^2\alpha - 1)\cos\alpha - 2\sin^2\alpha\cos\alpha = 2\cos^3\alpha - \cos\alpha - 2(1 - \cos^2\alpha)\cos\alpha = 4\cos^3\alpha - 3\cos\alpha
$$


With $\alpha = 20°$ the left side is $\cos 60° = \frac{1}{2}$. So $4x^3 - 3x = \frac{1}{2}$ for $x = \cos 20°$, and multiplying by 2 gives $8x^3 - 6x - 1 = 0$. This equation has no rational root, and that is the reason why nobody can divide an angle of 60° into three equal parts with only a ruler and a compass.

</details>
