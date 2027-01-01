---
topic: "physics-moment-of-inertia-mass-that-resists-turning"
---

### 1. Four masses on a square

Four balls of 0.50 kg sit at the corners of a light square frame with sides of 0.60 m. Find $I$ about a) an axis through the center, perpendicular to the frame, b) an axis along one side.

<details>
<summary>Solution</summary>

a) Each is half a diagonal away: $r^2 = 0.30^2 + 0.30^2 = 0.18$ m². $I = 4 \times 0.50 \times 0.18 = 0.36$ kg·m². b) Two lie on the axis, and two are 0.60 m away: $I = 2 \times 0.50 \times 0.36 = 0.36$ kg·m². They happen to be equal.

</details>

### 2. The grindstone

A grindstone is a disk of 20 kg with a radius of 0.25 m, turning at 180 turns per minute. What's its moment of inertia, and how much energy does it store?

<details>
<summary>Solution</summary>

$I = \frac{1}{2} \times 20 \times 0.0625 = 0.625$ kg·m². $\omega = \frac{180 \times 2\pi}{60} = 18.8$ rad/s. $K = \frac{1}{2} \times 0.625 \times 18.8^2 = 111$ J.

</details>

### 3. The falling pole

A thin pole 3.0 m long stands upright on the ground and tips over without its foot slipping. How fast is its top when it hits the ground? Compare it with a stone that falls 3.0 m.

<details>
<summary>Solution</summary>

The center of mass drops by $\frac{L}{2}$: $mg\frac{L}{2} = \frac{1}{2} \cdot \frac{1}{3}mL^2\omega^2$, so $\omega^2 = \frac{3g}{L}$, and the top moves at $v = \omega L = \sqrt{3gL} = 9.4$ m/s. The stone has $\sqrt{2gL} = 7.7$ m/s. The tip of the pole is faster than something in free fall.

</details>

### 4. The Earth as a top

Treat the Earth as a uniform ball ($5.97 \times 10^{24}$ kg, $6.37 \times 10^6$ m). a) What's its energy of rotation? b) The tides slow it down and take $3.7 \times 10^{12}$ W. How long would the energy last at that rate?

<details>
<summary>Solution</summary>

a) $I = \frac{2}{5}mR^2 = 9.69 \times 10^{37}$ kg·m². $\omega = \frac{2\pi}{86{,}164} = 7.29 \times 10^{-5}$ rad/s. $K = 2.58 \times 10^{29}$ J. b) $\frac{2.58 \times 10^{29}}{3.7 \times 10^{12}} = 7.0 \times 10^{16}$ s, or 2.2 billion years.

</details>

### 5. A dumbbell with a real bar

A dumbbell has a bar of 2.0 kg and 0.40 m and a solid ball of 5.0 kg with a radius of 6.0 cm at each end. The centers of the balls are 0.26 m from the middle. Find $I$ about the perpendicular axis through the middle. What error do you make if you treat the balls as points?

<details>
<summary>Solution</summary>

Bar: $\frac{1}{12} \times 2.0 \times 0.16 = 0.0267$. Each ball: $\frac{2}{5} \times 5.0 \times 0.0036 + 5.0 \times 0.0676 = 0.0072 + 0.338 = 0.345$. Total: $0.0267 + 0.690 = 0.717$ kg·m². As points, the balls give 0.676 and the total is 0.703, so it's 2% too small.

</details>

### 6. The disk with a hole

A disk of radius $R$ and mass $M$ had a round hole of radius $\frac{R}{2}$ cut into it, whose edge touches the center. Here $M$ is the mass before cutting. Find $I$ about the axis through the center of the large disk.

<details>
<summary>Solution</summary>

Subtract what was cut out. The hole had a quarter of the area, so its mass was $\frac{M}{4}$, and its center was at $\frac{R}{2}$. Its moment: $\frac{1}{2} \cdot \frac{M}{4} \cdot \frac{R^2}{4} + \frac{M}{4} \cdot \frac{R^2}{4} = \frac{MR^2}{32} + \frac{2MR^2}{32} = \frac{3MR^2}{32}$. What's left: $\frac{16 - 3}{32}MR^2 = \frac{13}{32}MR^2$.

</details>
