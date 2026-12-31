---
title: "Loci: The Points That Obey a Rule"
level: 2
subject: maths
unit: "F"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Give a rule and collect every point that obeys it, and a shape appears: a circle, a straight line, or curves that guide planets and satellite dishes."
---
A dog is tied to a post with a rope of 4 meters. Where can it be when the rope is tight? At any point that is exactly 4 meters from the post. Mark all of them and you have drawn a circle. A set of points that obey a rule, with every point included and no intruders, is called a **locus**, and its plural is **loci**.

Thinking of shapes in this way is useful, because a condition in words becomes something you can draw.

## Which loci do you need to know?

**The circle.** All the points at a fixed distance from one point, the center.

**The perpendicular bisector.** All the points at the same distance from two points $A$ and $B$. It is the straight line that crosses the segment $AB$ at its midpoint and at a right angle.

**The angle bisector.** All the points at the same distance from two lines that cross. It is the line that cuts the angle in half.

**Two parallel lines.** All the points at a fixed distance from one line, one on each side of it.

![Four small drawings: a circle around a point, the perpendicular bisector of a segment, the bisector of an angle, and two lines parallel to a given line.](/figures/loci.svg)

### Why is the perpendicular bisector the right line?

Take any point $P$ on it, and let $M$ be the midpoint of $AB$. The triangles $PMA$ and $PMB$ both have a right angle at $M$, they share the side $PM$, and $MA = MB$. They are equal, so $PA = PB$. A point off the line is closer to one of the two ends, the one on its own side.

## How do you draw them with a compass?

For the perpendicular bisector of $AB$, open the compass to more than half of the segment. Draw an arc from $A$ and another from $B$ without changing the opening. The arcs cross at two points, and the line through them is the one you want. Both points are at the same distance from $A$ and $B$ by construction.

For the bisector of an angle, draw an arc from its corner that cuts both sides. From those two points draw equal arcs that cross each other, and join the crossing to the corner.

No measuring is needed, and the result is more exact than with a ruler.

## How do two conditions fix a point?

When a point has to obey two rules, it must lie on both loci. You draw each one and look for the crossings.

### Where should the well be?

Three farms want to dig a well at the same distance from all three. The points at the same distance from the first two lie on one perpendicular bisector. The points at the same distance from the second and the third lie on another. The two lines cross at a single point, and that point works for all three.

This point is the **circumcenter** of the triangle, the center of the circle that passes through its three corners. It exists for any three points that aren't in a line. In a similar way, the three angle bisectors of a triangle meet at the **incenter**, which is at the same distance from the three sides. It is the center of the largest circle that fits inside.

### Where is the treasure?

A map says that the treasure lies 50 m from an oak tree and at the same distance from two rocks, $A$ and $B$. Draw a circle of 50 m around the tree and the perpendicular bisector of $AB$. They may cross at two points, touch at one or miss each other. So there may be two places to dig, or none if the map is lying.

## What do loci look like with coordinates?

Rules can be turned into equations. For the points $(x, y)$ at the same distance from $A(1, 2)$ and $B(5, 4)$, the Pythagorean theorem gives

$$
(x - 1)^2 + (y - 2)^2 = (x - 5)^2 + (y - 4)^2
$$

Expand both sides. The squares of $x$ and $y$ cancel, and what remains is $8x + 4y = 36$, or $2x + y = 9$. It is a straight line, as it should be. The midpoint (3, 3) satisfies it.

## Which curves come from other rules?

Change the rule and new shapes appear.

- **Ellipse:** the points whose distances to two fixed points add up to a constant. Push two pins into a board, tie a loose loop of string around them and pull it tight with a pencil. As the pencil moves it draws an ellipse. The planets follow ellipses with the Sun at one of the two points.
- **Parabola:** the points at the same distance from a point and from a line. A satellite dish has this shape, because it sends all the signals that arrive to that single point.
- **Hyperbola:** the points whose distances to two fixed points differ by a constant. If two stations send a signal at the same instant and you receive one of them later, you are somewhere on a hyperbola. Ships used to find their way like this before satellites.

## Your turn

**What is the locus of the points that are 3 cm from a given line?** Two lines parallel to it, one on each side, both at a distance of 3 cm. If only one of them is drawn, the locus is incomplete.

**Where are all the points at the same distance from two points $A$ and $B$?** On the perpendicular bisector of the segment $AB$, the line that crosses it at its midpoint at a right angle.

**How do you find the center of the circle through three given points?** Draw the perpendicular bisectors of two of the segments that join them. They cross at a point that is at the same distance from all three, which is the center.

**Why must a locus contain every point that obeys the rule and no others?** A locus is the exact translation of the rule into a drawing. If points were missing you could lose a solution, and with extra points you would accept false ones.

**A goat is tied with a ring that slides along a straight fence of 10 m, with a rope of 3 m. What shape can it graze on one side of the fence?** A rectangle of 10 by 3 m along the fence, with a quarter of a circle with a radius of 3 m at each end.

## What to take away

A locus is the set of all the points that obey a rule. The circle keeps a distance to a point, the perpendicular bisector is halfway between two points, the angle bisector is halfway between two lines, and parallel lines keep a distance to a line. If a point has to satisfy two rules, look where the two loci cross. With coordinates, a rule about distances turns into an equation.
