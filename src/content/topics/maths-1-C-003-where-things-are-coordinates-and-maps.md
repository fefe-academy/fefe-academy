---
title: "Where Things Are: Coordinates and Maps"
level: 1
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A pair of numbers can name an exact spot on a flat surface, and a grid on a map turns that spot into something you can find. This lesson is about locating things precisely."
---

How do you describe where something is? On a flat surface you need two
numbers, one for how far along and one for how far up. Those numbers are
called **coordinates**. A road map is a coordinate system laid over the
land, and once you know how to read one, you can describe any place on
it with two numbers.

This lesson introduces the **Cartesian coordinate system**. It is named
after the French philosopher and mathematician René Descartes, who
showed in 1637 how to handle geometry with algebra, so that problems
about figures could be solved by calculation.

## What are the axes of a coordinate system?

A Cartesian coordinate system is built from two **axes**, which are straight lines that cross at a right angle. The point where they cross is the **origin**, and it has the coordinates $(0, 0)$. The horizontal axis is usually called the $x$-axis and the vertical one the $y$-axis.

Every point has two coordinates, and they are always written as an **ordered pair**, with the $x$ value first and the $y$ value second, so the order matters. The point $(3, 5)$ is three along and five up, while $(5, 3)$ is five along and three up, and those are different points.

The axes divide the plane into four regions called **quadrants**,
numbered counterclockwise from the upper right. In the first quadrant
both coordinates are positive. In the second $x$ is negative and $y$ is
positive, in the third both are negative, and in the fourth $x$ is
positive and $y$ is negative. A point on an axis belongs to no quadrant.

Coordinates also let you describe a whole line with one equation. The
$x$-axis is the set of all points with $y = 0$, and the $y$-axis is the
set of all points with $x = 0$. The equation $x = 3$ describes the
vertical line made of every point that is 3 units to the right of the
$y$-axis.

### How do you read coordinates from a grid?

To read the coordinates of a point, count from the origin along the
$x$-axis until you are directly above or below the point, and then count
up or down to reach it. If the point is to the left of the $y$-axis, the
$x$ coordinate is negative, and if it is below the $x$-axis, the $y$
coordinate is negative.

A point 4 units to the left and 2 units down has coordinates $(-4, -2)$, and it lies in the third quadrant.

## How do you find distance using the Pythagorean theorem?

The payoff of putting geometry on a grid is that you can measure with
arithmetic. To find the distance between two points, draw a horizontal
line through one and a vertical line through the other. They meet at the
corner of a right triangle, and the distance you want is its hypotenuse,
so the Pythagorean theorem gives it to you.

### How do you calculate the distance between two points?

The two points are $A = (2, 1)$ and $B = (6, 5)$. The horizontal difference is 6 minus 2, which is 4, and the vertical difference is 5 minus 1, which is 4. The distance is the square root of 4 squared plus 4 squared, which is the square root of 32, which is about 5.66.

$$
d = \sqrt{(6-2)^2 + (5-1)^2} = \sqrt{16 + 16} = \sqrt{32} \approx 5.66
$$

That formula, the **distance formula**, is the Pythagorean theorem with
the coordinates put in. In three dimensions it works in the same way,
with a third difference under the square root.

## How do you find a segment's midpoint?

The same arithmetic gives you the **midpoint** of a segment, which is
the point exactly halfway between its two ends. You find it by averaging
each coordinate separately, and you never have to draw anything.

### How do you calculate a midpoint?

The endpoints of a segment are $A = (1, 2)$ and $B = (7, 6)$. The $x$
coordinate of the midpoint is the average of 1 and 7, which is 4. The
$y$ coordinate is the average of 2 and 6, which is also 4.

$$
M = \left(\frac{1+7}{2}, \frac{2+6}{2}\right) = (4, 4)
$$

## How do maps work at a different scale?

A map is a drawing of part of the world at a reduced size, and the **scale** tells you how much smaller. A map with a scale of 1 to 25,000 means that one centimeter on the map is 25,000 centimeters on the ground, which is 250 meters.

Maps work because they are coordinate systems. On many road maps the
columns have letters and the rows have numbers, so B4 is the square
where column B crosses row 4. Some atlases do it the other way around,
so check the edges of the page first.

### How do you calculate real distance from a map?

On a map with a scale of 1 to 50,000, two towns are 7.2 centimeters apart. 1 centimeter represents 50,000 centimeters, which is 500 meters. The real distance is 7.2 times 500 meters, which is 3,600 meters, or 3.6 kilometers.

$$
7.2 \text{ cm} \times \frac{500 \text{ m}}{1 \text{ cm}} = 3{,}600 \text{ m} = 3.6 \text{ km}
$$

A flat map can show hills and valleys, with contour lines that join
points of the same height. It has more trouble with the curve of the
Earth. You cannot flatten a round surface without stretching some of it,
so every flat map of a large area gets some of its distances, areas or
shapes wrong. Only a globe keeps all of them right.

## How do machines talk about places with coordinates?

Every machine that has to know where something is uses coordinates,
because a computer can do arithmetic on them. An aircraft or a satellite
needs three numbers instead of two, because its height matters as well.
The third number is the $z$ coordinate.

A phone finds its position by listening to satellites that broadcast the
exact time. The farther away a satellite is, the later its signal
arrives, so the delays tell the phone how far it is from each one. With
four or more satellites it can work out its own coordinates, usually to
within a few meters, and show them on a map. A player in a video game
and a planet in its orbit are tracked with the same kind of numbers.

On most maps north is at the top, and detailed maps print numbers along
the edges of their grid. The distance to the east is called the
**easting** and the distance to the north is called the **northing**.
The six-figure grid references on British Ordnance Survey maps are made
of these two numbers. The first three digits give the easting and the
last three give the northing, so the reference is an ordered pair, just
like $(x, y)$.

## Your turn

**What are the coordinates of a point 3 units to the right of the origin
and 7 units above it?** They are $(3, 7)$, with the horizontal distance
written first.

**How far apart are the points $(0, 0)$ and $(5, 12)$?** They are 13
units apart, because $5^2 + 12^2 = 169$ and the square root of 169 is 13.

**A map has a scale of 1 to 100,000. What real distance does 4
centimeters represent?** It represents $4 \times 100{,}000 = 400{,}000$
centimeters, which is 4 kilometers.

**Which quadrant holds the point $(-2, 5)$?** The second, because the $x$ coordinate is negative and the $y$ coordinate is positive.

**What is the midpoint of the segment from $(2, 2)$ to $(8, 6)$?** The
average of 2 and 8 is 5, and the average of 2 and 6 is 4, so the
midpoint is $(5, 4)$.

## What to take away

A coordinate pair names an exact point, with the $x$ value always
written first. The distance between two points comes from the
Pythagorean theorem, and the midpoint comes from averaging the
coordinates. A map is a coordinate system with a scale attached, so the
arithmetic that measures a distance on a grid also measures a distance
across a city.
