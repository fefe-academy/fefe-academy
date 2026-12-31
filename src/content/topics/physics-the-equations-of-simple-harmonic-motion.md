---
title: "The Equations of Simple Harmonic Motion"
level: 5
subject: physics
unit: "E"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Position, velocity, acceleration, phase and energy of anything that swings back and forth. Write the equation from the data, and read the data from the equation."
---
A child on a swing, the string of a guitar, a skyscraper in the wind, the atoms of the table. They all do the same thing: when they move away from their place, something pulls them back, and when they arrive they are going too fast to stop. If the pull is proportional to the distance, a single equation describes them all. Learn to write it, and you will have half of the physics of waves done.

## What is the condition?

The net force is proportional to the displacement and opposite to it:

$$
F = -kx \quad \Rightarrow \quad a = -\omega^2x \qquad \omega = \sqrt{\frac{k}{m}}
$$

We look for a function whose second derivative is itself with a minus sign. Sine and cosine do that.

## What is the equation?

$$
x(t) = A\sin(\omega t + \varphi_0)
$$

- $A$, the **amplitude**, is the greatest displacement.
- $\omega = \frac{2\pi}{T} = 2\pi f$, the **angular frequency**, in rad/s.
- $\varphi_0$, the **initial phase**, says where it was at $t = 0$.
- $\omega t + \varphi_0$ is the **phase**. Always in **radians**: check your calculator.

You can write it with a cosine too. $\sin\left(\alpha + \frac{\pi}{2}\right) = \cos\alpha$, so only the initial phase changes.

Take derivatives:

$$
v = A\omega\cos(\omega t + \varphi_0) \qquad a = -A\omega^2\sin(\omega t + \varphi_0)
$$

| Point | $x$ | $v$ | $a$ |
| --- | --- | --- | --- |
| center | 0 | $\pm A\omega$ | 0 |
| ends | $\pm A$ | 0 | $\mp A\omega^2$ |

If the time doesn't matter, eliminate it with $\sin^2 + \cos^2 = 1$:

$$
v = \pm\omega\sqrt{A^2 - x^2}
$$

![Three graphs, one below the other, of position, velocity and acceleration against time. The velocity runs a quarter of a period ahead of the position, and the acceleration is the position upside down.](/figures/shm.svg)

## How do you find the initial phase?

With **two** pieces of data: the position and the direction of the motion at $t = 0$. The position alone gives two possible angles.

**Problem 1.** A body oscillates with $A = 6$ cm and $T = 0.5$ s. At $t = 0$ it is at $x = +3$ cm and moves toward the center. Write its equation.

$\omega = 4\pi$ rad/s. $3 = 6\sin\varphi_0$, $\sin\varphi_0 = 0.5$: $\varphi_0 = \frac{\pi}{6}$ or $\frac{5\pi}{6}$. It moves toward the center, so $v < 0$ and $\cos\varphi_0 < 0$. It is $\frac{5\pi}{6}$:

$$
x = 0.06\sin\left(4\pi t + \frac{5\pi}{6}\right) \text{ m}
$$

When does it first pass the center? The phase must reach $\pi$: $4\pi t = \frac{\pi}{6}$, $t = \frac{1}{24}$ s. $v_{\max} = 0.06 \times 4\pi = 0.754$ m/s, $a_{\max} = 9.47$ m/s².

**Problem 2. Read the equation.** $x = 0.2\cos\left(10t - \frac{\pi}{3}\right)$ in SI units. $A = 20$ cm, $\omega = 10$ rad/s, $T = 0.628$ s, $f = 1.59$ Hz. At $t = 0$, $x = 0.1$ m, and $v = -2\sin\left(-\frac{\pi}{3}\right) = +1.73$ m/s, moving away. When it is at $x = 12$ cm: $\lvert v\rvert = 10\sqrt{0.04 - 0.0144} = 1.6$ m/s, $a = -100 \times 0.12 = -12$ m/s².

## What about the energy?

$$
K = \frac{1}{2}m\omega^2(A^2 - x^2) \qquad U = \frac{1}{2}kx^2 \qquad E = \frac{1}{2}kA^2
$$

The total is constant and depends on the **square** of the amplitude.

**Problem 3.** Where are $K$ and $U$ equal? $\frac{1}{2}kx^2 = \frac{1}{2} \cdot \frac{1}{2}kA^2$: $x = \pm\frac{A}{\sqrt{2}} = \pm 0.707A$, and not at $\frac{A}{2}$. At $\frac{A}{2}$ the potential energy is only a quarter of the total.

**Problem 4.** A mass of 300 g on a spring makes 20 oscillations in 12.6 s with an amplitude of 5 cm. $T = 0.63$ s, $k = \frac{4\pi^2m}{T^2} = 29.8$ N/m. $E = \frac{1}{2} \times 29.8 \times 0.0025 = 0.037$ J.

### And the pendulum?

For small angles, below about 15°, $\sin\theta \approx \theta$ and the motion is harmonic, with $T = 2\pi\sqrt{\frac{\ell}{g}}$. It doesn't depend on the mass or on the amplitude. With a pendulum and a watch you can measure $g$: $\ell = 1.00$ m and $T = 2.007$ s give $g = \frac{4\pi^2\ell}{T^2} = 9.80$ m/s².

## Your turn

**How do you recognize a simple harmonic motion from its acceleration?** The acceleration is proportional to the displacement and has the opposite sign: $a = -\omega^2x$.

**Where are the velocity and the acceleration greatest in an oscillation?** The velocity at the center, and the acceleration at the ends.

**Why isn't the initial position enough to find the initial phase?** The sine has the same value for two angles. You also need to know in which direction the body is moving.

**What happens to the energy of an oscillator if you triple its amplitude?** It is multiplied by 9, because it depends on the square of the amplitude.

**How does the period of a mass on a spring change if the amplitude doubles?** It doesn't change. The body travels farther, but it moves faster in the same proportion.

## What to take away

If $a = -\omega^2x$, the motion is $x = A\sin(\omega t + \varphi_0)$, and its derivatives give the velocity and the acceleration. Find $\omega$ from the period or from $\sqrt{k/m}$, and the initial phase from the position and the direction at the start. Without time, use $v = \omega\sqrt{A^2 - x^2}$. The energy $\frac{1}{2}kA^2$ passes from kinetic to potential and back. Work in radians.
