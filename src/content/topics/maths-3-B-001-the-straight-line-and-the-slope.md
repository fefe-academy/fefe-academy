---
title: "The Straight Line and the Slope"
level: 3
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two points fix a line, and the slope says how fast it climbs. And that single number is the beginning of nearly all of the mathematics of change."
---
And a **function** is a rule that takes one number in and gives one number out, and the set of numbers it accepts is called its **domain**. And the straight line is the simplest useful function there is, because the rule turns out to be a single multiplication and a single addition.

And the number that measures the line is called the **gradient**, or the slope, and it answers one question: how many units up does the line climb for every unit you move along? And that question is the heart of everything that follows, because a gradient is a rate of change, and a rate of change is what physics is made of.

## Two points and one number

And a straight line through two points, $(x_1, y_1)$ and $(x_2, y_2)$, has a gradient that you find by dividing the vertical change by the horizontal change:

$$
m = \frac{y_2 - y_1}{x_2 - x_1}
$$

And the vertical change is called the **rise** and the horizontal change is the **run**, and the mnemonic is rise over run. And a gradient has no units, because it is a change in one quantity divided by a change in another and the units cancel, which is exactly what makes it comparable between two completely different situations.

### Worked calculation: the gradient of a line

And two points on a line are $(2, 5)$ and $(7, 11)$. And the rise is $11 - 5 = 6$ and the run is $7 - 2 = 5$, so the gradient is 6 over 5, which is 1.2.

And if the points had been given the other way round, $(7, 11)$ and $(2, 5)$, the rise would be $5 - 11 = -6$ and the run $2 - 7 = -5$, and the answer would be the same, because dividing two negatives gives a positive. And that is a useful check: a gradient does not depend on the order you take the points in.

## The equation of the line

And the gradient and one point are enough to write the line down, and the standard form is:

$$
y = mx + c
$$

And $m$ is the gradient and $c$ is the **intercept**, the point where the line crosses the vertical axis, and it is found by putting $x = 0$ and seeing what $y$ comes out as. And another form, the **point-gradient form**, is useful when you have one point and the gradient:

$$
y - y_1 = m(x - x_1)
$$

And a third form, the **general form**, puts everything on one side:

$$
Ax + By + C = 0
$$

### Worked calculation: the equation of a line

And you want the line through $(1, 4)$ and $(4, 13)$. And the gradient is $(13 - 4)/(4 - 1) = 9/3 = 3$. And the intercept comes from the point-gradient form with $x_1 = 1$ and $y_1 = 4$:

$$
y - 4 = 3(x - 1) \quad \Rightarrow \quad y = 3x + 1
$$

And you can check by putting the other point in: $3 \times 4 + 1 = 13$, which is right.

## Vertical, horizontal, and the two special gradients

And two gradients get special names because they turn up everywhere. And a **vertical** line has $x$ the same for every point, so the run is zero and the gradient is undefined, and its equation is $x = a$. And a **horizontal** line has $y$ the same for every point, so the rise is zero and the gradient is 0, and its equation is $y = b$.

And a gradient of $0$ means nothing changes as $x$ changes, and a large gradient means a great deal changes. And in a graph of temperature against time, a gradient of 0 is a plateau and a gradient of 2 degrees per minute is a warming of 2 degrees every minute.

## Parallel and perpendicular

And two lines are **parallel** when they have the same gradient and never meet, and two lines are **perpendicular** when they meet at a right angle, and their gradients multiply to $-1$. And that is a lovely fact, because the perpendicular to a gradient $m$ has gradient $-\frac{1}{m}$, and the perpendicular to a horizontal line is a vertical line, whose gradient is indeed the negative reciprocal of zero in the only sense that makes sense.

### Worked calculation: a perpendicular through a point

And you want the line through $(2, 1)$ that is perpendicular to the line $y = 3x + 7$. And the original gradient is 3, so the perpendicular gradient is $-\frac{1}{3}$. And the point-gradient form gives:

$$
y - 1 = -\frac{1}{3}(x - 2) \quad \Rightarrow \quad y = -\frac{1}{3}x + \frac{5}{3}
$$

## The distance between two points

And the gradient uses the same two numbers as the distance between the points, and the distance itself is the hypotenuse of a right triangle whose legs are the run and the rise:

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

And that is the Pythagorean theorem with the gradient's own ingredients, and it is worth seeing the two formulas together because they use the same two differences in different combinations.

### Worked calculation: distance and gradient together

And the points are $(1, 2)$ and $(4, 8)$. And the gradient is $(8 - 2)/(4 - 1) = 6/3 = 2$, and the distance is $\sqrt{3^2 + 6^2} = \sqrt{45} = 6.7$ units.

## The gradient as a rate of change

And this is where the line earns its place. And if a car's position along a road is measured in kilometers and its time in hours, then the gradient of the position against time graph is the speed in kilometers per hour. And a car that covers 60 km in 1.5 hours has a gradient of $60/1.5 = 40$ km/h.

And the same idea handles a whole family of physics problems. And the slope of a velocity against time graph is the acceleration, and the slope of a force against extension graph is the spring constant, and the slope of a titration curve near its steepest point is the rate at which pH changes when you add acid.

And the other thing a straight line is good for is reading a value off a graph. And if a line has equation $y = 2x + 3$, then at $x = 10$ the value of $y$ is 23, and at $x = -4$ it is $-5$, and the second of those is worth pausing on, because a line has no natural starting point and it happily produces negative values.

And the graph tells the same story visually. And the intercept $c$ is where the line crosses the vertical axis, and the point where it crosses the horizontal axis is found by putting $y = 0$, which gives $x = -c/m$, and that horizontal intercept is often the physically meaningful one, because it is the value at which the quantity you are plotting reaches zero.

And a line can also be read as a rule for converting between two scales. And if a thermometer in Celsius is $C$ and the same thermometer in Fahrenheit is $F$, then the two are joined by a straight line, and the gradient of that line and its intercept are what you need to convert a reading from one scale to the other.

## Your turn

**What is the gradient of the line through $(0, 3)$ and $(4, 11)$?** It is $(11 - 3)/(4 - 0) = 8/4 = 2$.

**Why is the gradient of a vertical line undefined?** Because the run is zero, and dividing by zero has no meaning, so there is no single rate of climb to report.

**A line has gradient 4 and passes through $(0, -3)$. What is its equation?** It is $y = 4x - 3$, because the intercept is the value of $y$ when $x$ is zero.

**What is the gradient of a line perpendicular to one of gradient $-2$?** It is $\frac{1}{2}$, because the two gradients must multiply to $-1$.

**Two points are $(2, 7)$ and $(6, 9)$. What is the distance between them?** It is $\sqrt{4^2 + 2^2} = \sqrt{20} = 4.47$ units.

## What to take away

A straight line is $y = mx + c$, and the gradient $m$ is the rise over the run and is a rate of change with no units of its own. And two points fix the line, and parallel lines share a gradient while perpendicular gradients multiply to $-1$. And the distance between two points uses the same two differences as the gradient, in a square root.
