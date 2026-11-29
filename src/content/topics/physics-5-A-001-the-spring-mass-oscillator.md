---
title: "The Spring-Mass Oscillator"
level: 5
subject: physics
unit: "A"
order: 1
status: "available"
video: null
duration: null
cover: "A mass on a spring is the simplest oscillator there is, and its period depends on the mass and the spring, and on nothing else."
---
A spring, a mass and a wall are the three ingredients of the most-studied
oscillator in physics. And what comes out of it is a formula you can hold
in your head: the period of a mass on a spring depends on the mass and the
spring constant, and on nothing else at all.

And a car suspension and a tuning fork and every molecule in a solid are
all versions of the same machine.

## The restoring force

**Simple harmonic motion is the motion of a particle whose acceleration is
always directed toward a fixed point and whose magnitude is proportional
to the distance from that point.**

And that single sentence is a definition, but it is also a promise: if
the acceleration obeys that rule, the motion turns out to be a pure sine
wave, and everything about it can be written down.

And a spring delivers exactly that kind of force. Hooke's law says the
force a spring exerts is proportional to how far you have stretched or
squashed it, and always points back toward the unstretched length:

$$
F = -kx
$$

And $x$ is the displacement from the equilibrium position in meters, $k$ is
the spring constant in newtons per meter, and $F$ is the restoring force in
newtons. And the minus sign is the whole point of the model: stretch the
spring and it pulls back.

And a mass on a spring also feels gravity, which pulls it down by a
constant amount. And a constant force simply shifts the equilibrium
position without changing the period, which is why a vertical spring and a
horizontal one oscillate at the same rate.

## Getting the period

And Newton's second law says the net force equals the mass times the
acceleration. And putting the two together:

$$
m\frac{d^2x}{dt^2} = -kx
$$

And dividing through by $m$ gives a differential equation whose solutions
are sines and cosines, provided the angular frequency satisfies one
condition:

$$
\omega^2 = \frac{k}{m}
$$

And since one full cycle of a sine wave takes $2\pi/\omega$, the period
comes out as

$$
T = 2\pi\sqrt{\frac{m}{k}}
$$

And that result is remarkable for what it does not contain. **The period of
a spring-mass oscillator does not depend on the amplitude.** Push the mass
twice as far and it takes exactly the same time to come back.

### Worked calculation

And a 0.50 kg mass hangs from a spring with a spring constant of 200 N/m.

And the angular frequency is

$$
\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{200}{0.50}} = \sqrt{400} = 20 \text{ rad/s}
$$

And the period is

$$
T = \frac{2\pi}{\omega} = \frac{2\pi}{20} = 0.314 \text{ s}
$$

And the frequency is the reciprocal of the period, so

$$
f = \frac{1}{T} = \frac{1}{0.314} = 3.18 \text{ Hz}
$$

And this is why a spring is a poor clock and a good sensor. And it is why
the bathroom scale is a spring, and it works because $k$ is known
precisely.

## The energy of the oscillator

And the energy of a mass on a spring is easy to write down and easy to
picture. And the kinetic energy is

$$
E_k = \frac{1}{2}mv^2
$$

And the elastic potential energy stored in the spring is

$$
E_p = \frac{1}{2}kx^2
$$

And when you add them together, using the fact that the speed at
displacement $x$ is $v = \omega\sqrt{A^2 - x^2}$, the total simplifies to a
constant:

$$
E = \frac{1}{2}kA^2
$$

And $A$ is the amplitude, the greatest distance from equilibrium the mass
ever reaches. And the total energy of the oscillator is fixed at
$\frac{1}{2}kA^2$, and it is all kinetic at the equilibrium point and all
potential at the turning points.

### Worked calculation

And with the same 0.50 kg mass on the same 200 N/m spring, released from
0.10 m:

$$
E = \frac{1}{2} \times 200 \times (0.10)^2 = 1.0 \text{ J}
$$

And the speed at the equilibrium point is the maximum, since all of that
energy is kinetic there:

$$
\frac{1}{2}mv_{max}^2 = 1.0 \text{ J} \quad \Rightarrow \quad v_{max} = \sqrt{\frac{2 \times 1.0}{0.50}} = 2.0 \text{ m/s}
$$

And it also follows that $v_{max} = \omega A = 20 \times 0.10 = 2.0$ m/s,
which is the same number arrived at in a different way.

## Resonance: pushing at the right frequency

And if you drive the mass with a periodic force at a frequency close to
the natural frequency $\omega$, the amplitude of the motion grows
dramatically instead of staying small.

And the reason is that each push arrives in step with the motion and so
adds energy at exactly the right moment. And the effect is sharp: at a
driving frequency far from resonance the mass barely responds, and at
resonance the amplitude can become many times larger than the static
deflection would suggest.

And engineers both fear and use this. And a tall building, a bridge deck
and a car body all have a natural frequency, and a steady wind at that
frequency is dangerous for exactly this reason. And the Tacoma Narrows
Bridge failure of 1940, in which wind-induced torsional oscillations tore
the deck apart, is the standard example.

And the flip side is the tuning fork, the flute and the radio, all of
which work by driving a resonance on purpose.

## Your turn

**A: the spring constant is doubled while the mass stays the same. What
happens to the period?** It is divided by $\sqrt{2}$, because $T$ goes as
$1/\sqrt{k}$.

**A: why does the amplitude not appear in the formula for the period?**
Because the equation of motion is linear, and in a linear system the
natural frequency is a property of the system alone.

**A: a 0.20 kg mass on a 50 N/m spring. What is its period?**
$T = 2\pi\sqrt{0.20/50} = 2\pi\sqrt{0.004} = 0.40$ s.

**A: what happens to the total energy if you pull the mass from 0.10 m to
0.20 m and release it from rest?** It quadruples, since $E = \frac{1}{2}kA^2$
and the amplitude has doubled.

**A: why does a bathroom scale work at all?** It is a calibrated spring,
and $F = kx$ with a known $k$ turns an unknown weight into a reading.

## What to take away

The spring-mass oscillator is the template for every back-and-forth system
in physics, and its period follows from one line of Newton's second law:
$T = 2\pi\sqrt{m/k}$, independent of amplitude. Its energy is fixed at
$\frac{1}{2}kA^2$ and slides between kinetic and potential as the mass
moves. And the same mathematics reappears in molecules, in circuits, in the
ear, and in every structure that can be made to resonate.