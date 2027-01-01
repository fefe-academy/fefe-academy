---
topic: "physics-drag-and-terminal-velocity"
---

### 1. The cyclist

A cyclist with $C_dA = 0.35$ m² rides at 10 m/s. a) What's the drag? b) What power does it cost? c) What power would be needed at 14 m/s?

<details>
<summary>Solution</summary>

a) $\frac{1}{2} \times 1.2 \times 0.35 \times 100 = 21$ N. b) 210 W. c) $210 \times 1.4^3 = 576$ W. Only a professional can do that, and only for a few minutes.

</details>

### 2. The hailstone

A hailstone is a ball of ice, 4.0 cm in diameter, with a density of 900 kg/m³ and $C_d = 0.50$. Find its terminal velocity.

<details>
<summary>Solution</summary>

$m = \frac{4}{3}\pi(0.020)^3 \times 900 = 0.0302$ kg and $A = \pi(0.020)^2 = 1.26 \times 10^{-3}$ m². $v_t = \sqrt{\frac{2 \times 0.0302 \times 9.8}{1.2 \times 0.50 \times 1.26 \times 10^{-3}}} = 28$ m/s. That's 100 km/h, which explains the dents in the cars.

</details>

### 3. The acceleration on the way

A skydiver's terminal velocity is 50 m/s. What's their acceleration at the moment when they fall at 25 m/s? And at 40 m/s?

<details>
<summary>Solution</summary>

The drag is $mg\left(\frac{v}{v_t}\right)^2$, so $a = g\left(1 - \frac{v^2}{v_t^2}\right)$. At 25 m/s: $9.8 \times 0.75 = 7.4$ m/s². At 40 m/s: $9.8 \times 0.36 = 3.5$ m/s².

</details>

### 4. Opening the parachute

A skydiver of 80 kg falls at 43 m/s. The parachute opens fully with $C_dA = 63$ m². What force does it exert at the first instant, and what acceleration does the skydiver feel? Why don't parachutes open all at once?

<details>
<summary>Solution</summary>

$F_d = \frac{1}{2} \times 1.2 \times 63 \times 43^2 = 69{,}900$ N. The net force is $69{,}900 - 784 = 69{,}100$ N, and $a = 864$ m/s², some 88 times $g$. Nobody would survive it. That's why parachutes are made to unfold slowly, over three or four seconds.

</details>

### 5. Coffee filters

You drop one paper coffee filter, and then four of them stacked inside each other. Both reach their terminal velocity almost at once. The single one takes 2.4 s to fall 2.0 m. How long does the stack take?

<details>
<summary>Solution</summary>

The stack has four times the mass and the same area, so $v_t$ is $\sqrt{4} = 2$ times as large. It takes 1.2 s. With this kitchen experiment you can show that the drag goes with the square of the speed: if it went with $v$ itself, the stack would fall four times as fast.

</details>

### 6. A ball thrown up

A ball with a terminal velocity of 30 m/s is thrown straight up at 30 m/s. a) What's its acceleration just after it leaves the hand? b) Show that it reaches the height $h = \frac{v_t^2}{2g}\ln\left(1 + \frac{v_0^2}{v_t^2}\right)$ and calculate it. c) How high would it get without air?

<details>
<summary>Solution</summary>

a) Now drag and weight both point down: $a = g\left(1 + \frac{v^2}{v_t^2}\right) = 2g = 19.6$ m/s². b) $v\frac{dv}{dy} = -g\left(1 + \frac{v^2}{v_t^2}\right)$. Separate: $\frac{v\,dv}{1 + v^2/v_t^2} = -g\,dy$. The left side integrates to $\frac{v_t^2}{2}\ln\left(1 + \frac{v^2}{v_t^2}\right)$, and from $v_0$ to 0 this gives the formula. $h = \frac{900}{19.6}\ln 2 = 31.8$ m. c) $\frac{v_0^2}{2g} = 45.9$ m.

</details>
