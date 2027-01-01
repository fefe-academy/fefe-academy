---
title: "Problems with Triangles: Medians, Altitudes and Centers"
level: 4
subject: maths
unit: "E"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One triangle, three corners, and everything about it: with coordinates, you can find each of its famous points and see the line that holds three of them."
---
In the 1760s, Leonhard Euler, who by then could only see with one eye, wrote down a discovery about triangles. People had been studying them for two thousand years, and nobody had noticed it: three of their most famous points **always** lie on one straight line. He hadn't found it by drawing. He'd found it by calculating, and that's how you're going to do it, too.

## Our triangle

All day long, the same one: $A(0, 0)$, $B(8, 0)$, $C(2, 6)$. Sides: $|AB| = 8$, $|AC| = \sqrt{40}$, $|BC| = \sqrt{72}$. Area: $\frac 12 \cdot 8 \cdot 6 = 24$.

![The triangle with the corners 0 0, 8 0 and 2 6, with its centroid, circumcenter and orthocenter on one dashed line.](/figures/eulerfour.svg)

| Lines | Where they meet |
| --- | --- |
| medians: corner to the midpoint of the opposite side | **centroid** $G$ |
| perpendicular bisectors of the sides | **circumcenter** $O$ |
| altitudes: from a corner, perpendicular to the opposite side | **orthocenter** $H$ |
| angle bisectors | **incenter** $I$ |

## The centroid

$$
G = \left(\frac{x_A + x_B + x_C}{3}, \frac{y_A + y_B + y_C}{3}\right)
$$

**Example 1.** $G = \left(\frac{10}{3}, 2\right)$. That's all. It's the point where the cardboard triangle balances.

**Example 2.** The median from $C$ runs to $M(4, 0)$: direction $(2, -6)$, so $3x + y = 12$. Check $G$: $10 + 2 = 12$. Right. And $G$ divides the median in the ratio 2 : 1: $\overrightarrow{CG} = \left(\frac 43, -4\right)$, $\overrightarrow{GM} = \left(\frac 23, -2\right)$. Twice as long.

## The circumcenter

**Example 3.** Bisector of $AB$: $x = 4$. Bisector of $AC$: through $(1, 3)$, perpendicular to $(2, 6)$: $2(x - 1) + 6(y - 3) = 0$: $x + 3y = 10$. With $x = 4$: $y = 2$. $O(4, 2)$. Radius: $|OA| = \sqrt{20}$. And from $B$: $\sqrt{16 + 4}$, from $C$: $\sqrt{4 + 16}$. All the same.

Two bisectors are enough. The third one goes through the same point all by itself, since whoever's equally far from $A$ and $B$, and also from $A$ and $C$, is equally far from $B$ and $C$. Use it as a check.

## The orthocenter

**Example 4.** The altitude from $C$ is vertical: $x = 2$. The altitude from $A$ is perpendicular to $\overrightarrow{BC} = (-6, 6)$: $-x + y = 0$: $y = x$. So $H(2, 2)$. The third, from $B$, perpendicular to $(2, 6)$: $x + 3y = 8$: $2 + 6 = 8$. Right.

In an obtuse triangle, $H$ lies outside, and $O$ does, too. In a right one, $H$ is the corner with the right angle, and $O$ is the middle of the hypotenuse.

## Euler's line

**Example 5.** $O(4, 2)$, $G\left(\frac{10}{3}, 2\right)$, $H(2, 2)$: all three at the height 2! And $|GH| = \frac 43 = 2 \cdot |GO|$. It isn't a coincidence of our triangle. It's always like that:

$$
\overrightarrow{GH} = 2 \cdot \overrightarrow{OG}
$$

**Why?** Put the origin at $O$. Then $|\vec a| = |\vec b| = |\vec c|$. Look at the point $\vec h = \vec a + \vec b + \vec c$. Is it on the altitude from $C$? $(\vec h - \vec c) \cdot (\vec a - \vec b) = (\vec a + \vec b) \cdot (\vec a - \vec b) = |\vec a|^2 - |\vec b|^2 = 0$. Yes. And in the same way, on the other two. So $\vec h = \vec a + \vec b + \vec c = 3\vec g$. In two lines, a theorem that had been waiting for two thousand years.

## The incenter

**Example 6.** Equally far from all three sides: $r = \frac{A}{s} = \frac{24}{(8 + 6.325 + 8.485)/2} = 2.10$. So $I = (x, 2.10)$. Line $AC$: $3x - y = 0$: $\frac{3x - 2.10}{\sqrt{10}} = 2.10$: $x = 2.92$. $I(2.92, 2.10)$: **not** on Euler's line, except if the triangle's isosceles.

## Backward

**Example 7.** $A(1, 2)$, $B(7, 4)$ and the centroid $G(3, 5)$. $C = 3G - A - B = (9 - 8, 15 - 6) = (1, 9)$.

**Example 8.** The midpoints of the sides are $(4, 0)$, $(5, 3)$, $(1, 3)$. Then $A = M_{AB} + M_{AC} - M_{BC} = (4 + 1 - 5, 0 + 3 - 3) = (0, 0)$, and so on. It's our triangle again.

**Example 9.** $A(1, 1)$, $B(7, 3)$, and the third corner's on the line $y = x + 4$. The triangle should have the area 14. $C(t, t + 4)$: $\frac 12|6(t + 3) - 2(t - 1)| = 14$: $|4t + 20| = 28$: $t = 2$ or $t = -12$: $(2, 6)$ or $(-12, -8)$.

**Example 10.** Isosceles over $AB$ with $A(1, 1)$, $B(7, 3)$: $C$ has to be on the perpendicular bisector: through $(4, 2)$, perpendicular to $(6, 2)$: $3x + y = 14$. On $y = x + 4$: $4x = 10$: $C(2.5, 6.5)$.

## Your turn

**How do you find the centroid?** Take the mean of the three corners.

**Which lines meet at the circumcenter?** The perpendicular bisectors of the sides.

**What's the quickest way to an altitude?** It goes through a corner, and the opposite side is its normal vector.

**Which three points are on Euler's line?** The orthocenter, the centroid and the circumcenter.

**Where's the orthocenter of a right triangle?** At the corner with the right angle.

## What to take away

Medians need midpoints, altitudes and bisectors need perpendicular vectors. Two lines give the point, the third is your check. And H, G and O always lie on one line, with G one third of the way from O.
