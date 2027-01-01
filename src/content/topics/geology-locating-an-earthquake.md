---
title: "Locating an Earthquake"
level: 4
subject: geology
unit: "C"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Secret explosions, a sunken submarine and a grandmother's kitchen: whoever can read a seismogram knows where it happened. Find an epicenter with three circles and a ruler."
---
On August 12, 2000, seismographs in Norway wrote down two small jerks, 135 seconds apart. The second was much stronger than the first, about magnitude 4. They came from the Barents Sea, where there are hardly any earthquakes. And they looked wrong. There was a strong P wave, hardly any S, and a strange humming in between: the echo of a bubble under water. Two days later, Russia announced that the submarine *Kursk* had sunk. The seismologists already knew where, when, how deep and that it had been an explosion. They'd been listening from 500 km away.

## What a seismogram tells you

Three kinds of waves arrive one after the other:

1. **P** (primary): fast, pushes and pulls.
2. **S** (secondary): slower, shakes sideways, stronger.
3. **Surface waves:** the slowest, with the largest swings. They do most of the damage.

It's like thunder and lightning: the larger the gap between them, the farther away it is.

![A seismogram with the arrival of P, then S 32 seconds later, and then the large surface waves. The gap between P and S is marked with a double arrow, and the largest swing with its height.](/figures/sp-gap.svg)

## From the gap to the distance

P takes $\frac{d}{v_P}$, and S takes $\frac{d}{v_S}$. The difference is what you read off:

With $v_P = 6.0$ and $v_S = 3.5$ km/s, the factor is $\frac{21}{2.5} = 8.4$ km/s. So roughly: **seconds times eight**.

**Example 1.** P arrives at 10:14:20, and S at 10:14:52. Gap: 32 s. $d = 8.4\cdot 32 = 269$ km. And when was it? P took $\frac{269}{6.0} = 45$ s, so the quake was at 10:13:35.

For long distances, this doesn't work, because the waves go deeper and get faster. Then you need a travel-time table.

## Three circles

A single station knows **how far**, but not in which direction. So you draw a circle around it. With two stations, there are two points where the circles cross, and with the third, only one's left: the **epicenter**.

![A map with three stations and a circle around each, with radii from the S minus P gaps. All three circles meet at one point, the epicenter.](/figures/three-circles.svg)

In practice, the circles never meet in exactly one point. They form a little triangle. That has a good reason: the quake isn't at the surface but at the **focus** (hypocenter), at some depth.

**Example 2. How deep?** The station's exactly 40 km from the epicenter, but the gap says 50 km. Pythagoras: $h = \sqrt{50^2-40^2} = 30$ km.

## How strong?

The size of the swing A depends on the strength and the distance. Richter put it into one number in 1935:

**Example 3.** A = 23 mm, Δt = 24 s: $\log 23 = 1.36$, $3\log 192 = 6.85$. $M_L = 1.36 + 6.85 - 2.92 = 5.3$.

One step more means a swing **ten times** as large and **32 times** as much energy. Two steps: 1,000 times the energy.

**Magnitude** is one number per quake. **Intensity** (I to XII) says what it did at a certain place, so there are many of them: high near the epicenter and lower farther away. Soft ground can push it up by two steps.

## Earthquake or explosion?

| | Earthquake | Explosion |
| --- | --- | --- |
| first movement | pushed in some directions, pulled in others | pushed **everywhere** |
| S waves | strong | weak |
| depth | usually over 5 km | under 1 km |
| where | along plate boundaries | anywhere |

There's a network of more than 100 seismic stations around the world that listens for nuclear tests. It has found every single one since 1996. Nobody can keep that secret anymore.

## The warning before the shock

P waves are fast and harmless. S waves are slow and dangerous. If a station near the quake notices the P wave, it can send a radio message, and that's faster than both.

**Example 4.** The quake is 120 km away. S takes $\frac{120}{3.5} = 34$ s. The station right next to it sounds the alarm after 6 s. So you've got 28 s: enough to stop trains, turn off the gas and crawl under the table.

## Your turn

**Why's one station not enough to locate a quake?** It knows only the distance, not the direction. The epicenter could be anywhere on a circle.

**What's the difference between focus and epicenter?** The focus is where the rock breaks, and the epicenter is the point at the surface right above it.

**What does one more step in magnitude mean?** A swing ten times as large and about 32 times the energy.

**How do magnitude and intensity differ?** Magnitude is the size of the quake (one number); intensity is the effect at each place.

**How do you recognize an explosion on a seismogram?** The first movement is a push in every direction, and the S waves are weak.

## What to take away

The gap between P and S gives the distance (about 8 km for every second). Three circles give the epicenter, and Pythagoras gives the depth. Richter's magnitude comes from the largest swing and the distance: one step means 10 times the swing and 32 times the energy. Explosions push in all directions and hardly make S waves. Since P is faster than S, a warning is possible.
