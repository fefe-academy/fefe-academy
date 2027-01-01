---
title: "The Parabola as a Locus"
level: 4
subject: maths
unit: "F"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The curve of a ball and of a satellite dish has a hidden point inside. See why every ray that comes in straight gets to this point."
---
In the south of France stands a mirror as tall as an eight-story building, made of 9,000 small mirrors. When the Sun shines on it, all its light comes together at a spot the size of a cooking pot. There, it gets hotter than 3,000 °C, and steel melts like butter. If you changed its shape only a little, it would just be an expensive wall. The shape is a parabola, and the spot's called the **focus**, which is Latin for fireplace.

## The definition

A **parabola** is the set of all points that are equally far from a point $F$, the focus, and from a line $d$, the **directrix**:

$$
|PF| = d(P, d)
$$

![A parabola with its focus and, below it, the directrix. From three points of the curve, the lengths to the focus and straight down to the directrix are marked as equal.](/figures/parabdef.svg)

The **vertex** lies halfway between the two. The distance from the focus to the directrix is called $p$.

**Where's the equation?** Focus $\left(0, \frac p2\right)$, directrix $y = -\frac p2$: $x^2 + \left(y - \frac p2\right)^2 = \left(y + \frac p2\right)^2$. Multiply it out: $x^2 - py = py$:

$$
x^2 = 2py
$$

| Equation | Opens | Focus | Directrix |
| --- | --- | --- | --- |
| $x^2 = 2py$ | upward | $\left(0, \frac p2\right)$ | $y = -\frac p2$ |
| $x^2 = -2py$ | downward | $\left(0, -\frac p2\right)$ | $y = \frac p2$ |
| $y^2 = 2px$ | to the right | $\left(\frac p2, 0\right)$ | $x = -\frac p2$ |
| $y^2 = -2px$ | to the left | $\left(-\frac p2, 0\right)$ | $x = \frac p2$ |

**Example 1.** $x^2 = 8y$: $p = 4$, focus $(0, 2)$, directrix $y = -2$. Check with $(4, 2)$: to the focus 4, to the directrix 4. 

**Example 2.** Your old friend $y = x^2$: $x^2 = y$, $2p = 1$, $p = \frac 12$: focus $\left(0, \frac 14\right)$. So it's always had a focus, and nobody had told you. In general, for $y = ax^2$, the focus is at the height $\frac{1}{4a}$.

**Example 3.** $y^2 = -12x$: to the left, $p = 6$, focus $(-3, 0)$, directrix $x = 3$.

It's the variable that **isn't** squared that tells you in which direction it opens.

## Shifted

**Example 4.** $(x - 3)^2 = 4(y + 1)$: vertex $(3, -1)$, $p = 2$, focus $(3, 0)$, directrix $y = -2$.

**Example 5.** $y = x^2 - 6x + 11$: $y - 2 = (x - 3)^2$: vertex $(3, 2)$, $p = \frac 12$: focus $(3, 2.25)$, directrix $y = 1.75$.

**Example 6.** $y^2 - 4y - 8x + 28 = 0$: $(y - 2)^2 = 8x - 24 = 8(x - 3)$: vertex $(3, 2)$, opening to the right, $p = 4$, focus $(5, 2)$.

**Example 7.** Find the parabola with the focus $(2, 3)$ and the directrix $y = 1$. The vertex is in the middle, $(2, 2)$, and $p = 2$: $(x - 2)^2 = 4(y - 2)$.

**Example 8.** With any line as a directrix, go back to the definition. Focus $(0, 0)$, directrix $x + y = 4$: $x^2 + y^2 = \frac{(x + y - 4)^2}{2}$: $x^2 - 2xy + y^2 + 8x + 8y - 16 = 0$. An $xy$ appears: it's tilted.

## The mirror

Every ray that comes in parallel to the axis is reflected to the focus. Or the other way around: from a lamp at the focus, all the rays leave parallel. 

![A dish in the form of a parabola. Parallel rays come in from above, bounce off and all meet at the focus.](/figures/parabdish.svg)

**Example 9.** A satellite dish is 80 cm wide and 10 cm deep. Where does the receiver go? With the vertex at the origin, the rim's at $(40, 10)$: $1600 = 2p \cdot 10$: $p = 80$: the focus is 40 cm above the vertex.

**Example 10.** The reflector of a flashlight is 6 cm wide, and the bulb sits 1.5 cm from the vertex. How deep is it? $p = 3$, $x^2 = 6y$: $9 = 6y$: 1.5 cm. So the bulb's exactly at the height of the rim.

**Why does it work?** Take the point $P$ and the foot $D$ on the directrix right below it. $|PF| = |PD|$, so the triangle $FPD$ is isosceles. The tangent at $P$ is its axis of symmetry, and it divides the angle at $P$ in half. A ray that comes from straight above continues, as if there weren't any mirror, toward $D$. And mirrored at the tangent, $D$ becomes $F$. 

## The third sister

Look at $\frac{|PF|}{d(P, d)} = e$:
- $e < 1$: ellipse
- $e = 1$: **parabola**
- $e > 1$: hyperbola

![An ellipse, a parabola and a hyperbola with the same focus and the same directrix.](/figures/conefam.svg)

One single formula, and three curves. A rocket that leaves the Earth at under 11.2 km/s flies on an ellipse and comes back. At exactly 11.2, it's a parabola. With more, a hyperbola. Only at precisely this one speed is it a parabola, so in nature, you nearly never see a perfect one.

**Example 11.** Where does the line $y = x + 2$ meet $x^2 = 8y$? $x^2 - 8x - 16 = 0$: $x = 4 \pm 4\sqrt 2$. The line goes through the focus $(0, 2)$. The length of this chord is the sum of the two distances to the directrix: $y_1 + y_2 + 4 = (x_1 + x_2 + 4) + 4 = 16$.

## Your turn

**What's special about the points of a parabola?** They're as far from the focus as from the directrix.

**Where's the focus of $x^2 = 12y$?** At $(0, 3)$.

**In which direction does $y^2 = 6x$ open?** To the right.

**Where's the vertex?** Halfway between the focus and the directrix.

**What happens to rays that come in parallel to the axis?** They're all reflected to the focus.

## What to take away

Every point of a parabola is equally far from the focus and from the directrix. x² = 2py has its focus at p/2 above the vertex, and that's where all the parallel rays meet.
