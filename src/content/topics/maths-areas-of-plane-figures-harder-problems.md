---
title: "Areas of Plane Figures: Harder Problems"
level: 2
subject: maths
unit: "I"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Cut, complete, subtract. Learn how to attack crooked fields, flower-shaped figures and shaded rings, when no single formula fits."
---
Nobody in real life asks you for the area of a neat little rectangle. They've got a garden with a round corner, a window with an arch, or a field that looks as if somebody had drawn it in a moving bus. There's no formula for that, and you don't need one. You need scissors, at least in your head.

## The toolbox

| Figure | Area |
| --- | --- |
| parallelogram | $b \cdot h$ |
| triangle | $\frac{b \cdot h}{2}$ |
| trapezoid | $\frac{(a + c) \cdot h}{2}$ |
| rhombus, kite | $\frac{d_1 \cdot d_2}{2}$ |
| regular polygon | $\frac{\text{perimeter} \cdot \text{apothem}}{2}$ |
| circle | $\pi r^2$ |
| sector with the angle $\alpha$ | $\pi r^2 \cdot \frac{\alpha}{360°}$ |
| ring | $\pi (R^2 - r^2)$ |

## Three ways to attack

1. **Cut** it into pieces that you know, and add them.
2. **Complete** it to something simple, and take away what's too much.
3. **Move** pieces until they fit together.

**Example 1. Cut.** A window's 80 cm wide. The lower part's a rectangle of 120 cm, and on top there's half a circle. $80 \cdot 120 + \frac{\pi \cdot 40^2}{2} \approx 9600 + 2513 = 12{,}113$ cm², so about 1.21 m².

**Example 2. Complete.** A crooked quadrilateral has the corners $(1, 1)$, $(7, 2)$, $(6, 6)$ and $(2, 5)$. Put it in a rectangle from $(1, 1)$ to $(7, 6)$: 30. Now take away the corner pieces. Bottom: triangle $\frac{6 \cdot 1}{2} = 3$. Right: $\frac{1 \cdot 4}{2} = 2$. Top: $\frac{4 \cdot 1}{2} = 2$. Left: $\frac{1 \cdot 4}{2} = 2$. And in the top left corner, there's a 1 by 1 square missing between $(1, 5)$ and $(2, 6)$: 1. So $30 - 10 = 20$.

**Example 3. Move.** A square with a side of 10 cm has a half-circle sticking out on the left, and the same half-circle cut out on the right. Put the one into the other: 100 cm². No π needed. Always look for that before you start to calculate.

## Heron's trick

What if you know the three sides of a triangle, but no height? Heron of Alexandria knew a formula. With half the perimeter, $s = \frac{a + b + c}{2}$:

$$
A = \sqrt{s(s - a)(s - b)(s - c)}
$$

**Example 4.** A triangular field has sides of 130 m, 140 m and 150 m. $s = 210$. $A = \sqrt{210 \cdot 80 \cdot 70 \cdot 60} = 8400$ m².

Every field with straight edges can be cut into triangles, and if you measure the sides and one diagonal, you've got its area, without any right angles at all.

## Shaded figures

![A square with two quarter circles drawn from opposite corners. They overlap in a leaf shape, which is shaded.](/figures/leafsquare.svg)

**Example 5. The leaf.** Two quarter circles in a square with a side of 10 cm. How big's the leaf where they overlap? Add both quarter circles: $2 \cdot \frac{\pi \cdot 100}{4} = 50\pi$. That covers the whole square, and the leaf **twice**. So leaf $= 50\pi - 100 \approx 57.1$ cm².

That's a clever idea that you'll meet again and again: count everything, and then take away what you've counted twice.

**Example 6. A segment.** A circle with a radius of 6 cm is cut by a chord, and seen from the center, the chord has an angle of 90°. The small piece is the sector minus the triangle: $\frac{\pi \cdot 36}{4} - \frac{6 \cdot 6}{2} = 9\pi - 18 \approx 10.3$ cm².

**Example 7. The ring.** A path runs around a round pond, and all you know is that the longest straight line you can walk on the path without getting wet is 20 m. What's the area of the path? That line touches the pond in the middle. So half of it, 10 m, makes a right triangle with the two radii: $R^2 - r^2 = 10^2$. And the area's $\pi(R^2 - r^2) = 100\pi \approx 314$ m². You don't know how big the pond is, and it doesn't matter!

## Estimate what has no corners

**Example 8.** How big's a lake on a map? Put a grid of squares over it. Count the squares that are completely inside, say 34, and those that are partly inside, say 22. Count the partial ones as half: $34 + 11 = 45$ squares. If each of them is 200 m by 200 m, that's $45 \cdot 0.04 = 1.8$ km². With smaller squares, it gets more exact. One day, that idea's going to turn into the integral.

## Your turn

**What are the three ways to attack a strange figure?** Cut it into pieces, complete it and subtract, or move pieces around.

**What's the area of a kite with the diagonals 8 and 15?** 60. Half of 8 times 15.

**What's the area of a sector with r = 6 and 60°?** 6π, a sixth of the circle, about 18.8.

**When do you need Heron's formula?** When you know all three sides of a triangle, but no height.

**Two figures overlap. How do you find the area that they cover together?** Add both, then take away the overlap once, because you've counted it twice.

## What to take away

Cut, complete or move. Know the small toolbox, and for everything else use scissors in your head. Count overlaps twice and subtract them once, and for three sides without a height, take Heron's formula.
