---
title: "Gravity Anomalies and Isostatic Balance"
level: 5
subject: geology
unit: "A"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A mountain that pulls less than it should must be standing on something light. How to weigh the ground beneath your feet, clean up the numbers and draw the roots of a mountain range."
---
In December 1738, Pierre Bouguer climbed around on Chimborazo, in what's now Ecuador, at a height of 4,600 m, with frozen fingers and a plumb line. He wanted to measure how much the enormous volcano pulled the weight to one side. He'd worked out beforehand how much it ought to be. After weeks in storm and snow, he had his result, and it was only a small fraction of that. Was the mountain hollow? He thought that was possible. Today we know that there's a deficit, but it isn't inside the mountain. It's underneath.

## g isn't the same everywhere

On average, it's 9.8 m/s². For gravity surveys, the unit is a tiny one, the **milligal**: 1 mGal = 10⁻⁵ m/s², about a millionth of g. Good instruments measure a hundredth of that.

Three things change g, and they have nothing to do with what's underground. You take them out one after another.

![A mountain with a station on top. First correction: the height above sea level. Second correction: the slab of rock between the station and sea level.](/figures/gravity-corrections.svg)

| Step | Why | How much |
| --- | --- | --- |
| **Latitude** | the Earth is flattened and turns | 978,032 mGal at the equator, 983,218 at the pole |
| **Free air** | up high, you're farther from the center | add 0.3086 mGal per meter |
| **Bouguer slab** | but the rock beneath you pulls as well | subtract $2\pi G\rho h$ = 0.112 mGal per meter (at 2,670 kg/m³) |

**Example 1. Where do the numbers come from?** $g = \frac{GM}{r^2}$, so for a small height, $\Delta g = -\frac{2g}{R}h$. For 1 m: $\frac{2\cdot 9.8}{6.37\cdot 10^6} = 3.08\cdot 10^{-6}$ m/s² = 0.308 mGal. And the slab: $2\pi\cdot 6.67\cdot 10^{-11}\cdot 2670 = 1.12\cdot 10^{-6}$ m/s².

**Example 2. On a high plateau.** At 3,000 m, you measure 978,894 mGal. Normal for this latitude would be 979,800. Free air: $978{,}894-979{,}800+926 = +20$ mGal. Bouguer: $20-336 = -316$ mGal.

How do you read that? The free-air anomaly is nearly zero. So in all, there's just as much mass here as anywhere else, despite the plateau. The Bouguer anomaly is strongly negative. So something light is hidden below. **The mountain is floating**, and its root balances what sticks out on top.

## Two ways to be in balance

![Two models side by side. Airy: blocks of equal density with roots of different depths. Pratt: blocks of different densities that all reach down to the same depth.](/figures/airy-pratt.svg)

**Airy**: all blocks have the same density, and the higher ones reach deeper, as with icebergs.

**Pratt**: all blocks reach down to the same depth $D$, and the higher ones are less dense.

**Example 3. The root, calculated twice.** With $\rho_c = 2{,}670$ and $\rho_m = 3{,}170$ kg/m³, Airy gives $r = \frac{2670\cdot 3000}{500} = 16$ km. And from gravity: the missing mass is a slab with 500 kg/m³ too little: $316 = 2\pi G\cdot 500\cdot r$, so $r = \frac{316}{0.02095} = 15$ km. Two completely different roads, and nearly the same depth.

**Example 4. An ocean ridge.** The ridge stands 2.5 km higher than the old seafloor. With $D = 100$ km and $\rho_0 = 3{,}300$: $\rho = 3300\cdot\frac{100}{102.5} = 3{,}220$ kg/m³. Rock expands by 3·10⁻⁵ per degree, so 2.4% less density takes about 800 degrees more, averaged over the whole column. That's about right.

## When it's out of balance

If the free-air anomaly isn't near zero, something's being held up or down by force.

- **Deep-sea trenches: −200 mGal and less.** The plate is pulled down by its own weight. Nobody's letting it float up.
- **Northern Canada and Scandinavia: −30 to −50 mGal.** The ice is gone, but the land hasn't finished rising.
- **Young volcanic islands: positive.** They're resting on a stiff plate and weigh it down.

**Example 5. How much is left to rise?** In Hudson Bay, the free-air anomaly is −30 mGal. What's missing is mantle that hasn't flowed back yet: $30 = 2\pi G\cdot 3300\cdot s$, and with that $s = \frac{30}{0.138} = 217$ m. At 1 cm a year, that won't be done by tomorrow.

## Looking for treasure

On a small scale, geologists look for what's left after a smooth background is taken away. A dense ore body makes a hill in the curve, and a cave or a salt dome a dip. For a sphere at depth $z$, the peak is $\frac{GM_{ex}}{z^2}$, and at a distance of $x = 0.77z$ it has fallen to half. So the width of the curve tells you the depth, and the height tells you the mass.

**Example 6.** A bump has a peak of 2.0 mGal, and it's at half that height 385 m to the side. So $z = \frac{385}{0.77} = 500$ m, and the excess mass is $\frac{2.0\cdot 10^{-5}\cdot 500^2}{6.67\cdot 10^{-11}} = 7.5\cdot 10^{10}$ kg: 75 million tonnes.

## Your turn

**What's a milligal?** 10⁻⁵ m/s², about a millionth of g.

**What does the free-air correction take into account?** That you're farther from the Earth's center up high.

**What does a strongly negative Bouguer anomaly in the mountains mean?** There's light material below: the root.

**What's the difference between Airy and Pratt?** Airy: the same density, roots of different depths. Pratt: the same depth, different densities.

**Why is the free-air anomaly negative in Canada?** The ice is gone, and the land is still rising.

## What to take away

From the measured g, you take out the latitude, the height (0.3086 mGal/m) and the slab of rock (0.112 mGal/m). A free-air anomaly near zero means that it's in balance. A strongly negative Bouguer anomaly shows the root. Roots follow from Airy (r = ρ_c h/(ρ_m − ρ_c)), and hot ridges from Pratt. Whatever isn't in balance is being pushed, pulled, or is still on its way.
