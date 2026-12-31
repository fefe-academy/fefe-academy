---
title: "The Integral and the Area Under a Curve"
level: 5
subject: maths
unit: "E"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "An integral is the area under a curve, and it is also a way of adding up countless tiny contributions. The second meaning is the one the sciences use most."
---
What is a definite integral? A **definite integral** is the signed area between the graph of a function and the horizontal axis, over an interval:

$$
\int_a^b f(x)\, dx
$$

The idea is old. Greek mathematicians found areas by filling a shape
with more and more simple pieces, a method now called exhaustion, and
Archimedes used it on the circle and on the parabola. Calculus takes the
same idea to its limit, with pieces that become as thin as you like.

The same integral also answers a second question, and in the sciences it
is usually the more important one. An integral adds up **small
contributions**, so it gives you the total when you know the rate.

## How is the integral a limit of sums?

To find the area, you split the interval into many thin strips, replace
each strip with a rectangle, and add up the areas. Then you let the
number of strips grow while they get thinner. The integral is the value
that these sums approach.

### How do you approximate an area with rectangles?

You want the area under $f(x) = x^2$ between 0 and 1. With two strips of
width 0.5, and the height of each rectangle taken at its right-hand
edge, the heights are $0.25$ and $1$. The areas are $0.125$ and $0.5$,
which add up to $0.625$.

With four strips of width 0.25 the heights are $0.0625, 0.25, 0.5625$
and $1$. The areas are $0.0156, 0.0625, 0.1406$ and $0.25$, which add up
to $0.469$. The true area is $\frac{1}{3}$, about $0.333$, and the
approximations come down toward it as the strips get thinner.

## What is signed area?

The integral is **signed**. A region above the axis counts as positive
and a region below it counts as negative, so a curve that crosses the
axis gives you the difference between the two.

For example, $\int_{-1}^{1} x\, dx = 0$, because the region above the
axis and the region below it have the same area and cancel exactly.

### How do you calculate signed area?

You want $\int_{-2}^{2} (x - 1)\, dx$. The line $y = x - 1$ is below the
axis from $-2$ to $1$ and above it from $1$ to $2$. Below the axis there
is a triangle with base 3 and height 3, whose area is $4.5$. Above it
there is a triangle with base 1 and height 1, whose area is $0.5$. The
integral is $0.5 - 4.5 = -4$, and the negative sign tells you that more
of the region lies below the axis than above it.

## How is the integral a total?

The other way to read an integral is the one the sciences use most. If
$f(t)$ is a **rate**, an amount per unit of time, then
$\int_{t_1}^{t_2} f(t)\, dt$ is the total amount that builds up between
the two times. From a flow of charge you get the charge delivered, and
from a flow of water you get the volume delivered. From the rate at
which a reaction uses up a substance you get the amount used up.

Both readings are the same calculation. In a very short time $dt$ the
amount added is the rate multiplied by $dt$, and that is also the area
of a thin strip under the graph of the rate. Adding up the strips gives
the total, so you can find a total that nobody measured directly, as
long as you know the rate.

### How do you find a charge from a current?

A current of $I(t) = 2 + t$ amperes, with $t$ in seconds, flows for 4
seconds. You need a function whose derivative is $2 + t$, which is
called an **antiderivative**, and $2t + \frac{t^2}{2}$ is one. The
charge is its value at the end minus its value at the start:

$$
Q = \int_0^4 (2 + t)\, dt = \left[2t + \frac{t^2}{2}\right]_0^4 = 8 + 8 = 16 \text{ C}
$$

The units work out as well, because an ampere multiplied by a second is
a coulomb.

## What are the trapezoid and midpoint rules?

Sometimes you cannot find an antiderivative, and then you approximate.
Two standard ways are the trapezoid rule and the midpoint rule.

The **trapezoid rule** replaces each strip with a trapezoid instead of a
rectangle. The **midpoint rule** uses a rectangle with the height of the
curve at the middle of the strip. Both get better as you add strips. For
a smooth curve the midpoint rule usually misses by about half as much as
the trapezoid rule, and in the opposite direction.

### How do you use the trapezoid rule?

You want $\int_0^2 x^2\, dx$ with three strips of width $\frac{2}{3}$.
The heights at the edges of the strips are $0$, $\frac{4}{9}$,
$\frac{16}{9}$ and $4$. Each trapezoid has an area equal to its width
times the average of its two heights, so the rule gives
$\frac{2}{3}(0.222 + 1.111 + 2.889) = \frac{2}{3}(4.222) = 2.81$.

The exact answer is $\frac{8}{3} = 2.67$, so the rule comes out a little
high. It always does for a curve that bends upward like this one,
because the straight top of every trapezoid lies above the curve. The
midpoint rule with the same three strips gives $2.59$, a little low, and
more strips bring both of them closer to the exact value.

## What is the indefinite integral?

The **indefinite integral** is the whole family of antiderivatives of a
function:

$$
\int f(x)\, dx = F(x) + C
$$

The $C$ is the **constant of integration**. The derivative of a constant
is zero, so if you add any number to an antiderivative, you get another
antiderivative of the same function. The $C$ stands for all of those
choices.

The results you need most often are the **power rule**,
$\int x^n\, dx = \frac{x^{n+1}}{n+1} + C$ for $n \ne -1$, and
$\int \frac{1}{x}\, dx = \ln|x| + C$. You can also integrate a sum one
term at a time, and you can move a constant factor out in front of the
integral.

## What if an integral has no elementary answer?

Some functions have no antiderivative that you can write down with
ordinary functions. $\int e^{-x^2}\, dx$ is the famous example.
Mathematicians gave it a name of its own instead: the **error function**
is this integral from 0 to $x$, multiplied by $\frac{2}{\sqrt{\pi}}$.
The bell curve of the normal distribution leads to the same integral.

The definite integral still exists, and you can calculate it to any
accuracy you like with numerical methods. That is how a computer works
out probabilities for the normal distribution.

## Where do the sciences need integrals?

In physics, the work done by a force that varies with position is
$\int F\, dx$, the impulse is $\int F\, dt$, the charge is
$\int I\, dt$, and the energy stored in a capacitor is $\int V\, dq$.

In chemistry, the integral of the rate of a reaction is the amount of
product made, and the integral of the rate at which heat is given off is
the total heat released.

In biology, the integral of a growth rate is the increase in the
population over that time. The integral of the population itself answers
a different question. If you integrate the number of animals over a
number of days you get animal-days, and multiplying that by what one
animal eats in a day gives you the food they need.

## Your turn

**What is the value of $\int_0^3 2x\, dx$?** It is the area of a
triangle with base 3 and height 6, which is 9. The antiderivative $x^2$
gives the same answer, $9 - 0 = 9$.

**Why is $\int_{-1}^{1} x\, dx$ equal to zero?** Because the region
above the axis and the region below it have the same area, and they
cancel exactly.

**A current of 3 A flows for 5 seconds. How much charge passes?** It is
$Q = \int_0^5 3\, dt = 3 \times 5$, which is 15 coulombs.

**Why does the indefinite integral need a constant of integration?** Because the derivative of a constant is zero, so adding any constant to an antiderivative gives another antiderivative of the same function.

**What is the indefinite integral of $x^3$?** The power rule adds 1 to
the exponent and divides by the new one, so it is $\frac{x^4}{4} + C$.

## What to take away

A definite integral is the signed area between a curve and the axis over
an interval, and it is the value that sums of thinner and thinner strips
approach. The same integral adds up small contributions, so it turns a
rate into a total. An indefinite integral is the family of all the
antiderivatives of a function, which differ from each other only by a
constant.
