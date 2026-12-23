---
title: "The Spring-Mass Oscillator"
level: 5
subject: physics
unit: "A"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A mass on a spring is the simplest oscillator there is, and its period depends on the mass and the spring, and on nothing else."
---
What determines the period of a mass on a spring? A spring, a mass and a wall are the three ingredients of the most-studied oscillator in physics, and the formula that comes out is one you can hold in your head: the period depends on the mass and the spring constant, and on nothing else at all.

A car's suspension, a tuning fork and every molecule in a solid are all
versions of the same machine.

## What does the restoring force mean?

**Simple harmonic motion is the motion of a particle whose acceleration is
always directed toward a fixed point and whose magnitude is proportional
to the distance from that point.**

That single sentence is a definition, but it is also a promise: if
the acceleration obeys that rule, the motion turns out to be a pure sine
wave, and everything about it can be written down.

A spring delivers exactly that kind of force. Hooke's law says the
force a spring exerts is proportional to how far you have stretched or
squashed it, and always points back toward the unstretched length:

$$
F = -kx
$$

$x$ is the displacement from the equilibrium position in meters, $k$ is
the spring constant in newtons per meter, and $F$ is the restoring force in
newtons. The minus sign is the whole point of the model: stretch the
spring and it pulls back.

A mass on a spring also feels gravity, which pulls it down by a
constant amount. A constant force simply shifts the equilibrium
position without changing the period, which is why a vertical spring and a
horizontal one oscillate at the same rate. The size of that shift is
the weight divided by the spring constant:

$$
x_0 = \frac{mg}{k}
$$

For a 0.50 kg mass on a 200 N/m spring it comes out at 2.45 cm.

## How can you find the period?

Newton's second law says the net force equals the mass times the
acceleration. Putting the two together:

$$
m\frac{d^2x}{dt^2} = -kx
$$

Dividing through by $m$ gives a differential equation whose solutions
are sines and cosines, provided the angular frequency satisfies one
condition:

$$
\omega^2 = \frac{k}{m}
$$

Since one full cycle of a sine wave takes $2\pi/\omega$, the period
comes out as

$$
T = 2\pi\sqrt{\frac{m}{k}}
$$

That result is remarkable for what it does not contain. **The period of
a spring-mass oscillator does not depend on the amplitude.** Push the mass
twice as far and it takes exactly the same time to come back.

### How do you calculate the period and the frequency?

A 0.50 kg mass hangs from a spring with a spring constant of 200 N/m.

*Step one, find the question:* the period of the oscillation, in seconds,
and the frequency in hertz.

*Step two, the givens:* the mass is 0.50 kg and the spring constant is
200 N/m.

*Step three, the equation:* $\omega = \sqrt{k/m}$, then $T = 2\pi/\omega$,
then $f = 1/T$.

*Step four, the arithmetic:* $\omega = \sqrt{200/0.50} = \sqrt{400} =
20$ rad/s, so $T = 2\pi/20 = 0.314$ s and $f = 1/0.314 = 3.18$ Hz.

*Step five, the check:* the frequency and the period have to multiply to
one, and $3.18 \times 0.314 = 1.00$. The formula needs the mass in kilograms.
Putting in the weight, 4.91 N, by mistake would give 0.98 s.

Because the period does not change with the size of the swing, a wheel
on a spring keeps good time, and that is what ticks inside a mechanical
watch. A spring is a good sensor too. A bathroom scale with a spring
inside turns your weight into a stretch, and it works because $k$ is
known precisely.

## How much energy does the oscillator have?

The energy of a mass on a spring is easy to write down and easy to
picture. The kinetic energy is

$$
E_k = \frac{1}{2}mv^2
$$

The elastic potential energy stored in the spring is

$$
E_p = \frac{1}{2}kx^2
$$

When you add them together, using the fact that the speed at
displacement $x$ is $v = \omega\sqrt{A^2 - x^2}$, the total simplifies to a
constant:

$$
E = \frac{1}{2}kA^2
$$

$A$ is the amplitude, the greatest distance from equilibrium the mass
ever reaches. The total energy of the oscillator is fixed at
$\frac{1}{2}kA^2$, and it is all kinetic at the equilibrium point and all
potential at the turning points.

### How do you calculate the oscillator's total energy?

With the same 0.50 kg mass on the same 200 N/m spring, released from
0.10 m:

$$
E = \frac{1}{2} \times 200 \times (0.10)^2 = 1.0 \text{ J}
$$

The speed at the equilibrium point is the maximum, since all of that
energy is kinetic there:

$$
\frac{1}{2}mv_{\text{max}}^2 = 1.0 \text{ J} \quad \Rightarrow \quad v_{\text{max}} = \sqrt{\frac{2 \times 1.0}{0.50}} = 2.0 \text{ m/s}
$$

It also follows that $v_{\text{max}} = \omega A = 20 \times 0.10 = 2.0$ m/s,
which is the same number arrived at in a different way.

## How much energy is present at any point?

The two energies can be worked out anywhere in the swing, and they
always add back to 1.0 J. At 0.06 m from equilibrium the speed is

$$
v = \omega\sqrt{A^2 - x^2} = 20\sqrt{0.10^2 - 0.06^2} = 1.6 \text{ m/s}
$$

The kinetic energy there is $\frac{1}{2}(0.50)(1.6)^2 = 0.64$ J, the
elastic energy is $\frac{1}{2}(200)(0.06)^2 = 0.36$ J, and the two add to 1.00 J.

## What is missing from the formula?

The equation of motion has no friction in it, and a real spring does,
so a real oscillator loses amplitude and stops. The frequency hardly
changes while it dies away, which is why a struck tuning fork stays on the
same note as it fades.

## What happens if you push at the right frequency?

If you drive the mass with a periodic force at a frequency close to
the natural frequency $\omega$, the amplitude of the motion grows
dramatically instead of staying small.

The reason is that each push arrives in step with the motion and so
adds energy at exactly the right moment. The effect is sharp: at a
driving frequency far from resonance the mass barely responds, and at
resonance the amplitude can become many times larger than the static
deflection would suggest.

Engineers both fear this and use it. A tall building, a bridge deck and
a car body all have natural frequencies, and a push that repeats at one
of them is dangerous. When London's Millennium Bridge opened in 2000,
the deck swayed sideways about once a second, close to the rate at which
the feet of a walking crowd push from side to side, and the bridge
closed for almost two years while dampers were installed. The Tacoma
Narrows Bridge failure of 1940 is often given as an example of
resonance, but the wind there was steady. It fed a twisting motion that
grew by itself, which engineers call flutter.

The flip side is the tuning fork, the flute and the radio, all of
which work by driving a resonance on purpose.

## Your turn

**The spring constant is doubled while the mass stays the same. What
happens to the period?** It is divided by $\sqrt{2}$, because $T$ goes as
$1/\sqrt{k}$.

**Why does the amplitude not appear in the formula for the period?**
Because the equation of motion is linear, and in a linear system the
natural frequency is a property of the system alone.

**A 0.20 kg mass on a 50 N/m spring. What is its period?**
$T = 2\pi\sqrt{0.20/50} = 2\pi\sqrt{0.004} = 0.40$ s.

**What happens to the total energy if you release the mass from 0.20 m
instead of 0.10 m?** It quadruples, since $E = \frac{1}{2}kA^2$ and the
amplitude has doubled.

**How does the spring in a bathroom scale turn your weight into a
reading?** The spring is calibrated, so its $k$ is known, and $F = kx$
turns the distance it moves into a force.

## What to take away

The spring-mass oscillator is the template for every back-and-forth system
in physics, and its period follows from one line of Newton's second law:
$T = 2\pi\sqrt{m/k}$, independent of amplitude. Its energy is fixed at
$\frac{1}{2}kA^2$ and slides between kinetic and potential as the mass
moves. The same mathematics reappears in molecules, in circuits, in the
ear, and in every structure that can be made to resonate.
