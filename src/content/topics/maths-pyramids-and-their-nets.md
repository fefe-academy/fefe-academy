---
title: "Pyramids and Their Nets"
level: 1
subject: maths
unit: "Q"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A pyramid has one base and a tip, and its walls are triangles. The height inside isn't the same as the height along the wall. Learn to tell them apart, and to unfold the whole thing."
---
The Great Pyramid of Giza was about 147 m high when it was new, and each side of its base was 230 m long. Imagine that you want to cover it with white stone plates, as the Egyptians really did. How many square meters do you need? If you use the 147 m for the triangles, you'll run out of stone. Because nobody can walk up inside the pyramid, from the middle of the floor straight to the tip. You walk up along the **wall**, and that way is longer.

## What belongs to a pyramid?

A **base**, which can be any polygon, and a tip, the **apex**. Triangles lead from the edges of the base to the apex. If the base is a regular polygon and the apex is exactly above its center, it's a **regular pyramid**. Then all the triangles are equal and isosceles.

![A pyramid with a square base. The height h goes from the center of the base to the tip, the slant height goes up along the middle of a wall, and together with half of a side they make a right triangle. Next to it is the net: a square with four triangles.](/figures/pyramidparts.svg)

There are two heights, and you have to keep them apart.

| Name | Where | For |
| --- | --- | --- |
| height $h$ | inside, from the center of the base straight up to the apex | volume |
| slant height $\ell$ | on a wall, from the middle of an edge to the apex | surface |

They belong to the same right triangle. Its legs are $h$ and the apothem of the base, $a$, and its hypotenuse is $\ell$:

$$
 \ell^2 = h^2 + a^2 
$$

With a **square** base, the apothem is half of the side.

**Example 1.** The Great Pyramid: $h = 147$ m, half a side is 115 m. $\ell = \sqrt{147^2 + 115^2} = \sqrt{34{,}834} \approx 186.6$ m. So the way up along the wall is 40 m longer.

## How big is the surface?

Unfold it. In the middle there's the base, and around it the triangles, like a star. Each triangle has an edge of the base at the bottom and the height $\ell$. All of them together have

$$
 S_L = \frac{P \cdot \ell}{2} 
$$

where $P$ is the perimeter of the base. With the base, $S = \frac{P \cdot \ell}{2} + B$.

**Example 2.** The stone plates for the Great Pyramid: $P = 920$ m. $\frac{920 \times 186.6}{2} \approx 85{,}800$ m². That's about twelve soccer fields. You don't need any for the bottom.

**Example 3.** A pyramid has a square base with a side of 6 cm and a height of 4 cm. $\ell = \sqrt{16 + 9} = 5$ cm. Four triangles: $\frac{24 \times 5}{2} = 60$ cm². Base: 36 cm². $S = 96$ cm².

**Example 4.** A hexagonal tower roof has a side of 2 m and a height of 3 m. Apothem of the base: $\sqrt{4 - 1} \approx 1.732$ m. Slant height: $\sqrt{9 + 3} \approx 3.46$ m. Roof area: $\frac{12 \times 3.46}{2} \approx 20.8$ m².

There's also the **lateral edge**, from a corner of the base to the apex. It's even longer than the slant height. It belongs to another right triangle: $e^2 = h^2 + r^2$, where $r$ is the distance from the center to a corner.

**Example 5.** In Example 3: half of the diagonal of the square is $\frac{6\sqrt{2}}{2} \approx 4.243$ cm. $e = \sqrt{16 + 18} \approx 5.83$ cm. If you want to build the pyramid out of sticks, you need 4 sticks of 6 cm and 4 of 5.83 cm.

**Example 6.** You can also find $h$ from the edges, and that's how you'd do it with a real tent. A tent has a square floor with a side of 2.8 m, and its four poles are 2.5 m long. Half of the diagonal: $1.4 \times \sqrt{2} \approx 1.98$ m. Height: $\sqrt{6.25 - 3.92} \approx 1.53$ m. If you're 1.60 m tall, you'll have to bend your head.

## What if you cut off the top?

Then you have a **frustum**, a pyramid without its tip. Its walls are trapezoids. Lampshades, buckets with four sides and the feet of monuments look like that.

**Example 7.** A flowerpot has a square bottom with a side of 10 cm and a square opening with a side of 18 cm. Its walls are 15 cm high, measured along the wall. Each wall: $\frac{(18 + 10) \times 15}{2} = 210$ cm². Four walls and the bottom: $840 + 100 = 940$ cm².

**Example 8.** *How high is the pot really?* The opening sticks out by $(18 - 10) \div 2 = 4$ cm on each side. So $h = \sqrt{15^2 - 4^2} = \sqrt{209} \approx 14.5$ cm.

**Example 9.** *The tetrahedron* is a pyramid as well, with four equilateral triangles. With an edge of 10 cm, each has 43.3 cm², so $S \approx 173.2$ cm². It's the only pyramid in which every face can be the base. Milk used to be sold in cartons of that shape, since you can make them out of a paper tube without any waste. But they were terrible to stack.

## Your turn

**What's the difference between the height and the slant height of a pyramid?** The height goes straight up inside, from the center of the base. The slant height goes up along the middle of a wall.

**Which theorem connects the two?** The Pythagorean theorem. The slant height is the hypotenuse, and the legs are the height and the apothem of the base.

**What does the net of a pyramid with a square base look like?** A square with four equal isosceles triangles on its sides.

**A square pyramid has a base side of 10 cm and a slant height of 8 cm. What's its lateral area?** It's 160 cm²: half of the perimeter of 40 cm times 8 cm.

**What shape are the walls of a pyramid whose tip has been cut off?** They're trapezoids, and in a regular pyramid all of them are equal.

## What to take away

A pyramid has a base and triangles that meet in one tip. The height inside, the apothem of the base and the slant height make a right triangle. The lateral area is half of the perimeter times the slant height, and you add the base only if you need it.
