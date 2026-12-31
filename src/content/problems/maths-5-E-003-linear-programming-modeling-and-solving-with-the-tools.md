---
topic: "maths-5-e-003-linear-programming-modeling-and-solving-with-the-tools"
---

### 1. The bakery

A cake needs 2 kg of flour and 1 hour of oven, and gives \$12. A tray of bread needs 1 kg and 1.5 hours, and gives \$10. There are 40 kg of flour and 36 hours. What should be baked?

<details>
<summary>Solution</summary>

$2x + y \le 40$ and $x + 1.5y \le 36$, with $x, y \ge 0$. Corners: $(0, 0)$, $(20, 0)$, $(0, 24)$ and the crossing. $y = 40 - 2x$ in the second: $x + 60 - 3x = 36$, $x = 12$, $y = 16$.

Profit: $240$ at $(20, 0)$, $240$ at $(0, 24)$ and $144 + 160 = 304$ at $(12, 16)$. Bake 12 cakes and 16 trays.

</details>

### 2. When does the plan change?

In the previous problem, up to what price of a cake is it still best to bake 12 and 16, if the bread stays at \$10?

<details>
<summary>Solution</summary>

The profit line has a slope of $-\frac{p}{10}$. The best corner stays the same as long as its slope lies between those of the two edges, $-\frac{2}{3}$ and $-2$: $\frac{2}{3} \le \frac{p}{10} \le 2$. From \$6.67 to \$20. Above \$20, only cakes.

</details>
