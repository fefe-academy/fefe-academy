---
topic: "physics-generators-and-alternating-current"
---

### 1. The basic one

A coil with 250 turns and an area of 40 cm² turns at 50 Hz in 0.2 T. Find the peak and effective emf, and the emf 2 ms after the flux was greatest.

<details>
<summary>Solution</summary>

$\mathcal{E}_0 = 250 \times 0.2 \times 0.004 \times 314.2 = 62.8$ V, 44.4 V effective. After 2 ms, $\mathcal{E} = 62.8\sin(0.628) = 36.9$ V.

</details>

### 2. Read the equation

$\mathcal{E} = 170\sin(377t)$ V. Find the effective voltage, the frequency, the average power in 50 Ω and the first moment at which $\mathcal{E} = 85$ V.

<details>
<summary>Solution</summary>

120 V, 60 Hz. $P = \frac{120.2^2}{50} = 289$ W. $\sin(377t) = 0.5$: $t = \frac{\pi/6}{377} = 1.39$ ms.

</details>

### 3. Average emf

The coil of the first problem makes a quarter of a turn from the position of greatest flux. Find the average emf and compare it with the peak.

<details>
<summary>Solution</summary>

The total flux drops by 0.2 Wb in $\frac{1}{200}$ s: 40 V. $\frac{40}{62.8} = 0.637 = \frac{2}{\pi}$, the average height of half a sine.

</details>

### 4. The current in the outlet

A device for 230 V carries $I = 4.2\sin(100\pi t)$ A as a pure resistance. (a) How much energy does it use in 3 hours? (b) Taken to a country with 120 V and 60 Hz, what power would it have?

<details>
<summary>Solution</summary>

(a) $I_{\text{rms}} = 2.97$ A, $P = 683$ W: 2.05 kWh. (b) $P \propto V^2$: $683\left(\frac{120}{230}\right)^2 = 186$ W. The frequency doesn't matter for a resistance.

</details>

### 5. The disc of Faraday

A copper disc with a radius of 12 cm turns at 1,500 rpm in 0.6 T parallel to its axis. (a) Find the emf between the axis and the rim. (b) Is it alternating? (c) What torque does it need if it gives 40 A?

<details>
<summary>Solution</summary>

(a) Each radius is a bar whose points move at $\omega r$: $\mathcal{E} = \int_0^R B\omega r\,dr = \frac{1}{2}B\omega R^2 = \frac{1}{2} \times 0.6 \times 157 \times 0.0144 = 0.68$ V.

(b) It is direct: it never changes sign. (c) $\tau = \frac{\mathcal{E}I}{\omega} = \frac{27.1}{157} = 0.17$ N·m.

</details>
