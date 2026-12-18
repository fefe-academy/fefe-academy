---
title: "Kepler's Laws and the Orbits of Planets"
level: 4
subject: physics
unit: "B"
order: 2
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Three patterns in the planetary data, and all three turn out to be one force law seen from three angles. One of them predicted Neptune before anyone saw it."
---
What was missing from the rules before Newton? Before Newton, the motions of the planets were described by rules that worked. They were not, however, rules that explained anything.

Kepler found three patterns in the data. Newton then showed that
all three fall out of a single force law, and that the force law
predicts orbits that nobody had ever observed.

## What did Kepler have, and what was missing?

**Kepler's first law states that the orbit of a planet is an ellipse
with the Sun at one of the two foci.**

**Kepler's second law states that the line joining a planet and
the Sun sweeps out equal areas in equal intervals of time.**

**Kepler's third law states that the square of the orbital period
is proportional to the cube of the semi-major axis of the orbit:**


$$
T^2 \propto a^3
$$


Kepler found the first two from Tycho Brahe's observations in
1609 and 1619, working with an Earth-centered model that was
essentially wrong. He spent years failing to fit the orbit of
Mars to a circle, which is what eventually pushed him to the ellipse.

The second law is the one that looks most mysterious. It is
the easiest to understand once you know what came later.

## Where does Kepler's second law come from?

Here is the argument, and it uses nothing but Newton's second law
and the fact that gravity is a central force.

**A force that always points at the center of an orbit exerts no
torque about that center.** Angular momentum is conserved when
the torque is zero. For a body in a central field, angular
momentum is:


$$
L = m r^2 \dot{\theta}
$$


The area swept out in a short time $\Delta t$ is roughly
$\frac{1}{2}r^2 \Delta\theta$, so the rate at which area is swept is:


$$
\frac{dA}{dt} = \frac{1}{2} r^2 \dot{\theta} = \frac{L}{2m}
$$


That rate is constant, because $L$ is constant. A constant rate
of area swept is exactly Kepler's second law. **The second law is
not a separate empirical fact at all. It is angular momentum
conservation, wearing a hat.**

It also explains something that puzzled Kepler: a planet sweeps
out equal areas in equal times, which means it must move faster when
it is close to the Sun and slower when it is far away. That is
exactly what you see.

## How is Kepler's third law derived?

Now the derivation that matters. It starts with the simplest
case, a circular orbit, because there the algebra is short.

For a circular orbit of radius $r$, gravity supplies the centripetal
force:


$$
\frac{GMm}{r^2} = \frac{mv^2}{r}
$$


That gives the orbital speed:


$$
v = \sqrt{\frac{GM}{r}}
$$


The period is the time for one lap, which is the circumference
divided by the speed:


$$
T = \frac{2\pi r}{v} = 2\pi \sqrt{\frac{r^3}{GM}}
$$


Squaring:


$$
T^2 = \frac{4\pi^2}{GM} r^3
$$


$T^2 \propto r^3$, which is Kepler's third law, with the
constant now worked out rather than guessed. Newton then showed
the same relation holds for an ellipse, with $r$ replaced by the
semi-major axis $a$:


$$
T^2 = \frac{4\pi^2 a^3}{GM}
$$


## How do you calculate the mass of the Sun?

This derivation has a spectacular consequence, because it lets you
weigh the Sun from the outside.

**Step one, take the Earth's orbit.** Its semi-major axis is
$1.496 \times 10^{11}$ m and its period is 365.25 days, which is
$3.156 \times 10^7$ s.

**Step two, rearrange the third law to solve for the mass.**


$$
M = \frac{4\pi^2 a^3}{G T^2}
$$


**Step three, substitute.**


$$
M = \frac{4\pi^2 \times (1.496 \times 10^{11} \text{ m})^3}{6.67430 \times 10^{-11} \text{ m}^3\text{kg}^{-1}\text{s}^{-2} \times (3.156 \times 10^7 \text{ s})^2} = 1.99 \times 10^{30} \text{ kg}
$$


**That is the mass of the Sun, worked out from a single planetary
orbit.** Nobody had to go to the Sun to weigh it.

**Now do the same with Mars, an independent check.** Mars has a
semi-major axis of $2.279 \times 10^{11}$ m and a period of 686.98
days, which is $5.936 \times 10^7$ s:


$$
M = \frac{4\pi^2 \times (2.279 \times 10^{11})^3}{6.67430 \times 10^{-11} \times (5.936 \times 10^7)^2} = 1.99 \times 10^{30} \text{ kg}
$$


The same number comes out. That is the proof that the law is
right: two different planets, with different distances and different
periods, and the same constant.

## What are the orbits in numbers?

Here is what the third law actually tells you, in a table.

- **Mercury** has a semi-major axis of 0.387 AU and a period of 88.0 days.
- **Earth** has 1.000 AU and 365.25 days.
- **Jupiter** has 5.204 AU and 11.86 years.
- **Neptune** has 30.07 AU and 164.8 years.

You can check the pattern with any two of them. Take Jupiter:
$T^2/a^3 = (11.86)^2 / (5.204)^3 = 140.7 / 141.0 = 0.998$, and for
Earth it is $(1.000)^2 / (1.000)^3 = 1.000$. The small difference
in Jupiter's case is real and interesting, because Jupiter is not
quite alone: it is being pulled by Saturn as well.

**Neptune is the case that made the law famous.** Le Verrier
noticed in 1846 that Uranus was not following Kepler's law, worked
backwards from the discrepancy to predict the position of an unknown
planet, and the mathematician Adams did the same calculation
independently in England. Neptune was found within a degree of
the predicted position on the night of 23 September 1846.

## Your turn

**What is the orbital period of a planet whose semi-major axis is
4 AU?** $T^2 \propto a^3$, so $T = \sqrt{4^3} = 8$ years.

**A planet orbits at 16 times the Earth's distance. How long does its
year take?** $T = \sqrt{16^3} = 64$ years.

**Why does a planet speed up as it approaches the Sun?** Because it
sweeps out equal areas in equal times, and near the Sun it is moving
along a shorter arc to do so, so it must move faster.

**Use the third law to weigh Jupiter from the orbit of its moon
Io.** Io orbits at $4.217 \times 10^8$ m with a period of 1.769 days,
which is 152,842 s, so
$M = 4\pi^2 a^3/(GT^2) = 1.90 \times 10^{27}$ kg.

**Why does a planet in an elliptical orbit keep missing the Sun?**
Because gravity bends its path, and the bending is exactly what keeps
it from falling straight in.

## What to take away

Kepler's three laws are not three separate facts about planets. They
are the shadow of one force law, and the second law in particular is
nothing but angular momentum conservation, while the third law is
$4\pi^2 a^3 / GM$ written out. That third law turned the Sun from
an object you could only observe into one you could weigh, and it
predicted Neptune before anyone had seen it.
