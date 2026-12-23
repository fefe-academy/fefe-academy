---
title: "Escape Velocity, Tides and the Roche Limit"
level: 4
subject: physics
unit: "B"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "How fast you must go to get away, why the Moon raises bigger tides than the Sun when the Sun pulls about 180 times harder, and how close a moon can come before it breaks up."
---
How do you get away from something, how does one body pull on another
unevenly, and what happens when the pull is uneven enough to tear
something apart? The three questions share a single theme.

The answers are all about how fast you have to go, and about how
the pull changes from one end of a body to the other.

## What is escape velocity?

**Escape velocity is the speed an object must be given, at a given
distance from a massive body, to reach infinitely far away with nothing
left over.**

The derivation is the work-energy theorem, and it is short. The
object is launched with kinetic energy $K = \frac{1}{2}mv^2$, and it
arrives at infinity with speed zero, having given up all of that energy
to the gravitational potential energy it climbs out of:

$$
\frac{1}{2}mv^2 = \frac{GMm}{r}
$$

The mass cancels, which is a nice sanity check: a flea and a
rhino need the same escape speed from the same place.

$$
v_{\text{esc}} = \sqrt{\frac{2GM}{r}}
$$

**For the surface of the Earth that gives:**

$$
v_{\text{esc}} = \sqrt{\frac{2 \times 3.986 \times 10^{14}}{(6.371 \times 10^6)}} = 11{,}186 \text{ m/s} = 11.19 \text{ km/s}
$$

**That is 11.19 km/s, which is about 40,270 km/h**, or about 33 times
the speed of sound at sea level. Rockets do not leave the ground at
anything like that speed. They climb out of the thick air first and do
most of their speeding up above it, where there is almost nothing left
to heat them. New Horizons left the Earth for Pluto in 2006 at about 16
km/s.

**There is a useful relation between escape velocity and orbital
velocity.** For a circular orbit at the same radius:

$$
v_{\text{orb}} = \sqrt{\frac{GM}{r}} \qquad\quad v_{\text{esc}} = \sqrt{2}\, v_{\text{orb}}
$$

In a low Earth orbit, about 400 km up, the orbital speed is about 7.67
km/s and the escape speed is about 10.85 km/s. A spacecraft already in
orbit has done most of the work of leaving, and another 3.2 km/s takes
it away for good.

**The Moon's escape velocity is 2375 m/s**, which is why the Apollo
astronauts could leave it with one small engine, when leaving the Earth
had taken a rocket 110 meters tall.

## What are tidal forces?

**The tidal force is the difference in the gravitational attraction
between different points in a gravitational field.** It causes
different parts of a body to be pulled unevenly.

Here is the key numerical fact, and it is counterintuitive. **A
tidal force falls off as the inverse cube of the distance, not the
inverse square.** It is proportional to the size of the body being
stretched:

$$
F_{\text{tidal}} \propto \frac{D}{r^3}
$$

where $D$ is the diameter of the body feeling the tide.

Now the calculation that explains why the Moon raises the bigger tides
even though the Sun pulls about 180 times harder.

**Step one, the tidal acceleration from the Moon on the Earth.** The
near side of the Earth is 6.371 × 10⁶ m closer to the Moon than the
center of the Earth is, and the difference in acceleration between the
two is approximately $2GM_{\text{moon}} d / r^3$, where $d$ is the Earth's
radius:

$$
\frac{2 \times 4.9003 \times 10^{12} \times 6.371 \times 10^6}{(3.844 \times 10^8)^3} = 1.1 \times 10^{-6} \text{ m/s}^2
$$

**Step two, the same for the Sun.** With a solar mass of
$1.9885 \times 10^{30}$ kg at $1.496 \times 10^{11}$ m:

$$
\frac{2 \times 1.3271 \times 10^{20} \times 6.371 \times 10^6}{(1.496 \times 10^{11})^3} = 0.5 \times 10^{-6} \text{ m/s}^2
$$

**The Moon's tidal pull is about twice the Sun's**, even though the
Sun's ordinary pull is about 180 times stronger. That is the inverse
cube at work. The Sun has about 27 million times the mass of the Moon,
and it is about 390 times further away. $390^3$ is about 59 million,
which more than cancels the extra mass and leaves the Sun's tide at a
little under half of the Moon's.

**The largest tides of each month come around the new moon and the full
moon**, when the Sun's tidal pull and the Moon's tidal pull point the
same way and add together. At the quarter moons they partly cancel,
which is why the neap tides are much smaller.

## What is the Roche limit?

The third question is the most dramatic, because the answer is that
some orbits are not survivable.

**The Roche limit is the distance inside which a satellite held
together only by its own gravity will be pulled apart, because the
primary's tidal forces exceed the satellite's self-gravity.** Inside
that distance, orbiting material disperses into rings instead.

The classical calculation compares the tidal force across the
satellite with the gravitational force holding it together, and gives:

$$
d = R_M \left(2 \frac{\rho_M}{\rho_m}\right)^{\frac{1}{3}}
$$

where $R_M$ is the radius of the primary, and $\rho_M$ and $\rho_m$ are
the densities of the primary and the satellite. Édouard Roche derived a
more careful approximation for a fluid satellite in the late 1840s:

$$
d \approx 2.44 \ R_M \left(\frac{\rho_M}{\rho_m}\right)^{\frac{1}{3}}
$$

**Here is a real example with real numbers.** Jupiter has a radius
of $6.9911 \times 10^7$ m and a density of 1326 kg/m³, and Io has a
density of 3528 kg/m³ and orbits at $4.217 \times 10^8$ m.

$$
d \approx 2.44 \times 6.9911 \times 10^7 \times \left(\frac{1326}{3528}\right)^{\frac{1}{3}} = 1.23 \times 10^8 \text{ m}
$$

Io's orbit is at 421,700 km, well outside that 123,000 km limit.
Io survives, and it is being squeezed by Jupiter's gravity into an
oval shape and heated by the flexing, which is why it is the most
volcanically active body in the solar system.

**Comet Shoemaker-Levy 9 is the case where the limit was crossed.**
Jupiter had captured it into orbit, and in July 1992 it passed inside
Jupiter's Roche limit and broke into a string of fragments. The
fragments crashed into Jupiter in July 1994, in impacts observed from
Earth that left dark scars in the Jovian atmosphere, some of them as
wide as the Earth. The scars could be seen for months.

Almost all of the known planetary rings lie inside their Roche
limit. That is not a coincidence. It is the reason Saturn's rings
are a ring and not another moon.

## Your turn

**What is the escape velocity from the surface of Mars?** Mars has a
mass of $6.417 \times 10^{23}$ kg and a radius of $3.3895 \times 10^6$
m, so $2GM/r$ is $2.527 \times 10^7$ m²/s², and
$v = \sqrt{2.527 \times 10^7} = 5027$ m/s, a little over 5 kilometers per second.

**What is the escape velocity at twice the Earth's radius?** One
over $\sqrt{2}$ of the surface value, since $v$ goes as $1/\sqrt{r}$:
$11{,}186 / 1.414 = 7910$ m/s.

**Why do things fall more slowly on the Moon than on the Earth, when
both are governed by the same law?** Because the acceleration at the
surface is $GM/r^2$. The Moon has about 1/81 of the Earth's mass and a
little over a quarter of its radius, so its surface gravity is about a
sixth of ours.

**Why is the tidal pull from the Moon stronger than the tidal pull from
the Sun?** Because tides fall off as the inverse cube of the distance.
The Sun has about 27 million times the Moon's mass, and it is about 390
times further away, which cuts its tide by a factor of about 59 million.

**Why is a moon made of loose rubble torn apart more easily than a solid
rock of the same size?** Because the only thing holding the rubble
together is its own gravity. A solid rock also has the strength of its
material, so a small one can survive well inside the Roche limit.

## What to take away

Escape velocity comes from the same inverse-square law as everything
else in gravity, and it works out at 11.19 km/s from the surface of the
Earth. Tides are not about how hard a body pulls but about how
differently it pulls across the length of another body, which is why
they fall off as the inverse cube and why the Moon raises bigger tides
than the Sun. When the tide wins against a body's own gravity, the body
tears apart, and that distance is the Roche limit.
