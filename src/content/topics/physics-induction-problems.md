---
title: "Induction Problems"
level: 5
subject: physics
unit: "D"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Coils, bars, solenoids and graphs. Six problems worked from start to finish, with the sign, the current, the force and the energy of each."
---
Induction problems come in all shapes, but they always tell the same story. Something changes. The flux notices. An emf appears, a current flows if it can, and that current feels a force that complains about the change. If you follow that order, you won't get lost. In this lesson we go through the story six times, a little harder each time.

## What is the plan?

1. Write the flux $\Phi = NBA\cos\theta$ and find **what changes**.
2. Take the derivative, or use $\frac{\Delta\Phi}{\Delta t}$: the emf.
3. Direction by Lenz.
4. $I = \frac{\mathcal{E}}{R}$, if the circuit is closed.
5. If they ask for it: force $I\ell B$, power $\mathcal{E}I$, charge $\frac{\Delta\Phi}{R}$.

## Problem 1. A field that fades

*A circular coil with 60 turns, a radius of 4 cm and a resistance of 3 Ω is perpendicular to a field $B = 0.5e^{-20t}$ T that goes into the paper. Find the current as a function of time, its direction and the total charge that circulates.*

$\Phi = 60 \times \pi \times 0.0016 \times 0.5e^{-20t} = 0.151e^{-20t}$ Wb. $\mathcal{E} = -\frac{d\Phi}{dt} = 3.02e^{-20t}$ V. $I = 1.01e^{-20t}$ A.

The flux inward shrinks, so the current supports it: **clockwise**.

$Q = \frac{\Delta\Phi}{R} = \frac{0.151}{3} = 0.050$ C. The integral of $I$ gives the same: $\frac{1.01}{20} = 0.050$.

## Problem 2. Reading a graph

*The field through a loop of 200 cm² and 0.1 Ω, perpendicular to it and out of the paper, goes in straight lines through (0 s, 0 T), (2 s, 0.8 T), (5 s, 0.8 T) and (6 s, −0.4 T). Find the current in each interval.*

![Two graphs, one above the other. The upper one is the magnetic field, made of straight lines. The lower one is the current, made of horizontal steps, negative, zero and positive.](/figures/induction-graph.svg)

| Interval | $\frac{dB}{dt}$ (T/s) | $\mathcal{E}$ (mV) | $I$ (mA) | Direction |
| --- | --- | --- | --- | --- |
| 0 to 2 s | 0.4 | 8 | 80 | clockwise |
| 2 to 5 s | 0 | 0 | 0 | none |
| 5 to 6 s | −1.2 | 24 | 240 | counterclockwise |

In the last second the field crosses zero, and the direction of the current doesn't change, because the slope is the same.

## Problem 3. The bar that you pull

*Two horizontal rails 30 cm apart are joined by a resistance of 0.6 Ω. A bar of 40 g rests on them in a vertical field of 1.2 T. You pull it with a constant 0.5 N, without friction. (a) What is its greatest speed? (b) What are the current and the power then? (c) What was its initial acceleration?*

(a) It accelerates until the magnetic force equals yours: $\frac{B^2\ell^2v}{R} = F$. $v = \frac{0.5 \times 0.6}{1.44 \times 0.09} = 2.31$ m/s.

(b) $\mathcal{E} = 1.2 \times 0.3 \times 2.31 = 0.833$ V, $I = 1.39$ A, $P = 1.16$ W. And $Fv = 0.5 \times 2.31 = 1.16$ W.

(c) At first there is no current: $a = \frac{0.5}{0.04} = 12.5$ m/s².

## Problem 4. The loop that falls

*A square loop with sides of 20 cm, a mass of 30 g and a resistance of 0.05 Ω falls vertically and enters, with its lower side first, a horizontal field of 0.5 T perpendicular to it. With what speed must it enter so that it doesn't accelerate?*

While it enters, only the lower side is inside. $\mathcal{E} = B\ell v$ and $F = \frac{B^2\ell^2v}{R}$, upward. For $F = mg$: $v = \frac{mgR}{B^2\ell^2} = \frac{0.294 \times 0.05}{0.25 \times 0.04} = 1.47$ m/s, after falling 11 cm.

If it enters faster, it **brakes**. Once it is completely inside, the current disappears and it falls freely again.

## Problem 5. Turning by hand

*A coil with 150 turns of 30 cm² and 12 Ω in total turns at 25 Hz in 0.3 T. Find the peak emf, the average power and the average torque you must make.*

$\omega = 157$ rad/s. $\mathcal{E}_0 = 150 \times 0.3 \times 0.003 \times 157 = 21.2$ V. $P = \frac{\mathcal{E}_0^2}{2R} = 18.7$ W. $\tau = \frac{18.7}{157} = 0.12$ N·m.

## Problem 6. Two solenoids

*A solenoid 40 cm long with 800 turns and a radius of 3 cm carries a current that drops from 5 A to 0 in 10 ms. In its center there is a small coil with 100 turns and a radius of 1 cm, whose axis makes 30° with that of the solenoid. Find the average emf in the coil.*

$\frac{\Delta B}{\Delta t} = \mu_0n\frac{\Delta I}{\Delta t} = 4\pi \times 10^{-7} \times 2{,}000 \times 500 = 1.257$ T/s.

This time the coil is **smaller** than the solenoid, so the area is that of the coil: $\mathcal{E} = 100 \times \pi \times 10^{-4} \times 1.257 \times \cos 30° = 34$ mV.

### Can a coil induce an emf in itself?

It can. When its current changes, so does its own flux. The emf opposes the change: $\mathcal{E} = -L\frac{dI}{dt}$, where $L$ is its **inductance**, in henries. For a solenoid, $L = \mu_0n^2A\ell$. That is why there is a spark when you unplug a running motor: the current refuses to stop at once.

## Your turn

**What should you write first in an induction problem?** The flux, with all its factors, to see which of them changes with time.

**What does the current look like if the magnetic field changes along a straight line?** It is constant, because the slope of the field is constant and so is the emf.

**A loop falls into a magnetic field. Why can it slow down as it enters?** The induced current feels a magnetic force that opposes the entry, and it can be greater than the weight.

**A small coil is inside a large solenoid. What area do you use for the flux?** That of the small coil, because it is the area through which the field actually passes for that circuit.

**Why is there a spark when you unplug a device with a large coil?** Its current drops suddenly, and the coil induces a large emf that tries to keep it flowing across the air.

## What to take away

Follow the chain: flux, derivative, direction, current, force, energy. Identify which factor of $NBA\cos\theta$ changes, and use the area that the field really crosses. With graphs, the emf is the slope of the flux. A bar or a loop that moves reaches a constant speed when the magnetic brake equals the force that pulls it, and then all the work becomes heat in the resistance.
