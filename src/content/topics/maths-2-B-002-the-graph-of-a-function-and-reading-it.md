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

Plot the points for $y = x^2$ and you get a curve. And plot the points for $y = 2x + 1$ and you get a straight line. And in both cases the picture shows you, in one glance, everything the function does: where it is zero, what it does at the ends, and whether it is going up or coming down.

And this lesson is about reading a graph the way you would read a map, and about the vocabulary that goes with that.

## The axes and the graph

And the graph of a function $f$ is the set of all points $(x, y)$ where $y = f(x)$. And so every point on the graph has the property that if you read the $x$ value and then look at the $y$ value, the $y$ value is what the function gives for that $x$.

And the **domain** is read off the horizontal axis as the range of $x$ values that appear, and the **range** is read off the vertical axis as the range of $y$ values that appear. And the **intercepts** are where the graph crosses the axes, and the $x$-intercept is where $f(x) = 0$ and the $y$-intercept is where $x = 0$.

### Worked calculation: reading a graph

And the graph of $y = x^2 - 4$ crosses the $x$-axis at $x = -2$ and at $x = 2$, and it crosses the $y$-axis at $y = -4$. And so the domain is all real numbers, because the parabola extends forever to the left and right, and the range is all real numbers from -4 upward, because the lowest point of the parabola is at $y = -4$.

$$
x^2 - 4 = 0 \Rightarrow x = \pm 2, \qquad f(0) = -4
$$

## The vertical line test

And there is a single test that tells you whether a graph is the graph of a function, and it is the **vertical line test**: if any vertical line drawn through the graph meets it in more than one point, then it is not the graph of a function.

And the reason is exactly the definition. And a vertical line is a set of points all with the same $x$. And if it meets the graph twice, then that one $x$ value has two different $y$ values, which is two outputs for one input.

And a circle fails the test, because a vertical line through its middle hits it twice. And a sideways parabola fails it too. And $y = x^2$ passes it, because a vertical line meets a parabola in at most one point.

## Increasing, decreasing and turning points

And a graph shows you how the function behaves. And it is **increasing** where it climbs as $x$ increases and **decreasing** where it falls. And a **turning point** is where it changes direction, and that is either a **maximum** or a **minimum**.

And for a parabola like $y = x^2 - 4$, the turning point is the vertex, and it sits at $(0, -4)$, and it is a minimum.

### Worked calculation: the vertex of a parabola

And the graph of $y = x^2 - 4x + 1$. And completing the square gives $y = (x-2)^2 - 3$, and so the vertex is at $x = 2$, and the $y$ value there is $2^2 - 4(2) + 1 = 4 - 8 + 1 = -3$. And so the vertex is $(2, -3)$, and it is the lowest point of the curve.

$$
y = x^2 - 4x + 1 = (x-2)^2 - 3 \quad \Rightarrow \quad \text{vertex at } (2, -3)
$$

## The gradient of a graph

And the **gradient**, or **slope**, of a straight line is the change in $y$ for each unit of change in $x$. And it is the answer to the question "how fast does this climb".

And for two points $(x_1, y_1)$ and $(x_2, y_2)$ on a straight line, the gradient is

$$
m = \frac{y_2 - y_1}{x_2 - x_1}
$$

### Worked calculation: gradient from two points

And the line passes through $(1, 3)$ and $(4, 9)$. And the change in $y$ is 9 minus 3, which is 6, and the change in $x$ is 4 minus 1, which is 3, and so the gradient is 6 over 3, which is 2.

$$
m = \frac{9-3}{4-1} = \frac{6}{3} = 2
$$

And a gradient of 2 means the line climbs 2 units for every 1 unit to the right, and that is a real quantity with real units, like meters per second or dollars per kilogram.

## The equation of a line

And from the gradient you can build the whole line. And the **gradient-intercept form** is $y = mx + c$, where $m$ is the gradient and $c$ is the $y$-intercept, and it is the form most used because you can read both features straight off the graph.

### Worked calculation: finding the equation of a line

And a line passes through $(0, 4)$ and $(3, 10)$. And the $y$-intercept is 4, so $c = 4$. And the gradient is $(10 - 4)/(3 - 0) = 6/3 = 2$, so $m = 2$. And so the equation is $y = 2x + 4$, and you can check it at the second point: 2 times 3 plus 4 is 10.

$$
y = 2x + 4
$$

## The shape of a graph carries information

And the reason to be good at reading graphs is that the graph shows several things at once that a table hides. And a table tells you the values at the points you happened to record. And a graph tells you the values everywhere, including between the records.

And so a graph makes four things visible at a glance. And the **intercepts** say where the function is zero. And the **turning points** say where it stops going one way and starts going the other. And the **steepness** says how fast it is changing. And the **ends** say what the function does over a long range.

And a good scientific graph is a picture of a function, and the smooth curve you draw through the points is a claim that the function behaves smoothly in between, and that claim is testable.

## The gradient as a rate of change

And the gradient of a curve at a point is the gradient of the tangent line there, and it is the rate at which the function is changing at that moment. And for a straight line the gradient is constant, and for a curve it varies, and the graph is the picture of that variation.

### Worked calculation: average rate of change

And the height of a ball is measured at two times: 1.5 seconds after release it is 11.0 meters up, and 2.5 seconds after release it is 7.5 meters up. And the average rate of change of the height over that interval is the change in height divided by the change in time, which is 7.5 minus 11.0, that is minus 3.5, divided by 1 second, which is minus 3.5 meters per second.

$$
\text{average rate of change} = \frac{7.5 - 11.0}{2.5 - 1.5} = -3.5 \text{ m/s}
$$

And the negative sign is not a detail. And it says the ball is falling, because its height is decreasing as time goes on. And the rate of change of height is the negative of the speed, and that is worth knowing before you meet differentiation properly.

## Plotting and scaling

And one practical piece of advice about drawing graphs. And always label the axes with the quantity and its unit, because a graph without units cannot be checked. And always think about the scale before you draw, because a badly scaled graph can make a flat trend look dramatic, and a well-scaled one shows the shape honestly.

And choose equal intervals on both axes if you want to read off a gradient directly, because only then is one unit on the page one unit of the quantity, and the reader has to be able to check what they are seeing.

## Your turn

**How do you read the domain of a function from its graph?** You look at the horizontal extent of the graph and take the set of $x$ values for which the graph exists.

**Does a circle pass the vertical line test?** No, because a vertical line through its center meets it in two points, so those two $y$ values would be two outputs for one input.

**What is the gradient of the line joining $(2, 5)$ and $(6, 11)$?** Six over four, which is 1.5.

**What is the $y$-intercept of $y = -3x + 7$?** Seven, because at $x = 0$ the function gives 7.

**A graph has its lowest point at $(1, -2)$. What is the turning point?** A minimum at $(1, -2)$, because it is the point where the graph changes from falling to climbing.

## What to take away

A graph is the picture of every pair $(x, f(x))$, and from it you read the domain, the range, the intercepts and the turning points. The vertical line test decides whether a graph is a function at all. And the gradient of a line is the change in $y$ per unit change in $x$, and the equation $y = mx + c$ records both the gradient and the intercept.
