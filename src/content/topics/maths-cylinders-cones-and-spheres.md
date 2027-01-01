---
title: "Cylinders, Cones and Spheres"
level: 1
subject: maths
unit: "Q"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Spin a rectangle, a right triangle or a half circle fast enough, and you'll see a can, a party hat or a ball. Learn what these round solids are made of and how to unfold two of them."
---
Glue a small paper flag to a stick, and spin the stick between your palms. The flag's flat, but now you see something round. A rectangular flag makes a can. A triangular one makes a cone. And a half circle makes a ball. The same thing happens on a potter's wheel and on a lathe. Solids that are made by turning something are called **solids of revolution**, and you're surrounded by them: cups, bottles, screws, bulbs, wheels.

## What are the three main ones?

![A rectangle, a right triangle and a half circle on a vertical axis, and below them the solids that appear when they turn: a cylinder with the radius r and the height h, a cone with the slant height l, and a sphere.](/figures/roundsolids.svg)

| Solid | Made by turning | Flat parts | Curved parts |
| --- | --- | --- | --- |
| cylinder | a rectangle around one side | 2 circles | 1 |
| cone | a right triangle around one leg | 1 circle | 1 |
| sphere | a half circle around its diameter | none | 1 |

They aren't polyhedra, so Euler's formula doesn't count for them.

**Example 1.** You turn a rectangle of 3 cm by 5 cm around its **long** side. You get a cylinder with a height of 5 cm and a radius of 3 cm. Around its **short** side, it's 3 cm high with a radius of 5 cm. These are two different cans from the same flag.

## How do you unfold a cylinder?

Take the label off a can. It's a rectangle. It's as high as the can, and as long as once around: $2\pi r$. The two lids are circles.

$$
 S = 2 \pi r h + 2 \pi r^2 
$$

**Example 2.** A can has a radius of 4 cm and a height of 11 cm. Label: $2 \times 3.1416 \times 4 \times 11 \approx 276.5$ cm². Two lids: $2 \times 3.1416 \times 16 \approx 100.5$ cm². Together: 377 cm² of sheet metal.

**Example 3.** A paint roller is 25 cm wide and has a diameter of 5 cm. How much wall does it cover in one turn? $3.1416 \times 5 \times 25 \approx 393$ cm². For a wall of 10 m², that's about 255 turns.

**Example 4.** Roll a sheet of A4 paper (29.7 cm by 21 cm) into a tube, once the long way and once the short way. The surface is the same. But the radii are different: $21 \div 2\pi \approx 3.34$ cm for the tall tube, and $29.7 \div 2\pi \approx 4.73$ cm for the low one. Which of them holds more popcorn? Guess now. You'll be able to work it out in a later lesson.

## And a cone?

There are two heights again, as with a pyramid. The **height** $h$ stands inside, and the **slant height** $\ell$ goes along the outside from the rim to the tip.

$$
 \ell^2 = h^2 + r^2 
$$

Cut the cone open along $\ell$ and press it flat. You get a **sector**, a slice of a big circle with the radius $\ell$. Its arc is as long as the rim of the cone, $2\pi r$. Its area turns out to be

$$
 S_L = \pi r \ell 
$$

![A cone with the radius 3, the height 4 and the slant height 5. Next to it, its curved surface is unrolled into a sector of a circle with the radius 5 and an angle of 216 degrees, with the base circle below.](/figures/conenet.svg)

**Example 5.** A cone with $r = 3$ cm and $h = 4$ cm: $\ell = 5$ cm. Curved surface: $3.1416 \times 3 \times 5 \approx 47.1$ cm². Base: 28.3 cm². $S \approx 75.4$ cm².

**Example 6.** *Which slice do you need to cut?* The arc is $2\pi \times 3$, and the whole circle with the radius 5 would have $2\pi \times 5$. So you need $\frac{3}{5}$ of a circle: $0.6 \times 360 = 216$ degrees. For a pointed party hat with $r = 8$ cm and $\ell = 24$ cm, it's only a third: 120°.

## And a sphere?

You can't unfold it. That was the trouble with maps of the world. Every point of a **sphere** is equally far from its center. If you cut it with a flat knife, no matter where, the cut is always a circle. If you cut through the center, it's the largest one, a **great circle**. The equator is a great circle, but the other circles of latitude aren't. Planes fly along great circles, because that's the shortest way between two cities. That's why they pass so close to Greenland on the way from Madrid to Los Angeles.

**Example 7.** An orange has a radius of 5 cm. You cut it 3 cm away from the center. How big is the cut? The radius of the sphere is the hypotenuse: $\sqrt{25 - 9} = 4$ cm. So the cut has a diameter of 8 cm.

**Example 8.** *What do cuts look like?* If you cut a cylinder parallel to its base, you get a circle, and at a slant you get an ellipse. That's the edge of the water in a tilted glass. Cut a cone parallel to its base, and it's a circle. At a slant, it's an ellipse. Parallel to its slanted side, it's a parabola, the curve of a ball that's been thrown. The Greeks were cutting cones 2,300 years ago, just because they liked the curves. Two thousand years later, Kepler found out that the planets move on ellipses.

## Your turn

**Which figure makes a cone when it turns?** A right triangle that turns around one of its legs.

**What shape is the curved surface of a can when you unroll it?** A rectangle. It's as high as the can and as long as its circumference.

**A cone has a radius of 5 cm and a height of 12 cm. How long is its slant height?** It's 13 cm, by the Pythagorean theorem.

**Why does a sphere have no net?** Because its surface is curved in every direction, so you can't flatten it without stretching or tearing it.

**What shape do you get when you cut a sphere with a flat knife?** Always a circle. It's largest when the cut passes through the center.

## What to take away

Turning a rectangle makes a cylinder, a right triangle makes a cone and a half circle makes a sphere. The side of a cylinder unrolls into a rectangle of 2πr by h, and that of a cone into a sector with the area πrl. A sphere can't be unrolled, and every cut through it is a circle.
