---
topic: "physics-angled-throws"
---

### 1. The long jump

An athlete leaves the ground at 9.2 m/s and 20°. Treat the body as a point. How far do they jump, and how high does their center rise?

<details>
<summary>Solution</summary>

$R = \frac{84.6\sin 40°}{9.8} = 5.55$ m. $h = \frac{(9.2\sin 20°)^2}{19.6} = 0.51$ m. Real jumps with this speed are longer, because the center of the body starts high and ends low.

</details>

### 2. The free kick

A free kick is taken 22 m from the goal at 24 m/s and 18°. The wall is 9 m away, and the players jump to 2.4 m. The bar is at 2.44 m. Does the ball pass over the wall? Does it enter the goal?

<details>
<summary>Solution</summary>

$y = x\tan 18° - \frac{9.8x^2}{2 \times 576\cos^2 18°} = 0.3249x - 0.009405x^2$.

At 9 m: $2.92 - 0.76 = 2.16$ m. It hits the wall if they jump. If they don't, it continues. At 22 m: $7.15 - 4.55 = 2.60$ m, over the bar. A bad kick in every way.

</details>

### 3. Speed at a height

A projectile leaves the ground at 50 m/s and 60°. Find the times at which it is at 80 m and its velocity at each.

<details>
<summary>Solution</summary>

$43.3t - 4.9t^2 = 80$: $t = \frac{43.3 \pm \sqrt{1{,}875 - 1{,}568}}{9.8}$, so $t_1 = 2.63$ s and $t_2 = 6.21$ s.

$v_x = 25$ m/s. $v_y = 43.3 - 9.8t = \pm 17.5$ m/s. The speed is 30.5 m/s both times. With energy: $\sqrt{2{,}500 - 1{,}568} = 30.5$.

</details>

### 4. Find the angle to a high target

You throw at 20 m/s at a window 8 m above your hand and 15 m away. With what angles can you hit it?

<details>
<summary>Solution</summary>

$8 = 15T - \frac{9.8 \times 225}{800}(1 + T^2) = 15T - 2.756(1 + T^2)$, with $T = \tan\theta$.

$2.756T^2 - 15T + 10.756 = 0$: $T = \frac{15 \pm \sqrt{225 - 118.6}}{5.513} = 0.850$ or $4.59$. The angles are 40.4° and 77.7°.

</details>

### 5. The monkey

A dart is aimed directly at a coconut that hangs from a branch at a distance $d$ and a height $h$. The coconut falls at the exact moment when the dart leaves. (a) Show that the dart hits it, whatever its speed. (b) Is there a minimum speed? Find it for $d = 20$ m and $h = 15$ m.

<details>
<summary>Solution</summary>

(a) The dart reaches $x = d$ at $t = \frac{d}{v_0\cos\theta}$. Its height is $d\tan\theta - \frac{1}{2}gt^2 = h - \frac{1}{2}gt^2$. That is exactly the height of the coconut. Both have fallen the same amount below the line of aim.

(b) They must meet before the ground: $\frac{1}{2}gt^2 \leq 15$, so $t \leq 1.75$ s. With $\cos\theta = \frac{20}{25} = 0.8$, $v_0 \geq \frac{20}{0.8 \times 1.75} = 14.3$ m/s.

</details>
