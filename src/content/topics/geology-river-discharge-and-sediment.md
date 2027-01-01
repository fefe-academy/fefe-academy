---
title: "River Discharge and Sediment"
level: 5
subject: geology
unit: "F"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In the winter of 1888, 14 young men camped by a cold river in New Mexico to learn how to measure it. Redo their work with a stopwatch, and find out how much mountain goes past each day."
---
In December 1888, fourteen young engineers set up their tents near Embudo, by the Rio Grande in New Mexico. John Wesley Powell wanted to know how much water the dry West really had, and nobody in the country knew how to measure a river properly. So they practiced. They hung from a cable, they tried floats and little propellers, and they froze. From their camp came the first official gauging station in the U.S. Today there are more than 8,000. If a dam gets built, or if somebody wants to know tonight whether to leave the house, it's based on what was worked out there.

## Discharge: how much goes past?

The speed isn't the same everywhere: it's fastest in the middle, near the surface, and slow at the bottom. So you divide the river into strips. In each, you measure the depth, and the speed at 60% of the depth (from the top). That's about the average. Then add it up:

$$
Q = \sum w_i\,h_i\,v_i
$$

![A river cut across, divided into vertical strips, with a propeller at 60 percent of the depth in each and arrows of different lengths.](/figures/gauging-strips.svg)

**Example 1.** Four strips, each 3 m wide: depths 0.6, 1.4, 1.6 and 0.8 m; speeds 0.3, 0.8, 0.9 and 0.4 m/s. $Q = 3\cdot(0.18+1.12+1.44+0.32) = 9.2$ m³/s. With a float in the middle (1.0 m/s) times the area of 13.2 m², you'd get 13. That's why floats get multiplied by 0.8 or so.

You don't want to do that every day. So you do it 20 times, at different water levels, and draw a **rating curve**: level on one axis, discharge on the other. After that, it's enough to read the level, which a sensor does every 15 minutes, and the curve tells you the discharge. There's just one catch. A flood can scour the bed or dump a bank of gravel right in front of the station, and then the old curve is wrong. So somebody has to come back again and again and measure, above all when the water's high and nobody feels like standing on a bridge. That's still a job for people today, even if they now send sound pulses into the water instead of little propellers.

## What determines the speed?

P is the **wetted perimeter**: the bed and banks where the water rubs.

**Example 2.** A river is 20 m wide and 2 m deep, nearly rectangular, with $S = 0.001$ and $n = 0.035$. $R = \frac{40}{24} = 1.67$ m. $v = \frac{1}{0.035}\cdot 1.67^{2/3}\cdot 0.0316 = 1.27$ m/s, so $Q = 51$ m³/s. If the water rises to 4 m: $R = 2.86$, $v = 1.82$ and $Q = 146$. Twice as deep, and almost three times as much water.

## Pushing the stones

The water pulls at the bed with a **shear stress**:

A grain starts to roll when τ gets larger than about

**Example 3.** $h = 2$ m, $S = 0.001$: $\tau = 1000\cdot 9.8\cdot 2\cdot 0.001 = 19.6$ N/m². Largest stone: $d = \frac{19.6}{0.045\cdot 1650\cdot 9.8} = 0.027$ m. So pebbles of 2.7 cm roll. In the flood at 4 m, it's 5.4 cm. Look at a gravel bar when the water's low, and the largest stones that lie there, neatly leaning on each other, tell you how high the last great flood was. That's how people estimate floods that nobody measured. Handy rule: **with a slope in ‰ and the depth in m, d in cm is about 1.35 times their product.**

![Speed against grain size. Above the upper curve, grains are picked up; below the lower one, they settle; in between, they're carried along.](/figures/hjulstrom.svg)

## How much mountain is going past?

Three kinds of load:

- **Dissolved**: you can't see it. Measured with a water sample.
- **Suspended**: silt and clay, makes it brown. Usually the largest part.
- **Bed load**: sand and gravel that rolls. Usually 5 to 15%.

**Example 4.** $Q = 51$ m³/s with 400 g/m³: 20.4 kg/s, 1,760 tonnes a day. That's 90 truckloads. During a flood, $C$ increases too: 146 m³/s with 3,000 g/m³ makes 438 kg/s, over 20 times as much. So in many rivers, more sediment moves in **three days** than in the rest of the year.

## How fast is the land going down?

**Example 5. The Mississippi** carries about 400 million tonnes of sediment and dissolved rock a year, from 3.2 million km². $D = \frac{4\cdot 10^{11}}{2700\cdot 3.2\cdot 10^{12}} = 4.6\cdot 10^{-5}$ m = 0.046 mm a year. In the Himalaya, it's 2 to 5 mm, a hundred times as much.

**And dams?** Behind a wall, the river loses its speed, and everything settles. A reservoir of 300 million m³ with 4 million tonnes a year (1,200 kg/m³) is full after 90 years. Downstream, the water is clear and hungry, and it digs into its bed.

## Your turn

**How do you calculate the discharge?** Cross-section times mean speed.

**At what depth do you measure the speed in each strip?** At 60% of the depth, from the top.

**What does the shear stress on the bed depend on?** On the depth and the slope.

**When does most of the sediment move?** During a few days of flood each year.

**What happens downstream of a dam?** The water is clear, and it digs into its own bed.

## What to take away

Discharge is cross-section times speed, added up in strips. Manning's formula gives the speed from depth, slope and roughness. The shear stress ρghS decides which stones roll. The load is discharge times concentration, and it's mostly moved during floods. Divided by the density and the basin area, it tells you how fast the land is being lowered.
