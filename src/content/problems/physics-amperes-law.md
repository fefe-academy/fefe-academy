---
topic: "physics-amperes-law"
---

### 1. Counting currents

Three wires cross a sheet of paper: 4 A out, 6 A in, 3 A out. Describe a path whose circulation is (a) $-2\mu_0$, (b) $+7\mu_0$. (c) Can a path enclose at least one wire, each only once, and have a circulation of zero?

<details>
<summary>Solution</summary>

Going counterclockwise: (a) around the first two. (b) Around the first and the third. (c) No. The possible sums are 4, −6, 3, −2, 7, −3 and 1, and none is zero.

</details>

### 2. Inside a cable

A wire with a radius of 3 mm carries 40 A. At what distances from the axis is the field a quarter of its greatest value?

<details>
<summary>Solution</summary>

Inside: $r = \frac{R}{4} = 0.75$ mm. Outside: $r = 4R = 12$ mm.

</details>

### 3. The solenoid and the wire

A long solenoid with 1,200 turns per meter and 0.5 A has a straight wire along its axis with 20 A. Find the total field at 1 cm from the axis, inside the solenoid, and its angle with the axis.

<details>
<summary>Solution</summary>

Solenoid: $7.54 \times 10^{-4}$ T along the axis. Wire: $4 \times 10^{-4}$ T around it. They are perpendicular: $8.54 \times 10^{-4}$ T at $\tan^{-1}\frac{4}{7.54} = 27.9°$. The lines are helices.

</details>

### 4. The tube

A hollow metal tube has an inner radius $a$ and an outer radius $b$, and carries a current $I$ spread evenly through its section. Find $B$ for $r < a$, $a < r < b$ and $r > b$.

<details>
<summary>Solution</summary>

$r < a$: 0. Between: the enclosed fraction is $\frac{r^2 - a^2}{b^2 - a^2}$, so $B = \frac{\mu_0I}{2\pi r}\,\frac{r^2 - a^2}{b^2 - a^2}$. Outside: $\frac{\mu_0I}{2\pi r}$.

</details>

### 5. The current that isn't even

In a wire of radius $R$ the current density is $J = J_0\frac{r}{R}$. Find the total current and the field inside and outside. Where is it greatest?

<details>
<summary>Solution</summary>

$I(r) = \int_0^r J_0\frac{r'}{R}2\pi r'\,dr' = \frac{2\pi J_0r^3}{3R}$. Total: $I = \frac{2\pi J_0R^2}{3}$.

Inside: $B = \frac{\mu_0J_0r^2}{3R}$. Outside: $\frac{\mu_0J_0R^2}{3r}$. It is greatest at the surface, $\frac{\mu_0J_0R}{3}$.

</details>
