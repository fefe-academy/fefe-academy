---
topic: "physics-checking-an-equation-by-its-units-dimensional-analysis"
---

### 1. Which ones can be right?

Check the dimensions: (a) $v^2 = v_0^2 + 2ax$, (b) $K = \frac{1}{2}mv$, (c) $P = \rho g h$, where $P$ is a pressure and $\rho$ a density, (d) $t = \frac{v}{a^2}$.

<details>
<summary>Solution</summary>

(a) $[v^2] = L^2T^{-2}$ and $[ax] = LT^{-2}\cdot L$: possible. (b) $[mv] = MLT^{-1}$, not an energy: wrong. (c) $ML^{-3}\cdot LT^{-2}\cdot L = ML^{-1}T^{-2}$, a pressure: possible. (d) $LT^{-1} \cdot L^{-2}T^4 = L^{-1}T^3$: wrong.

</details>

### 2. Units of a constant

The air resistance on a car is $F = \frac{1}{2}C\rho A v^2$, where $\rho$ is the density of air and $A$ an area. Find the dimensions of $C$.

<details>
<summary>Solution</summary>

$[\rho A v^2] = ML^{-3}\cdot L^2\cdot L^2T^{-2} = MLT^{-2}$, which is a force. So $C$ has no dimensions.

</details>

### 3. Conversions

Convert (a) 1.2 g/cm³ to kg/m³, (b) 72 km/h to m/s, (c) 1 kWh to joules, (d) 60 miles per hour to m/s, with 1 mile = 1,609 m.

<details>
<summary>Solution</summary>

(a) $1.2 \times \frac{10^{-3}}{10^{-6}} = 1{,}200$ kg/m³. (b) 20 m/s. (c) $1{,}000 \times 3{,}600 = 3.6 \times 10^6$ J. (d) $\frac{60 \times 1{,}609}{3{,}600} = 26.8$ m/s.

</details>

### 4. The speed of a wave on a string

The speed of a wave on a string depends on the tension $F$, in newtons, and on the mass per meter $\mu$, in kg/m. Find the formula, except for the number.

<details>
<summary>Solution</summary>

$LT^{-1} = (MLT^{-2})^a (ML^{-1})^b$. For $T$: $-2a = -1$, $a = \frac{1}{2}$. For $M$: $a + b = 0$, $b = -\frac{1}{2}$. For $L$: $a - b = 1$, which holds.

$v = k\sqrt{\frac{F}{\mu}}$. The number $k$ turns out to be 1.

</details>

### 5. The energy of an explosion

In a large explosion, the radius $R$ of the ball of fire depends on the energy $E$, the time $t$ and the density $\rho$ of the air. (a) Find the formula, except for the number. (b) In a photograph taken 0.025 s after a test in 1945, the radius was 140 m. Estimate the energy, with $k = 1$ and $\rho = 1.2$ kg/m³.

<details>
<summary>Solution</summary>

(a) $L = (ML^2T^{-2})^a T^b (ML^{-3})^c$. For $M$: $c = -a$. For $L$: $2a - 3c = 5a = 1$, so $a = \frac{1}{5}$ and $c = -\frac{1}{5}$. For $T$: $b = 2a = \frac{2}{5}$. So $R = k\left(\frac{Et^2}{\rho}\right)^{1/5}$.

(b) $E = \frac{\rho R^5}{t^2} = \frac{1.2 \times 140^5}{0.025^2} = 1.0 \times 10^{14}$ J. The British physicist G. I. Taylor made this estimate from published photographs, when the value was still secret.

</details>
