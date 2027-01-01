---
title: "Seismic Waves and Discontinuities"
level: 4
subject: geology
unit: "A"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A buzz in the ground tells you what's 3,000 km below. Calculate wave speeds from the stiffness of rock, bend rays with Snell's law, and find the edge of the crust."
---
On December 24, 2021, a robot on Mars felt the ground shake. Its name was InSight, it had been sitting there alone for three years with a seismometer next to it, and its solar panels were so covered in dust that it was about to run out of power. Two months later, somebody looked at new pictures from orbit and found a fresh crater, 150 m across, with blocks of ice scattered around it. The distance was right, to the kilometer. A rock from space had knocked on the door, and the knocking had told the robot how thick the crust of Mars is.

## Why do some waves travel faster?

A wave is fast if the rock is **stiff**, and slow if it's **heavy**. There are two kinds of stiffness: K says how hard it is to squeeze something, and μ how hard it is to push it out of shape.

Two things follow right away. P is always faster than S, since there's something added under the root. And in a liquid, which doesn't resist a change of shape, **there are no S waves**.

**Example 1. Just below the crust.** K = 130 GPa, μ = 70 GPa, ρ = 3,300 kg/m³:

$$
v_P = \sqrt{\frac{(130+93.3)\cdot 10^{9}}{3300}} = 8{,}230\text{ m/s}\qquad v_S = \sqrt{\frac{70\cdot 10^{9}}{3300}} = 4{,}610\text{ m/s}
$$

**Example 2. The outer core.** K = 650 GPa, ρ = 9,900 kg/m³, and it's liquid: $v_P = \sqrt{650\cdot 10^9/9900} = 8{,}100$ m/s, $v_S = 0$.

**A trap.** Deep rock is denser, so shouldn't the waves be slower there? They're faster, because the stiffness grows even more than the density.

## Bending at a boundary

![Two rays hit a boundary. Going from slow to fast rock, the ray bends away from the vertical, and at the critical angle, it runs along the boundary. Going from fast to slow rock, it bends toward the vertical.](/figures/ray-bends.svg)

Where the speed changes suddenly, a ray bends, just like light in water:

If the lower layer is faster, there's a **critical angle** at which the ray runs along the boundary: $\sin i_c = \frac{v_1}{v_2}$.

**Example 3.** From the crust (6.0 km/s) into the mantle (8.1 km/s): $\sin i_c = 0.741$, so $i_c = 47.8°$.

**Example 4. Into the core.** At the bottom of the mantle, P travels at 13.7 km/s, and in the outer core at 8.1. A ray that arrives at 30° goes on at $\sin r = 0.5\cdot\frac{8.1}{13.7} = 0.296$: 17.2°. It's bent inward sharply. That's where the **shadow zone** between 103° and 142° comes from.

## The detour that's faster

![A travel-time graph with two straight lines. Near the quake, the direct wave through the crust arrives first. Beyond 181 kilometers, the wave that took the detour through the faster mantle overtakes it.](/figures/moho-detour.svg)

In 1909, Andrija Mohorovičić in Zagreb saw **two** P waves on his records from a nearby quake. His explanation: one came directly through the crust, and the other had gone down into the faster mantle, run along there and come up again. It's like driving to the highway: not worth it for short trips, but on long ones, you overtake everybody.

The distance at which the detour wins:

**Example 5.** h = 35 km: $x_c = 70\cdot\sqrt{\frac{14.1}{2.1}} = 181$ km. Turn it around, and a kink in the travel times gives you the thickness of the crust.

## The discontinuities

| Boundary | Depth | What changes | Found by |
| --- | --- | --- | --- |
| **Moho** | 7 km (ocean), 35 km, up to 70 km | crust → mantle; v_P from 7 to 8 km/s | Mohorovičić, 1909 |
| **410 km, 660 km** | mantle | same stuff, atoms packed more tightly | from the 1960s on |
| **Gutenberg** | 2,890 km | rock → liquid iron; S waves end, v_P drops | Gutenberg, 1914 |
| **Lehmann** | 5,150 km | liquid → solid iron | Lehmann, 1936 |

There are two ways of cutting up the Earth, and you shouldn't mix them. By **what it's made of**: crust, mantle, core. By **how it behaves**: rigid **lithosphere** (crust + the top of the mantle, about 100 km), the soft **asthenosphere** under it, the stiffer rest of the mantle, liquid outer core, solid inner core. In the soft layer, waves slow down a little. It isn't liquid, though: S waves get through.

## Your turn

**Why can't S waves pass through the outer core?** It's liquid, so its shear modulus is zero and nothing springs back when it's pushed out of shape.

**Why are waves faster deep in the mantle, although the rock is denser?** Because the stiffness grows even more than the density.

**What happens to a ray that goes from slow rock into faster rock?** It's bent away from the vertical, and beyond the critical angle, it's reflected completely.

**What changes at the Gutenberg discontinuity?** Solid rock turns into liquid iron: S waves end, and P waves become suddenly slower.

**How did Mohorovičić find the bottom of the crust?** He saw two P waves from the same quake, one direct and one that had taken the faster detour through the mantle.

## What to take away

Wave speeds are the square root of stiffness over density, so S waves die in liquids. At boundaries, rays bend by Snell's law, and the detour through faster rock can win. The jumps in speed mark the Moho, the 410 and 660 km transitions, and the Gutenberg and Lehmann discontinuities. Composition gives crust, mantle and core; behavior gives lithosphere, asthenosphere and a liquid outer core.
