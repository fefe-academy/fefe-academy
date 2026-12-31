---
title: "Kepler's Laws and the Orbits of Planets"
level: 5
subject: physics
unit: "A"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Three patterns in the planetary data, and all three turn out to be one force law seen from three angles. That law led astronomers to Neptune."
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

Kepler worked all three out from Tycho Brahe's observations, with the
Sun at the center of his model. He published the first two in 1609 and
the third in 1619. He spent years failing to fit the orbit of Mars to a
circle, which is what eventually pushed him to the ellipse.

The second law is the one that looks most mysterious. It is
the easiest to understand once you know what came later.

## Where does Kepler's second law come from?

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

It starts with the simplest case, a circular orbit, because there the algebra is short.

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

The same number comes out. That is strong evidence that the law is
right: two different planets, with different distances and different
periods, and the same constant.

## What are the orbits in numbers?

Four planets, with their semi-major axes and periods:

- **Mercury** has a semi-major axis of 0.387 AU and a period of 88.0 days.
- **Earth** has 1.000 AU and 365.25 days.
- **Jupiter** has 5.204 AU and 11.86 years.
- **Neptune** has 30.07 AU and 164.8 years.

You can check the pattern with any two of them. Take Jupiter:
$T^2/a^3 = (11.86)^2 / (5.204)^3 = 140.7 / 141.0 = 0.998$, and for Earth
it is $(1.000)^2 / (1.000)^3 = 1.000$. Most of the small difference in
Jupiter's case is rounding. The rest is Jupiter's own mass, about a
thousandth of the Sun's, which the simple form of the law leaves out.

**Neptune is the case that made the law famous.** Astronomers had known
for years that Uranus was drifting away from its predicted path. In 1846
Urbain Le Verrier worked backwards from the discrepancy to predict the
position of an unknown planet, and John Couch Adams did a similar
calculation independently in England. Johann Galle found Neptune in
Berlin on the night of September 23, 1846, within a degree of the place
Le Verrier had predicted.

## Your turn

**What is the orbital period of a planet whose semi-major axis is
4 AU?** $T^2 \propto a^3$, so $T = \sqrt{4^3} = 8$ years.

**A planet orbits at 16 times the Earth's distance. How long does its
year take?** $T = \sqrt{16^3} = 64$ years.

**Why does a planet speed up as it approaches the Sun?** Because it
sweeps out equal areas in equal times. Near the Sun the line joining
them is shorter, so the planet has to cover a longer stretch of its
orbit to sweep out the same area.

**Use the third law to weigh Jupiter from the orbit of its moon
Io.** Io orbits at $4.217 \times 10^8$ m with a period of 1.769 days,
which is 152,842 s, so
$M = 4\pi^2 a^3/(GT^2) = 1.90 \times 10^{27}$ kg.

**Why does a planet in an elliptical orbit keep missing the Sun?**
Because it is always moving sideways as well. Gravity keeps bending its
path toward the Sun, and its sideways speed keeps carrying it past.

## What to take away

Kepler's three laws are not three separate facts about planets. They are
the shadow of one force law, and the second law in particular is nothing
but angular momentum conservation, while the third law is
$T^2 = 4\pi^2 a^3/(GM)$ written out. That third law turned the Sun from
an object you could only observe into one you could weigh, and the force
law behind it led astronomers to Neptune.
