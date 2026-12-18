---
title: "The Coordinate Geometry of the Plane"
level: 4
subject: maths
unit: "C"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Descartes put numbers on the plane and turned shapes into algebra. Since then every geometric fact has had an equation attached to it."
---
How did labeling every point with two numbers change geometry? For two thousand years geometry was done with pictures and words, and it was beautiful and it was also hard to check; then René Descartes had the idea of labeling every point in the plane with two numbers, and suddenly a circle became an equation and a line became a pair of numbers and every theorem became something you could verify by arithmetic.

The system he introduced is the **Cartesian coordinate system**, and the study of shapes by their equations is called **analytic geometry**, and it is the bridge between the geometry you draw and the algebra you calculate.

## How is the plane divided by its axes?

The plane is divided by two perpendicular axes, the horizontal $x$-axis and the vertical $y$-axis, which meet at the **origin**. A point is written as an **ordered pair** $(x, y)$, and the first number is the horizontal coordinate and the second is the vertical one.

The sign of the coordinates tells you the **quadrant**, and there are four of them. The point is that the distance between two points is now a formula rather than a measurement.

### How do you calculate distance and midpoint?

The points are $A = (2, 3)$ and $B = (8, 11)$. The distance is $\sqrt{(8-2)^2 + (11-3)^2} = \sqrt{36 + 64} = \sqrt{100} = 10$ units.

The **midpoint** is found by averaging the coordinates, and the midpoint here is $\left(\frac{2+8}{2}, \frac{3+11}{2}\right) = (5, 7)$.

## What equations describe a straight line?

A straight line in the plane has an equation, and the most useful forms are these.

The **gradient-intercept form** is $y = mx + c$, where $m$ is the gradient and $c$ is the intercept. The **point-gradient form** is $y - y_1 = m(x - x_1)$, which is what you use when you know one point. The **general form** is $Ax + By + C = 0$, which is what you use when you want to work with the line without fractions.

The **distance from a point to a line** has its own formula:

$$
d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}
$$

### How do you calculate point-to-line distance?

The line is $3x - 4y + 10 = 0$ and the point is $(2, 5)$. The numerator is $|3(2) - 4(5) + 10| = |6 - 20 + 10| = 4$, and the denominator is $\sqrt{9 + 16} = 5$, and so the distance is $\frac{4}{5} = 0.8$ units.

## How do you write the equation of a circle?

A circle with center $(h, k)$ and radius $r$ has the equation:

$$
(x - h)^2 + (y - k)^2 = r^2
$$

That is just the distance formula, written as an equation. A circle with the origin as its center has the simpler form $x^2 + y^2 = r^2$.

### How do you find the center of a circle?

The circle is $x^2 + y^2 - 6x + 8y - 11 = 0$. You complete the square twice, once for each variable:

$$
(x^2 - 6x + 9) + (y^2 + 8y + 16) = 11 + 9 + 16 = 36
$$

$(x - 3)^2 + (y + 4)^2 = 36$, and the center is $(3, -4)$ and the radius is 6.

## How do intersections relate to conic sections?

Solving two line equations simultaneously gives the point where two lines cross, and solving a line and a circle together gives the points where the line meets the circle, and there can be 0, 1 or 2 of them.

The same idea reaches further. An ellipse, a parabola and a hyperbola are all given by quadratic equations in two variables, and they are called **conic sections** because they are what you get by slicing a cone.

The parabola $y = x^2$ opens upward forever, and the ellipse $x^2 + y^2 = 25$ is a closed oval, and the hyperbola $xy = 1$ has two branches that approach the axes.

## How are more shapes described by equations?

The same idea reaches further than lines and circles. A **parabola** in general position has a quadratic equation in $x$ and $y$, and the simplest one, $y = x^2$, opens upward and has its vertex at the origin. An **ellipse** is the set of points whose sum of distances from two fixed points is constant, and its equation is $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, and when $a = b$ it is a circle.

A **hyperbola** is the set of points whose **difference** of distances from two fixed points is constant, and its simplest form is $xy = 1$, which has two branches, and its asymptotes are the axes.

### How do you calculate the foci of an ellipse?

The ellipse is $\frac{x^2}{25} + \frac{y^2}{9} = 1$. The semi-major axis is 5 and the semi-minor is 3, and the distance from the center to a focus is $\sqrt{25 - 9} = 4$, so the foci are at $(4, 0)$ and $(-4, 0)$.

## How do transformations change shapes?

You can move a shape around and change its equation in a predictable way. Translating a graph right by $h$ replaces $x$ by $x - h$, and translating it up by $k$ adds $k$ to the whole expression, and reflecting it in the $x$-axis replaces $y$ by $-y$, and reflecting in the $y$-axis replaces $x$ by $-x$.

Stretching the graph of $y = f(x)$ vertically by a factor of 3 gives $y = 3f(x)$, and stretching it horizontally by a factor of 2 gives $y = f(x/2)$, and the direction of the fraction is the part that catches people out.

### How do you transform a circle?

The circle is $x^2 + y^2 = 9$, centered at the origin with radius 3. Moving it 4 units right and 2 units up gives $(x - 4)^2 + (y - 2)^2 = 9$, and that is a circle of radius 3 centered at $(4, 2)$.

## How are vectors represented in coordinates?

The coordinate system turns the geometry of vectors into arithmetic. A line segment from $P = (x_1, y_1)$ to $Q = (x_2, y_2)$ has a direction described by the vector $(x_2 - x_1, y_2 - y_1)$, and the midpoint is the average of the endpoints, and the perpendicular bisector of a segment is the set of points equidistant from its two ends, which you can write down as a pair of equations and solve.

The distance between two points has already been given by the Pythagorean theorem, and that formula is the same one that gives the length of a vector.

## Where is coordinate geometry used?

In physics the orbit of a planet under a central force is a conic, and so is the path of a projectile once gravity is taken into account, and so are the shapes of the reflecting surfaces in optics.

In surveying, the coordinates of a point are how a position is recorded, and the global positioning system works by finding the coordinates of a receiver from the distances to several satellites, which is a system of equations in three unknowns.

In engineering, the stress in a beam is computed from a quadratic equation in the distance along the beam, and the deflection is a cubic.

The coordinate description of a curve is also how a function is graphed. The graph of $y = f(x)$ is the set of all points $(x, f(x))$, and every feature of the graph, every turning point and every intercept, is a solution of an equation. That is the link between the algebra and the geometry of functions, and it is why the two are taught together.

## Your turn

**What is the distance between $(1, 2)$ and $(4, 6)$?** It is $\sqrt{3^2 + 4^2} = 5$ units.

**What is the midpoint of $(-2, 5)$ and $(6, 1)$?** It is $(2, 3)$.

**Find the center and radius of $x^2 + y^2 + 2x - 4y - 4 = 0$.** Completing the square gives $(x+1)^2 + (y-2)^2 = 9$, so the center is $(-1, 2)$ and the radius is 3.

**What is the gradient of the line joining $(0, 2)$ and $(4, 10)$?** It is $\frac{10 - 2}{4 - 0} = 2$.

**Why is the equation of a circle a special case of the distance formula?** Because $(x-h)^2 + (y-k)^2 = r^2$ just says that the distance from $(x,y)$ to the center $(h,k)$ is $r$.

## What to take away

Coordinates turn geometry into algebra, and the distance, midpoint and gradient formulas are all consequences of the Pythagorean theorem. Every straight line has an equation, and every circle has the equation $(x-h)^2 + (y-k)^2 = r^2$. The conic sections are the shapes that this machinery hands you for free.
