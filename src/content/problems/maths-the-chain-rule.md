---
topic: "maths-the-chain-rule"
---

### 1. Basic practice

Differentiate: (a) $(2x^3 - 5)^4$, (b) $\sqrt{x^2 + 6x}$, (c) $\sin(\ln x)$, (d) $e^{\cos x}$.

<details>
<summary>Solution</summary>

(a) $24x^2(2x^3 - 5)^3$. (b) $\dfrac{x + 3}{\sqrt{x^2 + 6x}}$. (c) $\dfrac{\cos(\ln x)}{x}$. (d) $-\sin x\,e^{\cos x}$.

</details>

### 2. Mixed rules

Differentiate and factor: (a) $x\sqrt{4 - x^2}$, (b) $\dfrac{e^{2x}}{x^2 + 1}$.

<details>
<summary>Solution</summary>

(a) $\sqrt{4 - x^2} - \dfrac{x^2}{\sqrt{4 - x^2}} = \dfrac{4 - 2x^2}{\sqrt{4 - x^2}}$.

(b) $\dfrac{2e^{2x}(x^2 + 1) - 2xe^{2x}}{(x^2 + 1)^2} = \dfrac{2e^{2x}(x^2 - x + 1)}{(x^2 + 1)^2}$.

</details>

### 3. Logarithms first

Differentiate $f(x) = \ln\dfrac{x^3 e^{2x}}{\sqrt{1 - x}}$.

<details>
<summary>Solution</summary>

$f(x) = 3\ln x + 2x - \frac{1}{2}\ln(1 - x)$. So $f'(x) = \dfrac{3}{x} + 2 + \dfrac{1}{2(1 - x)}$.

</details>

### 4. The sliding ladder

A ladder 5 m long leans against a wall. Its foot slides away at 0.6 m/s. How fast is the top falling when the foot is 3 m from the wall?

<details>
<summary>Solution</summary>

$y = \sqrt{25 - x^2}$, so $\dfrac{dy}{dt} = \dfrac{-x}{\sqrt{25 - x^2}} \times \dfrac{dx}{dt} = -\dfrac{3}{4} \times 0.6 = -0.45$ m/s. The top falls at 0.45 m/s.

</details>

### 5. The conical cup

Water flows into a cone 12 cm deep and with a radius of 4 cm at the top, at 6 cm³/s. How fast does the level rise when the water is 6 cm deep?

<details>
<summary>Solution</summary>

By similar triangles, $r = \frac{h}{3}$, so $V = \frac{1}{3}\pi\frac{h^2}{9}h = \frac{\pi h^3}{27}$. Then


$$
\frac{dV}{dt} = \frac{\pi h^2}{9} \times \frac{dh}{dt} \quad \Rightarrow \quad 6 = \frac{36\pi}{9} \times \frac{dh}{dt} \quad \Rightarrow \quad \frac{dh}{dt} = \frac{6}{4\pi} = 0.477 \text{ cm/s}
$$

</details>
