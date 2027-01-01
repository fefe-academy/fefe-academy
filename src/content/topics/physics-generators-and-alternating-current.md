---
title: "Generators and Alternating Current"
level: 5
subject: physics
unit: "D"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Turn a coil in a magnetic field and the voltage rises and falls like a sine. That is the current of your outlets, and this is how you calculate it."
---
Behind almost every outlet in the world there is something that turns. It may be pushed by steam, by water or by wind. The heat may come from coal, from uranium or from the Sun. It makes no difference. In the end there is an axle that goes around, a magnetic field and a coil of copper. We have been making electricity that way since the nineteenth century, and solar panels are the great exception.

## What happens when a coil turns?

A coil with $N$ turns and an area $A$ turns at an angular speed $\omega$ in a uniform field $B$. The angle between its normal and the field is $\theta = \omega t$. The total flux is

$$
\Phi = NBA\cos(\omega t)
$$

Take the derivative with a minus sign:

$$
\mathcal{E} = NBA\omega\sin(\omega t) = \mathcal{E}_0\sin(\omega t)
$$

The greatest value, $\mathcal{E}_0 = NBA\omega$, is the **amplitude** or peak. It grows if you turn the coil faster, use more turns, a larger coil or a stronger field.

![The graphs of the flux through a turning coil and of its emf against time. The emf is zero when the flux is greatest, and greatest when the flux passes through zero.](/figures/generator.svg)

### Why is the emf zero when the flux is greatest?

At its maximum the flux hardly changes for an instant. It is like a ball at the highest point: it is as high as it gets, but its speed is zero. When the coil is parallel to the field, the flux is zero but changes fastest, and the emf is greatest.

**Problem 1.** A rectangular coil of 10 × 15 cm with 100 turns turns at 3,000 rpm in 0.12 T. Find the emf as a function of the time.

$\omega = 3{,}000 \times \frac{2\pi}{60} = 314$ rad/s. $\mathcal{E}_0 = 100 \times 0.12 \times 0.015 \times 314 = 56.5$ V. $\mathcal{E} = 56.5\sin(100\pi t)$ V, if at $t = 0$ the coil was perpendicular to the field.

If it was **parallel** to the field at the start, you would write a cosine. It is the same generator.

## What is alternating current?

One whose direction changes periodically. In each turn, the current goes one way for half of the time and the other way for the other half. It has a **frequency** $f = \frac{\omega}{2\pi}$: 50 Hz in Europe and most of the world, and 60 Hz in North America. A generator with a single pair of poles must turn at 3,000 or 3,600 rpm.

The average of a sine is zero. Then what does "230 volts" mean?

$$
V_{\text{rms}} = \frac{V_0}{\sqrt{2}} \qquad I_{\text{rms}} = \frac{I_0}{\sqrt{2}}
$$

The **effective** or rms value is the direct voltage that would give the same **heat** in a resistance. It comes from the average of the square: the average of $\sin^2$ is $\frac{1}{2}$, and its root is $\frac{1}{\sqrt{2}}$. An outlet with 230 V reaches peaks of $230\sqrt{2} = 325$ V, a hundred times per second. One with 120 V reaches 170 V.

With effective values, you can use the formulas of direct current for resistances: $P = V_{\text{rms}}I_{\text{rms}} = I_{\text{rms}}^2R$.

**Problem 2.** A heater of 1,500 W is connected to 230 V. $I_{\text{rms}} = 6.52$ A, and the peak is 9.22 A. $R = \frac{230}{6.52} = 35.3$ Ω. The instantaneous power goes from 0 to 3,000 W, and you don't notice because metal can't cool down in a hundredth of a second.

## Where does the energy come from?

From whoever turns the axle. Without a load, the coil turns almost freely. When you turn on lights, a current flows, and the field brakes the coil, as Lenz's law says. The turbine has to push harder. In a power station, each lamp that somebody turns on makes the machine a tiny bit harder to turn.

**Problem 3.** The generator of problem 1 feeds a resistance of 20 Ω. $P = \frac{\mathcal{E}_0^2}{2R} = \frac{56.5^2}{40} = 80$ W. The average torque: $\tau = \frac{P}{\omega} = 0.25$ N·m.

A **motor and a generator** are the same machine. Give it current and it turns. Turn it and it gives current. An electric car uses this when it brakes: the motor works as a generator, the wheels slow down, and part of the energy goes back to the battery.

**Problem 4. A bicycle lamp.** A magnet turns inside a coil with 300 turns, and the flux through each turn varies as a sine between $\pm 0.4$ mWb. How fast must it turn to give 6 V effective? $\mathcal{E}_0 = 8.49$ V $= N\Phi_0\omega$: $\omega = \frac{8.49}{0.12} = 70.7$ rad/s, 11.3 turns per second. If the bicycle stops, the lamp goes out.

## Your turn

**What is the emf of a turning coil at the moment when the flux through it is greatest?** Zero, because at its maximum the flux isn't changing.

**What happens to the peak voltage and the frequency if a generator turns twice as fast?** Both double. The emf depends on $\omega$, and there are twice as many turns per second.

**What does it mean that an outlet has 230 V effective?** That it gives a resistance the same average power as a direct voltage of 230 V, although its peaks reach 325 V.

**Why is it harder to turn a generator when you connect lamps to it?** The current that flows feels a magnetic force that opposes the turn. That extra work is the energy of the lamps.

**What is the difference between a motor and a generator?** Only the direction of the energy. A motor turns electricity into motion and a generator turns motion into electricity.

## What to take away

A coil that turns in a field has a flux $NBA\cos\omega t$ and an emf $NBA\omega\sin\omega t$. The emf is zero when the flux is greatest and vice versa. The current alternates with the frequency of the turn. Its effective value, the peak divided by $\sqrt{2}$, is the one that gives the power. The energy comes from the machine that turns the axle, which has to push harder the more you consume.
