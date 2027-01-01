---
title: "The Coordinate Geometry of the Plane"
level: 4
subject: maths
unit: "E"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Descartes put numbers on the plane and turned shapes into algebra. Since then, a line or a circle can be written down as an equation."
---
How did labeling every point with two numbers change geometry? It turned
shapes into equations. For two thousand years geometry had been done
with pictures and words, which was beautiful and often hard to check. In
1637 René Descartes showed how to describe points in the plane with
numbers. A line or a circle became an equation, and many questions about
shapes could be settled by calculation.

Our system of axes is called the **Cartesian coordinate system** after
him, and the study of shapes through their equations is called
**analytic geometry**. It connects the geometry you draw with the
algebra you calculate.

## How is the plane divided by its axes?

Two perpendicular axes, the horizontal $x$-axis and the vertical
$y$-axis, divide the plane, and they meet at the **origin**. A point is
written as an **ordered pair** $(x, y)$, where the first number is the
horizontal coordinate and the second is the vertical one.

The signs of the coordinates tell you which of the four **quadrants**
the point is in. Once points have coordinates, you can calculate the
distance between two of them instead of measuring it.

### How do you calculate distance and midpoint?

The points are $A = (2, 3)$ and $B = (8, 11)$. The distance is $\sqrt{(8-2)^2 + (11-3)^2} = \sqrt{36 + 64} = \sqrt{100} = 10$ units.

The **midpoint** is found by averaging the coordinates. Here it is
$\left(\frac{2+8}{2}, \frac{3+11}{2}\right) = (5, 7)$.

## What equations describe a straight line?

Every straight line in the plane has an equation, and three forms are
useful.

The **slope-intercept form** is $y = mx + b$, where $m$ is the slope and
$b$ is the intercept on the vertical axis. The **point-slope form** is
$y - y_1 = m(x - x_1)$, which you use when you know the slope and one
point. The **general form** is $Ax + By + C = 0$, which can describe
every line, including the vertical ones.

The **distance from a point to a line** has its own formula:

$$
d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}
$$

### How do you calculate point-to-line distance?

The line is $3x - 4y + 10 = 0$ and the point is $(2, 5)$. The numerator
is $|3(2) - 4(5) + 10| = |6 - 20 + 10| = 4$, and the denominator is
$\sqrt{9 + 16} = 5$. The distance is $\frac{4}{5} = 0.8$ units.

## How do you write the equation of a circle?

A circle with center $(h, k)$ and radius $r$ has the equation:

$$
(x - h)^2 + (y - k)^2 = r^2
$$

That is the distance formula written as an equation. A circle with its
center at the origin has the simpler form $x^2 + y^2 = r^2$.

### How do you find the center of a circle?

The circle is $x^2 + y^2 - 6x + 8y - 11 = 0$. You complete the square twice, once for each variable:

$$
(x^2 - 6x + 9) + (y^2 + 8y + 16) = 11 + 9 + 16 = 36
$$

The equation becomes $(x - 3)^2 + (y + 4)^2 = 36$, so the center is
$(3, -4)$ and the radius is 6.

## How do you find where two shapes meet?

You solve their equations together. Two lines that cross have one common
solution. A line and a circle can have 0, 1 or 2, because the line can
miss the circle, touch it or cut through it.

Take the line $y = x + 1$ and the circle $x^2 + y^2 = 25$. Putting
$x + 1$ in place of $y$ gives $x^2 + (x + 1)^2 = 25$, which simplifies
to $x^2 + x - 12 = 0$, or $(x - 3)(x + 4) = 0$. The line cuts the circle
at $(3, 4)$ and at $(-4, -3)$.

## What are the conic sections?

The same method reaches further than lines and circles. A parabola, an
ellipse and a hyperbola are all described by quadratic equations in $x$
and $y$, and they are called **conic sections**, because you get them by
slicing a cone. The simplest **parabola**, $y = x^2$, opens upward and
has its vertex at the origin. An **ellipse** is the set of points whose
distances from two fixed points, called the **foci**, add up to a
constant. When its center is at the origin, its equation is
$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, and when $a = b$ it is a
circle.

A **hyperbola** is the set of points whose distances from two fixed
points differ by a constant amount. Its standard equation is
$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, and it has two separate
branches. The curve $xy = 1$ is a hyperbola too, turned through 45
degrees, and its branches approach the two axes without ever reaching
them.

### How do you calculate the foci of an ellipse?

The ellipse is $\frac{x^2}{25} + \frac{y^2}{9} = 1$, so $a = 5$ and
$b = 3$. The distance from the center to each focus is
$\sqrt{a^2 - b^2} = \sqrt{25 - 9} = 4$, so the foci are at $(4, 0)$ and
$(-4, 0)$.

## How do transformations change shapes?

When you move a shape, its equation changes in a predictable way. Moving
it right by $h$ replaces $x$ with $x - h$, and moving it up by $k$
replaces $y$ with $y - k$. Reflecting it in the $x$-axis replaces $y$
with $-y$, and reflecting it in the $y$-axis replaces $x$ with $-x$.

Stretching the graph of $y = f(x)$ vertically by a factor of 3 gives
$y = 3f(x)$. Stretching it horizontally by a factor of 2 gives
$y = f\left(\frac{x}{2}\right)$. Dividing by 2 looks backward at first,
but it means that $x$ has to be twice as large before the new graph
reaches the same height.

### How do you transform a circle?

The circle is $x^2 + y^2 = 9$, with its center at the origin and a
radius of 3. Moving it 4 units right and 2 units up gives
$(x - 4)^2 + (y - 2)^2 = 9$, a circle of radius 3 with its center at
$(4, 2)$.

## How are vectors represented in coordinates?

Coordinates turn vectors into arithmetic too. The arrow from
$P = (x_1, y_1)$ to $Q = (x_2, y_2)$ is the vector
$(x_2 - x_1, y_2 - y_1)$, and its length is the distance between the two
points.

The **perpendicular bisector** of the segment $PQ$ is the set of points
that are equally far from $P$ and from $Q$. If you set the two distances
equal and square both sides, the terms with $x^2$ and $y^2$ cancel, and
what is left is the equation of a single straight line.

## Where is coordinate geometry used?

In physics, the orbit of a planet around the Sun is an ellipse, and the
path of a ball is a parabola as long as you can ignore air resistance.
The mirrors of many telescopes are shaped like conic sections too.

Satellite navigation works by measuring the distances from a receiver to
several satellites. The receiver has four unknowns to find, its three
coordinates and the error of its own clock, so it needs at least four
satellites and solves a system of equations.

In engineering, the shape of a loaded beam is described by an equation
as well. When the load is spread evenly along the beam, the amount it
sags is a polynomial of degree four in the distance along it.

Graphs of functions work the same way. The graph of $y = f(x)$ is the
set of all points $(x, f(x))$, so a question about the graph becomes a
question about an equation. To find where it crosses the $x$-axis, for
example, you solve $f(x) = 0$.

## Your turn

**What is the distance between $(1, 2)$ and $(4, 6)$?** The differences
are 3 and 4, so the distance is $\sqrt{3^2 + 4^2} = 5$ units.

**What is the midpoint of $(-2, 5)$ and $(6, 1)$?** Averaging the
coordinates gives $\left(\frac{-2+6}{2}, \frac{5+1}{2}\right) = (2, 3)$.

**What are the center and the radius of the circle
$x^2 + y^2 + 2x - 4y - 4 = 0$?** Completing the square gives
$(x+1)^2 + (y-2)^2 = 9$, so the center is $(-1, 2)$ and the radius is 3.

**What is the slope of the line through $(0, 2)$ and $(4, 10)$?** It is
$\frac{10 - 2}{4 - 0} = 2$, so the line climbs 2 units for every step of 1.

**How does the equation of a circle come from the distance formula?**
$(x-h)^2 + (y-k)^2 = r^2$ says that the distance from $(x,y)$ to the
center $(h,k)$ is $r$.

## What to take away

Coordinates turn geometry into algebra. The distance between two points
comes from the Pythagorean theorem, the midpoint is an average, and the
slope is the ratio of two differences. Every straight line has an
equation, and a circle has the equation $(x-h)^2 + (y-k)^2 = r^2$.
Ellipses, parabolas and hyperbolas have quadratic equations of their
own, and you find where two shapes meet by solving their equations
together.
