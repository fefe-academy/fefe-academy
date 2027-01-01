---
title: "Problems with Conics"
level: 4
subject: maths
unit: "F"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Ellipse, hyperbola, parabola, circle: recognize them from their equation, complete the squares, and solve the kind of problem that mixes them all."
---
Take a flashlight into a dark room and hold it straight at the wall: a circle. Tilt it: an ellipse. Tilt it more, and the ellipse gets longer and longer, until it suddenly tears open and runs to infinity. That's the parabola. A bit more, and it's a hyperbola. Four curves, one flashlight, one single movement of your hand. In the same way, all four of them are hidden in one single equation.

## Who's who?

$$
Ax^2 + By^2 + Dx + Ey + F = 0
$$

![A cone of light falling on a wall at four different angles: circle, ellipse, parabola and hyperbola.](/figures/flashwall.svg)

| Coefficients | Curve |
| --- | --- |
| $A = B$ | circle |
| $A \ne B$, same sign | ellipse |
| opposite signs | hyperbola |
| one of them is zero | parabola |

Afterward, complete the squares. Because there are exceptions: a single point, two lines, or nothing at all.

**Example 1.** $9x^2 + 4y^2 - 18x + 16y - 11 = 0$. Same sign, different numbers: an ellipse. $9(x - 1)^2 - 9 + 4(y + 2)^2 - 16 - 11 = 0$: $9(x - 1)^2 + 4(y + 2)^2 = 36$: $\frac{(x - 1)^2}{4} + \frac{(y + 2)^2}{9} = 1$. Center $(1, -2)$, standing up, $c = \sqrt 5$, foci $(1, -2 \pm\sqrt 5)$.

**Example 2.** $x^2 - 4y^2 + 2x + 16y - 19 = 0$: $(x + 1)^2 - 1 - 4(y - 2)^2 + 16 - 19 = 0$: $\frac{(x + 1)^2}{4} - (y - 2)^2 = 1$. A hyperbola with the center $(-1, 2)$ and the asymptotes $y - 2 = \pm\frac 12(x + 1)$. Be careful when you factor out the $-4$: $-4(y^2 - 4y)$.

**Example 3.** $x^2 - 4y^2 - 2x - 8y - 3 = 0$: $(x - 1)^2 - 4(y + 1)^2 = 0$: $x - 1 = \pm 2(y + 1)$. Two lines. The hyperbola has collapsed into its own asymptotes.

**Example 4.** $y^2 + 6y - 2x + 13 = 0$: $(y + 3)^2 = 2x - 4 = 2(x - 2)$: a parabola to the right, vertex $(2, -3)$.

## Conics and lines

Substitute, and look at the discriminant: positive means two points, zero a tangent, and negative none.

**Example 5.** For which $k$ does $y = x + k$ touch $\frac{x^2}{16} + \frac{y^2}{9} = 1$? $9x^2 + 16(x + k)^2 = 144$: $25x^2 + 32kx + 16k^2 - 144 = 0$: $D = 1024k^2 - 100(16k^2 - 144) = 14400 - 576k^2 = 0$: $k = \pm 5$.

**Example 6.** The chord of $y^2 = 8x$ on the line $y = 2x - 4$: $(2x - 4)^2 = 8x$: $x^2 - 6x + 4 = 0$: $x_1 + x_2 = 6$. The line passes through the focus $(2, 0)$. Each distance to the focus is $x + 2$, so the chord is $6 + 4 = 10$ long. Whoever uses the definition doesn't need to solve the equation at all.

**Example 7.** The midpoint of a chord: the line $x + 2y = 8$ and the ellipse $x^2 + 4y^2 = 40$: $x = 8 - 2y$: $8y^2 - 32y + 24 = 0$: $y = 1, 3$: $(6, 1)$, $(2, 3)$: midpoint $(4, 2)$.

## From a description to an equation

**Example 8.** The locus of the points whose distance to $(4, 0)$ is half of the distance to $x = 16$: $(x - 4)^2 + y^2 = \frac 14(16 - x)^2$: $\frac 34x^2 + y^2 = 48$: $\frac{x^2}{64} + \frac{y^2}{48} = 1$. An ellipse with $e = \frac{4}{8} = \frac 12$. That's the very ratio we put in.

**Example 9.** An ellipse and a hyperbola have the foci $(\pm 3, 0)$ and both go through $(3, 2.5)$. Distances: 2.5 and $\sqrt{36 + 6.25} = 6.5$. Sum 9, difference 4. Ellipse: $a = 4.5$, $b^2 = 20.25 - 9 = 11.25$. Hyperbola: $a = 2$, $b^2 = 5$. Everything follows from two distances.

## Applied

**Example 10.** A bridge arch is half an ellipse, 30 m wide and 9 m high. At 10 m from the middle: $y = 9\sqrt{1 - \frac{100}{225}} = 6.7$ m. If it were a parabola with the same measurements: $y = 9\left(1 - \frac{100}{225}\right) = 5$ m. The ellipse leaves more room for the boats, and it's harder to build.

![Two arches of the same width and height over a river, one in the shape of half an ellipse and the other a parabola. The elliptical one is wider near the sides.](/figures/twoarches.svg)

**Example 11.** A comet passes the Sun at 0.5 AU on a parabola. How far away is it from the Sun when it's at a right angle to the axis? With $y^2 = 2px$ and the focus at $\frac p2 = 0.5$: $p = 1$. At $x = \frac p2$, $y = p = 1$ AU. Always twice as far as at the closest point.

**Example 12.** A square sits inside the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, with its sides parallel to the axes. Corner $(t, t)$: $t^2 = \frac{a^2b^2}{a^2 + b^2}$. Area: $4t^2 = \frac{4a^2b^2}{a^2 + b^2}$. For $a = 4$, $b = 3$: $\frac{576}{25} = 23.0$.

**Example 13.** Is $4x^2 + 9y^2 - 8x + 36y + 4 = 0$ inside the first quadrant? $4(x - 1)^2 + 9(y + 2)^2 = 36$: center $(1, -2)$, $a = 3$, $b = 2$. So $x$ goes from $-2$ to 4, and $y$ from $-4$ to 0. It touches the $x$-axis at $(1, 0)$, and everything else lies below.

## Your turn

**Which curve is $x^2 + 3y^2 = 12$?** An ellipse.

**Which curve is $x^2 - 6x + 2y = 0$?** A parabola.

**Which curve is $5y^2 - 2x^2 = 10$?** A hyperbola.

**What do you always do with a general equation?** Complete the squares, to find the center or the vertex.

**How do you check whether a line is a tangent to a conic?** Substitute it, and see whether the discriminant is zero.

## What to take away

Look at the signs in front of x² and y², then complete the squares. For lines, substitute and check the discriminant, and whenever a focus turns up, try the definition first: it's often much shorter.
