---
title: "Where Things Are: Coordinates and Maps"
level: 1
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A pair of numbers can name an exact spot on a flat surface, and a grid on a map turns that spot into something you can find. This lesson is about locating things precisely."
---

How do you describe where something is? Describing where something is takes two pieces of information, not one: you need to say how far along and how far up, and the numbers that do that are called **coordinates**. A road map is nothing more than a coordinate system laid over the world, and once you know how to read one, you can describe any place on Earth with two numbers.

This lesson introduces the **Cartesian coordinate system**, named for the French philosopher and mathematician Rene Descartes, who published the idea in 1637 and who thereby turned geometry, which had been a picture-based subject, into something you could do arithmetic on.

## What are the axes of a coordinate system?

A Cartesian coordinate system is built from two **axes**, which are straight lines that cross at a right angle. The point where they cross is the **origin**, and it has the coordinates $(0, 0)$. The horizontal axis is usually called the $x$-axis and the vertical one the $y$-axis.

Every point has two coordinates, and they are always written as an **ordered pair**, with the $x$ value first and the $y$ value second, so the order matters. The point $(3, 5)$ is three along and five up, while $(5, 3)$ is five along and three up, and those are different points.

The axes divide the plane into four regions called **quadrants**, and the one where both coordinates are positive is the first quadrant, which is where nearly all of the interesting geometry happens. The other three hold the cases with one or both coordinates negative.

A single line across the grid, described by one equation, is the other great thing coordinates give you. The $x$-axis itself is the set of points whose $y$ coordinate is zero, and the $y$-axis is the set of points whose $x$ coordinate is zero, and every point that is not on one of those lines has both coordinates nonzero.

### How do you read coordinates from a grid?

You are given a point on a grid and you want its coordinates. You count from the origin along the $x$-axis first, and you count the horizontal distance, then from the origin along the $y$-axis, and you count the vertical distance. If the point is to the left of the $y$-axis then the $x$ coordinate is negative, and if it is below the $x$-axis then the $y$ coordinate is negative.

A point 4 units to the left and 2 units down has coordinates $(-4, -2)$, and it lies in the third quadrant.

## How do you find distance using the Pythagorean theorem?

The payoff of putting geometry on a grid is that you can measure with arithmetic. To find the distance between two points, you form a right triangle with the two points and a corner of the grid, and then the Pythagorean theorem gives you the length.

### How do you calculate the distance between two points?

The two points are $A = (2, 1)$ and $B = (6, 5)$. The horizontal difference is 6 minus 2, which is 4, and the vertical difference is 5 minus 1, which is 4. The distance is the square root of 4 squared plus 4 squared, which is the square root of 32, which is about 5.66.

$$
d = \sqrt{(6-2)^2 + (5-1)^2} = \sqrt{16 + 16} = \sqrt{32} \approx 5.66
$$

That formula, the **distance formula**, is the Pythagorean theorem with the grid coordinates substituted in, and it is the same formula used for the distance between any two points in space.

## How do you find a segment's midpoint?

The same grid arithmetic gives you the **midpoint** of a segment, which is the point exactly halfway between two points. You find it by averaging each coordinate separately, and you never have to draw anything.

### How do you calculate a midpoint?

The endpoints of a segment are $A = (1, 2)$ and $B = (7, 6)$. The midpoint has $x$ coordinate of 1 plus 7 divided by 2, which is 4, and $y$ coordinate of 2 plus 6 divided by 2, which is 4. The midpoint is $(4, 4)$.

$$
M = \left(\frac{1+7}{2}, \frac{2+6}{2}\right) = (4, 4)
$$

## How do maps work at a different scale?

A map is a drawing of part of the world at a reduced size, and the **scale** tells you how much smaller. A map with a scale of 1 to 25,000 means that one centimeter on the map is 25,000 centimeters on the ground, which is 250 meters.

The reason maps work is that they are coordinate systems. On a road map you can use the grid reference system, where letters run east to west and numbers run north to south, and a place is named by a letter and a number. "B4" means the fourth square along the B row.

### How do you calculate real distance from a map?

On a map with a scale of 1 to 50,000, two towns are 7.2 centimeters apart. 1 centimeter represents 50,000 centimeters, which is 500 meters. The real distance is 7.2 times 500 meters, which is 3,600 meters, or 3.6 kilometers.

$$
7.2 \text{ cm} \times \frac{500 \text{ m}}{1 \text{ cm}} = 3{,}600 \text{ m} = 3.6 \text{ km}
$$

One thing a map can never tell you is the shape of the land, because everything is flattened. That is not a flaw of the map but a property of the flat surface it is drawn on, and it is why a globe and a map are different objects with different distortions.

## How do machines talk about places with coordinates?

There is a practical reason this matters beyond finding your way home. Every machine that has to know where something is uses coordinates, because coordinates are the one description of position that a computer can do arithmetic on. A satellite needs three numbers instead of two, because it also needs to know how high it is, and the third number is the $z$-coordinate, with $z$ standing for height.

A phone can tell you where you are to within a few meters by comparing the signal strength from several satellites, and it does it entirely by converting those signals into coordinates and then into a map. The navigation on a road, the position of a player in a sports game, and the location of a planet in an orbit are all the same idea at different scales.

There is one more piece of the map that is worth knowing, because it is where the coordinates meet the real world. On a map the north direction is usually at the top, and the grid lines are often labeled with numbers along the edges, and one of those numbers is called the **easting** and the other the **northing**. The six-figure grid reference you see on British Ordnance Survey maps is exactly this, with the first three digits giving the easting and the last three the northing.

## Your turn

**What are the coordinates of a point 3 units right and 7 units up?** $(3, 7)$, with the horizontal distance written first.

**How far apart are the points $(0, 0)$ and $(5, 12)$?** The distance is the square root of $5^2 + 12^2 = 169$, which is 13 units.

**A map has a scale of 1 to 100,000. What real distance does 4 centimeters represent?** 400,000 centimeters, which is 4 kilometers.

**Which quadrant holds the point $(-2, 5)$?** The second, because the $x$ coordinate is negative and the $y$ coordinate is positive.

**What is the midpoint of $(2, 2)$ and $(8, 6)$?** The $x$ coordinate is 5 and the $y$ coordinate is 4, so the midpoint is $(5, 4)$.

## What to take away

A coordinate pair names an exact point, with the $x$ value always written first. Descartes' system made geometry computable, and it gives you the distance formula directly from the Pythagorean theorem. A map is nothing but a coordinate system with a scale attached, so the same arithmetic that measures a distance on a grid measures a distance across a country.
