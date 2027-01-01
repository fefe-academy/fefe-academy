---
topic: "maths-logarithmic-and-implicit-differentiation"
---

### 1. Logarithms

**a)** $y = x^{\sin x}$, **b)** $y = (1 + x)^{1/x}$, **c)** $y = x^{\sqrt x}$, **d)** $y = \frac{(x + 1)^3(x - 2)^2}{x^5}$.

<details>
<summary>Solution</summary>

a) $x^{\sin x}\left(\cos x\ln x + \frac{\sin x}{x}\right)$. b) $y\left(\frac{1}{x(1 + x)} - \frac{\ln(1 + x)}{x^2}\right)$. c) $x^{\sqrt x} \cdot \frac{\ln x + 2}{2\sqrt x}$. d) $y\left(\frac{3}{x + 1} + \frac{2}{x - 2} - \frac 5x\right)$.

</details>

### 2. Implicit

Find $y'$: **a)** $x^2 + xy + y^2 = 7$ at $(1, 2)$, **b)** $y^2 = x^3 + 1$ at $(2, 3)$, **c)** $\sin y + x = y$ at $(0, 0)$. What goes wrong there?

<details>
<summary>Solution</summary>

a) $-\frac{2x + y}{x + 2y} = -\frac 45$. b) $\frac{3x^2}{2y} = 2$. c) $y'(\cos y - 1) = -1$: at $y = 0$, $0 = -1$: a vertical tangent.

</details>

### 3. A cone of water

A cone-shaped funnel is 12 cm deep and 8 cm wide at the top. Water runs out at 5 cm³/s. How fast does the level fall when the water's 6 cm deep?

<details>
<summary>Solution</summary>

$r = \frac h3$, $V = \frac{\pi h^3}{27}$, $V' = \frac{\pi h^2}{9}h'$: $h' = -\frac{45}{36\pi} = -0.40$ cm/s.

</details>

### 4. Right angles everywhere

Show that the circles $x^2 + y^2 = ax$ and $x^2 + y^2 = by$ cross at right angles at every common point.

<details>
<summary>Solution</summary>

$y_1' = \frac{a - 2x}{2y}$, $y_2' = \frac{2x}{b - 2y}$. Product: $\frac{2x(a - 2x)}{2y(b - 2y)} = \frac{2ax - 4x^2}{2by - 4y^2}$; with $ax = by = x^2 + y^2$: $\frac{2y^2 - 2x^2}{2x^2 - 2y^2} = -1$.

</details>

### 5. The plane overhead

A plane flies horizontally at a height of 6 km at 900 km/h, straight over you. How fast is its distance from you growing when it's 10 km away? At what rate is your angle of view to it falling?

<details>
<summary>Solution</summary>

$d^2 = x^2 + 36$: $x = 8$: $d' = \frac{x}{d}x' = 720$ km/h. $\tan\alpha = \frac 6x$: $\frac{\alpha'}{\cos^2\alpha} = -\frac{6x'}{x^2}$: $\alpha' = -\frac{6 \cdot 900}{100} = -54$ rad/h $= -0.86°$/s.

</details>
