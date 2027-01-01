---
title: "Planes Under Conditions"
level: 5
subject: maths
unit: "I"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Through this line, parallel to that one, at a distance of five: conditions tell you which plane is meant. Learn to turn every sentence into a vector or an equation."
---
A carpenter gets a note: "Board through both hinges, parallel to the edge of the table." Nobody writes down an equation for him, and still it's perfectly clear where the board has to go. A plane in space has just enough freedom for exactly three conditions. Your job in this lesson is to translate such notes. Each half sentence is worth one piece, and when you've collected all the pieces, the plane can't move anymore.

## What a plane needs

Either **a point and two directions**, or **a point and a normal**. So read the text and ask yourself about every piece: does it give me a point, a direction or something about the normal?

| The text says | You get |
| --- | --- |
| it goes through $A$ | a point |
| it contains the line $r$ | a point **and** a direction |
| it's parallel to the line $r$ | a direction |
| it's perpendicular to the line $r$ | the normal: $\vec n = \vec d_r$ |
| it's parallel to the plane $\pi$ | the normal: $\vec n = \vec n_\pi$ |
| it's perpendicular to the plane $\pi$ | a direction: $\vec n_\pi$ |

The last row is the one that surprises people. If two planes are perpendicular, the normal of one is a **direction** in the other. Stand a book on a table, and hold a pencil upright against it. It lies flat on the cover.

![A book standing upright on a table, and a pencil standing next to its cover. The table's normal runs along the cover.](/figures/bookpencil.svg)

## One after another

**Example 1.** Through $A(1, 2, 3)$, perpendicular to $r: \frac{x}2 = \frac{y - 1}{-1} = z$. Normal $(2, -1, 1)$: $2x - y + z = 3$.

**Example 2.** Through $A(1, 0, 1)$ and containing $r: (2, 1, 0) + t(1, 2, 1)$. Directions $(1, 2, 1)$ and $\overrightarrow{AP} = (1, 1, -1)$. Normal: $(-2 - 1, 1 + 1, 1 - 2) = (-3, 2, -1)$. Plane: $3x - 2y + z = 4$. Check $P$: $6 - 2 + 0 = 4$ ✓.

**Example 3.** Containing $r: (1, 1, 0) + t(1, 0, 2)$ and parallel to $s: (0, 3, 1) + t(2, 1, 1)$. Directions $(1, 0, 2)$, $(2, 1, 1)$: $\vec n = (-2, 3, 1)$: $-2x + 3y + z = 1$. The point of $s$ isn't used! It's a trap that's nearly always waiting there. Only the direction of $s$ counts.

**Example 4.** Through $A(1, 1, 1)$ and $B(2, 0, 3)$, perpendicular to $\pi: x + y - z = 5$. Directions $\overrightarrow{AB} = (1, -1, 2)$ and $\vec n_\pi = (1, 1, -1)$: $\vec n = (1 - 2, 2 + 1, 1 + 1) = (-1, 3, 2)$: $-x + 3y + 2z = 4$. Check: $-2 + 0 + 6 = 4$ ✓.

**Example 5.** Perpendicular to **two** planes $x + y = 1$ and $y - 2z = 0$, through the origin. $\vec n$ is perpendicular to both normals: $(1, 1, 0)\times(0, 1, -2) = (-2, 2, 1)$: $-2x + 2y + z = 0$. It's the plane that's perpendicular to the line where the two meet.

## With distances

**Example 6.** All the planes parallel to $2x - y + 2z = 4$ at a distance of 3. $2x - y + 2z = D$: $\frac{|D - 4|}3 = 3$: $D = 13$ or $D = -5$. Two of them, one on each side.

**Example 7.** The set of all the points that are equally far from $A(1, 2, 0)$ and $B(3, 0, 4)$: the **perpendicular bisector plane**. Midpoint $(2, 1, 2)$, normal $\overrightarrow{AB} = (2, -2, 4)$, or $(1, -1, 2)$: $x - y + 2z = 5$.

**Example 8.** The points that are equally far from two **planes** $x + 2y + 2z = 3$ and $2x - 2y + z = 0$: $\frac{|x + 2y + 2z - 3|}3 = \frac{|2x - 2y + z|}3$. With plus: $-x + 4y + z = 3$; with minus: $3x + 3z = 3$, so $x + z = 1$. Two planes that halve the angles, and they're perpendicular to each other: $-1 + 0 + 1 = 0$ ✓.

![Two planes crossing like a half-open pair of scissors, seen along their common line. Two dashed planes halve the angles between them.](/figures/bisectors.svg)

## Triangles cut off from the axes

**Example 9.** A plane cuts the axes at $(a, 0, 0)$, $(0, b, 0)$, $(0, 0, c)$: $\frac xa + \frac yb + \frac zc = 1$. Which plane parallel to $x + 2y + 3z = 0$ cuts off a tetrahedron with the volume 6? $x + 2y + 3z = D$: cuts at $D$, $\frac D2$, $\frac D3$: $V = \frac{D^3}{36} = 6$: $D^3 = 216$: $D = \pm6$.

**Example 10.** Of the planes through the line $\begin{cases} x = 1 \\ y + z = 2\end{cases}$, which ones are at a distance of 1 from the origin? Pencil: $\mu(x - 1) + \lambda(y + z - 2) = 0$. Distance: $\frac{|\mu + 2\lambda|}{\sqrt{\mu^2 + 2\lambda^2}} = 1$: $\mu^2 + 4\mu\lambda + 4\lambda^2 = \mu^2 + 2\lambda^2$: $2\lambda(2\mu + \lambda) = 0$. $\lambda = 0$: $x = 1$. $\lambda = -2\mu$: $x - 2y - 2z = -3$: distance $\frac33 = 1$ ✓. With **two** multipliers, no plane's missing. If you'd written only $y + z - 2 + \lambda(x - 1)$, you'd have lost the simplest one.

## Special planes

**Example 11.** What's special about $3x + 2z = 6$? There's no $y$: it's parallel to the $y$-axis. $z = 4$: horizontal. $2x - y = 0$: it contains the whole $z$-axis. A missing letter is a direction along which the plane doesn't change.

**Example 12.** The plane through the $x$-axis and $P(5, 2, -1)$: no $x$, no constant: $By + Cz = 0$: $2B - C = 0$: $y + 2z = 0$. With a bit of thought, you don't need a single cross product.

In the end, check everything that the text demanded, one after another. Points: put them in. Directions: dot product with the normal equals 0. That's two minutes, and you can't make a mistake anymore without noticing.

## Your turn

**A plane contains a line. How many pieces of information is that?** Two: a point and a direction.

**A plane is perpendicular to another plane. What do you get?** The normal of the other one is a direction in it.

**How many planes parallel to a given one are 5 units away?** Two, one on each side.

**Which points are equally far from $A$ and $B$?** Those of the plane through the midpoint that's perpendicular to $\overrightarrow{AB}$.

**What does it mean if $z$ is missing in the equation?** The plane's parallel to the $z$-axis.

## What to take away

Translate every half sentence: a point, a direction or the normal. Collect a point and two directions, or a point and the normal, and then check each condition.
