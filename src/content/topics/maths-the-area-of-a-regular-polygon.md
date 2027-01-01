---
title: "The Area of a Regular Polygon"
level: 1
subject: maths
unit: "O"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A stop sign, a honeycomb cell, a pentagonal tower. Cut a regular polygon like a pizza, and its area comes down to one small triangle. With many sides, it turns into a circle."
---
How much paint do you need for a stop sign? It has eight sides, and there's no formula for it in your head. But you know how to cut a pizza. Cut the sign from the center to every corner, and you've got eight equal triangles. If you know the area of one of them, you know them all. This trick works for every regular polygon, and if you take it far enough, it'll even tell you something about circles.

## What do you need for it?

The triangle has a side of the polygon as its base. Its height goes from the center to the **middle of a side**. It has a name: **apothem**, $a$.

![A regular hexagon cut into six equal triangles from the center. One triangle is colored, with the side s as its base and the apothem a as its height.](/figures/apothem.svg)

One triangle has the area $\frac{s \cdot a}{2}$. With $n$ of them, it's $n \cdot \frac{s \cdot a}{2}$. But $n \cdot s$ is the whole perimeter, $P$. So:

$$
 A = \frac{P \cdot a}{2} 
$$

Half of the perimeter times the apothem. Imagine unrolling the pizza and standing the slices next to each other, like the teeth of a saw. The teeth together have the perimeter as their base.

**Example 1.** A regular hexagon has a side of 10 cm and an apothem of 8.66 cm. $P = 60$ cm, so $A = \frac{60 \times 8.66}{2} \approx 259.8$ cm².

**Example 2.** A regular pentagon has a side of 6 cm and an apothem of 4.13 cm. $P = 30$ cm, $A = \frac{30 \times 4.13}{2} \approx 61.9$ cm².

## How do you find the apothem?

With the Pythagorean theorem. The line from the center to a corner is the **radius** $r$. Half a side, the apothem and the radius make a right triangle.

$$
 a^2 + \left(\frac{s}{2}\right)^2 = r^2 
$$

**Example 3.** In a hexagon, the radius is as long as the side. With $s = 10$ cm: $a = \sqrt{10^2 - 5^2} = \sqrt{75} \approx 8.66$ cm. That's where the number in Example 1 came from.

**Example 4.** A regular octagon has a side of 30.6 cm and a radius of 40 cm. Half a side is 15.3 cm. $a = \sqrt{1{,}600 - 234.09} \approx 36.96$ cm. The perimeter is 244.8 cm, so the area is about 4,524 cm², nearly half a square meter. So that's how much paint you need for the sign.

**Example 5.** For an equilateral triangle with a side of 6 cm, you can do it in two ways. The height is $\sqrt{36 - 9} \approx 5.196$ cm, so $A = \frac{6 \times 5.196}{2} \approx 15.6$ cm². The apothem is a third of the height, 1.732 cm, because the center is also the centroid. And $\frac{18 \times 1.732}{2} \approx 15.6$. Both agree.

## Is there a way without the radius?

If you only know the side, then you need the angle, and a bit of trigonometry, which comes later. Until then, a small table helps. Multiply the side by this number, and you have the apothem.

| Sides | Apothem for a side of 1 |
| --- | --- |
| 3 | 0.289 |
| 4 | 0.5 |
| 5 | 0.688 |
| 6 | 0.866 |
| 8 | 1.207 |
| 10 | 1.539 |
| 12 | 1.866 |

**Example 6.** A tower has the floor plan of a regular dodecagon, with sides of 4 m. Apothem: $1.866 \times 4 \approx 7.46$ m. Perimeter: 48 m. Floor area: $\frac{48 \times 7.464}{2} \approx 179.1$ m².

**Example 7.** Check the table with a square: $a = 0.5 \times s$. With $s = 6$: $\frac{24 \times 3}{2} = 36$, and that's $6^2$. A formula that's new should always be tested on something that you already know.

## What happens if it has very many sides?

Take a circle with a radius of 1 m, and put polygons into it with more and more sides. Each one fills the circle a bit better.

| Sides | Area in m² |
| --- | --- |
| 4 | 2.000 |
| 6 | 2.598 |
| 12 | 3.000 |
| 24 | 3.106 |
| 96 | 3.139 |
| 1,000 | 3.1416 |

The apothem comes closer and closer to the radius, and the perimeter comes closer and closer to the length around the circle. The numbers run toward something that you may have seen before. More than 2,200 years ago, Archimedes used polygons with 96 sides to catch the number π, and he did it without a calculator, without decimals, and without even a sign for zero.

**Example 8.** A garden has the shape of a regular hexagon with a side of 5 m. In the middle there's a round pond, and the pond touches the middle of each side. What's its radius? It's the apothem, $0.866 \times 5 = 4.33$ m. So the apothem is the radius of the largest circle **inside** the polygon, while the radius of the polygon belongs to the circle **around** it.

**Example 9.** A hexagonal nut fits a wrench of 17 mm. That's the distance between two opposite sides, so the apothem is 8.5 mm. The side is $8.5 \div 0.866 \approx 9.8$ mm, and from corner to corner it's about 19.6 mm. So a hole of 18 mm isn't wide enough for the nut, although the wrench says 17.

## Your turn

**What's the apothem of a regular polygon?** The distance from the center to the middle of a side, perpendicular to that side.

**What's the area of a regular polygon?** Half of the perimeter times the apothem, because it's made of equal triangles around the center.

**A regular octagon has a side of 5 cm and an apothem of 6.04 cm. What's its area?** The perimeter is 40 cm, so it's 40 times 6.04 divided by 2, about 120.8 cm².

**How do you find the apothem if you know the side and the radius?** With the Pythagorean theorem: the radius is the hypotenuse, and half a side is one of the legs.

**What happens if the polygon gets more and more sides?** It gets closer and closer to a circle. The apothem turns into the radius and the perimeter into the length of the circle.

## What to take away

Cut a regular polygon into equal triangles from its center. The area is half of the perimeter times the apothem. The apothem, half a side and the radius form a right triangle. With more and more sides, the polygon becomes a circle.
