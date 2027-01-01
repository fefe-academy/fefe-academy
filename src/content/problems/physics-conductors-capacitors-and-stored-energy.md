---
topic: "physics-conductors-capacitors-and-stored-energy"
---

### 1. A cell wall as a capacitor

The membrane of a nerve cell is 7.0 nm thick, with $\varepsilon_r = 7.0$, and it has a voltage of 70 mV. a) What's its capacitance per square centimeter? b) What's the electric field in it? c) How many ions per square micrometer does it take?

<details>
<summary>Solution</summary>

a) $\frac{7.0 \times 8.85 \times 10^{-12}}{7.0 \times 10^{-9}} = 8.85 \times 10^{-3}$ F/m² $= 0.89$ µF/cm². b) $\frac{0.070}{7.0 \times 10^{-9}} = 1.0 \times 10^7$ V/m, more than three times what air can take. c) $\frac{8.85 \times 10^{-3} \times 0.070 \times 10^{-12}}{1.6 \times 10^{-19}} = 3{,}900$.

</details>

### 2. How large is one farad?

How large would two square plates have to be for 1.0 F, if they're 0.10 mm apart in air?

<details>
<summary>Solution</summary>

$A = \frac{Cd}{\varepsilon_0} = \frac{1.0 \times 10^{-4}}{8.85 \times 10^{-12}} = 1.13 \times 10^7$ m². That's a square with sides of 3.4 km. You can buy capacitors of one farad as small as a coin today, because in them $d$ is only a few atoms.

</details>

### 3. Three capacitors

2.0 µF and 4.0 µF are in parallel, and together they're in series with 3.0 µF. The voltage is 120 V. Find the charge and the voltage of each one, and the total energy.

<details>
<summary>Solution</summary>

Parallel: 6.0 µF. With 3.0 µF in series: 2.0 µF. $Q = 240$ µC. On the 3.0 µF: 80 V. On the pair: 40 V, so 80 µC and 160 µC. $U = \frac{1}{2} \times 2.0 \times 10^{-6} \times 120^2 = 14.4$ mJ.

</details>

### 4. The spark in the air

Air breaks down at $3.0 \times 10^6$ V/m. a) What voltage can a capacitor with a gap of 2.0 mm of air take? b) With plates of 0.50 m², what's the most energy it can hold? c) And how much if it's filled with plastic ($\varepsilon_r = 2.3$, breakdown at $1.9 \times 10^7$ V/m)?

<details>
<summary>Solution</summary>

a) 6,000 V. b) $C = 2.21$ nF, $U = \frac{1}{2} \times 2.21 \times 10^{-9} \times 3.6 \times 10^7 = 0.040$ J. c) $C$ is 2.3 times and $V$ 6.33 times as large, so $U$ is $2.3 \times 40.1 = 92$ times: 3.7 J.

</details>

### 5. Connecting two capacitors

A capacitor of 4.0 µF is charged to 100 V and disconnected. Then it's connected to an empty one of 1.0 µF. a) What's the voltage now? b) How much energy is missing, and where did it go?

<details>
<summary>Solution</summary>

a) The charge of 400 µC is shared: $V = \frac{400}{5.0} = 80$ V. b) Before: $\frac{1}{2} \times 4.0 \times 10^{-6} \times 10^4 = 20$ mJ. After: $\frac{1}{2} \times 5.0 \times 10^{-6} \times 6{,}400 = 16$ mJ. 4 mJ became heat in the wires and the spark. It doesn't depend on how thick the wires are. It's the collision of two bodies that stick together, with charge in place of momentum.

</details>

### 6. A plate pulled in

A capacitor with square plates of side $\ell$ and gap $d$ is connected to the voltage $V$. A plate of plastic with $\varepsilon_r$ that fills the gap is pushed in by the distance $x$. a) Find $C(x)$. b) Is it pulled in or pushed out, and with what force? c) Calculate it for $\ell = 20$ cm, $d = 2.0$ mm, $\varepsilon_r = 3.0$ and $V = 2{,}000$ V.

<details>
<summary>Solution</summary>

a) Two capacitors side by side: $C = \frac{\varepsilon_0\ell}{d}\left[\varepsilon_rx + (\ell - x)\right]$. b) With the charge held constant, $F = -\frac{dU}{dx} = \frac{Q^2}{2C^2}\frac{dC}{dx} = \frac{1}{2}V^2\frac{dC}{dx} = \frac{\varepsilon_0\ell(\varepsilon_r - 1)V^2}{2d}$. It's positive, so the plate is pulled in, and the force doesn't depend on $x$. c) $F = \frac{8.85 \times 10^{-12} \times 0.20 \times 2.0 \times 4.0 \times 10^6}{0.0040} = 3.5 \times 10^{-3}$ N.

</details>
