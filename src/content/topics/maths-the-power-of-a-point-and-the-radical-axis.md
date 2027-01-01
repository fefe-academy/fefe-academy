---
title: "The Power of a Point and the Radical Axis"
level: 4
subject: maths
unit: "F"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Draw any line through a point and a circle, multiply two lengths, and you always get the same number. What this number can do for you."
---
Stand in front of a round pond and look across it in any direction. Measure how far it is to the near shore, and then to the far shore, in the same direction. Multiply the two. Now turn a little and do it again. Different lengths, and the same product! It works in every direction, as long as you don't move your feet. The number belongs to the place where you're standing, and not to where you're looking.

## The number of a place

![A point P outside a circle with two lines through it that cut the circle at A, B and at C, D, and a tangent that touches it at T.](/figures/powerpt.svg)

$$
PA \cdot PB = PC \cdot PD = PT^2 = |d^2 - r^2|
$$

Here, $d$ is the distance from $P$ to the center. With a sign, $d^2 - r^2$ is called the **power** of the point.

**Why?** The triangles $PAD$ and $PCB$ have the angle at $P$ in common, and the angles at $B$ and $D$ look at the same chord $AC$, so they're equal. Therefore, the triangles are similar: $\frac{PA}{PC} = \frac{PD}{PB}$. Multiply crosswise. And the tangent's the limit, where the two points have grown together.

**Example 1.** $P$ is 13 cm from the center, and $r = 5$. Power: $169 - 25 = 144$. The tangent's 12 cm long. And if a line meets the circle for the first time after 9 cm, then for the second time after $\frac{144}{9} = 16$ cm.

**Example 2.** Two chords cross inside a circle. One's divided into 4 and 6, and the other into 3 and $x$: $3x = 24$, $x = 8$.

| Where's $P$? | Power |
| --- | --- |
| outside | positive |
| on the circle | zero |
| inside | negative |

## With coordinates

The power of $(x_0, y_0)$ is simply what you get when you put the point into the equation $x^2 + y^2 + Dx + Ey + F$. 

**Example 3.** Circle $x^2 + y^2 - 4x + 2y - 20 = 0$, $P(10, 5)$: $100 + 25 - 40 + 10 - 20 = 75$. Tangent length: $\sqrt{75} = 8.66$. Center $(2, -1)$, $r = 5$: $d^2 - r^2 = 64 + 36 - 25 = 75$. Right.

Before you do that, the coefficients of $x^2$ and $y^2$ have to be 1.

**Example 4.** From $P(0, 1)$: $0 + 1 + 2 - 20 = -17$. Inside. Every chord through it is divided into two pieces with the product 17. The shortest of them is the one where both are equal: $2\sqrt{17} = 8.25$.

## How far can you see?

**Example 5.** You're standing on a mountain of height $h$. The line to the horizon's a tangent to the Earth. $PT^2 = h(h + 2R)$. Since $h$ is tiny: $PT \approx \sqrt{2Rh}$. From 1,000 m: $\sqrt{2 \cdot 6371 \cdot 1} = 113$ km. From your own height at the beach, 1.7 m: 4.7 km. So a ship that disappears over there isn't even far away.

![The Earth as a circle with a person on a tall tower. The line of sight touches the circle at the horizon.](/figures/horizon.svg)

**Example 6.** From an old wheel, only a piece is left. You lay a 60 cm stick across it as a chord, and in the middle, there's a gap of 8 cm. $30 \cdot 30 = 8 \cdot (2r - 8)$: $2r - 8 = 112.5$: $r = 60.25$ cm.

## The radical axis

Which points have the **same power** with respect to two circles? So from which points are the tangents to both of them equally long? Put both equations next to each other and subtract. The squares disappear. What's left is a straight line.

**Example 7.** $c_1$: $x^2 + y^2 - 9 = 0$, $c_2$: $x^2 + y^2 - 12x + 27 = 0$. Subtract: $12x - 36 = 0$: $x = 3$. Here, the circles touch at $(3, 0)$, and the axis is their common tangent.

**Example 8.** $x^2 + y^2 = 25$ and $x^2 + y^2 - 8x - 6y + 15 = 0$: $8x + 6y = 40$: $4x + 3y = 20$. Both have points in common, and the radical axis goes right through them. It's always perpendicular to the line through the centers: $(4, 3)$ is its normal vector.

| The circles | The radical axis |
| --- | --- |
| cross | goes through both common points |
| touch | is the common tangent |
| don't meet | lies outside both of them |
| have the same center | doesn't exist |

**Example 9.** Without a common point: $x^2 + y^2 = 4$ and $(x - 10)^2 + y^2 = 16$: $20x - 100 = 4 - 16$: $x = 4.4$. Not in the middle! From $(4.4, 3)$: $19.36 + 9 - 4 = 24.36$ and $31.36 + 9 - 16 = 24.36$. The same.

**Example 10.** Three circles have three radical axes, and they all meet in **one** point, the radical center. Why? Where the first two axes cross, all three powers are equal, so the point's on the third as well. From there, you can draw six tangents of the same length to three different circles.

**Example 11.** $x^2 + y^2 = 1$, $(x - 6)^2 + y^2 = 1$, $x^2 + (y - 4)^2 = 9$. First two: $x = 3$. First and third: $8y - 16 = 1 - 9$: $y = 1$. Center: $(3, 1)$. Power: $9 + 1 - 1 = 9$: all the tangents have the length 3.

## Your turn

**What's the power of a point at the distance 10 from the center of a circle with the radius 6?** 64.

**How long is the tangent from this point?** 8.

**Two chords cross: 2 and 9, and 3 and $x$. Find $x$.** 6.

**How do you find the radical axis?** Subtract the equations of the two circles.

**What does a negative power mean?** The point's inside the circle.

## What to take away

For every line through a point, the product of the two distances to the circle is the same: the power. Put the point into the equation, and you've got it. Equal power with two circles gives a line.
