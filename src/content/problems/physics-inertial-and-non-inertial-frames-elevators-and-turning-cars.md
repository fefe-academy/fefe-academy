---
topic: "physics-inertial-and-non-inertial-frames-elevators-and-turning-cars"
---

### 1. The fish on the scale

A fish hangs from a spring scale in an elevator. At rest it shows 40 N. a) What does it show while the elevator accelerates downward at 2.0 m/s²? b) What acceleration would make it show 50 N?

<details>
<summary>Solution</summary>

$m = \frac{40}{9.8} = 4.08$ kg. a) $4.08 \times (9.8 - 2.0) = 31.8$ N. b) $a = \frac{50}{4.08} - 9.8 = 2.45$ m/s², upward.

</details>

### 2. The slipping cup

A cup stands on the flat dashboard of a car, with a coefficient of static friction of 0.35. What's the largest acceleration at which it stays there? Solve it from outside and from inside.

<details>
<summary>Solution</summary>

From outside: friction is the only horizontal force, and it has to accelerate the cup: $\mu mg = ma$, $a = 0.35 \times 9.8 = 3.4$ m/s². From inside: friction balances the inertial force: $\mu mg = ma$. It's the same equation, read in two ways.

</details>

### 3. The spinning ride

In an amusement park ride, people stand with their backs against the wall of a cylinder with a radius of 2.5 m. It spins, and the floor drops away. The coefficient of friction is 0.40. How many turns per minute are needed so that nobody slides down?

<details>
<summary>Solution</summary>

From inside: the wall pushes with $F_N = m\omega^2r$, and friction has to carry the weight: $\mu m\omega^2r \geq mg$. $\omega = \sqrt{\frac{9.8}{0.40 \times 2.5}} = 3.13$ rad/s, which is $\frac{3.13 \times 60}{2\pi} = 30$ turns per minute. The mass drops out, so it works for everybody.

</details>

### 4. The pendulum in the elevator

A pendulum has a period of 2.00 s on the ground. What period does it have in an elevator that accelerates upward at 2.0 m/s²? And in one that falls freely?

<details>
<summary>Solution</summary>

$T = 2\pi\sqrt{\frac{L}{g'}}$ with $g' = 11.8$ m/s²: $T = 2.00\sqrt{\frac{9.8}{11.8}} = 1.82$ s. In free fall $g' = 0$, so it doesn't swing at all. If you give it a push, it goes around in circles.

</details>

### 5. Pulling the wedge

A block lies on a frictionless wedge with an angle of 30°. With what horizontal acceleration do you have to push the wedge so that the block doesn't slide on it, neither up nor down?

<details>
<summary>Solution</summary>

In the frame of the wedge, the inertial force $ma$ points against the push. Along the slope: $ma\cos 30° = mg\sin 30°$, so $a = g\tan 30° = 5.7$ m/s². The block is at rest when the surface is perpendicular to the effective gravity, like the water in a glass.

</details>

### 6. Atwood in an elevator

Masses of 3.0 kg and 2.0 kg hang from the ends of a rope over a light pulley on the ceiling of an elevator, which accelerates upward at 1.2 m/s². a) What's the acceleration of the masses with respect to the elevator? b) What's the tension? c) What's the acceleration of the 3.0 kg with respect to the building?

<details>
<summary>Solution</summary>

Inside, gravity is $g' = 9.8 + 1.2 = 11.0$ m/s². a) $a' = \frac{3.0 - 2.0}{5.0} \times 11.0 = 2.2$ m/s². b) $T = m_2(g' + a') = 2.0 \times 13.2 = 26.4$ N. c) Downward $2.2$ with respect to the elevator and upward $1.2$ with it: $1.0$ m/s² downward. Check from outside: $3.0 \times 9.8 - 26.4 = 3.0$ N $= 3.0 \times 1.0$.

</details>
