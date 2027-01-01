---
title: "The Sphere: Its Surface and Its Volume"
level: 1
subject: maths
unit: "Q"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A ball has exactly as much surface as four of its own shadows, and it fills two thirds of the can around it. Learn both formulas, and why soap bubbles, planets and hot soup all know them."
---
Put a ball into a can, so that it just fits: it touches the lid, the bottom, and the wall all around. How much of the can is filled by the ball? Archimedes was the first to find out. It's exactly two thirds. He'd discovered so many things, and out of all of them, this was the one that he wanted to have carved on his tombstone. And a Roman who was looking for that grave more than a hundred years later recognized it by exactly this picture.

## What's the volume of a sphere?

The can has the radius $r$ and the height $2r$. So it holds $\pi r^2 \cdot 2r = 2\pi r^3$. Two thirds of that:

$$
 V = \frac{4}{3} \pi r^3 
$$

![A sphere that just fits into a cylinder. Next to it, a cone, a sphere and a cylinder of the same width and height stand in a row, with their volumes in the ratio 1 to 2 to 3.](/figures/spherecan.svg)

Now put a cone into the same can, as wide and as high. It fills a third. So we have the nicest row in all of geometry:

$$
 \text{cone} : \text{sphere} : \text{cylinder} = 1 : 2 : 3 
$$

**Example 1.** A ball with a radius of 6 cm: $V = \frac{4}{3} \times 3.1416 \times 216 \approx 905$ cm³.

**Example 2.** The Earth has a radius of 6,371 km. $V \approx 1.083 \times 10^{12}$ km³, more than a trillion cubic kilometers.

Be careful with the diameter here as well. If you put in $d$ instead of $r$, it's **eight** times too much.

**Example 3.** An orange has a diameter of 8 cm, with a peel that's 0.5 cm thick. How much of it is peel? Whole: $\frac{4}{3}\pi \times 64$. Inside: $\frac{4}{3}\pi \times 3.5^3$. $\frac{42.875}{64} \approx 0.67$. So a third of the orange is peel. It's only half a centimeter, but that's where there's the most room.

## What's its surface?

$$
 S = 4 \pi r^2 
$$

That's exactly **four** circles with the same radius as the sphere. Peel an orange, and press the pieces flat into circles of its own size. You can fill four of them.

**Example 4.** A soccer ball has a radius of 11 cm. $S = 4 \times 3.1416 \times 121 \approx 1{,}521$ cm². That's two and a half sheets of A4 paper.

**Example 5.** The Earth: $4 \times 3.1416 \times 6{,}371^2 \approx 510$ million km². About 71% of it is water. So the land has around 148 million km².

And that explains something about the weather. The Sun only ever "sees" one circle, the Earth's shadow, $\pi r^2$. But its light has to be shared out over the whole surface, $4\pi r^2$. So on average, every square meter of the Earth gets only a **quarter** of the sunlight that arrives up there.

## Where do these formulas come from?

Imagine the ball filled with very thin pyramids. All their tips are at the center, and their bases cover the surface. Each one has the height $r$, and a third of base times height. Together:

$$
 V = \frac{S \cdot r}{3} 
$$

If you know one of the two formulas, you have the other: $\frac{4\pi r^2 \cdot r}{3} = \frac{4}{3}\pi r^3$.

**Example 6.** Check with $r = 3$: $S = 36\pi$ and $V = 36\pi$. For this radius, both have the same number. Of course they're still not the same thing, since one is in cm² and the other in cm³.

## Why is everything round?

No other shape holds so much with so little surface.

**Example 7.** A cube and a ball both hold 1,000 cm³. The cube has an edge of 10 cm and a surface of 600 cm². The ball: $r = \sqrt[3]{\frac{3 \times 1{,}000}{4\pi}} \approx 6.2$ cm, and its surface is about 484 cm². It saves almost 20%.

Soap bubbles are round, because their skin wants to be as small as possible. Drops in space are round, for the same reason. A cat that's cold rolls itself up into a ball, since it loses its heat through its surface. If it's hot, it stretches out.

**Example 8.** *Why soup cools faster in small portions.* If all lengths are halved, the surface is a quarter, but the volume's an eighth. So for each spoonful of soup, there's twice as much surface. That's why a mouse has to eat all day long to stay warm, and why an elephant has such large ears.

**Example 9.** *Ice cream, part two.* On top of a cone with a radius of 2.5 cm and a depth of 12 cm (78.5 cm³), there's a scoop, a whole ball with a radius of 2.5 cm. When it melts, does it fit into the cone? $V = \frac{4}{3} \times 3.1416 \times 15.625 \approx 65.4$ cm³. Yes, if you've waited before licking, and if the cone is empty.

## Your turn

**What's the volume of a ball with a radius of 3 cm?** It's 36π, about 113 cm³.

**How many circles of the same radius have the same area as the surface of a sphere?** Exactly four, because the surface is 4πr².

**How much of a can does a ball fill that just fits into it?** Two thirds. The cone with the same width and height fills one third.

**What happens to the surface and the volume if the radius is doubled?** The surface becomes four times as big and the volume eight times as big.

**Why are soap bubbles round?** For a given amount of air, the sphere has the smallest surface, and the skin of the bubble pulls itself together as much as it can.

## What to take away

A sphere has the volume four thirds of πr³ and the surface 4πr². It fills two thirds of the can around it, and the cone fills one third. For a given volume, no other shape has less surface. Small things have a lot of surface for what's inside, so they cool faster.
