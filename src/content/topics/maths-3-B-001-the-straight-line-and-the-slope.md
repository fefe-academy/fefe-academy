---
title: "The Straight Line and the Slope"
level: 3
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two points fix a line, and the slope says how fast it climbs. That single number is the beginning of nearly all of the mathematics of change."
---
What does the slope of a straight line tell you? It tells you how many
units the line climbs for every unit you move to the right. A line with
a slope of 2 climbs 2 units for each step of 1, and a line with a slope
of $-2$ falls by 2. The slope and a single point are enough to fix the
whole line.

A straight line is also the simplest useful **function**. A function is
a rule that takes one number in and gives one number out, and the set of
numbers it accepts is called its **domain**. For a line, the rule is one
multiplication and one addition. The slope is a **rate of change**, and
much of physics is about rates of change, so the straight line is a good
place to start.

## How do two points give one slope?

A straight line through two points, $(x_1, y_1)$ and $(x_2, y_2)$, has a
slope that you find by dividing the vertical change by the horizontal
change:

$$
m = \frac{y_2 - y_1}{x_2 - x_1}
$$

The vertical change is called the **rise** and the horizontal change is
the **run**, so the slope is the rise over the run. Its units are the
units of the rise divided by the units of the run. On a graph of
kilometers against hours, the slope is in kilometers per hour. When both
axes use the same unit, as with the rise and the run of a road, the
units cancel and the slope is a plain number.

### How do you calculate the slope of a line?

Two points on a line are $(2, 5)$ and $(7, 11)$. The rise is
$11 - 5 = 6$ and the run is $7 - 2 = 5$, so the slope is 6 divided by 5,
which is 1.2.

If you take the points in the other order, the rise is $5 - 11 = -6$ and
the run is $2 - 7 = -5$. The answer is the same, because a negative
number divided by a negative number is positive. The order of the points
does not matter, as long as you use the same order for the rise and for
the run.

## How do you write the equation of a line?

The slope and one point are enough to write the line down. The most
common way is the **slope-intercept form**:

$$
y = mx + b
$$

Here $m$ is the slope and $b$ is the **intercept**, the height at which
the line crosses the vertical axis. You find it by putting $x = 0$.
Another form, the **point-slope form**, is useful when you know the
slope and any one point of the line:

$$
y - y_1 = m(x - x_1)
$$

A third form, the **general form**, puts everything on one side, and it
can describe vertical lines too:

$$
Ax + By + C = 0
$$

### How do you find the equation of a line?

You want the line through $(1, 4)$ and $(4, 13)$. The slope is
$\frac{13 - 4}{4 - 1} = \frac{9}{3} = 3$. The intercept comes from the
point-slope form with $x_1 = 1$ and $y_1 = 4$:

$$
y - 4 = 3(x - 1) \quad \Rightarrow \quad y = 3x + 1
$$

You can check it with the other point. At $x = 4$ the line gives
$3 \times 4 + 1 = 13$, as it should.

## What are the slopes of vertical and horizontal lines?

A **vertical** line has the same $x$ at every point, so the run is zero
and the slope is undefined. Its equation is $x = a$, where $a$ is that
value. A **horizontal** line has the same $y$ at every point, so the
rise is zero and the slope is 0. Its equation is $y = b$.

A slope of 0 means that nothing changes as $x$ changes, and a large
slope means that a small step in $x$ makes a big difference. On a graph
of temperature against time, a slope of 0 is a steady temperature, and a
slope of 2 degrees per minute is a warming of 2 degrees every minute.

## What are parallel and perpendicular lines?

Two different lines are **parallel** when they have the same slope, and
then they never meet. Two lines are **perpendicular** when they meet at
a right angle, and then their slopes multiply to $-1$, so a line
perpendicular to one of slope $m$ has a slope of $-\frac{1}{m}$. The
reason is that a quarter turn swaps the rise and the run and changes the
sign of one of them. The rule only works when neither line is vertical.
A horizontal line and a vertical line are perpendicular as well, but the
vertical one has no slope to multiply.

### How do you find a perpendicular through a point?

You want the line through $(2, 1)$ that is perpendicular to the line
$y = 3x + 7$. The original slope is 3, so the perpendicular slope is
$-\frac{1}{3}$. The point-slope form gives:

$$
y - 1 = -\frac{1}{3}(x - 2) \quad \Rightarrow \quad y = -\frac{1}{3}x + \frac{5}{3}
$$

## How do you find the distance between two points?

The distance between two points uses the same two differences as the
slope. It is the hypotenuse of a right triangle whose legs are the run
and the rise:

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

That is the Pythagorean theorem. The slope divides one difference by the
other, and the distance combines their squares.

### How do you calculate the slope and the distance together?

The points are $(1, 2)$ and $(4, 8)$. The slope is
$\frac{8 - 2}{4 - 1} = \frac{6}{3} = 2$, and the distance is
$\sqrt{3^2 + 6^2} = \sqrt{45} = 6.7$ units.

## How is the slope a rate of change?

If you plot a car's position along a road in kilometers against the time
in hours, the slope of the graph is the car's speed in kilometers per
hour. A car that covers 60 km in 1.5 hours at a steady speed has a slope
of $\frac{60}{1.5} = 40$ km/h.

The same idea turns up all over physics and chemistry. The slope of a
graph of velocity against time is the acceleration. The slope of a graph
of force against extension is the spring constant. In a titration, the
slope of the curve tells you how fast the pH changes as you add the
solution.

A line also lets you work out a value for any $x$. If the equation is
$y = 2x + 3$, then $y$ is 23 at $x = 10$ and $-5$ at $x = -4$. A line
carries on forever in both directions, so it will give you negative
values even when they make no sense for the quantity you are describing.

The points where the line crosses the axes are often the interesting
ones. It crosses the vertical axis at the intercept $b$. To find where
it crosses the horizontal axis you put $y = 0$, which gives
$x = -\frac{b}{m}$, and that is the value at which the quantity you are
plotting reaches zero.

A line can also convert between two scales. A temperature of $C$ degrees
Celsius is the same as $F$ degrees Fahrenheit, where $F = 1.8C + 32$.
The slope says that a change of 1 Celsius degree is a change of 1.8
Fahrenheit degrees, and the intercept says that $0^\circ$ on the Celsius
scale is $32^\circ$ on the Fahrenheit scale.

## Your turn

**What is the slope of the line through $(0, 3)$ and $(4, 11)$?** It is
$\frac{11 - 3}{4 - 0} = \frac{8}{4} = 2$, so the line climbs 2 units for
every step of 1.

**Why is the slope of a vertical line undefined?** Because the run is
zero, and dividing by zero has no meaning.

**A line has a slope of 4 and passes through $(0, -3)$. What is its
equation?** It is $y = 4x - 3$, because the intercept is the value of
$y$ when $x$ is zero.

**What is the slope of a line perpendicular to one of slope $-2$?** It
is $\frac{1}{2}$, because the two slopes must multiply to $-1$.

**Two points are $(2, 7)$ and $(6, 9)$. What is the distance between them?** It is $\sqrt{4^2 + 2^2} = \sqrt{20} = 4.47$ units.

## What to take away

A straight line is $y = mx + b$, where the slope $m$ is the rise over
the run and $b$ is where the line crosses the vertical axis. The slope
is a rate of change, and it carries the units of the vertical quantity
divided by those of the horizontal one. Parallel lines have the same
slope, and the slopes of two perpendicular lines multiply to $-1$ when
neither of them is vertical. The distance between two points uses the
same two differences as the slope, in a square root.
