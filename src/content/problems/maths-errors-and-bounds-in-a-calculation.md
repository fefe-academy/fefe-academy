---
topic: "maths-errors-and-bounds-in-a-calculation"
---

### 1. Which is better?

A scale shows 65.0 kg instead of 65.4 kg, and a kitchen scale shows 205 g instead of 200 g. Compare the two errors.

<details>
<summary>Solution</summary>

Absolute: 400 g against 5 g. Relative: 0.61% against 2.5%. The first one's the better scale.

</details>

### 2. Bounds for a can

A can has a radius of 4.0 cm and a height of 12.0 cm, both rounded to the millimeter. Between which values does its volume lie? What would you write?

<details>
<summary>Solution</summary>

$\pi \cdot 3.95^2 \cdot 11.95 = 585.7$ and $\pi \cdot 4.05^2 \cdot 12.05 = 620.9$ cm³. Calculated: 603. I'd write $(600 \pm 20)$ cm³.

</details>

### 3. Roots calm errors

The area of a square is known to 4%. How well do you know its side? Check with an area of 100 that's really 104.

<details>
<summary>Solution</summary>

Side times side gives the area, so the relative error's halved: 2%. $\sqrt{104} = 10.198$: 1.98%.

</details>

### 4. The pendulum

$g = \frac{4\pi^2 L}{T^2}$. You measure $L = 1.00$ m with an error of up to 1 cm, and $T = 2.0$ s, up to 0.1 s. **a)** Which bound do you get for the relative error of $g$? **b)** Now you time 20 swings together, 40.1 s, again up to 0.1 s. How good is it now?

<details>
<summary>Solution</summary>

a) 1% + twice 5% = 11%. b) $T = 2.005$ s with 0.25%: 1% + 0.5% = 1.5%. $g = 9.82 \pm 0.15$ m/s². The same watch, just used more cleverly.

</details>

### 5. The missing digits

Work out $\sqrt{10001} - \sqrt{10000}$: **a)** with five significant figures in each root, **b)** exactly, by multiplying by the conjugate. What went wrong in a)?

<details>
<summary>Solution</summary>

a) $100.00 - 100.00 = 0$ (or 0.01 with one more digit). b) $\frac{1}{\sqrt{10001} + 100} = 0.0049999$. The subtraction killed all the good digits. The second way has no subtraction, so nothing's lost.

</details>
