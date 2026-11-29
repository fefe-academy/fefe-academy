---
title: "Escape Velocity, Tides and the Roche Limit"
level: 4
subject: physics
unit: "B"
order: 3
status: "available"
video: null
duration: null
cover: "How fast you must go to get away, why the Moon makes the tides when the Sun pulls 10,000 times harder, and the distance inside which orbits break."
---
Three questions in this area share a single theme: how do you get away
from something? How does one body pull on another unevenly? And what
happens when the pull is uneven enough to tear something apart?

And the answers are all about how fast you have to go, and about how
the pull changes from one end of a body to the other.

## Escape velocity

**Escape velocity is the speed an object must be given, at a given
distance from a massive body, to reach infinitely far away with nothing
left over.**

And the derivation is the work-energy theorem, and it is short. And the
object is launched with kinetic energy $K = \frac{1}{2}mv^2$, and it
arrives at infinity with speed zero, having given up all of that energy
to the gravitational potential energy it climbs out of:


$$
\frac{1}{2}mv^2 = \frac{GMm}{r}
$$


And the mass cancels, which is a nice sanity check: a flea and a
rhino need the same escape speed from the same place.


$$
v_{esc} = \sqrt{\frac{2GM}{r}}
$$


**And for the surface of the Earth that gives:**


$$
v_{esc} = \sqrt{\frac{2 \times 3.986 \times 10^{14}}{(6.371 \times 10^6)}} = 11186 \text{ m/s} = 11.19 \text{ km/s}
$$


**And that is 11.19 km/s, which is about 40,270 km/h.** And it is about
33 times the speed of sound at sea level, and the aerodynamic heating at
that speed is why nothing has ever been lifted off the Earth by a
conventional launch vehicle.

**And there is a useful relation between escape velocity and orbital
velocity.** For a circular orbit at the same radius:


$$
v_{orb} = \sqrt{\frac{GM}{r}} \qquad\quad v_{esc} = \sqrt{2}\, v_{orb}
$$


And in a low Earth orbit, about 400 km up, the orbital speed is
7666 m/s and the escape speed is about 10.85 km/s. And a spacecraft
already in orbit has done most of the work of leaving, while a
ballistic missile fired from the ground has to reach orbital speed
first.

**And the Moon's escape velocity is 2375 m/s**, which is why the Apollo
missions were possible at all: a small nudge from the lunar surface
was enough to leave.

## Tidal forces

And now the second question, and it is the one that produces the
ocean tides.

**The tidal force is the difference in the gravitational attraction
between different points in a gravitational field.** And it causes
different parts of a body to be pulled unevenly.

And here is the key numerical fact, and it is counterintuitive. **A
tidal force falls off as the inverse cube of the distance, not the
inverse square.** And it is proportional to the size of the body being
stretched:


$$
F_{tidal} \propto \frac{D}{r^3}
$$


where $D$ is the diameter of the body feeling the tide.

And now the calculation that explains why the Moon rules the tides
even though the Sun pulls 10,000 times harder.

**Step one, the tidal acceleration from the Moon on the Earth.** The
near side of the Earth is 6.371 × 10⁶ m closer to the Moon than the
far side, and the differential acceleration across the Earth is
approximately $2GM_{moon} d / r^3$, where $d$ is the Earth's radius:


$$
\frac{2 \times 4.9003 \times 10^{12} \times 6.371 \times 10^6}{(3.844 \times 10^8)^3} = 1.1 \times 10^{-6} \text{ m/s}^2
$$


**Step two, the same for the Sun.** With a solar mass of
$1.9885 \times 10^{30}$ kg at $1.496 \times 10^{11}$ m:


$$
\frac{2 \times 1.3271 \times 10^{20} \times 6.371 \times 10^6}{(1.496 \times 10^{11})^3} = 0.5 \times 10^{-6} \text{ m/s}^2
$$


**And the Moon's tidal pull is about twice the Sun's**, even though the
Sun's ordinary pull is 10,000 times stronger. And that is the inverse
cube at work: the Sun is 390 times further away, and $390^3$ is about
$6 \times 10^7$, which swamps the 10,000 advantage in raw strength.

**And the largest tides of the year come at the new moon and the full
moon**, when the Sun's tidal pull and the Moon's tidal pull point the
same way and add together. And at the quarter moons they partly
cancel, which is why the neap tides are much smaller.

## The Roche limit

And the third question is the most dramatic, because the answer is that
some orbits are not survivable.

**The Roche limit is the distance inside which a satellite held
together only by its own gravity will be pulled apart, because the
primary's tidal forces exceed the satellite's self-gravity.** Inside
that distance, orbiting material disperses into rings instead.

And the classical calculation compares the tidal force across the
satellite with the gravitational force holding it together, and gives:


$$
d = R_M \left(2 \frac{\rho_M}{\rho_m}\right)^{\frac{1}{3}}
$$


where $R_M$ is the radius of the primary, and $\rho_M$ and $\rho_m$
are the densities of the primary and the satellite. And Édouard Roche
derived a more careful approximation for a fluid satellite in 1849:


$$
d \approx 2.44 \ R_M \left(\frac{\rho_M}{\rho_m}\right)^{\frac{1}{3}}
$$


**And here is a real example with real numbers.** Jupiter has a radius
of $6.9911 \times 10^7$ m and a density of 1326 kg/m³, and Io has a
density of 3528 kg/m³ and orbits at $4.217 \times 10^8$ m.


$$
d \approx 2.44 \times 6.9911 \times 10^7 \times \left(\frac{1326}{3528}\right)^{\frac{1}{3}} = 1.23 \times 10^8 \text{ m}
$$


And Io's orbit is at 421,700 km, well outside that 123,000 km limit.
And Io survives, and it is being squeezed by Jupiter's gravity into an
oval shape and heated by the flexing, which is why it is the most
volcanically active body in the solar system.

**And comet Shoemaker-Levy 9 is the case where the limit was crossed.**
Its orbit decayed and it passed inside Jupiter's Roche limit in July
1992, and it broke into a string of fragments. And the fragments
crashed into Jupiter in July 1994, in impacts observed from Earth that
left a dark scar the size of the Earth in the Jovian atmosphere for
years afterwards.

And almost all of the known planetary rings lie inside their Roche
limit. And that is not a coincidence. It is the reason Saturn's rings
are a ring and not another moon.

## Your turn

**A: escape velocity from the surface of Mars.** Mars has a mass of
$6.417 \times 10^{23}$ kg and a radius of $3.3895 \times 10^6$ m, so
$v = \sqrt{2 \times 6.67430 \times 10^{-11} \times 6.417 \times 10^{23} / 3.3895 \times 10^6} = 5027$ m/s.

**A: what is the escape velocity at twice the Earth's radius?** One
over $\sqrt{2}$ of the surface value, since $v$ goes as $1/\sqrt{r}$:
$11186 / 1.414 = 7910$ m/s.

**A: why does a heavy object fall faster on the Moon than on the
Earth, given that both are governed by the same law?** Because the
escape velocity from the Moon is much lower, and everything about
falling speed on a world scales with the same $GM/r$ combination.

**A: why is the tidal pull from the Moon stronger than the tidal pull
from the Sun?** Because tides fall off as the inverse cube of the
distance, and the Sun is 390 times further away, which is a factor of
about 60 million, while the Sun's raw pull is only 10,000 times
stronger.

**A: a satellite made of loose rubble orbits at 1.5 times its Roche
limit. Why is it in more danger than a solid satellite of the same
size at the same distance?** Because the Roche limit depends on
density, and a rubble pile has a much lower density than a solid
body, so its own gravity is weaker relative to the tide.

## What to take away

Escape velocity comes from the same inverse-square law as everything
else in gravity, and it works out at 11.19 km/s from the surface of
the Earth. And tides are not about how hard a body pulls but about how
differently it pulls across the length of another body, which is why
they fall off as the inverse cube and why the Moon, not the Sun, makes
the tides. And when the tide wins against a body's own gravity, the
body tears apart, and that distance is the Roche limit.
