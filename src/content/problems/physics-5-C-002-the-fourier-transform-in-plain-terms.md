---
topic: "physics-5-c-002-the-fourier-transform-in-plain-terms"
---

### 1. What notes are there?

A sound is $y = 3\sin(2\pi \cdot 200t) + \sin(2\pi \cdot 600t)$. What does its spectrum look like? What is its period?

<details>
<summary>Solution</summary>

Two lines: one at 200 Hz with height 3 and another at 600 Hz with height 1. The whole repeats with the lowest frequency: $T = \frac{1}{200} = 5$ ms.

</details>

### 2. Short means wide

A laser pulse lasts 10 fs. Estimate the width of its frequencies, with $\Delta f \cdot \Delta t \approx 0.44$. If it's centered at 800 nm, how many nanometers does it cover?

<details>
<summary>Solution</summary>

$\Delta f = \frac{0.44}{10^{-14}} = 4.4 \times 10^{13}$ Hz. $\Delta\lambda = \frac{\lambda^2}{c}\Delta f = \frac{6.4 \times 10^{-13}}{3 \times 10^8} \times 4.4 \times 10^{13} = 94$ nm. A pulse that short can't have a single color.

</details>
