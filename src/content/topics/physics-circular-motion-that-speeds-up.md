---
title: "Circular Motion That Speeds Up"
level: 4
subject: physics
unit: "A"
order: 13
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A fan that starts, a wheel that brakes, a disc that speeds up. Use the same equations as on a straight line, with angles, and split the acceleration in two."
---
You turn on a fan. At first you can see each blade, then only a blur. How many turns has it made until it reached full speed? You already have the tools. Everything you know about motion in a straight line has a twin in circular motion. Where there were meters there are now radians, and where there was acceleration, angular acceleration.

## What is angular acceleration?

It is the change of the angular speed per unit of time:

$$
\alpha = \frac{d\omega}{dt} = \frac{\omega - \omega_0}{t}
$$

in rad/s². The second expression is valid if $\alpha$ is constant. Then

$$
\omega = \omega_0 + \alpha t \qquad \theta = \theta_0 + \omega_0 t + \frac{1}{2}\alpha t^2 \qquad \omega^2 - \omega_0^2 = 2\alpha\,\Delta\theta
$$

| Straight line | Circle | Link |
| --- | --- | --- |
| $x$ | $\theta$ | $s = \theta R$ |
| $v$ | $\omega$ | $v = \omega R$ |
| $a_t$ | $\alpha$ | $a_t = \alpha R$ |

The links only work with **radians**.

**Problem 1. The fan.** It goes from rest to 900 rpm in 6 s. Find $\alpha$ and the number of turns.

$\omega = 900 \times \frac{2\pi}{60} = 94.2$ rad/s. $\alpha = \frac{94.2}{6} = 15.7$ rad/s². $\Delta\theta = \frac{1}{2} \times 15.7 \times 36 = 283$ rad, and $\frac{283}{2\pi} = 45$ turns.

A faster way: the average speed is 450 rpm, 7.5 turns per second, during 6 s. That makes 45 turns.

**Problem 2. Braking.** A wheel at 20 rad/s stops after 8 turns. How long did it take? $\Delta\theta = 16\pi = 50.3$ rad. $\alpha = \frac{0 - 400}{2 \times 50.3} = -3.98$ rad/s². $t = \frac{20}{3.98} = 5.03$ s.

## What accelerations does a point on the wheel have?

Two, and they are perpendicular.

**Tangential**, because its speed changes:

$$
a_t = \alpha R
$$

**Normal** or centripetal, because its direction changes:

$$
a_n = \omega^2 R = \frac{v^2}{R}
$$

$$
a = \sqrt{a_t^2 + a_n^2}
$$

The tangential one is constant if $\alpha$ is. The normal one grows with the square of the angular speed. At the start, when the wheel is still almost at rest, the acceleration is almost all tangential. After a while the normal one dominates.

![A wheel that speeds up, drawn at two moments. At first the acceleration of a point on the rim points along the tangent. Later it points almost toward the center.](/figures/circular-acc.svg)

**Problem 3.** A point on the rim of a disc with a radius of 0.4 m starts from rest with $\alpha = 2$ rad/s². When are the two accelerations equal? What are the total acceleration and the angle turned by then?

$a_t = 0.8$ m/s². $\omega^2 R = \alpha R$ gives $\omega^2 = \alpha$, so $(2t)^2 = 2$ and $t = 0.707$ s. $a = 0.8\sqrt{2} = 1.13$ m/s².

$\Delta\theta = \frac{1}{2} \times 2 \times 0.5 = 0.5$ rad. Look at the result. $\omega^2 = 2\alpha\Delta\theta$ with $\omega^2 = \alpha$ always gives $\Delta\theta = \frac{1}{2}$ rad, about 28.6°, for any wheel and any $\alpha$. The radius doesn't matter either.

## How do you apply it to vehicles?

**Problem 4.** A car starts on a circular track with a radius of 80 m with a constant $a_t = 1.5$ m/s². The tires can provide a total acceleration of 7 m/s² at most. At what speed does it skid, and what fraction of the circle has it covered?

$a_n = \sqrt{7^2 - 1.5^2} = 6.84$ m/s². $v = \sqrt{6.84 \times 80} = 23.4$ m/s, 84 km/h.

Distance: $s = \frac{v^2}{2a_t} = \frac{547}{3} = 182$ m. The circle measures 503 m, so 36% of a turn.

This shows why drivers don't brake and turn sharply at the same time. The grip has to be shared between the two accelerations.

**Problem 5. Two bodies on a circle.** Two runners start at the same point of a circular track with a length of 400 m, in opposite directions. One runs at a constant 6 m/s, and the other starts from rest at 0.5 m/s² up to the moment they meet. When do they meet for the first time?

Their distances add up to one lap: $6t + 0.25t^2 = 400$. $t^2 + 24t - 1{,}600 = 0$, so $t = -12 + \sqrt{144 + 1{,}600} = 29.8$ s. In the **same** direction, one would have to gain a whole lap: $0.25t^2 - 6t = 400$.

A circle adds only one new idea. Positions that differ by a whole number of laps are the same place.

## Your turn

**What does an angular acceleration of −3 rad/s² mean for a wheel with positive angular speed?** That it is braking: each second it loses 3 rad/s.

**How do you convert an angle of 100 rad into turns?** Divide by $2\pi$: about 15.9 turns.

**Which acceleration would a point on a wheel still have if its angular speed were constant?** The normal one, $\omega^2 R$, because its direction keeps changing. The tangential one would be zero.

**A wheel starts from rest. Which acceleration of a point on the rim is larger at the beginning?** The tangential one. The normal acceleration is zero at first, because it depends on the speed.

**Why shouldn't a driver brake hard in the middle of a curve?** The tires have a limited grip. What they use for braking is no longer available for turning, and the car can slide.

## What to take away

With constant angular acceleration, use the equations of the straight line with $\theta$, $\omega$ and $\alpha$, always in radians. Multiply by the radius to pass to meters. A point on the rim has a tangential acceleration $\alpha R$, which changes its speed, and a normal one, $\omega^2 R$, which grows quickly and changes its direction. The total is the hypotenuse of both. On a circular track, a whole lap brings you back to the same place.
