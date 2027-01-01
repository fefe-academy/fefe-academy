---
title: "Oscillation Problems: Springs, Pendulums and Energy"
level: 5
subject: physics
unit: "E"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One equation describes a skyscraper, a cork in a bottle and a tunnel through the Earth. If the force grows with the distance, you already know the period."
---
High up in a skyscraper in Taiwan, between the 87th and the 92nd floor, hangs a golden ball of 660 tons. Tourists take pictures with it. During a typhoon in 2015, it swung a whole meter to each side, while the people a few floors above hardly spilled their tea. The ball does nothing but oscillate, and it does it at the same rhythm as the tower, only always in the opposite direction. Somebody had to calculate how long the cables must be.

## How do you recognize it?

A body oscillates harmonically if the force that pulls it back is proportional to how far away it is. Then, for some constant $\omega$,

$$
a = -\omega^2x
$$

So there's a recipe that always works:

1. Find the point of equilibrium, and measure $x$ from there.
2. Push the body by $x$ and write down the **net** force.
3. Bring it into the form $a = -(\text{something})\,x$. What's in the parentheses is $\omega^2$.
4. The period is $T = \frac{2\pi}{\omega}$.

For a spring, $\omega^2 = \frac{k}{m}$. For a pendulum with small swings, $\omega^2 = \frac{g}{L}$. But the recipe also works for things you've never seen before.

**Example 1.** A wooden cylinder floats upright in water, 12 cm deep. You push it down a little and let go. Pushed down by $x$, it displaces an extra volume $Ax$, so the buoyancy grows by $\rho gAx$. That's a force back, proportional to $x$. Its mass is $m = \rho AL$, where $L = 12$ cm is how deep it sits. So $a = -\frac{\rho gA}{\rho AL}x = -\frac{g}{L}x$, and

$$
T = 2\pi\sqrt{\frac{L}{g}} = 2\pi\sqrt{\frac{0.12}{9.8}} = 0.70 \text{ s}
$$

It's a pendulum as long as its depth, without any string. Nobody had told you that formula.

![A cylinder floating upright, once at rest with the depth L and once pushed down by x. The extra buoyancy is drawn as an arrow pointing up.](/figures/floating-rod.svg)

## The three equations, read with care

$$
x = A\sin(\omega t + \varphi) \qquad v = A\omega\cos(\omega t + \varphi) \qquad a = -\omega^2x
$$

The maximum speed is $A\omega$, in the middle. The maximum acceleration is $A\omega^2$, at the ends. The phase $\varphi$ comes from the start: put $t = 0$ into the first two and divide.

**Example 2.** A mass of 0.50 kg on a spring with $k = 200$ N/m is at $x = +3.0$ cm at $t = 0$ and moves at $+0.80$ m/s. Find the equation.
- $\omega = \sqrt{\frac{200}{0.50}} = 20$ rad/s.
- $A\sin\varphi = 0.030$ and $A\cos\varphi = \frac{0.80}{20} = 0.040$. So $A = \sqrt{0.030^2 + 0.040^2} = 0.050$ m, and $\tan\varphi = 0.75$, $\varphi = 0.64$ rad.
- $x = 0.050\sin(20t + 0.64)$.

The calculator always gives an angle between −90° and 90°. If the cosine is negative, so if it's moving the other way, you have to add $\pi$.

## With energy it's often faster

If no time is asked for, leave out the sine:

$$
\tfrac{1}{2}mv^2 + \tfrac{1}{2}kx^2 = \tfrac{1}{2}kA^2 \quad\Rightarrow\quad v = \pm\,\omega\sqrt{A^2 - x^2}
$$

**Example 3.** Where are kinetic and potential energy equal? $\frac{1}{2}kx^2 = \frac{1}{4}kA^2$, so at $x = \frac{A}{\sqrt{2}} = 0.71A$. Halfway out, at $x = \frac{A}{2}$, three quarters of the energy is still motion, and it still has 87% of its top speed. It slows down late, and that's why a swing seems to hang at the top for a moment.

![The potential energy of a spring as a parabola with a horizontal line for the total energy. The kinetic energy is the gap between them, with marks at half the amplitude and at seven tenths of it.](/figures/energy-oscillator.svg)

## A vertical spring, and a pendulum somewhere else

Hang a mass on a spring, and it stretches by $\Delta L = \frac{mg}{k}$. From there on, gravity is balanced, and it oscillates around the **new** position just as it would on a table. That gives you a wonderful shortcut: $\frac{m}{k} = \frac{\Delta L}{g}$, so $T = 2\pi\sqrt{\frac{\Delta L}{g}}$. To find the period, you don't need the mass or the constant. A ruler is enough.

**Example 4.** A car sinks by 5.0 cm when it stands on its springs. Without shock absorbers it'd bounce with $T = 2\pi\sqrt{\frac{0.050}{9.8}} = 0.45$ s.

A spring keeps its period on the Moon, but a pendulum doesn't. Its period grows by $\sqrt{\frac{9.8}{1.62}} = 2.5$ times. And for a clock on a mountain or in a warm room, a small change is enough: $\frac{\Delta T}{T} = \frac{1}{2}\frac{\Delta L}{L} - \frac{1}{2}\frac{\Delta g}{g}$.

And the golden ball? The tower swings with a period of about 6.8 s. $L = g\left(\frac{T}{2\pi}\right)^2 = 11.5$ m. That's the length of its cables, near enough.

## Your turn

**How do you know that a motion is harmonic?** The acceleration is proportional to the distance from the equilibrium and points back toward it.

**You double the amplitude of a mass on a spring. What happens to the period, the top speed and the energy?** The period stays the same, the top speed doubles and the energy becomes four times as large.

**Where's the speed greatest, and where's the acceleration greatest?** The speed in the middle, the acceleration at the ends.

**A mass stretches a spring by 10 cm. Can you find the period from that alone?** Yes: $T = 2\pi\sqrt{\frac{0.10}{g}} = 0.63$ s.

**You take a pendulum clock and a clock with a spring to the Moon. Which one still works?** The one with the spring. The pendulum's period depends on $g$.

## What to take away

Whenever a body is pulled back with $a = -\omega^2x$, it oscillates with $T = \frac{2\pi}{\omega}$. Push it by $x$ from its equilibrium, write the net force, and read off $\omega^2$. The starting position and speed give the amplitude and the phase. If time isn't asked for, use the energy: $v = \omega\sqrt{A^2 - x^2}$.
