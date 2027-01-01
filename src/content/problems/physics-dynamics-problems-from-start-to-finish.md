---
topic: "physics-dynamics-problems-from-start-to-finish"
---

### 1. Pulling at an angle

You pull a 25 kg crate with a rope at 30° above the floor and a force of 120 N. $\mu_k = 0.35$. What's its acceleration? What would it be if you pushed down at the same angle?

<details>
<summary>Solution</summary>

Pulling: $F_N = 245 - 120\sin 30° = 185$ N. $a = \frac{120\cos 30° - 0.35 \times 185}{25} = \frac{103.9 - 64.8}{25} = 1.57$ m/s². Pushing: $F_N = 245 + 60 = 305$ N, and friction could be as large as 107 N, more than the 103.9 N that push. A moving crate would slow down, and one at rest won't start.

</details>

### 2. Three in a row

Blocks of 4.0, 3.0 and 1.0 kg stand in contact on a smooth floor. You push the largest one with 24 N toward the others. a) What's the acceleration? b) With what force does the first push the second, and the second the third? c) What changes if you push from the other end?

<details>
<summary>Solution</summary>

a) $a = \frac{24}{8.0} = 3.0$ m/s². b) The first has to move 4.0 kg: 12 N. The second has to move 1.0 kg: 3.0 N. c) The acceleration is the same, but the small one now pushes the other two with $7.0 \times 3.0 = 21$ N, and the contact after that carries 12 N.

</details>

### 3. The swing ride

On a ride, chairs hang from chains 5.0 m long, attached 3.0 m from the axis. While it turns, the chains make 35° with the vertical. How fast do the chairs move, and how long does a turn take?

<details>
<summary>Solution</summary>

The radius is $3.0 + 5.0\sin 35° = 5.87$ m. $\tan 35° = \frac{v^2}{rg}$, so $v = \sqrt{5.87 \times 9.8 \times 0.700} = 6.3$ m/s. $T = \frac{2\pi \times 5.87}{6.3} = 5.8$ s.

</details>

### 4. Up and down again

A block is pushed up a 25° slope with an initial speed of 6.0 m/s. $\mu_k = 0.20$ and $\mu_s = 0.30$. a) How far does it get? b) Does it come back? c) With what speed does it arrive at the bottom?

<details>
<summary>Solution</summary>

a) Going up, gravity and friction both pull back: $a = 9.8(\sin 25° + 0.20\cos 25°) = 5.92$ m/s². $d = \frac{36}{2 \times 5.92} = 3.04$ m. b) $\tan 25° = 0.47 > 0.30$, so it slides. c) Going down: $a = 9.8(\sin 25° - 0.20\cos 25°) = 2.37$ m/s², and $v = \sqrt{2 \times 2.37 \times 3.04} = 3.8$ m/s.

</details>

### 5. The sled and the box

In example 3, you pull the sled with 40 N instead. $\mu_k = 0.20$ between the box and the sled, which is 1.2 m longer than the box. How long does it take for the box to fall off the back?

<details>
<summary>Solution</summary>

Now it slips. Box: $a_1 = 0.20 \times 9.8 = 1.96$ m/s². Sled: $40 - 0.20 \times 2.0 \times 9.8 = 36.1$ N, so $a_2 = \frac{36.1}{6.0} = 6.01$ m/s². Seen from the sled, the box moves back at $6.01 - 1.96 = 4.05$ m/s². $t = \sqrt{\frac{2 \times 1.2}{4.05}} = 0.77$ s.

</details>

### 6. Two slopes

A block A of 5.0 kg on a 40° slope and a block B of 3.0 kg on a 25° slope, back to back, are joined by a rope over a pulley at the top. $\mu_k = 0.15$ for both, and they're moving. a) Find the acceleration if A slides down. b) Find the tension. c) For what mass of B would they move at constant velocity?

<details>
<summary>Solution</summary>

a) A pulls with $49\sin 40° = 31.5$ N and has a friction of $0.15 \times 49\cos 40° = 5.6$ N. B holds with $29.4\sin 25° = 12.4$ N plus $0.15 \times 29.4\cos 25° = 4.0$ N. $a = \frac{31.5 - 5.6 - 12.4 - 4.0}{8.0} = 1.18$ m/s². b) $T = 12.4 + 4.0 + 3.0 \times 1.18 = 20.0$ N. c) $31.5 - 5.6 = m_B \times 9.8(\sin 25° + 0.15\cos 25°) = 5.47\,m_B$, so $m_B = 4.7$ kg.

</details>
