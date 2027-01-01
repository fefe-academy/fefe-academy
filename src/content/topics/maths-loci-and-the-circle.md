---
title: "Loci and the Circle"
level: 4
subject: maths
unit: "F"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "All the points that obey a rule form a curve. Learn to turn a rule into an equation, and to read the center and the radius from any circle."
---
"The treasure is as far from the old oak as from the well." Where would you dig? There's not only one spot. There are infinitely many of them, and together they form a straight line. "And it's 20 paces from the oak." Now there are only two left. Each sentence of the riddle is a curve, and the treasure's where they cross. Mathematicians call such a set of points a **locus**, Latin for place.

## From a rule to an equation

1. Call the unknown point $P(x, y)$.
2. Write the rule with distances.
3. Square and simplify.

**Example 1.** Equally far from $A(1, 2)$ and $B(5, 4)$: $(x - 1)^2 + (y - 2)^2 = (x - 5)^2 + (y - 4)^2$. The squares cancel: $-2x - 4y + 5 = -10x - 8y + 41$: $2x + y = 9$. The perpendicular bisector, without perpendicular or bisector.

**Example 2.** Always 5 from $C(2, -1)$: $(x - 2)^2 + (y + 1)^2 = 25$. A circle.

**Example 3.** Twice as far from $A(0, 0)$ as from $B(6, 0)$: $x^2 + y^2 = 4[(x - 6)^2 + y^2]$: $3x^2 + 3y^2 - 48x + 144 = 0$: $x^2 + y^2 - 16x + 48 = 0$: $(x - 8)^2 + y^2 = 16$. A circle again! Apollonius knew this over 2,200 years ago.

![Two points A and B and a circle around the point 8 0. From every point of the circle, A is twice as far away as B.](/figures/apollocirc.svg)

## The equation of a circle

$$
(x - a)^2 + (y - b)^2 = r^2
$$

Multiplied out: $x^2 + y^2 + Dx + Ey + F = 0$, with $D = -2a$, $E = -2b$, $F = a^2 + b^2 - r^2$. To get back, **complete the squares**.

**Example 4.** $x^2 + y^2 - 6x + 4y - 12 = 0$: $(x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0$: $(x - 3)^2 + (y + 2)^2 = 25$: center $(3, -2)$, radius 5.

**Example 5.** $x^2 + y^2 + 2x + 5 = 0$: $(x + 1)^2 + y^2 = -4$. No point at all. And if there's a 0 on the right, then only the center's left. Not every equation that looks like a circle is one.

**Example 6.** $2x^2 + 2y^2 - 8x + 1 = 0$: divide by 2 first: $(x - 2)^2 + y^2 = 3.5$.

To be a circle, $x^2$ and $y^2$ need the same coefficient, and there can't be an $xy$.

## Three pieces of information

A circle has three unknowns: $a$, $b$ and $r$. So you need three conditions.

**Example 7.** Through $(0, 0)$, $(6, 0)$ and $(0, 8)$. Put them in: $F = 0$; $36 + 6D = 0$, $D = -6$; $64 + 8E = 0$, $E = -8$: $x^2 + y^2 - 6x - 8y = 0$: center $(3, 4)$, $r = 5$.

**Example 8.** With the diameter from $(1, 2)$ to $(7, 10)$: center $(4, 6)$, $r = 5$. Or with the dot product: $(x - 1)(x - 7) + (y - 2)(y - 10) = 0$, since every point sees the diameter at a right angle.

**Example 9.** Center on the $y$-axis, and passing through $(5, 2)$ and $(1, 6)$. Equally far from both: the bisector goes through $(3, 4)$ with the normal $(4, -4)$: $y = x + 1$. With $x = 0$: center $(0, 1)$, $r = \sqrt{26}$. And if somebody had asked for a center on $y = x + 1$? Then the third condition wouldn't say anything new, and there'd be infinitely many circles.

**Example 10.** Touching both axes and passing through $(2, 1)$: center $(r, r)$: $(2 - r)^2 + (1 - r)^2 = r^2$: $r^2 - 6r + 5 = 0$: $r = 1$ or $r = 5$. Two circles.

## Points and lines

Put a point into $x^2 + y^2 + Dx + Ey + F$: positive means outside, negative inside, and zero on the circle.

**Example 11.** $(6, 3)$ in Example 4: $36 + 9 - 36 + 12 - 12 = 9 > 0$: outside.

**Example 12.** The tangent at the point $(7, 1)$ of the circle in Example 4: it's perpendicular to the radius $(4, 3)$: $4(x - 7) + 3(y - 1) = 0$: $4x + 3y = 31$.

![A circle with its center, the radius to a point on it, and the tangent at this point, at a right angle to the radius.](/figures/tancirc.svg)

## A few more places

**Example 13.** A segment of length 10 moves with one end on each axis. Its midpoint $(x, y)$ has the ends $(2x, 0)$ and $(0, 2y)$: $4x^2 + 4y^2 = 100$: $x^2 + y^2 = 25$. A circle. In each locus problem, there's one sentence that never changes, here the length of 10, and that's the one you have to translate.

**Example 14.** From which points do you see the segment from $(-4, 0)$ to $(4, 0)$ at a right angle? $(x + 4)(x - 4) + y^2 = 0$: $x^2 + y^2 = 16$. It's Thales' circle, and you've got it from a dot product in a single line. 

| Rule | Locus |
| --- | --- |
| a fixed distance from a point | a circle |
| equally far from two points | the perpendicular bisector |
| equally far from two crossing lines | the two angle bisectors |
| a fixed distance from a line | two parallels |
| a fixed ratio of distances to two points | a circle |

Keep this table in mind when you read a problem with words. Many of them become easy as soon as you notice that two sentences of the text are two of these curves, and that the point you're looking for is where they meet.

## Your turn

**What's a locus?** The set of all the points that satisfy a condition.

**What's the center of $x^2 + y^2 - 10x + 2y = 0$?** $(5, -1)$.

**When is $x^2 + y^2 + Dx + Ey + F = 0$ not a circle?** If after completing the squares, there's zero or a negative number on the right.

**How many points fix a circle?** Three that aren't on a straight line.

**What's the angle between a tangent and the radius at the point of contact?** 90°.

## What to take away

Call the point (x, y), write the rule with distances, square and simplify. For a circle, complete the squares, and the center and the radius are right in front of you.
