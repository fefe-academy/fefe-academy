---
topic: "physics-motion-from-calculus-derivatives-and-integrals-of-position"
---

### 1. A given position

A body moves with $x = t^3 - 6t^2 + 9t + 2$ (SI units). a) When is it at rest? b) What's its acceleration at $t = 2$ s? c) What distance does it cover in the first 3 s?

<details>
<summary>Solution</summary>

a) $v = 3t^2 - 12t + 9 = 0$ gives $t = 1$ s and $t = 3$ s. b) $a = 6t - 12 = 0$ at $t = 2$ s. c) $x(0) = 2$, $x(1) = 6$, $x(3) = 2$. It goes 4 m forward and 4 m back: 8 m.

</details>

### 2. A changing push

A cart starts from rest with $a = 6t$ m/s². Find its speed and its position at $t = 3$ s.

<details>
<summary>Solution</summary>

$v = 3t^2 = 27$ m/s. $x = t^3 = 27$ m. That both numbers are equal is an accident of $t = 3$ s.

</details>

### 3. Motion in a plane

A particle has the position $\vec{r} = (4t,\; 20t - 5t^2)$ in meters. a) Find $\vec{v}$ and $\vec{a}$. b) What's its speed at $t = 1.7$ s? c) When is its velocity horizontal?

<details>
<summary>Solution</summary>

a) $\vec{v} = (4,\; 20 - 10t)$ m/s and $\vec{a} = (0, -10)$ m/s². b) $\vec{v} = (4, 3)$, so $v = 5$ m/s. c) When $20 - 10t = 0$, at $t = 2$ s.

</details>

### 4. Will the train stop?

A train doing 30 m/s brakes more and more gently: $a = -1.5 + 0.05t$ in m/s². a) Does it ever come to rest? b) What's its smallest speed?

<details>
<summary>Solution</summary>

a) $v = 30 - 1.5t + 0.025t^2 = 0$. This gives $t^2 - 60t + 1{,}200 = 0$, whose discriminant is $3{,}600 - 4{,}800 < 0$. There's no solution, so it never stops. b) The speed is smallest where $a = 0$, at $t = 30$ s: $v = 30 - 45 + 22.5 = 7.5$ m/s. If you only calculate when the brakes let go, you might believe that the train is standing in the station by then.

</details>

### 5. The coasting boat

A rowing boat glides at 3.0 m/s when the rowers stop. After 20 s it still does 1.5 m/s, and $a = -kv$. a) Find $k$. b) How far does it get in those 20 s? c) How far in total?

<details>
<summary>Solution</summary>

a) $\ln\frac{1.5}{3.0} = -20k$, so $k = \frac{\ln 2}{20} = 0.0347$ s⁻¹. b) $x = \frac{v_0 - v}{k} = \frac{1.5}{0.0347} = 43$ m. c) $\frac{v_0}{k} = 87$ m.

</details>

### 6. The water brake

A test sled is braked by scooping up water, so that $a = -cv^2$ with $c = 0.0040$ m⁻¹. It enters the water at 300 m/s. a) Show that $v = v_0\,e^{-cx}$. b) After what distance has it slowed down to 30 m/s? c) How long does that take?

<details>
<summary>Solution</summary>

a) Write $a = \frac{dv}{dt} = \frac{dv}{dx}\,\frac{dx}{dt} = v\frac{dv}{dx}$. Then $v\frac{dv}{dx} = -cv^2$, so $\frac{dv}{v} = -c\,dx$ and $\ln\frac{v}{v_0} = -cx$. b) $x = \frac{\ln 10}{0.0040} = 576$ m. c) $\frac{dv}{v^2} = -c\,dt$ gives $\frac{1}{v} - \frac{1}{v_0} = ct$, so $t = \frac{1}{0.0040}\left(\frac{1}{30} - \frac{1}{300}\right) = 7.5$ s.

</details>
