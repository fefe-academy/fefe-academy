---
title: "Translations and Vectors"
level: 2
subject: maths
unit: "K"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Slide a figure without turning it: an arrow tells you how far and which way. Learn to give vectors, add them and use them to move whole shapes."
---
In a big parking lot, the painters use one stencil for all the lines. They paint one space, slide the stencil 2.5 m to the right, and paint again. Nothing's turned and nothing's flipped. Every corner moves by the same amount in the same direction. If you can describe that one little slide, you've described the whole parking lot.

## An arrow with two numbers

A **vector** is an arrow. It says how far to go across and how far to go up:

$$
\vec{v} = (3, 2)
$$

means 3 to the right and 2 up. $(-4, 1)$ is 4 to the left and 1 up, and $(0, -5)$ is straight down.

The vector from $A$ to $B$ is **end minus start**:

$$
\overrightarrow{AB} = (x_B - x_A, \; y_B - y_A)
$$

**Example 1.** From $A(1, 5)$ to $B(6, 3)$: $(6 - 1, \; 3 - 5) = (5, -2)$. And back from $B$ to $A$: $(-5, 2)$. The same arrow, turned around.

A vector hasn't got a fixed place. If two arrows are equally long and point in the same direction, they're **the same** vector, no matter where you draw them.

Its length, the **magnitude**, comes from Pythagoras: $|\vec{v}| = \sqrt{a^2 + b^2}$.

**Example 2.** $|(5, -12)| = \sqrt{25 + 144} = 13$.

## Translating a figure

A **translation** moves every point by the same vector. You just add:

$$
A' = A + \vec{v}
$$

![A triangle and its translated copy on a grid. Three equal parallel arrows of 6 across and 2 up join the matching corners.](/figures/slidetriangle.svg)

**Example 3.** The triangle $A(1, 1)$, $B(4, 1)$, $C(2, 4)$ and $\vec{v} = (6, 2)$. $A'(7, 3)$, $B'(10, 3)$, $C'(8, 6)$. Move only the corners, then connect them in the same order.

What stays the same? Nearly everything: lengths, angles, area, and which way round the figure goes. Every side is parallel to its picture. A movement like that, which doesn't change any lengths, is called an **isometry**. Translations, rotations and reflections are all isometries.

**Example 4.** Which translation takes $P(-3, 4)$ to $P'(2, -1)$? $\vec{v} = (5, -5)$. And where does $Q(0, 7)$ go? To $(5, 2)$. And which point lands on $(0, 0)$? Go back: $(-5, 5)$.

## One after the other

Two translations in a row are just one translation. You add the vectors:

$$
(a, b) + (c, d) = (a + c, \; b + d)
$$

**Example 5.** First $(4, 1)$, then $(-1, 3)$: together $(3, 4)$. The other way round, you get to the same place. In a drawing, you put the second arrow on the tip of the first one. Then the sum goes from the very beginning to the very end.

![Two arrows, 4 comma 1 and minus 1 comma 3, placed tip to tail, and the sum arrow 3 comma 4 from the start to the end. The other order is drawn in dashes and makes a parallelogram.](/figures/tipvectors.svg)

Be careful with the lengths. The first arrow's about 4.1 long, and the second about 3.2, but the sum's only 5. A detour is always longer.

And a vector times a number? $3 \cdot (2, -1) = (6, -3)$: the same direction, three times as long. With a negative number, it turns around.

## Is it a parallelogram?

**Example 6.** $A(1, 2)$, $B(5, 3)$, $C(7, 8)$, $D(3, 7)$. $\overrightarrow{AB} = (4, 1)$ and $\overrightarrow{DC} = (4, 1)$. The same arrow, so the two sides are parallel and equally long: it's a parallelogram. You only need to check **one** pair. Watch the order, though. It's $DC$, and not $CD$, because both arrows have to go the same way.

**Example 7.** And where's the fourth corner of a parallelogram $ABCD$ with $A(0, 0)$, $B(6, 1)$, $C(8, 5)$? $D = A + \overrightarrow{BC} = (0, 0) + (2, 4) = (2, 4)$.

## Graphs slide as well

If you move the parabola $y = x^2$ by $(2, -5)$, you get $y = (x - 2)^2 - 5$. So the vector goes straight into the formula: the first number with a minus inside the parentheses, and the second one as it is, outside.

## Point or vector?

$(3, 2)$ can be a point, and it can be a vector. It's written the same way, so you've got to know what's meant. A point is a **place**: "the bench by the lake". A vector is a **way**: "300 steps to the east, then 200 to the north". You can go 300 steps to the east from anywhere, but there's only one bench. If you start at the origin and follow the vector $(3, 2)$, you get to the point $(3, 2)$. That's why people mix them up.

It also tells you which calculations make sense. Point plus vector is a point: a place, and then a way from there. Point minus point is a vector: the way between two places. But point plus point? "The bench plus the kiosk" doesn't mean anything.

**Example 8.** A ship's at $(12, 5)$, and every hour it moves by $(-3, 4)$, in kilometers. After $t$ hours, it's at $(12 - 3t, \; 5 + 4t)$. After 2.5 hours: $(4.5, 15)$. Its speed's the length of the vector: 5 km/h.

## Your turn

**How do you get the vector from A to B?** Subtract: the coordinates of B minus the coordinates of A.

**What's the vector from (2, 7) to (5, 3)?** (3, −4).

**How long is the vector (6, 8)?** 10.

**What doesn't change in a translation?** Lengths, angles, the area and the direction of every side.

**What's (5, −1) followed by (−2, 4)?** (3, 3). You add the two vectors.

## What to take away

A vector says how far across and how far up. End minus start gives the vector, and adding it moves a point. Two translations in a row are one, with the sum of the vectors. Nothing gets turned, flipped or stretched.
