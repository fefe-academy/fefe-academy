---
title: "Heights, Medians and the Special Points of a Triangle"
level: 1
subject: maths
unit: "N"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Balance a cardboard triangle on a pencil, or find the spot that's fair for all its corners. Every triangle has four special points, and each of them is good for something."
---
Cut a triangle out of cardboard, any shape you like, and try to balance it on the tip of a pencil. After a while you'll find the spot. It exists, and there's only one. Could you have found it without trying, with just a ruler? Yes, in about half a minute. And that isn't the only special spot that a triangle has. There are four famous ones, and each of them solves a different problem.

## What is a height?

A **height** (or altitude) goes from a corner **perpendicular** to the opposite side. Every triangle has three of them, one for each side. You need them for the area.

In an obtuse triangle, something odd happens: two of the heights land **outside**, on the side made longer. That's fine. If you want to know how high a slanted tower is, you don't measure along the tower either. You drop a string from the top, and it hits the ground next to it.

**Example 1.** In a right triangle with legs of 6 cm and 8 cm, one leg is perpendicular to the other. So the legs *are* two of the heights. With the area you can find the third one, the height on the hypotenuse of 10 cm. The area is $6 \times 8 \div 2 = 24$ cm². It's also $10 \times h \div 2$, so $h = 4.8$ cm.

The three heights always meet in one point, the **orthocenter**. In a right triangle, it's the corner with the right angle.

## What is a median?

A **median** goes from a corner to the **middle** of the opposite side.

Each median cuts the triangle into two parts with the **same area**. Why? Both parts have the same base, half a side, and they have the same height. So you can cut a triangular piece of cake fairly for two people with one cut, from any corner.

**Example 2.** A triangle has an area of 30 cm². A median cuts it into two parts of 15 cm² each. Draw all three medians, and you get six little triangles of 5 cm² each. They look different, but all of them have the same area.

The three medians meet in the **centroid**. That's the balance point, the spot for your pencil. It divides each median in the ratio $2 : 1$. The longer part is on the side of the corner.

**Example 3.** A median is 12 cm long. The centroid is $\frac{2}{3}$ of the way from the corner, at 8 cm. So 4 cm are left to the middle of the side.

If you know the coordinates of the corners, it's even easier. Take the average.

**Example 4.** Corners $(0, 0)$, $(9, 0)$, $(3, 6)$. The centroid is $\left(\frac{0 + 9 + 3}{3}, \frac{0 + 0 + 6}{3}\right) = (4, 2)$.

## Which are the other two?

You know both of their lines already.

The three **perpendicular bisectors** of the sides meet in the **circumcenter**. It's equally far from all three **corners**, so you can put a compass there and draw a circle through all of them. That's the fair place for three villages.

The three **angle bisectors** meet in the **incenter**. It's equally far from all three **sides**. Around it you can draw the largest circle that fits inside the triangle.

![Four copies of the same triangle. The first shows the medians meeting at the centroid, the second the heights meeting at the orthocenter, the third the perpendicular bisectors with a circle through the corners, the fourth the angle bisectors with a circle that touches the sides.](/figures/specialpoints.svg)

| Lines | Meet in | Good for |
| --- | --- | --- |
| medians | centroid | balancing |
| heights | orthocenter | area |
| perpendicular bisectors | circumcenter | same distance to the corners |
| angle bisectors | incenter | same distance to the sides |

**Example 5.** Three villages lie at the corners of a triangle, and they want a fire station. Everybody should be reached equally fast, so you need the **circumcenter**. Three roads form a triangle, and somebody wants to camp as far from the noise of all three as possible. That's the **incenter**.

**Example 6.** The circumcenter can lie outside. In an obtuse triangle, it's on the other side of the longest side. In a right triangle, it's exactly in the middle of the hypotenuse. So with a hypotenuse of 10 cm, the circle has a radius of 5 cm. The centroid and the incenter, on the other hand, are always inside.

**Example 7.** How large is the circle inside the triangle with sides of 6, 8 and 10 cm? Connect the incenter with the corners. You get three flat triangles, with the sides as bases, and they all have the same height, $r$. Together: $\frac{6r}{2} + \frac{8r}{2} + \frac{10r}{2} = 12r$. That's the area, 24 cm², so $r = 2$ cm.

## Why do three lines meet in one point?

Two lines meet somewhere, that's nothing special. But three? Usually, a third line misses the point, and you get a small triangle in the middle. Let's see why this one can't miss.

Take the perpendicular bisectors. Where the one of $\overline{AB}$ meets the one of $\overline{BC}$, the distance to $A$ equals the distance to $B$, and the distance to $B$ equals the one to $C$. But then the distance to $A$ equals the one to $C$. So that point is also on the perpendicular bisector of $\overline{AC}$. The third line has no choice. It has to go through.

**Example 8.** In an **equilateral** triangle, all four points are the same one. In an isosceles triangle, they all lie on the line in the middle. And in 1765 Leonhard Euler discovered that in *every* triangle three of them, the centroid, the orthocenter and the circumcenter, lie on one straight line. People had been studying triangles for more than 2,000 years, and nobody had noticed.

## Your turn

**What's the difference between a height and a median?** A height is perpendicular to the opposite side, and a median goes to the middle of it.

**At which point does a cardboard triangle balance?** At the centroid, where the three medians meet.

**A median is 15 cm long. How far is the centroid from the corner?** It's 10 cm, two thirds of the median.

**Which point is equally far from all three sides?** The incenter, where the angle bisectors meet. It's the center of the circle inside.

**Where's the circumcenter of a right triangle?** Exactly in the middle of the hypotenuse.

## What to take away

Medians meet in the centroid, where the triangle balances, two thirds of the way from each corner. Heights meet in the orthocenter. Perpendicular bisectors meet where all corners are equally far, and angle bisectors where all sides are equally far.
