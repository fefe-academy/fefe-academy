---
title: "Travel Times and the Layers of the Earth"
level: 5
subject: geology
unit: "A"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In 1909, a man in Zagreb saw two echoes where there should have been one, and found the floor of the crust. Redo his calculation, then go on to the core with nothing but a stopwatch."
---
On October 8, 1909, an earthquake shook the Kupa valley, 40 km south of Zagreb. Andrija Mohorovičić, who ran the weather station there, had talked his way into getting some good seismographs, and now he collected the curves from stations all over Europe. Something was strange about them. Stations more than about 200 km away had recorded **two** P waves, one right after the other. The quake had only happened once. So one of the two must have taken a different road, and a faster one.

## The race between two roads

![Two paths from a quake to a station. One runs straight through the crust at 6 kilometers a second. The other goes down to the mantle, runs along its top at 8 and comes up again.](/figures/moho-race.svg)

The direct wave stays in the crust. The other goes down to the mantle, runs along its top, where it's faster, and comes back up. Near the quake, the detour doesn't pay. Far away, it does.

Both arrive at the same moment at the **crossover distance**:

**Example 1. How thick is the crust?** With $v_1 = 6.0$ and $v_2 = 8.0$ km/s, the two curves cross at 185 km. Then $h = \frac{185}{2}\sqrt{\frac{2.0}{14.0}} = 35$ km.

**Example 2. Who's first?** At 300 km: the direct wave needs $\frac{300}{6} = 50.0$ s. The other one needs $\frac{300}{8} + \frac{2\cdot 35\cdot\sqrt{28}}{48} = 37.5 + 7.7 = 45.2$ s. So it arrives 4.8 s earlier.

That boundary is called the **Moho** today. Under oceans, it's at about 7 km plus the water, and under the Himalaya at more than 70.

## Straight down and back

For the core, there's an even simpler method: listen for the echo.

**Example 3. The core-mantle boundary.** Right above a deep quake, an echo of the P wave comes back after 511 s. The mean speed in the mantle is 11.3 km/s. Depth: $\frac{11.3\cdot 511}{2} = 2{,}890$ km.

**Example 4. The inner core.** A second echo arrives after 994 s. Between the two boundaries, the wave has spent $\frac{994-511}{2} = 241.5$ s on its way down. At 9.35 km/s, that's 2,260 km. So the inner core begins at a depth of 5,150 km, and its radius is $6{,}371-5{,}150 = 1{,}220$ km, a bit less than the Moon's.

## Why the rays are bent

![A cut through the Earth with curved rays that bend back up through the mantle. Beyond 103 degrees, the core throws a shadow.](/figures/ray-bending.svg)

If the Earth were the same all through, the rays would be straight, and a ray that just grazes the core would come out at an angle that you can calculate: $r_c = R\cos\frac{\Delta}{2}$. The shadow begins at Δ = 103°, which would give you $6371\cdot\cos 51.5° = 3{,}970$ km for the core's radius. The echo says 3,480. So the rays must be curved. They are, because the speed increases with depth, and the ray bends away from the fast part.

On a sphere, Snell's law reads like this:

At the **deepest point**, the ray runs horizontally, so $i = 90°$ and $p = \frac{r}{v}$. That's how you can work out a speed for every depth from the curve of travel times.

**Example 5. Into the core.** A P wave hits the core at 30° to the vertical. In the mantle, it's doing 13.7 km/s there, and in the liquid iron only 8.1. $\sin r = \frac{8.1}{13.7}\cdot\sin 30° = 0.296$, so 17.2°. It's bent sharply inward, and that's what makes the shadow.

## What the speeds tell you about the material

| Depth | v_P (km/s) | v_S (km/s) | What it is |
| --- | --- | --- | --- |
| crust | 6 | 3.5 | granite, gabbro |
| just below the Moho | 8.1 | 4.5 | peridotite |
| 100–200 km | 7.9 | 4.4 | a little slower: close to melting |
| 410 and 660 km | jump up | jump up | minerals with a tighter packing |
| 2,890 km | 13.7 → 8.1 | 7.3 → 0 | liquid iron |
| 5,150 km | 10.4 → 11.0 | 0 → 3.5 | solid iron |

**Example 6. The density increases on its own.** Deep down, everything gets squeezed. From the speeds, you get $\Phi = v_P^2-\tfrac43 v_S^2$, and the density rises by $\frac{\rho g}{\Phi}$ per meter. At a depth of 1,000 km, with $v_P = 11.5$ km/s, $v_S = 6.4$ km/s, $\rho = 4{,}600$ kg/m³ and $g = 10$ m/s²: $\Phi = 7.76\cdot 10^7$ m²/s², so 59 kg/m³ more for every 100 km.

Two scientists did this in 1923 for the whole mantle, and the squeezing alone wasn't enough to explain the mass of the Earth. In the middle, there has to be something else. It's iron.

## Your turn

**Why did stations far away record two P waves?** One had run through the crust, and the other along the top of the faster mantle.

**What can you work out from the crossover distance?** The thickness of the crust, if you know the two speeds.

**Why are seismic rays in the mantle curved?** The speed increases with depth.

**How do you know that the outer core is liquid?** S waves don't get through it, and P waves slow down sharply.

**What stays the same all along a ray in a sphere?** The ray parameter r sin i / v.

## What to take away

Travel times give away the layers: the crossover distance tells you the thickness of the crust, echoes from straight below give the depth of the core (2,890 km) and the inner core (5,150 km). Rays are curved because the speed increases with depth, and r sin i / v stays the same along them. The speeds themselves tell you how stiff and how dense the rock is, and where it's liquid.
