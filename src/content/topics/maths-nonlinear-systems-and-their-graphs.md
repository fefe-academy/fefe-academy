---
title: "Nonlinear Systems and Their Graphs"
level: 4
subject: maths
unit: "B"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A circle and a line, a parabola and a hyperbola: systems with squares and products, solved with algebra and understood with a picture."
---
Your phone hears three cell towers. The first says: "You're 5 km away from me." So you're somewhere on a circle. The second says: "And 4 km from me." That's another circle. Two circles meet at two points, so you could be at either. A third one decides. The police find lost hikers like this. Behind it, there's a system of equations, and not one of them is a straight line.

## One line, one curve: substitution

**Example 1.** $x^2 + y^2 = 25$ and $y = x + 1$. Put the line in: $x^2 + (x + 1)^2 = 25$: $2x^2 + 2x - 24 = 0$: $x = 3$ or $-4$. Points: $(3, 4)$ and $(-4, -3)$. Write down **pairs**, and not four loose numbers.

![A circle with radius 5 around the origin with three lines: one that cuts it at two points, one that touches it at one, and one that misses it.](/figures/circleline.svg)

**Example 2.** How many points are there with $y = x + k$? $2x^2 + 2kx + k^2 - 25 = 0$ has the discriminant $4k^2 - 8(k^2 - 25) = 200 - 4k^2$. Two for $|k| < 5\sqrt 2$, one for $k = \pm 5\sqrt 2 = \pm 7.07$ (then the line's a tangent), and none for larger ones.

**Example 3.** $xy = 12$ and $x + y = 8$: two numbers with the sum 8 and the product 12: $t^2 - 8t + 12 = 0$: 2 and 6. So $(2, 6)$ and $(6, 2)$. If a system is symmetrical, its solutions are, too.

## Two curves

**Example 4.** Elimination works with squares as well: $x^2 + y^2 = 13$ and $x^2 - y^2 = 5$. Add: $2x^2 = 18$, $x = \pm 3$; $y^2 = 4$, $y = \pm 2$. Four points, in all combinations of signs.

**Example 5.** $y = x^2 - 4$ and $x^2 + y^2 = 16$. Substitute $x^2 = y + 4$: $y^2 + y - 12 = 0$: $y = 3$ or $-4$. $y = 3$: $x = \pm\sqrt 7$. $y = -4$: $x = 0$. Three points! The parabola touches the circle at the bottom.

![A parabola standing inside a circle. It touches the circle at the lowest point and cuts it at two points higher up.](/figures/parabcircle.svg)

It's much shorter to eliminate $x^2$ than $y$. Before you start, look at which one's the easier one to get rid of.

**Example 6.** Two parabolas, $y = x^2 - 2x$ and $y = 4 - x^2$: $2x^2 - 2x - 4 = 0$: $x = 2$ or $-1$. Points $(2, 0)$ and $(-1, 3)$.

**Example 7.** Two circles: $x^2 + y^2 = 25$ and $(x - 7)^2 + y^2 = 32$. Subtract: $14x - 49 = -7$, $x = 3$, $y = \pm 4$. When you subtract two circles, the squares always disappear, and what's left is a straight line, the one through their common points.

## Factoring and tricks

**Example 8.** $x^2 - 3xy + 2y^2 = 0$ and $x^2 + y = 6$. The first factors: $(x - y)(x - 2y) = 0$.
- $x = y$: $y^2 + y - 6 = 0$: $y = 2, -3$: $(2, 2), (-3, -3)$.
- $x = 2y$: $4y^2 + y - 6 = 0$: $y = \frac{-1 \pm\sqrt{97}}{8} = 1.106, -1.356$: $(2.212, 1.106), (-2.712, -1.356)$.

**Example 9.** $\frac 1x + \frac 1y = \frac 56$ and $\frac 2x - \frac 3y = 0$: $u = \frac 1x$, $v = \frac 1y$: $u + v = \frac 56$, $2u = 3v$: $v = \frac 13$, $u = \frac 12$: $(2, 3)$.

**Example 10.** $x^2 + y^2 = 34$ and $xy = 15$: $(x + y)^2 = 34 + 30 = 64$ and $(x - y)^2 = 34 - 30 = 4$. So $x + y = \pm 8$, $x - y = \pm 2$: $(5, 3), (3, 5), (-5, -3), (-3, -5)$. Without one single fourth power.

## When only the graph can help

**Example 11.** $y = e^x$ and $y = 4 - x^2$. There's no formula for that. But draw both of them: a rising curve and a hill. They cross twice. By trying: for $x = 1$, $2.72 < 3$, and for $x = 1.1$, $3.00 > 2.79$. So there's one between 1 and 1.1, close to 1.06. The other's near $-1.96$.

**Example 12.** From the word problem to the system: a rectangular screen has a diagonal of 65 cm and a perimeter of 178 cm. $x + y = 89$, $x^2 + y^2 = 4225$: $2xy = 7921 - 4225 = 3696$, $xy = 1848$: $t^2 - 89t + 1848 = 0$: 56 and 33 cm.

## How to check, and what to expect

Put each pair into **both** of the original equations. It sounds boring, but it finds two typical mistakes. The first is that somebody has mixed up the pairs. In Example 1, $(3, -3)$ would have an $x$ from one solution and a $y$ from the other, and it's on neither of the curves. The second is a false solution that came in because you squared.

**Example 13.** $\sqrt x + \sqrt y = 5$ and $x - y = 5$. With $u = \sqrt x$ and $v = \sqrt y$: $u + v = 5$, and $(u + v)(u - v) = 5$, so $u - v = 1$: $u = 3$, $v = 2$, and the solution's $(9, 4)$.

Here's how many points you can expect at most, if the two curves are different:

| Curves | Points at most |
| --- | --- |
| line and line | 1 |
| line and circle, line and parabola | 2 |
| two circles | 2 |
| circle and parabola | 4 |

**Example 14.** $x^2 + y^2 = 5$ and $y = x^2 - 3$: $y + 3 + y^2 = 5$: $y = 1$ or $-2$: $x = \pm 2$ and $x = \pm 1$. Four points, the full number. So if you've found three in a picture that's symmetrical about the $y$-axis, one of them has to lie on the axis itself. If it doesn't, you've overlooked one.

## Your turn

**How many points can a line and a circle have in common?** 0, 1 or 2.

**What do you get when you subtract the equations of two circles?** The equation of the line through their common points.

**Solve $x + y = 5$, $xy = 6$.** $(2, 3)$ and $(3, 2)$.

**In how many points can two parabolas with a vertical axis meet?** At most 2.

**How do you write down the solutions of such a system?** As pairs $(x, y)$ that belong together.

## What to take away

Substitute from the line into the curve, or eliminate whole squares. Think about the picture first: it tells you how many solutions you should be looking for.
