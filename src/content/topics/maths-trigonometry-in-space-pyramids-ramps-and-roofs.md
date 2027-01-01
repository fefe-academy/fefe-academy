---
title: "Trigonometry in Space: Pyramids, Ramps and Roofs"
level: 3
subject: maths
unit: "F"
order: 14
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Solids are full of right triangles that you can't see at first. Find them, pull them out, draw them flat, and the whole problem becomes easy."
---
Will a 1.20 m umbrella fit into a suitcase of 75 by 50 by 30 cm? Not along the bottom. Not along the diagonal of the bottom, either. But from the lower left corner in front to the upper right corner at the back? There's a right triangle hiding in that suitcase. In fact, there are two, and one's standing on the other.

## Pull the triangle out

You can't measure angles in a drawing of a solid, because most right angles don't look right there. So do this:

1. Find a **right triangle** in the solid that has the unknown in it.
2. Draw it again, **flat** and by itself, with everything you know.
3. If something's missing, find a **second** triangle that shares a side with it.

**Example 1.** The suitcase. First triangle, on the bottom: $\sqrt{75^2 + 50^2} = 90.1$ cm. Second triangle, standing on it: $\sqrt{90.1^2 + 30^2} = 95.0$ cm. So it doesn't fit, whatever you try. In one go: $d = \sqrt{a^2 + b^2 + c^2}$.

![A box with its bottom diagonal and its space diagonal. The right triangle that they form with the vertical edge is colored.](/figures/boxdiag.svg)

**Example 2.** At what angle does the space diagonal rise? In the same triangle: $\tan\alpha = \frac{30}{90.1}$, $\alpha = 18.4°$. The **angle between a line and a plane** is always measured to the line's own shadow on the plane. Here, the shadow's the diagonal of the bottom.

## Pyramids have three slopes

A pyramid with a square base of side 10 and a height of 12:

![A square pyramid with its height. Two right triangles inside are marked: one to the middle of a side, and one to a corner of the base.](/figures/pyramidtris.svg)

| Triangle | Legs | Third side | Angle |
| --- | --- | --- | --- |
| to the middle of a side | 12 and 5 | slant height 13 | face: 67.4° |
| to a corner | 12 and $5\sqrt 2$ | edge 13.93 | edge: 59.5° |
| on the face | 13 and 5 | edge 13.93 | base angle 69.0° |

**Example 3.** The edge isn't as steep as the face. If you climbed the pyramid, the easiest way would be along an edge. You'd go the same height, but over a longer distance.

**Example 4.** Backward. A tent in the form of a square pyramid has edges of 3 m, and they make 50° with the ground. Height: $3\sin 50° = 2.30$ m. Half a diagonal: $3\cos 50° = 1.93$ m. So the side of the base is $1.93 \cdot \sqrt 2 = 2.73$ m.

## Ramps and paths

**Example 5.** A hillside rises at 25°. A path goes across it, so that it isn't so steep. On the slope, it makes 40° with the steepest line. How steep's the path? For 100 m of path, you move $100\cos 40° = 76.6$ m up along the slope, and $76.6 \cdot \sin 25° = 32.4$ m in height. So $\sin\beta = 0.324$, $\beta = 18.9°$. That's why mountain roads have so many curves.

**Example 6.** A roof is 12 m long, and the house is 9 m wide. Both sides rise at 35°. How many square meters of tiles? Each side's $\frac{4.5}{\cos 35°} = 5.49$ m wide. $2 \cdot 12 \cdot 5.49 = 131.8$ m². You could also divide the floor area by the cosine: $\frac{108}{\cos 35°}$. That works for every flat roof, however it's shaped, as long as it has the same slope everywhere.

## Two planes, and the sun

**Example 7.** The **angle between two planes** is measured at a right angle to the line where they meet. For the pyramid, that's the 67.4° of the face, and not the 59.5° of the edge. Put a set square with one edge on the fold, and you'll measure the right one.

**Example 8.** From a boat, you see the top of a lighthouse at 8°. You sail 500 m in a direction that's perpendicular to your line of sight, and now it's at 6°. How high is it? The distances on the water are $d_1 = \frac{h}{\tan 8°} = 7.115h$ and $d_2 = \frac{h}{\tan 6°} = 9.514h$. On the water, there's a right triangle: $d_1^2 + 500^2 = d_2^2$. $h^2(90.52 - 50.63) = 250000$, $h = 79.2$ m. Three triangles in two different planes, and not one of them was difficult.

**Example 9.** The sun's 35° above the horizon, and a pole of 4 m throws a shadow on flat ground: $\frac{4}{\tan 35°} = 5.71$ m. Now the shadow meets a wall that's 3 m away. The missing 2.71 m of shadow climb up the wall: $2.71 \cdot \tan 35° = 1.90$ m. You can check it in another way: after 3 m, the sunbeam has come down by $3\tan 35° = 2.10$ m, and $4 - 2.10 = 1.90$.

## Your turn

**How long's the space diagonal of a cube with side 1?** $\sqrt 3$.

**Which angle do you measure between a line and a plane?** The one between the line and its shadow on the plane.

**What's steeper on a pyramid, the face or the edge?** The face.

**What's the first step in a problem with a solid?** Find a right triangle with the unknown in it, and draw it flat.

**A roof rises at 60°. How much bigger is it than the floor under it?** Twice as big, because $\cos 60° = \frac 12$.

## What to take away

Look for right triangles inside the solid, pull them out and draw them flat. Often, one of them gives you a side that the next one needs.
