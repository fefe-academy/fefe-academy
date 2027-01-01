---
title: "Regular Polygons and Tilings"
level: 1
subject: maths
unit: "N"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Why do bees build hexagons, and why have you never seen a bathroom with pentagons on the floor? The answer is in the angles around a single point."
---
Look at a bathroom floor. The tiles are squares, or rectangles, sometimes hexagons. You've probably never seen one with regular pentagons. Is it a matter of taste? No. It's impossible. You can prove it with one short calculation, and the same calculation tells you why bees can choose between only three shapes.

## What is a regular polygon?

A **polygon** is a closed shape with straight sides. It's **regular** if all its sides are equal **and** all its angles are equal. You need both. A rhombus has equal sides, but not equal angles. A rectangle has equal angles, but not equal sides. The square has both.

| Sides | Name | One angle |
| --- | --- | --- |
| 3 | equilateral triangle | 60° |
| 4 | square | 90° |
| 5 | regular pentagon | 108° |
| 6 | regular hexagon | 120° |
| 8 | regular octagon | 135° |
| 10 | regular decagon | 144° |
| 12 | regular dodecagon | 150° |

The angles of a shape with $n$ sides add up to $(n - 2) \times 180°$, since you can cut it into $n - 2$ triangles. Divide that by $n$.

**Example 1.** For a hexagon: $(6 - 2) \times 180 = 720$, and $720 \div 6 = 120$ degrees.

There's a second way, which is often faster. Walk around the shape. At each corner you turn a little, and when you're back, you've turned a full 360°. So at each corner you turn $360 \div n$. That's the **exterior angle**, and the inner one is $180°$ minus that.

**Example 2.** For a polygon with 20 sides: $360 \div 20 = 18$, so each angle is $180 - 18 = 162$ degrees.

**Example 3.** A regular polygon has angles of 156°. How many sides has it? The exterior angle is 24°, and $360 \div 24 = 15$ sides.

## How do you draw one?

Use a circle. Every regular polygon fits into one, with all the corners on the rim. The angle at the center between two neighboring corners is the **central angle**, $360° \div n$.

**Example 4.** For a pentagon: $360 \div 5 = 72$ degrees. Draw a circle, mark off 72° five times around the center, and connect the points.

For a hexagon, you don't even need a protractor. Draw a circle and **leave the compass as it is**. Put the point on the rim, and mark off the radius, again and again, six times around. It fits exactly. Why? The central angle is 60°, so each of the six triangles in it is equilateral. Therefore the side is as long as the radius.

**Example 5.** A hexagon with a side of 4 cm measures 8 cm from corner to opposite corner.

## Which shapes fill a floor?

A tiling covers the floor without gaps and without overlaps. Look at a spot where the corners of several tiles meet. All the angles around that point have to add up to exactly **360°**.

![Three patterns that cover the plane: triangles with six around a point, squares with four around a point, and hexagons with three around a point. Next to them three pentagons around a point leave a gap of 36 degrees.](/figures/tilings.svg)

**Example 6.** Triangles: $360 \div 60 = 6$. Six around a point. It works. Squares: $360 \div 90 = 4$. It works. Hexagons: $360 \div 120 = 3$. It works.

**Example 7.** Pentagons: $360 \div 108 = 3.33$. With three of them, a gap of $360 - 324 = 36$ degrees is left. A fourth one doesn't fit in. So there's your bathroom answer.

And polygons with more than six sides? Their angles are bigger than 120°, so three of them don't fit, and two alone can't fill a turn. That's why there are only **three** regular tilings. It's proved, and nobody will ever find a fourth one.

## Why do bees choose hexagons?

Bees need wax for their walls, and wax is expensive. To make one kilogram, they have to eat several kilograms of honey. So they're looking for the shape with the most space for the least wall. Among the three that fill the plane, the hexagon wins.

**Example 8.** Compare three shapes with a perimeter of 12 cm. The triangle (side 4 cm) has an area of about 6.9 cm², the square (side 3 cm) has 9 cm², and the hexagon (side 2 cm) has about 10.4 cm². A circle would be even better, with about 11.5 cm², but circles leave gaps.

## Can you mix shapes?

Yes, as long as it makes 360° around every point.

**Example 9.** Two octagons and a square: $135 + 135 + 90 = 360$. You've seen that on many kitchen floors. A hexagon, two squares and a triangle: $120 + 90 + 90 + 60 = 360$. That works as well. With such mixtures, if every point has to look the same, there are exactly eight more tilings.

**Example 10.** And shapes that aren't regular? *Every* triangle fills the plane. Two of them make a parallelogram, and parallelograms can be stacked in strips. Even every quadrilateral does it, no matter how crooked it is, because its four angles add up to exactly 360°, so you let one of each meet at every point.

## Your turn

**What does a polygon need to be regular?** Equal sides and equal angles, both at the same time.

**What's the exterior angle of a regular polygon with 12 sides?** It's 30°, because 360° divided by 12 is 30°. The inner angle is 150°.

**Why can't regular pentagons cover a floor?** Three angles of 108° make 324°, which leaves a gap of 36°, and no fourth one fits in.

**How do you draw a regular hexagon with only a compass and a ruler?** Draw a circle and mark off its radius six times around the rim. Then connect the marks.

**Which three regular polygons can fill a plane by themselves?** The equilateral triangle, the square and the hexagon.

## What to take away

A regular polygon has equal sides and equal angles. Its exterior angle is 360° divided by the number of sides, and the inner angle is 180° minus that. Tiles fill a floor only if the angles around each point make 360°, which leaves just triangles, squares and hexagons.
