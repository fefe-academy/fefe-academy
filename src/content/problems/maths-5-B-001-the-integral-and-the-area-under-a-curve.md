---
topic: "maths-5-b-001-the-integral-and-the-area-under-a-curve"
---

### 1. Area under a parabola

Find the area between $y = 6x - x^2$ and the $x$-axis.

<details>
<summary>Solution</summary>

It cuts the axis at 0 and 6. $\int_0^6 (6x - x^2)\,dx = \left[3x^2 - \frac{x^3}{3}\right]_0^6 = 108 - 72 = 36$.

</details>

### 2. Watch the sign

Find $\int_0^{2\pi} \sin x\,dx$ and the area between the sine and the axis in that interval.

<details>
<summary>Solution</summary>

$[-\cos x]_0^{2\pi} = 0$. The integral adds the part above and takes away the one below. The area is $2\int_0^\pi \sin x\,dx = 2 \times 2 = 4$.

</details>

### 3. From rectangles

Use sums of rectangles to prove that $\int_0^1 x^2\,dx = \frac{1}{3}$.

<details>
<summary>Solution</summary>

Divide $[0, 1]$ into $n$ parts, with the height taken at the right end: $S_n = \sum_{k=1}^n \frac{1}{n}\left(\frac{k}{n}\right)^2 = \frac{1}{n^3} \cdot \frac{n(n + 1)(2n + 1)}{6}$. As $n \to \infty$, this goes to $\frac{2}{6} = \frac{1}{3}$.

</details>
