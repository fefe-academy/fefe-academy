---
title: "Central and Inscribed Angles"
level: 2
subject: maths
unit: "F"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Stand anywhere on a circle and look at a fixed chord, and you always see it under the same angle. That small miracle solves many problems about circles."
---
Sit in a round theater with the stage at one side. From your seat the stage fills a certain angle of your view. Move to another seat along the same circular wall, closer to one side, and the stage looks different. Yet it fills exactly the same angle. Theaters have been designed with this fact for a long time, and it takes only a few lines to prove.

## What kinds of angles are there in a circle?

A **chord** joins two points of a circle. A **tangent** touches the circle at a single point and is perpendicular to the radius there. An **arc** is a piece of the circle.

A **central angle** has its corner at the center. It measures the same as the arc it cuts off, so an angle of 80° cuts off an arc of 80°.

An **inscribed angle** has its corner on the circle, and its two sides are chords. It looks at an arc from the opposite edge.

![A circle with a central angle and an inscribed angle that open onto the same arc. The inscribed angle is half of the central one.](/figures/inscribed-angle.svg)

## What does the inscribed angle theorem say?

An inscribed angle is half of the central angle that opens onto the same arc:

$$
\text{inscribed} = \frac{\text{central}}{2} = \frac{\text{arc}}{2}
$$

### Why is it exactly half?

Let the corner $P$ be on the circle, and suppose first that one side of the angle passes through the center $O$. Call the other end of the second side $A$. The triangle $OPA$ has two sides that are radii, so it is isosceles and its angles at $P$ and at $A$ are equal. Call them $\alpha$.

The central angle is an exterior angle of that triangle. An exterior angle equals the sum of the two inner angles that aren't next to it, so it is $\alpha + \alpha = 2\alpha$. That proves this case.

If no side passes through the center, draw the diameter from $P$. It splits the figure into two angles like the one above. Add them, or subtract them if the center lies outside the angle, and the result is still half.

## What follows from the theorem?

**All the inscribed angles on the same arc are equal.** They are all half of the same central angle. That is the secret of the round theater.

**An angle inscribed in a semicircle is a right angle.** If the chord is a diameter, the central angle is 180°, and half of it is 90°. Pick any point on the circle, join it to the two ends of a diameter, and you get a right triangle. This result is usually named after Thales.

**Opposite angles of a quadrilateral inscribed in a circle add up to 180°.** Together they open onto the whole circle, 360°, and half of that is 180°.

### How does a carpenter find the center of a round table?

Place the corner of a square, a tool with a right angle, on the edge of the table. Its two arms cross the edge at two points. Since the angle is 90°, those points are the ends of a diameter. Draw that line, repeat from another place, and the two diameters cross at the center.

## How do you solve a problem with these angles?

Take a triangle $ABC$ inscribed in a circle with center $O$. The central angle $AOB$ measures 110°, and the arc from $B$ to $C$ measures 130°. Find the angles of the triangle.

- The angle at $C$ opens onto the arc $AB$: $\frac{110}{2} = 55$ degrees.
- The angle at $A$ opens onto the arc $BC$: $\frac{130}{2} = 65$ degrees.
- The angle at $B$ opens onto the rest, $360 - 110 - 130 = 120$ degrees of arc, so it measures 60°.

Check the sum: $55 + 65 + 60 = 180$. The three arcs make up the full circle, so their halves always add up to half a turn. That is another proof that the angles of a triangle add up to 180°.

### What about an angle inside or outside the circle?

If two chords cross inside the circle, the angle between them is half the **sum** of the two arcs that face each other. If two lines meet outside, the angle is half the **difference** of the arcs they cut. For arcs of 100° and 40°, the angle inside would be 70° and the one outside would be 30°.

## What is special about tangents?

From a point outside, you can draw two tangents to a circle, and they have the same length. Each one makes a right angle with its radius, so the Pythagorean theorem gives that length. For a point 13 cm from the center of a circle with a radius of 5 cm, it is $\sqrt{169 - 25} = 12$ cm.

If the tangents form an angle of 50°, look at the quadrilateral made by the point, the two points of contact and the center. Its angles add up to 360° and two of them are right angles. So the central angle is $360 - 180 - 50 = 130$ degrees.

## Your turn

**An inscribed angle measures 35°. What is the central angle on the same arc?** It is twice as large, 70°.

**Why is every triangle with one side along a diameter and its third corner on the circle a right triangle?** The angle at the third corner opens onto a semicircle, whose central angle is 180°. An inscribed angle is half of that, 90°.

**Two seats are on the same circular wall facing a stage. Which one sees the stage under a larger angle?** Neither of them. Both are corners of inscribed angles that open onto the same arc, so the two angles are equal even though the distances are different.

**One angle of a quadrilateral inscribed in a circle measures 82°. How large is the opposite one?** Opposite angles add up to 180° because together they open onto the whole circle, so it measures 98°.

**How can you find the center of a circle that is already drawn?** Draw two right angles with their corners on the circle. Each one cuts the circle at the ends of a diameter, and the two diameters cross at the center.

## What to take away

A central angle measures the same as its arc, and an inscribed angle measures half. So all inscribed angles on one arc are equal, an angle on a diameter is a right angle, and opposite angles of an inscribed quadrilateral add up to 180°. Tangents are perpendicular to the radius at the point of contact, and the two tangents from a point have the same length.
