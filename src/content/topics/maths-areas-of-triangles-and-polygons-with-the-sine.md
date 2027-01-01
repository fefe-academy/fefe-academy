---
title: "Areas of Triangles and Polygons with the Sine"
level: 3
subject: maths
unit: "F"
order: 11
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two sides and the angle between them are enough for the area of any triangle. With that, you can measure crooked fields, regular polygons and slices of a circle."
---
A farmer sells a field with three corners. Two of its edges are 80 m and 65 m, and where they meet, the angle's 70°. What's its area? The old formula wants the height. But the height runs across the middle of the field, through the corn. Nobody wants to walk there with a measuring tape.

## The height is hiding in the angle

Draw the height onto the side $b$. It's in a right triangle with the hypotenuse $a$, so $h = a \cdot \sin\gamma$. Put that into $A = \frac 12 b h$:

$$
A = \frac 12 \, a \, b \, \sin\gamma
$$

**Two sides, and the angle between them.** It works with any two sides, as long as it's the angle where those two meet.

![A triangle with the sides a and b and the angle gamma between them. The height onto b is drawn, and it equals a times the sine of gamma.](/figures/sinearea.svg)

**Example 1.** The field: $\frac 12 \cdot 80 \cdot 65 \cdot \sin 70° = 2443$ m².

**Example 2.** What if the angle's obtuse, 110°? $\sin 110° = \sin 70°$, so it's the same area. Two triangles that look completely different, and they're equally big. Cut one along its height and turn a piece over, and you'll see it.

**Example 3.** The sides are 80 and 65, and you can choose the angle. When's the field largest? The sine's never more than 1, and it reaches 1 at 90°. So a right angle's always the best.

**Example 4.** Backward: an area of 30, with sides 10 and 12. $\sin\gamma = \frac{60}{120} = \frac 12$. So $\gamma = 30°$ **or** 150°. There are two triangles.

## Only the three sides

If you don't know any angle, there's a formula by Heron of Alexandria. Let $s$ be **half** of the perimeter:

$$
A = \sqrt{s(s - a)(s - b)(s - c)}
$$

**Example 5.** A field with sides of 13, 14 and 15 m: $s = 21$, $A = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$ m². You only need a tape, and you never have to step into the corn.

| You know | Formula |
| --- | --- |
| base and height | $\frac 12 b h$ |
| two sides and the angle between | $\frac 12 ab\sin\gamma$ |
| three sides | Heron |
| one side and two angles | find a second side with the sine rule first |

## Other shapes

**Parallelogram.** It's two equal triangles: $A = ab\sin\gamma$.

**Example 6.** A rhombus with a side of 6 cm and an angle of 40°: $36 \cdot \sin 40° = 23.1$ cm². If it were a square, it'd have 36. Press a square sideways, and it loses area, although its edges stay as long as before.

**Any four-sided shape.** If you know both diagonals and the angle between them: $A = \frac 12 d_1 d_2 \sin\varphi$.

**Example 7.** Diagonals of 50 m and 64 m that cross at 75°: $\frac 12 \cdot 50 \cdot 64 \cdot \sin 75° = 1545$ m². For a kite, $\varphi = 90°$, and you're back at the old formula.

**Regular polygons.** Cut it into $n$ equal triangles from the center. Each has two sides $R$ and the angle $\frac{360°}{n}$ between them:

$$
A = \frac n2 R^2 \sin\frac{360°}{n}
$$

![A regular octagon inside a circle, cut into eight equal triangles from the center. One of them is colored, with two sides R and an angle of 45 degrees.](/figures/polyslices.svg)

**Example 8.** An octagon with $R = 10$: $\frac 82 \cdot 100 \cdot \sin 45° = 282.8$. A polygon with 100 corners: $50 \cdot 100 \cdot \sin 3.6° = 313.95$. And the circle has $100\pi = 314.16$. So you can watch $\pi$ being born.

**Example 9.** A **segment** is what's left of a slice if you take the triangle away. $A = \frac 12 R^2(\alpha - \sin\alpha)$, with $\alpha$ in radians. A round window with a radius of 50 cm is covered by a straight board, so that the angle's 120°: $\frac 12 \cdot 2500 \cdot (2.094 - 0.866) = 1535$ cm².

Any field with straight edges can be cut into triangles. Measure the edges and a few diagonals, and add up the areas with Heron's formula. Surveyors have worked like that for two thousand years.

**Example 10.** With the same formula, you get the sine rule for nothing. The area can be written in three ways: $\frac 12 ab\sin\gamma = \frac 12 bc\sin\alpha = \frac 12 ac\sin\beta$. Divide everything by $\frac 12 abc$, and there it is: $\frac{\sin\gamma}{c} = \frac{\sin\alpha}{a} = \frac{\sin\beta}{b}$.

**Example 11.** How exact does the angle have to be? Near 90°, the sine hardly changes. If you measure 88° instead of 90°, your area's wrong by less than a tenth of a percent. But at 10°, two degrees make a difference of 20%. So a good surveyor chooses triangles that aren't too thin.

## Your turn

**Which angle do you need for $\frac 12 ab\sin\gamma$?** The one between the sides $a$ and $b$.

**Two sides are 6 and 8, and the angle between them is 30°. What's the area?** $\frac 12 \cdot 48 \cdot \frac 12 = 12$.

**For which angle is the area the largest?** For 90°, because then the sine is 1.

**What's $s$ in Heron's formula?** Half of the perimeter.

**A parallelogram has sides of 5 and 4 and an angle of 150°. What's its area?** $20 \cdot \sin 150° = 10$.

## What to take away

The area of a triangle is half the product of two sides times the sine of the angle between them. Parallelograms, polygons and segments all follow from that.
