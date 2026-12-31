---
topic: "physics-magnetic-flux-and-faradays-law"
---

### 1. Average emf

A coil with 500 turns and a radius of 3 cm is perpendicular to the field of the Earth, $5 \times 10^{-5}$ T. It is turned over completely in 0.1 s. Find the average emf.

<details>
<summary>Solution</summary>

The flux goes from $+BA$ to $-BA$: $\Delta\Phi_B = 2BA = 2.83 \times 10^{-7}$ Wb. $\mathcal{E} = 500 \times \frac{2.83 \times 10^{-7}}{0.1} = 1.4$ mV.

</details>

### 2. The graph

The flux through a loop rises in a straight line from 0 to 6 mWb in 2 ms, stays constant for 3 ms, and falls to −3 mWb in 3 ms. Find the emf in each stretch.

<details>
<summary>Solution</summary>

$-3$ V, 0 and $+3$ V. In the last stretch the flux passes through zero, and the emf doesn't notice.

</details>

### 3. A solenoid inside a coil

A solenoid with 1,000 turns per meter and a radius of 2 cm carries $I = 3\sin(100\pi t)$ A. Around it there is a coil with 40 turns and a radius of 5 cm. Find the emf in the coil.

<details>
<summary>Solution</summary>

The field exists only inside the solenoid, so the area that counts is that of the **solenoid**: $\Phi_B = \mu_0nI\pi(0.02)^2 = 4.74 \times 10^{-6}\sin(100\pi t)$ Wb. $\mathcal{E} = -40 \times 4.74 \times 10^{-6} \times 100\pi\cos(100\pi t) = -0.0595\cos(100\pi t)$ V.

</details>

### 4. The growing loop

A circular loop of elastic wire is in a field of 0.3 T perpendicular to it. Its radius grows at 2 cm/s. Find the emf when the radius is 10 cm. How should the radius grow for the emf to be constant?

<details>
<summary>Solution</summary>

$\mathcal{E} = B\frac{d(\pi r^2)}{dt} = 2\pi rB\frac{dr}{dt} = 3.77$ mV in size. For it to be constant, the area must grow at a steady rate. If the loop starts from a point, $r \propto \sqrt{t}$.

</details>

### 5. A field that isn't uniform

A long wire carries a current $I$ that grows at 50 A/s. A rectangular loop of 10 cm (parallel to the wire) by 20 cm lies in the same plane, with its near side 5 cm away. Find the emf.

<details>
<summary>Solution</summary>

The field changes with the distance, so integrate over strips: $\Phi_B = \int_{0.05}^{0.25}\frac{\mu_0I}{2\pi r} \times 0.1\,dr = 2 \times 10^{-8}I\ln 5 = 3.22 \times 10^{-8}I$. $\lvert\mathcal{E}\rvert = 3.22 \times 10^{-8} \times 50 = 1.6\ \mu$V.

</details>
