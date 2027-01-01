---
title: "Prisms and Pyramids: Surface and Volume"
level: 2
subject: maths
unit: "J"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Unfold a box to see its surface, fill it with layers to see its volume, and learn why a pyramid takes exactly a third."
---
Sand in a prism-shaped mold, sand in a pyramid-shaped one with the same bottom and the same height. How often do you have to empty the pyramid into the prism until it's full? Most people guess twice, because the pyramid looks like half of it. It's three times. Exactly three, and it doesn't matter if the bottom has three corners, or four, or twelve.

## Prisms

A **prism** has two equal, parallel bases and straight walls between them. A box is one, a tent lying on its side is one, a hexagonal pencil is one.

**Volume.** Cut it into thin slices. They're all the same, so it's the area of one slice times the height:

$$
V = B \cdot h
$$

**Surface.** Unfold the walls, and you get one long rectangle. It's as long as the perimeter $P$ of the base and as high as the prism:

$$
S = 2B + P \cdot h
$$

![A triangular prism beside its net. The three walls make one long rectangle, labeled perimeter times height, and two triangles are attached to it.](/figures/prismroll.svg)

**Example 1.** A chocolate bar in the shape of a triangular prism is 20 cm long. Its end is an equilateral triangle with a side of 3 cm. $B = \frac{\sqrt{3}}{4} \cdot 9 \approx 3.90$ cm². $V \approx 77.9$ cm³. $S \approx 2 \cdot 3.9 + 9 \cdot 20 = 187.8$ cm² of cardboard.

**Example 2.** A swimming pool is 25 m long and 10 m wide. It gets deeper in a straight line from 1 m to 3 m. How much water does it hold? From the side, it's a **trapezoid**, and that's the base of the prism, even though it's standing upright: $B = \frac{1 + 3}{2} \cdot 25 = 50$ m². $V = 50 \cdot 10 = 500$ m³. The base of a prism isn't always at the bottom!

## Pyramids

A **pyramid** has a base and one point, the **apex**, above it. All the walls are triangles.

$$
V = \frac{B \cdot h}{3}
$$

Why a third? Cut a cube along the lines from one corner to the three sides that don't touch it. You get three pyramids that are exactly the same. Each has a face of the cube as its base and an edge of the cube as its height. So each is a third of the cube. For other pyramids, think of very thin slices: if you push them sideways, the volume doesn't change.

**Example 3.** The Great Pyramid had a square base of 230 m and a height of 147 m. $V = \frac{230^2 \cdot 147}{3} \approx 2{,}592{,}000$ m³. With that much stone, you could build a wall 2 m high and 30 cm thick, and it'd be more than 4,300 km long.

## Two heights

For the surface of a pyramid, you need the height of the **walls**, the **slant height** $s$. It isn't the same as the height $h$. Inside, there's a right triangle made of $h$, half of the base side, and $s$.

![A square pyramid with its height h from the center of the base to the apex, half the base side, and the slant height s on a wall. The right triangle that they make is shaded.](/figures/pyramidheights.svg)

**Example 4.** A square pyramid has the side $a = 10$ cm and the height $h = 12$ cm. $s = \sqrt{12^2 + 5^2} = 13$ cm. Each wall: $\frac{10 \cdot 13}{2} = 65$ cm². $S = 100 + 4 \cdot 65 = 360$ cm². $V = \frac{100 \cdot 12}{3} = 400$ cm³.

And the **edge** from a corner up to the apex is longer still. Here you need half of the **diagonal** of the base: $5\sqrt{2}$. Edge $= \sqrt{144 + 50} \approx 13.9$ cm.

So there are three lengths that go from the bottom to the top: the height, the slant height and the edge. Before you put a number into a formula, ask yourself which of them it is.

## With a hexagon at the bottom

**Example 5.** A tower roof is a regular hexagonal pyramid with a base side of 4 m and a height of 6 m. How many square meters of tiles does it need? The apothem of the base: $2\sqrt{3} \approx 3.46$ m. Slant height: $\sqrt{36 + 12} = \sqrt{48} \approx 6.93$ m. Six triangles: $6 \cdot \frac{4 \cdot 6.93}{2} \approx 83.1$ m². There are no tiles on the floor, so you leave out the base.

## With the top cut off

**Example 6.** A pyramid with a 6 m square base and 9 m of height is cut off at 6 m. What's left? The small pyramid on top is similar to the whole one, with $k = \frac{3}{9} = \frac{1}{3}$. Whole: $\frac{36 \cdot 9}{3} = 108$ m³. Top: $\frac{108}{27} = 4$ m³. So 104 m³ are left. You've cut off a third of the height, and lost less than 4% of the stone.

## Your turn

**What's the volume of a prism with a base of 12 cm² and a height of 5 cm?** 60 cm³. Base times height.

**And of a pyramid with the same base and height?** 20 cm³, a third of it.

**What's the slant height of a pyramid?** The height of one of its walls, from the middle of a base side to the apex.

**A square pyramid has h = 4 and a base side of 6. What's the slant height?** 5, because of the right triangle 3, 4, 5.

**How long is the rectangle that the walls of a prism make when you unfold them?** As long as the perimeter of the base.

## What to take away

Prism: V = B · h and S = 2B + P · h. Pyramid: V = B · h/3. Don't mix up the height, the slant height and the edge: each comes from its own right triangle.
