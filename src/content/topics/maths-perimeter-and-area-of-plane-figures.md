---
title: "Perimeter and Area of Plane Figures"
level: 1
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Every area formula is the area of a rectangle in disguise. See where each one comes from, then break complicated shapes into pieces you know."
---
You want to put a fence around a garden and grass inside it. For the fence you need the length around the edge, the **perimeter**, in meters. For the grass you need the surface, the **area**, in square meters. Two gardens can have the same perimeter and very different areas. A field of 9 by 1 meters and another of 5 by 5 both need 20 meters of fence, but the first holds 9 square meters of grass and the second 25.

## Where do the area formulas come from?

Start with a rectangle. If it is 6 cm long and 4 cm wide, you can fill it with 4 rows of 6 squares, each with a side of 1 cm. That makes 24 square centimeters, so the area is base times height. Everything else is built on this.

**Parallelogram.** Cut off the slanted triangle on one side and move it to the other. You get a rectangle with the same base and the same height, so $A = b \times h$. The height is measured at a right angle to the base, and it isn't the slanted side.

**Triangle.** Two equal triangles make a parallelogram. So one triangle has half its area:

$$
A = \frac{b \times h}{2}
$$

**Trapezoid.** Two equal trapezoids, one of them upside down, make a parallelogram whose base is the sum of the two parallel sides, $B + b$. One trapezoid is half of that:

$$
A = \frac{(B + b) \times h}{2}
$$

**Rhombus.** Its diagonals $D$ and $d$ cross at right angles. Draw a rectangle around it with sides $D$ and $d$, and the rhombus fills exactly half: $A = \frac{D \times d}{2}$.

## Which side of a triangle is the base?

Any of them, as long as you take the height that goes with it. In a triangle with a base of 10 cm and a height of 6 cm, the area is 30 square centimeters. If another side measures 12 cm, the height to that side must be $\frac{2 \times 30}{12} = 5$ cm, because the area doesn't change when you turn the paper.

In an obtuse triangle the height can fall outside. You extend the base with a dotted line and measure down to it. The formula still works.

## How do you find the area of a regular polygon?

Cut it into equal triangles from the center. A regular hexagon with a side of 6 cm splits into six triangles. The height of each one, from the center to the middle of a side, is called the **apothem**. Here it is 5.2 cm.

One triangle has an area of $\frac{6 \times 5.2}{2} = 15.6$ square centimeters, and the six together have 93.6. In general the area is half the perimeter times the apothem:

$$
A = \frac{P \times a}{2}
$$

## How do you deal with a shape that has no formula?

Break it into shapes that do, or complete it and subtract what you added.

### How much paint does a wall need?

The side wall of a house is a rectangle 8 m wide and 5 m high, with a triangle on top that is 3 m high. It has a door of 1 m by 2 m and two square windows with sides of 1.5 m. One liter of paint covers 10 square meters. How many liters do you need?

- Rectangle: $8 \times 5 = 40$ m²
- Triangle: $\frac{8 \times 3}{2} = 12$ m²
- Door and windows: $2 + 2 \times 2.25 = 6.5$ m²

The surface to paint is $40 + 12 - 6.5 = 45.5$ m², so you need 4.55 liters. A 5 liter can is enough.

### What if you know only the corners?

On squared paper, draw a rectangle around the shape and subtract the triangles in the corners. For the triangle with corners at (0, 0), (6, 2) and (2, 5), the rectangle measures 6 by 5, which is 30 square units. The three corner triangles have areas of $\frac{6 \times 2}{2} = 6$, $\frac{4 \times 3}{2} = 6$ and $\frac{2 \times 5}{2} = 5$. What remains is $30 - 17 = 13$ square units.

## How do the units change?

A square meter is a square with sides of 100 cm, so it holds $100 \times 100 = 10{,}000$ square centimeters. When you change a unit of length by a factor, the area changes by the square of that factor. Convert the lengths first, before you multiply, and you will avoid the problem completely.

For land, people often use the **hectare**, a square with sides of 100 m, which is 10,000 m². A large soccer field is a bit less than one hectare.

## Your turn

**Can two shapes with the same perimeter have different areas?** They can. A rectangle of 9 by 1 and a square of 5 by 5 both have a perimeter of 20, but their areas are 9 and 25. Among the rectangles with a given perimeter, the square has the largest area.

**Why is the area of a triangle half the base times the height?** Two equal triangles fit together into a parallelogram with the same base and height, and the area of that parallelogram is the base times the height. One triangle is half of it.

**A trapezoid has parallel sides of 12 cm and 8 cm and a height of 5 cm. What is its area?** Add the parallel sides to get 20 cm, multiply by the height to get 100, and take half. The area is 50 square centimeters.

**How many square centimeters are there in 0.3 square meters?** One square meter has 10,000 square centimeters, so there are $0.3 \times 10{,}000 = 3{,}000$ of them.

**Why isn't the slanted side of a parallelogram used in its area?** When you move the triangle from one end to the other, the rectangle you get has the vertical height as its side. The slanted side affects only the perimeter.

## What to take away

The perimeter is the length around a shape and the area is the surface inside it. The area formulas all come from the rectangle: a parallelogram can be rearranged into one, and triangles, trapezoids and rhombuses are half of a simpler shape. Split a complicated figure into known pieces, always use the height at a right angle to the base, and convert the lengths before you multiply.
