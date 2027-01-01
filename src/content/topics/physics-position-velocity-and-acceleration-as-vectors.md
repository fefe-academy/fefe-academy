---
title: "Position, Velocity and Acceleration as Vectors"
level: 4
subject: physics
unit: "A"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three arrows describe any motion. Get velocity and acceleration from the position with derivatives, and split the acceleration into the part that changes the speed and the part that turns."
---
A fly moves around a room. How would you describe its flight so exactly that someone could repeat it? You need to say where it is at every instant, with three numbers that change. That list of numbers is a vector that depends on time. Everything else, how fast it goes, where it is heading and how sharply it turns, is already inside. You only have to take derivatives.

## What is the position vector?

It is the arrow that goes from the origin to the object:

$$
\vec{r}(t) = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath} + z(t)\,\hat{k}
$$

The **trajectory** is the curve drawn by its tip. To find its equation, eliminate the time. If $x = 2t$ and $y = 3 + t^2$, then $t = \frac{x}{2}$ and $y = 3 + \frac{x^2}{4}$, a parabola.

The **displacement** between two moments is $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$, a straight arrow. The **distance traveled** is measured along the curve and is never shorter. If you go around the block and return home, the displacement is zero.

## How do you get the velocity?

The average velocity is $\frac{\Delta\vec{r}}{\Delta t}$. When you make the interval shrink toward zero, you get the **instantaneous velocity**, the derivative of the position:

$$
\vec{v} = \frac{d\vec{r}}{dt} = \frac{dx}{dt}\,\hat{\imath} + \frac{dy}{dt}\,\hat{\jmath}
$$

It is always **tangent** to the trajectory. Its magnitude is the **speed**, $v = \sqrt{v_x^2 + v_y^2}$, the number on the speedometer.

## And the acceleration?

$$
\vec{a} = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2}
$$

**Example 1.** $\vec{r} = (t^3 - 3t)\,\hat{\imath} + 2t^2\,\hat{\jmath}$, in SI units. Find the velocity, the speed and the acceleration at $t = 2$ s.

$\vec{v} = (3t^2 - 3)\,\hat{\imath} + 4t\,\hat{\jmath}$, and at 2 s, $9\,\hat{\imath} + 8\,\hat{\jmath}$ m/s, with a speed of $\sqrt{81 + 64} = 12.0$ m/s.

$\vec{a} = 6t\,\hat{\imath} + 4\,\hat{\jmath}$, and at 2 s, $12\,\hat{\imath} + 4\,\hat{\jmath}$ m/s², with a magnitude of 12.6 m/s².

### Can you go the other way?

With integrals. If you know the acceleration, integrate once to find the velocity and again for the position. Each integral adds a constant, which is the initial velocity or the initial position:

$$
\vec{v} = \vec{v}_0 + \int_0^t \vec{a}\,dt \qquad \vec{r} = \vec{r}_0 + \int_0^t \vec{v}\,dt
$$

With constant $\vec{a}$, you recover the equations that you know. So they weren't new laws. They are the integral of a constant.

## What do the two parts of the acceleration do?

The velocity can change in size and in direction. Split the acceleration along the trajectory and perpendicular to it.

- The **tangential** acceleration changes the **speed**: $a_t = \dfrac{dv}{dt}$, the derivative of the speed.
- The **normal** or centripetal acceleration changes the **direction**: $a_n = \dfrac{v^2}{R}$, where $R$ is the radius of curvature, the radius of the circle that best fits the curve at that point.

They are perpendicular, so $a^2 = a_t^2 + a_n^2$.

![A curved path with a point on it. The velocity is drawn along the tangent, and the acceleration is split into one arrow along the tangent and another toward the inside of the curve.](/figures/tangential.svg)

| Motion | $a_t$ | $a_n$ |
| --- | --- | --- |
| uniform, straight | 0 | 0 |
| straight, speeding up | not 0 | 0 |
| uniform circular | 0 | constant |
| any curve with changing speed | not 0 | not 0 |

**Example 2.** Continue example 1. How much of the acceleration at $t = 2$ s changes the speed, and what is the radius of curvature?

There is a shortcut for $a_t$. It is the projection of $\vec{a}$ on the direction of the velocity:

$$
a_t = \frac{\vec{a}\cdot\vec{v}}{v} = \frac{12 \times 9 + 4 \times 8}{12.04} = 11.6 \text{ m/s}^2
$$

$a_n = \sqrt{a^2 - a_t^2} = \sqrt{160 - 135.2} = 4.98$ m/s². And $R = \frac{v^2}{a_n} = \frac{145}{4.98} = 29.1$ m. At that point the path curves like a circle of 29 m.

If $\vec{a}\cdot\vec{v}$ is positive, the object speeds up. If it is negative, it slows down. If it is zero, it only turns. The dot product tells you at once.

## Your turn

**What is the difference between displacement and distance traveled?** The displacement is the straight arrow from the starting point to the end. The distance is measured along the path and is equal or longer.

**How do you find the equation of the trajectory if you know $x(t)$ and $y(t)$?** Isolate the time in one of them and substitute it in the other, so that only $x$ and $y$ remain.

**In what direction does the velocity vector always point?** Along the tangent to the trajectory at that point, in the direction of the motion.

**What does it mean if the acceleration is perpendicular to the velocity at a given moment?** At that instant the speed isn't changing. The object only turns, since the whole acceleration is normal.

**What do you need besides the acceleration to find the position by integration?** The initial velocity and the initial position. They are the constants that appear when you integrate twice.

## What to take away

The position is a vector that depends on time. Its derivative is the velocity, tangent to the path, and the derivative of the velocity is the acceleration. To go back, integrate and add the initial conditions. The tangential acceleration changes the speed and the normal one changes the direction. The dot product of $\vec{a}$ and $\vec{v}$ tells you whether the object speeds up, slows down or only turns.
