---
topic: "physics-forces-in-a-circle-curves-loops-and-banked-roads"
---

### 1. The merry-go-round

A child of 25 kg sits 2.5 m from the center of a turning platform with $\mu_s = 0.4$. How many turns per minute can it make at most without the child sliding?

<details>
<summary>Solution</summary>

$\omega^2 R = \mu_s g$: $\omega = \sqrt{\frac{3.92}{2.5}} = 1.25$ rad/s, 12 turns per minute.

</details>

### 2. The rotor

In a fairground ride, people stand against the inner wall of a cylinder with a radius of 3 m that spins. The floor drops and they stay stuck. $\mu_s = 0.4$. How fast must it turn?

<details>
<summary>Solution</summary>

The normal force points to the center: $F_N = m\omega^2R$. Friction holds the weight: $\mu_s m\omega^2R \geq mg$, so $\omega \geq \sqrt{\frac{9.8}{1.2}} = 2.86$ rad/s, 27 turns per minute.

</details>

### 3. The loop with numbers

A car of 500 kg goes around a loop with a radius of 8 m. It enters the bottom at 22 m/s, without friction. Find the force of the track at the bottom and at the top. Does it complete the loop?

<details>
<summary>Solution</summary>

Bottom: $4{,}900 + \frac{500 \times 484}{8} = 35{,}150$ N.

Top: $v^2 = 484 - 4 \times 9.8 \times 8 = 170.4$. $F_N = \frac{500 \times 170.4}{8} - 4{,}900 = 5{,}750$ N > 0. It completes it.

</details>

### 4. Banked with friction

A curve of 50 m is tilted 15° and has $\mu_s = 0.5$. What is the greatest speed without sliding up?

<details>
<summary>Solution</summary>

Friction points down the slope. Vertical: $F_N\cos\theta - \mu F_N\sin\theta = mg$. Center: $F_N\sin\theta + \mu F_N\cos\theta = \frac{mv^2}{R}$.

$v^2 = gR\,\frac{\sin\theta + \mu\cos\theta}{\cos\theta - \mu\sin\theta} = 490 \times \frac{0.7418}{0.8365} = 434.5$: $v = 20.8$ m/s, 75 km/h. On a flat road it would be 56 km/h.

</details>

### 5. The ice dome

A small object starts, almost from rest, to slide from the top of a smooth hemisphere with a radius $R$. At what angle from the vertical does it lose contact?

<details>
<summary>Solution</summary>

At an angle $\theta$, it has come down $R(1 - \cos\theta)$: $v^2 = 2gR(1 - \cos\theta)$.

Toward the center: $mg\cos\theta - F_N = \frac{mv^2}{R}$. With $F_N = 0$: $\cos\theta = 2(1 - \cos\theta)$, so $\cos\theta = \frac{2}{3}$ and $\theta = 48.2°$. It doesn't depend on the radius, the mass or gravity. On the Moon it would be the same.

</details>
