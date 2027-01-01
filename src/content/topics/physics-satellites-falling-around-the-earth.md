---
title: "Satellites: Falling Around the Earth"
level: 3
subject: physics
unit: "C"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The space station is only 400 km up, and gravity is almost as strong there as here. So why don't the astronauts fall? They do, all the time, and that is the secret of an orbit."
---
An astronaut lets go of a spoon, and it floats beside her. "There's no gravity up there," people say. But the space station is only 400 km above your head. If a road led straight up, you'd be there in four hours by car. And gravity doesn't end after a four-hour drive. In fact it's almost as strong there as in your kitchen. So what's going on with that spoon?

## How strong is gravity up there?

It depends on the distance to the **center** of the Earth, $r = R + h$:

$$
g = G\,\frac{M}{r^2}
$$

The quickest way is a ratio. On the ground, $R = 6{,}370$ km. At the station, $r = 6{,}770$ km.

$$
g = 9.8 \times \left(\frac{6{,}370}{6{,}770}\right)^2 = 8.7\ \text{m/s}^2
$$

That's 89% of what you feel. Without that pull, the station would fly off into space in a straight line.

## Then why doesn't it fall down?

It does fall. It just keeps missing the Earth. Throw a stone from a tower, and it follows a curve to the ground. Throw it faster, and it lands farther away. In the first 5 m of its fall, about a second, the surface of the round Earth drops away by 5 m for every 8 km. So if the stone moves 8 km in that second, the ground goes down exactly as fast as the stone does, and it never gets any closer.

![The round Earth with a very high tower. Three stones thrown at different speeds: two land on the ground, farther and farther away. The third goes around the Earth in a circle.](/figures/orbitfall.svg)

The astronauts, the spoon and the station all fall together, side by side. Nothing presses on anything else, so a scale would read zero. That's **weightlessness**. It's the same as in an elevator whose cable has been cut, only without the floor at the end.

## How fast must it go?

Gravity has to supply exactly the centripetal force of the circle:

$$
G\,\frac{M\,m}{r^2} = m\,\frac{v^2}{r}
$$

One $r$ and the mass $m$ of the satellite cancel:

$$
v = \sqrt{\frac{G\,M}{r}}
$$

**Example 1.** The space station, with $G\,M = 6.67 \times 10^{-11} \times 5.97 \times 10^{24} = 3.98 \times 10^{14}$.

1. $v = \sqrt{\frac{3.98 \times 10^{14}}{6.77 \times 10^6}} = 7{,}670$ m/s. That's 27,600 km/h.
2. One turn: $T = \frac{2\pi r}{v} = \frac{2\pi \times 6.77 \times 10^6}{7{,}670} = 5{,}550$ s, about 92 minutes.

The crew sees sixteen sunrises every day.

Look at the formula. The mass of the satellite isn't there, so a screwdriver lost by an astronaut stays in the same orbit. And $r$ is in the denominator, so **higher satellites are slower**. They also have a longer way around.

## Which orbits do we use?

| Orbit | Height | Period | Used for |
| --- | --- | --- | --- |
| low | 300–1,000 km | 90–105 min | space station, photos of the Earth, internet |
| medium | 20,200 km | 12 h | GPS |
| geostationary | 35,800 km | 24 h | weather, television |

The last one is special. Its period is exactly one turn of the Earth, and it goes around above the equator. So from the ground it seems to hang motionless in the sky, and your dish can always point to the same spot.

**Example 2.** How fast is a geostationary satellite? $r = 6{,}370 + 35{,}800 = 42{,}200$ km.

$$
v = \frac{2\pi \times 4.22 \times 10^7}{86{,}400} = 3{,}070 \text{ m/s}
$$

Less than half the speed of the station, as it should be.

## How do you get up there, and down?

A rocket doesn't simply go up. If it did, it would fall back. After the first minute it leans over, because most of its fuel is needed to reach 7.7 km/s **sideways**. Height is the easy part.

To come back, a capsule fires its engines against its motion for a few minutes. It gets a bit slower, the orbit becomes a curve that dips into the air, and the air does the rest. Nearly all of that enormous kinetic energy turns into heat, and the shield glows at 1,600 °C.

Low orbits aren't quite empty. There's a trace of air at 400 km, so the station loses about 2 km a month, and from time to time it has to be pushed up again. Above 1,000 km things stay for centuries. About 35,000 pieces of junk larger than an orange are going around up there, and at these speeds a screw hits like a hand grenade.

## Your turn

**Is there gravity in the space station?** Yes, almost 90% of what there is on the ground.

**Why do astronauts float?** Because they and the station fall together, so nothing presses on anything.

**Does a heavy satellite have to go faster than a light one in the same orbit?** No. The mass of the satellite cancels.

**Which is faster, a low satellite or a high one?** The low one.

**What is special about a geostationary satellite?** It takes 24 hours over the equator, so it always stays above the same place.

## What to take away

A satellite is in free fall, and its speed along the orbit makes it miss the Earth. Gravity supplies the centripetal force, so $v = \sqrt{GM/r}$, with $r$ from the center. Higher orbits are slower. At 35,800 km the period is one day, and the satellite seems to stand still.
