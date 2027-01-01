---
topic: "maths-first-optimization-problems"
---

### 1. A garden

A rectangular garden of 600 m² needs a fence that costs 12 dollars a meter on three sides, and a wall for 28 dollars a meter on the fourth. What are the cheapest dimensions?

<details>
<summary>Solution</summary>

$K = 12(x + 2y) + 28x = 40x + 24y$, $y = \frac{600}{x}$: $40 = \frac{14400}{x^2}$: $x = 18.97$ m, $y = 31.6$ m, 1,518 dollars.

</details>

### 2. In the semicircle

Inscribe a rectangle in a semicircle of radius 5, with one side on the diameter. What's the largest possible area?

<details>
<summary>Solution</summary>

$A = 2x\sqrt{25 - x^2}$; $A^2 = 4x^2(25 - x^2)$: $x^2 = 12.5$: $A = 25$.

</details>

### 3. Speed and fuel

A truck uses $8 + \frac{v^2}{400}$ liters per hour at $v$ km/h. At which speed does it use the least fuel for 300 km? How much?

<details>
<summary>Solution</summary>

$\frac{300}{v}\left(8 + \frac{v^2}{400}\right)$: $\frac{8}{v} + \frac{v}{400}$: $v^2 = 3200$: 56.6 km/h. 84.9 L.

</details>

### 4. The cone in the sphere

What's the largest cone that fits into a sphere with the radius $R$? What fraction of the sphere does it fill?

<details>
<summary>Solution</summary>

Height $h = R + x$, $r^2 = R^2 - x^2$: $V = \frac\pi 3(R^2 - x^2)(R + x)$; $V' = 0$: $3x^2 + 2Rx - R^2 = 0$: $x = \frac R3$: $h = \frac 43R$, $V = \frac{32}{81}\pi R^3$: $\frac{8}{27}$, 29.6%.

</details>

### 5. Two hallways

A hallway 2 m wide turns at a right angle into one that's 3 m wide. What's the longest board that can be carried around the corner horizontally? (Minimize $L = \frac{3}{\cos\alpha} + \frac{2}{\sin\alpha}$.)

<details>
<summary>Solution</summary>

$L' = \frac{3\sin\alpha}{\cos^2\alpha} - \frac{2\cos\alpha}{\sin^2\alpha} = 0$: $\tan^3\alpha = \frac 23$: $\alpha = 41.1°$: $L = 7.02$ m.

</details>
