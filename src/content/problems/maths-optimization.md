---
topic: "maths-optimization"
---

### 1. Two numbers

Two positive numbers add up to 30. When is the product of one and the square of the other as large as possible?

<details>
<summary>Solution</summary>

$P = x^2(30 - x)$, with $0 < x < 30$. $P' = 60x - 3x^2 = 3x(20 - x)$, so $x = 20$, where $P'$ goes from $+$ to $-$. The numbers are 20 and 10, and the product is 4,000.

</details>

### 2. The tank

An open tank with a square base must hold 32 m³. The material for the base costs 40 dollars per m² and that for the sides 20. Find the cheapest dimensions and the cost.

<details>
<summary>Solution</summary>

$h = \frac{32}{x^2}$. $C = 40x^2 + 20 \times 4xh = 40x^2 + \frac{2{,}560}{x}$. $C' = 80x - \frac{2{,}560}{x^2} = 0$: $x^3 = 32$, $x = 3.17$ m and $h = 3.17$ m. The cost is $403 + 806 = 1{,}210$ dollars. $C'' > 0$.

</details>

### 3. The cone in the sphere

Find the cone with the largest volume that fits inside a sphere of radius $R$. Which fraction of the sphere does it fill?

<details>
<summary>Solution</summary>

Let $h$ be the height of the cone. The radius of its base satisfies $r^2 = R^2 - (h - R)^2 = 2Rh - h^2$. $V = \frac{\pi}{3}(2Rh^2 - h^3)$, and $V' = \frac{\pi}{3}(4Rh - 3h^2) = 0$ gives $h = \frac{4R}{3}$.

$V = \frac{\pi}{3} \times \frac{16R^2}{9}\left(2R - \frac{4R}{3}\right) = \frac{32\pi R^3}{81}$. The fraction is $\frac{32/81}{4/3} = \frac{8}{27}$, almost 30%.

</details>

### 4. The corridor

Two corridors, 2 m and 3 m wide, meet at a right angle. How long is the longest thin pipe that can be carried around the corner horizontally?

<details>
<summary>Solution</summary>

A pipe that touches the inner corner and both outer walls, at an angle $\theta$, measures $L = \dfrac{2}{\sin\theta} + \dfrac{3}{\cos\theta}$. The longest pipe that passes is the **minimum** of $L$.

$L' = -\dfrac{2\cos\theta}{\sin^2\theta} + \dfrac{3\sin\theta}{\cos^2\theta} = 0$, so $\tan^3\theta = \frac{2}{3}$ and $\theta = 41.1°$. $L = 3.04 + 3.98 = 7.02$ m.

</details>

### 5. The tangent and the triangle

The tangent to the curve $y = e^{-x}$ at a point with $a > 0$ forms a triangle with the axes. For which $a$ is its area largest?

<details>
<summary>Solution</summary>

The tangent is $y - e^{-a} = -e^{-a}(x - a)$. It cuts the axes at $x = a + 1$ and $y = (a + 1)e^{-a}$. The area is $S = \frac{1}{2}(a + 1)^2e^{-a}$.

$S' = \frac{1}{2}e^{-a}(a + 1)(2 - a - 1) = \frac{1}{2}e^{-a}(1 + a)(1 - a)$. It is zero at $a = 1$ and changes from $+$ to $-$. The largest area is $\frac{2}{e} = 0.736$.

</details>
