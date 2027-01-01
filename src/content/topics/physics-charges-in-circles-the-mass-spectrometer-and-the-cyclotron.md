---
title: "Charges in Circles: The Mass Spectrometer and the Cyclotron"
level: 5
subject: physics
unit: "C"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A constant sideways push makes a circle. With its radius you can weigh atoms one by one, and with its period you can build an accelerator."
---
How do you weigh an atom? You can't put it on a scale. But if you give it a charge and throw it into a magnetic field, it draws a circle, and the heavier it is, the wider the circle. A ruler does the rest. This idea showed that neon has atoms of different masses, and today it finds doping in sports, dates bones and analyzes the soil of Mars.

## Why does it move in a circle?

The force is always perpendicular to the velocity and has a constant size. That is exactly what a uniform circular motion needs. If $\vec{v} \perp \vec{B}$:

$$
\lvert q\rvert vB = \frac{mv^2}{R} \quad \Rightarrow \quad R = \frac{mv}{\lvert q\rvert B}
$$

A larger momentum gives a wider circle. A stronger field gives a tighter one.

**The period:**

$$
T = \frac{2\pi R}{v} = \frac{2\pi m}{\lvert q\rvert B}
$$

Look for the speed. It isn't there. A fast particle draws a large circle and a slow one a small circle, and both take the **same time**. The cyclotron is built on this fact.

**Problem 1.** An electron is accelerated with 500 V and enters perpendicular to a field of 2 mT. $v = \sqrt{\frac{2eV}{m}} = 1.33 \times 10^7$ m/s. $R = \frac{9.1 \times 10^{-31} \times 1.33 \times 10^7}{1.6 \times 10^{-19} \times 2 \times 10^{-3}} = 3.77$ cm. $T = 1.79 \times 10^{-8}$ s.

### In which direction does it turn?

Find the force at the entry point. The center of the circle lies that way. A positive and a negative particle turn in opposite directions.

### And if it enters at an angle?

Split the velocity. The part perpendicular to $\vec{B}$ makes the circle, $R = \frac{mv\sin\theta}{\lvert q\rvert B}$. The part along $\vec{B}$ isn't affected and carries the particle forward. The result is a **helix**, a spring shape. In each turn it advances by the **pitch**, $p = v\cos\theta \cdot T$. That is how particles from space travel along the field lines of the Earth toward the poles, where they light up the auroras.

## How does the mass spectrometer work?

![Ions are accelerated between two plates, enter a region with a magnetic field and bend in half circles. The light ions land nearer to the entrance and the heavy ones farther away.](/figures/spectrometer.svg)

1. The atoms are ionized and get a charge $q$.
2. A voltage $V$ accelerates them: $\frac{1}{2}mv^2 = qV$.
3. They enter a field $B$ and draw half a circle: $R = \frac{mv}{qB}$.

Eliminate the speed:

$$
R = \frac{1}{B}\sqrt{\frac{2mV}{q}} \qquad m = \frac{qB^2R^2}{2V}
$$

**Problem 2.** Chlorine ions with one charge, of masses 35 u and 37 u, are accelerated with 2,000 V and enter 0.4 T. How far apart do they land? ($1 \text{ u} = 1.66 \times 10^{-27}$ kg)

$R_{35} = \frac{1}{0.4}\sqrt{\frac{2 \times 35 \times 1.66 \times 10^{-27} \times 2{,}000}{1.6 \times 10^{-19}}} = 9.53$ cm. $R_{37} = R_{35}\sqrt{\frac{37}{35}} = 9.80$ cm. They land a **diameter** away, so the separation is $2(9.80 - 9.53) = 0.54$ cm. Easy to measure. The height of each peak tells you how abundant each isotope is.

## How does the cyclotron work?

Two hollow metal halves, called **dees** for their shape, are in a magnetic field. Between them there is an alternating voltage. The particle starts in the center, crosses the gap, gains $qV$ and draws half a circle. When it comes back to the gap, the voltage has been reversed and accelerates it again. The circles grow, and the period **doesn't change**, so a fixed frequency works all the time.

At the edge, with $R$ as the radius of the dees:

$$
v_{\max} = \frac{qBR}{m} \qquad K_{\max} = \frac{q^2B^2R^2}{2m}
$$

The voltage doesn't appear. With less voltage, it simply needs more turns.

**Problem 3.** A cyclotron with $R = 50$ cm and $B = 1.4$ T accelerates protons. $f = \frac{1.6 \times 10^{-19} \times 1.4}{2\pi \times 1.67 \times 10^{-27}} = 21.3$ MHz. $v = 6.71 \times 10^7$ m/s. $K = 3.76 \times 10^{-12}$ J = 23.5 MeV. With 50 kV between the dees and two crossings per turn, it gains 100 keV per turn: 235 turns, in 11 microseconds.

Hospitals use them to make short-lived isotopes for scans. At higher speeds relativity comes in, the period grows, the particle falls out of step, and another kind of machine is needed.

## Your turn

**Why does a charge follow a circle in a uniform magnetic field?** The force has a constant size and is always perpendicular to the velocity, so it acts as a centripetal force.

**What happens to the radius and to the period if the speed doubles?** The radius doubles, and the period stays the same.

**What path does a charge follow if its velocity isn't perpendicular to the field?** A helix. It turns around the field lines while it moves along them at constant speed.

**In a mass spectrometer, which isotope lands farther away?** The heavier one, because its radius grows with the square root of the mass for the same voltage.

**Why can a cyclotron work with a fixed frequency?** The period of the turn doesn't depend on the speed, so the particle always returns to the gap at the right moment.

## What to take away

In a field perpendicular to its velocity, a charge draws a circle with $R = mv/(\lvert q\rvert B)$ and a period $2\pi m/(\lvert q\rvert B)$ that doesn't depend on its speed. At an angle, it draws a helix. If you know the accelerating voltage, the radius gives the mass, as in a spectrometer. In a cyclotron, an alternating voltage at a constant frequency adds energy twice per turn, and the final energy depends on the field and the size.
