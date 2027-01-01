---
title: "Satellites: Orbits, Speeds and Energies"
level: 5
subject: physics
unit: "A"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One equation gives you the speed, the period and the energy of any satellite. Put one in orbit, change its height and keep it above the same city."
---
Right now thousands of satellites pass over your head. Some go around the Earth in an hour and a half. Others seem nailed to the sky above the same city. None of them has its engine on. How high must you place a satellite to make it stay still over a point? What does it cost to take it there? All the answers come out of one line.

## What is that line?

In a circular orbit, gravity is the only force, and it points to the center:

$$
G\frac{Mm}{r^2} = m\frac{v^2}{r}
$$

From here, isolate what you need. The **orbital speed**:

$$
v = \sqrt{\frac{GM}{r}}
$$

The **period**, with $v = \frac{2\pi r}{T}$:

$$
T^2 = \frac{4\pi^2}{GM}\,r^3
$$

It is Kepler's third law. The mass of the satellite never appears. A screw that comes loose from the station goes on in the same orbit.

**The farther away, the slower.** It is surprising, because you need more energy to be higher.

**Problem 1.** A satellite orbits 400 km above the ground. $r = 6.77 \times 10^6$ m. With $GM = 3.99 \times 10^{14}$: $v = \sqrt{\frac{3.99 \times 10^{14}}{6.77 \times 10^6}} = 7{,}677$ m/s. $T = \frac{2\pi r}{v} = 5{,}540$ s = 92 min. About 16 sunrises a day.

**Problem 2. The geostationary orbit.** For a satellite to stay above the same point, it must turn with the Earth, with $T = 86{,}164$ s (one rotation with respect to the stars), over the equator and toward the east.

$$
r = \sqrt[3]{\frac{GMT^2}{4\pi^2}} = \sqrt[3]{\frac{3.99 \times 10^{14} \times (86{,}164)^2}{39.48}} = 4.22 \times 10^7 \text{ m}
$$

$h = 42{,}200 - 6{,}370 = 35{,}800$ km. There are the television satellites, and that is why a dish antenna never has to move.

It can't stand over your city if you don't live on the equator. Every orbit has its center at the center of the Earth.

## What energy does it have?

$K = \frac{1}{2}mv^2 = \frac{GMm}{2r}$ and $U = -\frac{GMm}{r}$. Add them:

$$
E = -\frac{GMm}{2r}
$$

There is a pretty relation: $K = -E$ and $U = 2E$. The total is negative because the satellite is bound. For an ellipse, the same formula works if you put the semi-major axis instead of $r$.

| Total energy | Path |
| --- | --- |
| $E < 0$ | circle or ellipse, bound |
| $E = 0$ | parabola, it just escapes |
| $E > 0$ | hyperbola, it escapes with speed to spare |

![A planet with four paths from the same launching point: a circle, an ellipse, a parabola and a hyperbola, for greater and greater speeds.](/figures/orbits.svg)

## What does it cost to put it in orbit?

Subtract the energy that it has on the ground from the energy that it has in orbit:

$$
\Delta E = -\frac{GMm}{2r} - \left(-\frac{GMm}{R}\right) = GMm\left(\frac{1}{R} - \frac{1}{2r}\right)
$$

**Problem 3.** For the satellite of problem 1, with 500 kg: $\Delta E = 3.99 \times 10^{14} \times 500\left(\frac{1}{6.37 \times 10^6} - \frac{1}{13.54 \times 10^6}\right) = 1.66 \times 10^{10}$ J. Raising it 400 km takes only 11% of that. The other 89% is speed. The difficult thing about going into space isn't going up, but going fast enough sideways to stay there.

**Problem 4. Changing orbit.** From $r_1 = 6.77 \times 10^6$ to $r_2 = 4.22 \times 10^7$ m, with 500 kg: $\Delta E = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right) = 1.24 \times 10^{10}$ J. The **kinetic** energy goes down, and the potential goes up twice as much.

### Why does a satellite that brakes go faster?

A low satellite brushes against the last traces of air and loses energy. $E$ becomes more negative, so $r$ decreases, and $v = \sqrt{\frac{GM}{r}}$ **increases**. Of the potential energy it loses, half is taken by the air and the other half turns into speed. It goes down in a spiral, faster and faster, until it burns.

## Your turn

**What data do you need to calculate the speed of a satellite?** The mass of the planet and the radius of the orbit, measured from the center. The mass of the satellite doesn't matter.

**Which goes faster, a satellite at 300 km or one at 20,000 km?** The one at 300 km. The orbital speed decreases as the radius grows.

**Why can't a geostationary satellite stay above a city at a latitude of 40°?** The plane of any orbit passes through the center of the Earth. Only one over the equator can turn along with the ground below it.

**What sign does the mechanical energy of a satellite have, and what does it mean?** Negative. It is bound to the planet, and it would need that much energy to escape.

**How is the kinetic energy of a circular orbit related to the total energy?** It has the same size and the opposite sign: $K = -E$.

## What to take away

In a circular orbit, gravity equals $mv^2/r$. From that come the speed $\sqrt{GM/r}$, the law $T^2 = 4\pi^2r^3/(GM)$ and the energy $-GMm/(2r)$. Higher satellites are slower but have more energy. To put one in orbit, subtract the energy on the ground from that in orbit. A geostationary satellite turns with the Earth over the equator, at about 35,800 km.
