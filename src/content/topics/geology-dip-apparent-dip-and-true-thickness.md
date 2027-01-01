---
title: "Dip, Apparent Dip and True Thickness"
level: 5
subject: geology
unit: "B"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Drillers hit a gold layer hundreds of meters down, exactly where a triangle had said it would be. Learn to measure layers that run at a slant, in a cut that runs at a slant."
---
In 1886, gold was found on a farm near what's now Johannesburg, in a thin layer of old gravel that sloped down into the earth to the south. At the surface, it was soon staked out from end to end. Then some people did a calculation. If the layer went on at the same angle, it had to be there again a bit farther south, just deeper. They bought up cheap farmland where there was nothing at all to see and started drilling. A few years later, one of these holes hit the thin gravel layer at a depth of more than 700 m, close to where geometry had put it. The largest gold field on Earth was mined by following a triangle.

## Two numbers describe a plane

- **Strike**: the direction of a horizontal line on the layer. Imagine the line that water would draw on it.
- **Dip δ**: the steepest angle down, at right angles to the strike.

Written as 090/35 S: strike east–west, dip 35° to the south.

![A slanted layer that dips into water. The waterline is the strike. At right angles to it, the steepest line down is the dip.](/figures/strike-dip.svg)

**Example 1. How deep is it there?** If the layer comes to the surface and dips 25°, then at a distance $x$ in the direction of the dip it lies at a depth of $x\tan\delta$. After 1,500 m: $1500\cdot\tan 25° = 700$ m. That's Johannesburg.

## The apparent dip

A road cut almost never runs exactly in the direction of the dip. So in the wall, the layer always looks flatter than it is.

![A block with a slanted layer. In the face at right angles to the strike, you see the full 40 degrees. In a face at 30 degrees to the strike, it's only 23.](/figures/apparent-dip.svg)

**Example 2.** True dip 40°, and the wall makes an angle of 30° with the strike: $\tan\delta_a = 0.839\cdot 0.5 = 0.42$, so 22.8°. If the wall runs parallel to the strike, the layer looks horizontal, even though it's steep.

**Example 3. Backward.** In a quarry wall at 50° to the strike, you measure 28°. $\tan\delta = \frac{\tan 28°}{\sin 50°} = 0.694$, so the true dip is 34.8°.

Rule to check yourself: the true dip is **never smaller** than the apparent dip.

## How thick is it really?

The **true thickness** is measured at right angles to the layer. What you see on a map or in a borehole is almost always larger.

![A slanted layer with three measurements: the width at the surface, the length in a vertical borehole and the true thickness at right angles to it.](/figures/thickness-cases.svg)

**Example 4.** A limestone dips 35°. On a flat field, it's 120 m wide: $t = 120\cdot\sin 35° = 69$ m. A vertical borehole goes through 84 m of it: $84\cdot\cos 35° = 69$ m. It's the same thickness.

If you didn't walk in the direction of the dip but at an angle β to the strike, first take $w = s\sin\beta$.

**Example 5.** Along a road that makes an angle of 60° with the strike, you walk for 200 m over a sandstone that dips 30°. $w = 200\cdot\sin 60° = 173$ m, and $t = 173\cdot\sin 30° = 87$ m.

## How do you measure it?

With a compass that has a level and a pendulum built in. You lay its edge flat on the layer, turn it until the bubble's in the middle, and read off the strike. Then you turn the case by a right angle, and the pendulum shows the dip. Do that at ten places and not at one, because every bed has bumps. If you can't get to the layer because it's high up in a wall, you measure the apparent dip in two walls with different directions. Two slanted lines fix a plane, so you can work out the rest.

## On a slope

Now the ground itself is slanted, by an angle α. Draw it. Then you'll see which of the two cases you have:

- Slope and layer go down in **opposite** directions: $t = s\,\sin(\delta+\alpha)$
- Slope and layer go down in the **same** direction: $t = s\,\sin|\delta-\alpha|$

Here $s$ is measured along the slope.

**Example 6.** The layer dips 20° into the mountain, and the slope rises at 30°. So slope and layer go down in opposite directions. Along the slope, you've measured 50 m: $t = 50\cdot\sin 50° = 38$ m. If it dipped the same way as the slope, it'd be $50\cdot\sin 10° = 8.7$ m. Same 50 meters, four times less rock. If you swap the sign, a mine goes broke.

And if layer and slope have exactly the same angle? Then it lies like a blanket over the mountainside, and you can walk on it forever without ever getting to its edge.

## Your turn

**What's the strike of a layer?** The direction of a horizontal line on it.

**When does a slanted layer look horizontal in a wall?** When the wall runs parallel to the strike.

**Which is larger, the true or the apparent dip?** The true dip, or they're equal.

**How do you get the true thickness from a vertical borehole?** Length in the borehole times the cosine of the dip.

**What do you have to check first on a slope?** Whether slope and layer go down in the same or in opposite directions.

## What to take away

A plane is described by its strike and its dip. In a cut at an angle β to the strike, it looks flatter: tan δₐ = tan δ sin β. True thickness is measured at right angles to the layer: width times sine of the dip on flat ground, length times cosine in a vertical borehole. On a slope, you add or subtract the angles. A sketch comes before the calculator.
