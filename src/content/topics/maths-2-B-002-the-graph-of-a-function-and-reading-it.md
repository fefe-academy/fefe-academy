---
title: "The Graph of a Function, and Reading It"
level: 2
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A graph of a function is a picture of everything the rule does at once. This lesson is about reading it: where it starts, where it crosses, and how fast it climbs."
---

What can a graph show you about a function? Plot the points for $y = x^2$ and you get a curve, and plot the points for $y = 2x + 1$ and you get a straight line. In both cases the picture shows you, in one glance, everything the function does: where it is zero, what it does at the ends, and whether it is going up or coming down.

This lesson is about reading a graph the way you would read a map, and about the vocabulary that goes with that.

## What are the axes and the graph?

The graph of a function $f$ is the set of all points $(x, y)$ where $y = f(x)$. Every point on the graph has the property that if you read the $x$ value and then look at the $y$ value, the $y$ value is what the function gives for that $x$.

The **domain** is read off the horizontal axis as the range of $x$ values that appear, and the **range** is read off the vertical axis as the range of $y$ values that appear. The **intercepts** are where the graph crosses the axes, and the $x$-intercept is where $f(x) = 0$ and the $y$-intercept is where $x = 0$.

### How do you read a graph?

The graph of $y = x^2 - 4$ crosses the $x$-axis at $x = -2$ and at $x = 2$, and it crosses the $y$-axis at $y = -4$. The domain is all real numbers, because the parabola extends forever to the left and right, and the range is all real numbers from -4 upward, because the lowest point of the parabola is at $y = -4$.

$$
x^2 - 4 = 0 \Rightarrow x = \pm 2, \qquad f(0) = -4
$$

## What is the vertical line test?

There is a single test that tells you whether a graph is the graph of a function, and it is the **vertical line test**: if any vertical line drawn through the graph meets it in more than one point, then it is not the graph of a function.

The reason is exactly the definition. A vertical line is a set of points all with the same $x$. If it meets the graph twice, then that one $x$ value has two different $y$ values, which is two outputs for one input.

A circle fails the test, because a vertical line through its middle hits it twice. A sideways parabola fails it too. $y = x^2$ passes it, because a vertical line meets a parabola in at most one point.

## What are increasing, decreasing and turning points?

A graph shows you how the function behaves. It is **increasing** where it climbs as $x$ increases and **decreasing** where it falls. A **turning point** is where it changes direction, and that is either a **maximum** or a **minimum**.

For a parabola like $y = x^2 - 4$, the turning point is the vertex, and it sits at $(0, -4)$, and it is a minimum.

### How do you find the vertex of a parabola?

The graph of $y = x^2 - 4x + 1$. Completing the square gives $y = (x-2)^2 - 3$, and so the vertex is at $x = 2$, and the $y$ value there is $2^2 - 4(2) + 1 = 4 - 8 + 1 = -3$. The vertex is $(2, -3)$, and it is the lowest point of the curve.

$$
y = x^2 - 4x + 1 = (x-2)^2 - 3 \quad \Rightarrow \quad \text{vertex at } (2, -3)
$$

## What is the gradient of a graph?

The **gradient**, or **slope**, of a straight line is the change in $y$ for each unit of change in $x$. It is the answer to the question "how fast does this climb".

For two points $(x_1, y_1)$ and $(x_2, y_2)$ on a straight line, the gradient is

$$
m = \frac{y_2 - y_1}{x_2 - x_1}
$$

### How do you find a gradient from two points?

The line passes through $(1, 3)$ and $(4, 9)$. The change in $y$ is 9 minus 3, which is 6, and the change in $x$ is 4 minus 1, which is 3, and so the gradient is 6 over 3, which is 2.

$$
m = \frac{9-3}{4-1} = \frac{6}{3} = 2
$$

A gradient of 2 means the line climbs 2 units for every 1 unit to the right, and that is a real quantity with real units, like meters per second or dollars per kilogram.

## What is the equation of a line?

From the gradient you can build the whole line. The **gradient-intercept form** is $y = mx + c$, where $m$ is the gradient and $c$ is the $y$-intercept, and it is the form most used because you can read both features straight off the graph.

### How do you find the equation of a line?

A line passes through $(0, 4)$ and $(3, 10)$. The $y$-intercept is 4, so $c = 4$. The gradient is $(10 - 4)/(3 - 0) = 6/3 = 2$, so $m = 2$. The equation is $y = 2x + 4$, and you can check it at the second point: 2 times 3 plus 4 is 10.

$$
y = 2x + 4
$$

## What information does the shape of a graph carry?

The reason to be good at reading graphs is that the graph shows several things at once that a table hides. A table tells you the values at the points you happened to record. A graph tells you the values everywhere, including between the records.

A graph makes four things visible at a glance. The **intercepts** say where the function is zero. The **turning points** say where it stops going one way and starts going the other. The **steepness** says how fast it is changing. The **ends** say what the function does over a long range.

A good scientific graph is a picture of a function, and the smooth curve you draw through the points is a claim that the function behaves smoothly in between, and that claim is testable.

## How is the gradient a rate of change?

The gradient of a curve at a point is the gradient of the tangent line there, and it is the rate at which the function is changing at that moment. For a straight line the gradient is constant, and for a curve it varies, and the graph is the picture of that variation.

### How do you calculate average rate of change?

The height of a ball is measured at two times: 1.5 seconds after release it is 11.0 meters up, and 2.5 seconds after release it is 7.5 meters up. The average rate of change of the height over that interval is the change in height divided by the change in time, which is 7.5 minus 11.0, that is minus 3.5, divided by 1 second, which is minus 3.5 meters per second.

$$
\text{average rate of change} = \frac{7.5 - 11.0}{2.5 - 1.5} = -3.5 \text{ m/s}
$$

The negative sign is not a detail. It says the ball is falling, because its height is decreasing as time goes on. The rate of change of height is the negative of the speed, and that is worth knowing before you meet differentiation properly.

## What do plotting and scaling involve?

One practical piece of advice about drawing graphs. Always label the axes with the quantity and its unit, because a graph without units cannot be checked. Always think about the scale before you draw, because a badly scaled graph can make a flat trend look dramatic, and a well-scaled one shows the shape honestly.

Choose equal intervals on both axes if you want to read off a gradient directly, because only then is one unit on the page one unit of the quantity, and the reader has to be able to check what they are seeing.

## Your turn

**How do you read the domain of a function from its graph?** You look at the horizontal extent of the graph and take the set of $x$ values for which the graph exists.

**Does a circle pass the vertical line test?** No, because a vertical line through its center meets it in two points, so those two $y$ values would be two outputs for one input.

**What is the gradient of the line joining $(2, 5)$ and $(6, 11)$?** Six over four, which is 1.5.

**What is the $y$-intercept of $y = -3x + 7$?** Seven, because at $x = 0$ the function gives 7.

**A graph has its lowest point at $(1, -2)$. What is the turning point?** A minimum at $(1, -2)$, because it is the point where the graph changes from falling to climbing.

## What to take away

A graph is the picture of every pair $(x, f(x))$, and from it you read the domain, the range, the intercepts and the turning points. The vertical line test decides whether a graph is a function at all. The gradient of a line is the change in $y$ per unit change in $x$, and the equation $y = mx + c$ records both the gradient and the intercept.
