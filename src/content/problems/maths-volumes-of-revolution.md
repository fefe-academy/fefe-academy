---
topic: "maths-volumes-of-revolution"
---

### 1. Direct

Find the volume obtained by rotating around the x-axis the region under (a) $y = e^x$ from 0 to 1, (b) $y = \sin x$ from 0 to $\pi$.

<details>
<summary>Solution</summary>

(a) $\pi\displaystyle\int_0^1e^{2x}\,dx = \frac{\pi(e^2 - 1)}{2} = 10.0$. (b) $\pi\displaystyle\int_0^\pi\frac{1 - \cos 2x}{2}\,dx = \frac{\pi^2}{2} = 4.93$.

</details>

### 2. A ring

Find the volume obtained by rotating around the x-axis the region between $y = 6 - x$ and $y = \dfrac{5}{x}$.

<details>
<summary>Solution</summary>

Crossings: $6x - x^2 = 5$, at 1 and 5. $V = \pi\displaystyle\int_1^5\left[(6 - x)^2 - \frac{25}{x^2}\right]dx = \pi\left(\left[-\frac{(6 - x)^3}{3}\right]_1^5 - 25\left(1 - \frac{1}{5}\right)\right) = \pi\left(\frac{124}{3} - 20\right) = \frac{64\pi}{3}$.

</details>

### 3. The y-axis

The region bounded by $y = \ln x$, the axes and the line $y = 2$ is rotated around the y-axis. Find the volume.

<details>
<summary>Solution</summary>

$x = e^y$, with $y$ from 0 to 2: $V = \pi\displaystyle\int_0^2e^{2y}\,dy = \frac{\pi(e^4 - 1)}{2} = 84.2$.

</details>

### 4. The barrel

A barrel is 1 m long. Its radius is 30 cm at the ends and 40 cm in the middle, and its profile is a parabola. How many liters does it hold?

<details>
<summary>Solution</summary>

In decimeters, with the origin in the middle: $y = 4 - kx^2$, and at $x = 5$, $y = 3$, so $k = \frac{1}{25}$.


$$
V = 2\pi\int_0^5\left(4 - \frac{x^2}{25}\right)^2dx = 2\pi\left[16x - \frac{8x^3}{75} + \frac{x^5}{3{,}125}\right]_0^5 = 2\pi(80 - 13.33 + 1) = 425 \text{ L}
$$

</details>

### 5. The donut

Rotate the circle $x^2 + (y - R)^2 = r^2$, with $R > r$, around the x-axis. Find the volume of the ring and give it a simple interpretation.

<details>
<summary>Solution</summary>

The upper and lower halves are $y = R \pm \sqrt{r^2 - x^2}$. The difference of the squares is $4R\sqrt{r^2 - x^2}$:


$$
V = 4\pi R\int_{-r}^r\sqrt{r^2 - x^2}\,dx = 4\pi R \times \frac{\pi r^2}{2} = 2\pi^2Rr^2
$$


The last integral is the area of half a circle. The result is $\pi r^2 \times 2\pi R$: the area of the section times the length of the path that its center travels. If you cut the donut and straightened it, you would have a cylinder.

</details>
