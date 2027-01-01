---
topic: "physics-springs-loops-and-ramps-energy-problems"
---

### 1. The toy gun

A toy gun has a spring with $k = 250$ N/m. It's compressed by 6.0 cm and shoots a dart of 8.0 g horizontally. How fast does the dart leave? What compression would give it twice the speed?

<details>
<summary>Solution</summary>

$v = x\sqrt{\frac{k}{m}} = 0.060\sqrt{\frac{250}{0.0080}} = 10.6$ m/s. The speed is proportional to $x$, so 12 cm.

</details>

### 2. The swing

A child on a swing with ropes 2.5 m long starts from rest when the ropes make 50° with the vertical. a) How fast is the child at the lowest point? b) With what force do the ropes pull there, in multiples of the weight?

<details>
<summary>Solution</summary>

a) $h = 2.5(1 - \cos 50°) = 0.893$ m, $v = \sqrt{2 \times 9.8 \times 0.893} = 4.2$ m/s. b) $T = mg + \frac{mv^2}{L} = mg(1 + 2(1 - \cos 50°)) = 1.71mg$. The length doesn't matter.

</details>

### 3. The bungee jump

A person of 70 kg jumps from a bridge on an elastic cord 20 m long with $k = 80$ N/m. How far below the bridge is the lowest point? How strong is the pull there?

<details>
<summary>Solution</summary>

$mg(20 + x) = \frac{1}{2}kx^2$: $40x^2 - 686x - 13{,}720 = 0$, $x = \frac{686 + \sqrt{470{,}600 + 2{,}195{,}200}}{80} = 29.0$ m. The lowest point is 49 m down. The pull is $80 \times 29.0 = 2{,}320$ N, 3.4 times the weight.

</details>

### 4. A spring on a slope

A 3.0 kg block slides from rest down a 35° slope with $\mu_k = 0.15$. After 2.0 m it reaches a spring with $k = 500$ N/m. What's the greatest compression?

<details>
<summary>Solution</summary>

The net pull along the slope is $3.0 \times 9.8(\sin 35° - 0.15\cos 35°) = 13.25$ N. $13.25(2.0 + x) = 250x^2$, so $250x^2 - 13.25x - 26.5 = 0$ and $x = 0.353$ m.

</details>

### 5. Entering the loop too slowly

A car goes frictionlessly into a loop with a radius of 6.0 m, starting from rest at a height of 12 m. a) Show that it doesn't reach the top on the track. b) At what height does it leave the track?

<details>
<summary>Solution</summary>

a) It needs $2.5 \times 6.0 = 15$ m. b) Let $\phi$ be the angle above the horizontal through the center, so the height is $R(1 + \sin\phi)$. Energy: $v^2 = 2g(h - R - R\sin\phi)$. At the point of leaving, gravity's part toward the center is just enough: $mg\sin\phi = \frac{mv^2}{R}$. So $R\sin\phi = 2(h - R) - 2R\sin\phi$, and $\sin\phi = \frac{2(h - R)}{3R} = \frac{2}{3}$. The height is $6.0 \times 1.667 = 10$ m.

</details>

### 6. The pendulum and the peg

A ball on a string of length $L$ is let go from the horizontal. At the lowest point, the string catches on a peg at a distance $d$ below the point where it hangs. a) How large must $d$ be at least so that the ball goes all the way around the peg? b) For $L = 1.0$ m and that $d$, how fast is the ball at the top of the small circle?

<details>
<summary>Solution</summary>

a) The small circle has the radius $r = L - d$. At its top, the ball is $2r$ above the lowest point and needs $v^2 = gr$. Energy from the start: $mgL = mg \cdot 2r + \frac{1}{2}mgr = \frac{5}{2}mgr$. So $r = 0.4L$ and $d = 0.6L$. b) $r = 0.40$ m, $v = \sqrt{9.8 \times 0.40} = 2.0$ m/s.

</details>
