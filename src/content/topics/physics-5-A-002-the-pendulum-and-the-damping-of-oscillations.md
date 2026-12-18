---
title: "The Pendulum and the Damping of Oscillations"
level: 5
subject: physics
unit: "A"
order: 2
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "A pendulum's period depends on its length and on gravity, and almost on nothing else. Damping decides how it finally stops."
---
What makes the pendulum the oldest precision instrument in physics and the first device to show that time can be counted rather than merely measured? It works through a small piece of trigonometry that turns the pull of gravity into a restoring force.

The pendulum also exposes the limits of the simple oscillator model,
because a real pendulum is not ideal. It loses energy to the air and to
its pivot, and eventually it stops, and the way it stops tells you about
damping everywhere else in physics.

## What equation describes a pendulum's motion?

A pendulum is a bob of mass $m$ on a massless cord of length $L$,
pivoted at the top. When the bob is displaced to an angle $\theta$ from
the vertical, gravity pulls it back with a component along the arc of
$mg\sin\theta$.

That tangential force is what accelerates the bob, and the bob's moment
of inertia about the pivot is $I = mL^2$, so Newton's second law for
rotation gives

$$
I\alpha = -mgL\sin\theta
$$

With the moment of inertia substituted, $mL^2$ cancels and you are left
with the exact equation of motion for a simple pendulum:

$$
\frac{d^2\theta}{dt^2} = -\frac{g}{L}\sin\theta
$$

That equation is not linear, because $\sin\theta$ is not linear.

## What does the small-angle approximation state?

Here is where the mathematics earns its keep. For small angles,
measured in radians, $\sin\theta \approx \theta$, and the equation becomes

$$
\frac{d^2\theta}{dt^2} = -\frac{g}{L}\theta
$$

That is the simple harmonic oscillator equation again, with
$\omega^2 = g/L$, so

$$
T = 2\pi\sqrt{\frac{L}{g}}
$$

The pendulum shares the spring's most striking property: **the period
does not depend on the mass of the bob, and to a good approximation it does
not depend on the amplitude either.** That property, called
isochronism, is why a pendulum can be a clock.

### How do you carry out a damping calculation?

A pendulum of length 0.994 m in a laboratory where $g = 9.81$ m/s² has
a period of

$$
T = 2\pi\sqrt{\frac{0.994}{9.81}} = 2\pi\sqrt{0.10133} = 2\pi \times 0.31832 = 2.000 \text{ s}
$$

Exactly two seconds, which is why the length of a seconds pendulum is
close to one meter, and why that length was once the standard of
measurement in France.

The approximation has a price. At an amplitude of 0.4 radians, about
23°, the true period is 1% longer than the formula predicts, and the error
grows steadily as the swing gets wider.

### What does the history in the numbers reveal?

Christiaan Huygens built the first pendulum clock in 1656, and it became
the world's standard manner of timekeeping for several centuries, and the
Shortt-Synchronome clock achieved an accuracy of about one second per year
before the quartz clock superseded it in the 1930s. Before that, a
seismometer built by the Chinese scientist Zhang Heng in the first century
used a suspended weight to report the direction of distant earthquakes,
dropping a ball into the mouth of one of eight bronze frogs.

## Why does a pendulum's swing eventually die away?

A real pendulum loses energy every cycle, and the mechanism is friction
in the pivot plus drag from the air. A general model for a damped
oscillator adds a term proportional to the velocity:

$$
m\frac{d^2x}{dt^2} + c\frac{dx}{dt} + kx = 0
$$

The first term is inertia, the second is damping, and the third is the
restoring force. The ratio that decides the character of the motion is
the damping ratio $\zeta$, which measures the actual damping coefficient
against the critical value $c_{crit} = 2\sqrt{km}$:

$$
\zeta = \frac{c}{c_{crit}}
$$

Four regimes follow from it. At $\zeta = 0$ the oscillator never
stops, which is the idealization. For $0 < \zeta < 1$ it overshoots the
equilibrium each swing and the amplitude decays, and this is the
underdamped case. At $\zeta = 1$ it returns to equilibrium in the
shortest possible time without overshooting at all, and this is critical
damping, and a car door closer is designed to produce it. For
$\zeta > 1$ the system creeps back to equilibrium with no oscillation at all,
and this is overdamping.

### How do you calculate the damping ratio?

Take the 0.50 kg mass on the 200 N/m spring from before, and add a
damping coefficient of 4.0 N·s/m.

The critical damping coefficient is

$$
c_{crit} = 2\sqrt{km} = 2\sqrt{200 \times 0.50} = 2\sqrt{100} = 20 \text{ N·s/m}
$$

$$
\zeta = \frac{4.0}{20} = 0.20
$$

With $\zeta = 0.20 < 1$ the oscillator is underdamped, and it oscillates
with an angular frequency slightly below the undamped one:

$$
\omega_d = \omega_n\sqrt{1-\zeta^2} = 20\sqrt{1-0.04} = 19.6 \text{ rad/s}
$$

The amplitude falls as $e^{-\zeta\omega_n t} = e^{-4t}$, so it drops to
$1/e$ of its starting value after a time constant

$$
\tau = \frac{1}{\zeta\omega_n} = \frac{1}{4.0} = 0.25 \text{ s}
$$

The quality factor of the system, a single number for how slowly the
oscillation dies, is

$$
Q = \frac{1}{2\zeta} = \frac{1}{0.40} = 2.5
$$

## What do resonance and the Q factor describe?

A damped oscillator driven at a fixed frequency settles into motion at
that frequency, with an amplitude that depends on how close the driving
frequency is to the natural one. The height of the response peak is
roughly $Q$, and the width of the peak in frequency is roughly $f_0/Q$.

A high $Q$ means a sharp resonance, and a low $Q$ means a broad and
sluggish one. A tuning fork has a high $Q$ because it is nearly
undamped, and that is why a tuning fork sustains a note at one pitch
rather than a hiss.

It also explains why damping is not only a nuisance. In an
instrument, in a building and in a car you usually want the resonant peaks
flattened out so that nothing rings.

## Your turn

**A pendulum is moved to the Moon, where $g = 1.62$ m/s². What happens
to its period?** It gets longer by a factor of $\sqrt{9.81/1.62} \approx 2.46$,
because $T$ goes as $1/\sqrt{g}$.

**Why does the period of a pendulum not depend on the mass of the bob?**
The mass cancels out of the equation of motion entirely, since it appears
in both the restoring torque and the moment of inertia.

**A system has $\zeta = 0.8$. Does it overshoot?** Yes, because
$\zeta < 1$, so it is underdamped and oscillates with a decaying amplitude.

**What value of $\zeta$ returns a system to equilibrium fastest?**
$\zeta = 1$, the critically damped case.

**A driven oscillator has a sharp resonance. What does that say about
its $Q$?** It says $Q$ is large, because a sharp peak means a large ratio of
stored energy to energy lost per cycle.

## What to take away

The simple pendulum is the gravity-driven version of the harmonic
oscillator, and its period $T = 2\pi\sqrt{L/g}$ follows from replacing
$\sin\theta$ with $\theta$ at small angles. Real pendulums are damped, and
the damping ratio $\zeta$ decides whether a system rings, crawls back, or
settles fastest. The same $Q$ factor describes the sharpness of a
resonance in an electrical circuit, a mechanical structure or a pendulum.