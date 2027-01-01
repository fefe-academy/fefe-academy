---
title: "Outcrop Patterns and the Three-Point Problem"
level: 5
subject: geology
unit: "K"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In 1843, villagers in Canada thought William Logan was mad: he walked along the shore counting aloud. He was measuring the country. Three points on a map are enough to know where a layer goes."
---
In 1843, William Logan began the geological survey of Canada, practically alone. There weren't any maps. So he walked along the coast of the Gulf of St. Lawrence and counted his steps, out loud, looked at his compass, tapped the rocks, wrote something down and counted again. The people who lived there are said to have taken him for a madman and kept their distance. By the end, he'd described layer by layer how more than 4 km of rock lay there, one on top of the other. And he could predict where a coal seam would come to the surface, and where looking for it would be a waste of money. You can do that as well, with a map, a pencil and some trigonometry.

## A plane meets a landscape

A layer is a plane in space. The ground is hilly. The line where both meet is the **outcrop**, and its shape on the map depends on how steep the layer is.

![Three block diagrams of a valley: a horizontal layer follows the contour lines, one that dips upstream makes a V pointing upstream, and a vertical one runs straight across.](/figures/outcrop-v.svg)

| Layer | On the map |
| --- | --- |
| horizontal | follows the contour lines exactly |
| vertical | straight line, hills don't matter |
| dips upstream | V points upstream |
| dips downstream, steeper than the river | V points downstream |
| dips downstream, gentler than the river | V points upstream, long and sharp |

That's the **rule of V's**. So you can see from a map which way a layer dips without ever having been there.

**How wide is it?**

**Example 1.** A 20 m thick layer dips at 30°. On flat ground: $w = 40$ m. On a slope of 15° against the dip: $\frac{20}{\sin 45°} = 28$ m. On a slope of 15° along with the dip: 77 m. The same layer, and on the map it looks three times as thick.

## Structure contours

Draw lines on the layer that connect points of **equal height**. For a plane, they're parallel and equally spaced. They point along the **strike**. The direction straight down, at right angles to them, is the dip.

**Example 2.** The 400 m and the 300 m contours are 250 m apart: $\tan\delta = 0.4$, so δ = 21.8°.

Where a structure contour crosses a contour of the ground with the same number, the layer comes to the surface. So you can draw its whole outcrop.

![A map with winding contour lines of the ground and straight structure contours of a layer. Where equal numbers cross, there are dots, and the outcrop runs through them.](/figures/structure-contours.svg)

## The three-point problem

Three boreholes hit the same coal seam. Each gives a height. Three points define a plane. What are the strike and dip?

**With a drawing:**
1. Find the highest (A), middle (B) and lowest point (C).
2. Divide AC until you find the point D with the height of B.
3. BD is the strike.
4. Draw a perpendicular from C to BD. Its length is $s$. Then $\tan\delta = \frac{h_B-h_C}{s}$.

![Three boreholes A, B and C on a map. On the line from A to C, D has the same height as B; BD is the strike, and a right angle to it gives the dip.](/figures/three-point.svg)

**By calculating:** with $x$ to the east and $y$ to the north, the plane is

**Example 3.** A (0; 0; 420), B (600; 0; 300), C (0; 800; 260), all in meters. $a = \frac{-120}{600} = -0.2$ and $b = \frac{-160}{800} = -0.2$. $\tan\delta = 0.283$, so δ = 15.8°. Dip direction: $(0.2;\,0.2)$: northeast, 045°. Strike: 135° (northwest–southeast).

**How deep do you have to drill at P** (500; 500), where the ground is at 480 m? $z = 420-100-100 = 220$ m. So 260 m deep.

**With a cross product** you get the same: $\overrightarrow{AB} = (600;\,0;\,-120)$ and $\overrightarrow{AC} = (0;\,800;\,-160)$. $\vec n = (96{,}000;\,96{,}000;\,480{,}000)$. The angle between $\vec n$ and the vertical is the dip: $\cos\delta = \frac{480{,}000}{498{,}800} = 0.962$: 15.8°.

## When does it come out?

**Example 4.** Ground at a height of 450 m, flat. Where does the seam crop out? $420-0.2x-0.2y = 450$, so $x+y = -150$. That's a line from northwest to southeast, 106 m southwest of A. That's where you could dig with a shovel.

## Folds and faults on a map

- **Parallel bands** that repeat in mirror image: a fold. The **oldest in the middle**: anticline (arch). The **youngest in the middle**: syncline (trough).
- **U or V shapes**: the fold plunges.
- **Bands that break off** and go on somewhere else: a fault.

![Three map patterns: mirrored bands of an arch, zigzag bands of plunging folds, and bands shifted sideways along a fault.](/figures/map-patterns.svg)

**Example 5. Shifted by a fault.** A layer dips 25° to the east. Along an east–west fault, the south side went down by 60 m. On a flat surface, its outcrop then jumps by $\frac{60}{\tan 25°} = 129$ m. To the west, where the layer used to be higher up in the air. It looks as if it had moved sideways, and yet it only went down. **A map shows where, but not how.**

## Your turn

**What does the outcrop of a horizontal layer look like?** It follows the contour lines.

**And that of a vertical one?** It's a straight line.

**What do the V's in valleys show?** Which way a layer dips.

**How many boreholes do you need to know a plane?** Three that aren't in a line.

**Which layers are in the middle of an eroded arch?** The oldest ones.

## What to take away

Where a layer meets the ground, you get its outcrop: along the contour lines if it's horizontal, straight if it's vertical, and with a V in valleys otherwise. Structure contours are parallel, and their distance gives the dip. Three points define a layer: z = ax + by + c, and tan δ = √(a² + b²). With that, you know how deep to drill and where it reaches the surface.
