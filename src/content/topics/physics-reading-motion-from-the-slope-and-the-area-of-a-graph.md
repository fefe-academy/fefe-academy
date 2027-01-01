---
title: "Reading Motion from the Slope and the Area of a Graph"
level: 4
subject: physics
unit: "A"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A graph of velocity tells you the acceleration by its slope and the distance by its area. Learn to move between the three graphs without equations."
---
A plane's black box doesn't record sentences. It records curves: speed, height, acceleration, second by second. Investigators rebuild a flight by reading them. They look at how steep each curve is and how much area it encloses. With these two operations, slope and area, you can go from any graph of motion to the other two, even if no formula describes them.

## What does the slope tell you?

The slope of a graph is the derivative. So:

- The slope of $x$–$t$ is the **velocity**.
- The slope of $v$–$t$ is the **acceleration**.

$$
v = \frac{dx}{dt} \qquad a = \frac{dv}{dt}
$$

If the graph is a curve, draw the **tangent** at the point you are interested in and measure its slope with two points of the tangent that are far apart.

### What does the shape of $x$–$t$ tell you?

| $x$–$t$ graph | Motion |
| --- | --- |
| horizontal | at rest |
| straight and rising | constant positive velocity |
| straight and falling | constant negative velocity |
| curve that gets steeper | speeding up |
| curve that flattens | slowing down |
| maximum or minimum | stops for an instant and turns back |
| concave up | positive acceleration |
| concave down | negative acceleration |

A higher point on the graph doesn't mean faster. It means farther. Confusing height with slope is the most frequent mistake.

## What does the area tell you?

The area is the integral, which undoes the derivative:

- The area under $v$–$t$ is the **displacement**.
- The area under $a$–$t$ is the **change of velocity**.

$$
\Delta x = \int_{t_1}^{t_2} v\,dt \qquad \Delta v = \int_{t_1}^{t_2} a\,dt
$$

Areas **below** the time axis are negative. The object moves backward. If you add the areas with their signs, you get the displacement. If you add them all as positive, you get the distance traveled.

![A velocity-time graph that crosses the axis. The area above is marked as positive, forward, and the area below as negative, backward.](/figures/vt-signs.svg)

## How do you use it?

**Problem 1. A complete trip.** The velocity of a robot, in m/s, is this: it rises in a straight line from 0 to 6 between 0 and 3 s, stays at 6 until 7 s, goes down in a straight line to −4 at 12 s, and returns to 0 at 14 s.

**Accelerations.** The slopes: $\frac{6}{3} = 2$, then 0, then $\frac{-10}{5} = -2$, and at the end $\frac{4}{2} = 2$ m/s².

**When does it turn around?** When $v = 0$: from 7 s, at $-2$ m/s², it takes 3 s, so at $t = 10$ s. There the graph crosses the axis.

**Displacement and distance.**

| Interval | Shape | Area (m) |
| --- | --- | --- |
| 0 to 3 s | triangle | $\frac{3 \times 6}{2} = 9$ |
| 3 to 7 s | rectangle | $4 \times 6 = 24$ |
| 7 to 10 s | triangle | $\frac{3 \times 6}{2} = 9$ |
| 10 to 14 s | triangle below | $-\frac{4 \times 4}{2} = -8$ |

Displacement: $42 - 8 = 34$ m. Distance: $42 + 8 = 50$ m. The average velocity is $\frac{34}{14} = 2.43$ m/s, and the average speed is $\frac{50}{14} = 3.57$ m/s.

At the moment $t = 10$ s the velocity is zero, and the acceleration isn't. The robot stops for an instant on its way back.

**Problem 2. From $a$–$t$ to $v$–$t$.** A car starts at 5 m/s. Its acceleration is 3 m/s² for 4 s and then −2 m/s² for 6 s. $v(4) = 5 + 12 = 17$ m/s, $v(10) = 17 - 12 = 5$ m/s. It ends with its initial velocity, because the areas cancel. The displacement is the area of two trapezoids: $\frac{5 + 17}{2} \times 4 + \frac{17 + 5}{2} \times 6 = 44 + 66 = 110$ m.

### What if there is no formula at all?

Count squares. In a $v$–$t$ graph where each square is 1 s wide and 2 m/s high, each square is worth 2 m. If there are about 37 squares under the curve, the object has traveled about 74 m. You can also divide the area into thin trapezoids. That is exactly what a computer does with the data of an accelerometer.

**Problem 3. A jump on a scale.** Someone jumps from a sensor plate. The acceleration of their body rises from 0 to 12 m/s² and returns to 0 in the shape of a triangle that lasts 0.40 s. With what speed do they leave the ground, and how high do they jump? $\Delta v = \frac{0.40 \times 12}{2} = 2.4$ m/s. $h = \frac{2.4^2}{19.6} = 0.29$ m.

## Your turn

**What quantity do you read in the slope of a velocity-time graph?** The acceleration, because the slope is the change of velocity divided by the time.

**What does an area below the time axis mean in a velocity graph?** A negative displacement: during that time the object moved backward.

**In an $x$–$t$ graph, how do you recognize the moment at which the object turns back?** It is a maximum or a minimum, where the tangent is horizontal and the velocity is zero.

**How do you get the distance traveled from a velocity graph, and not the displacement?** Add all the areas as positive, both those above and those below the axis.

**What does the area under an acceleration graph give you?** The change of velocity during that interval. To know the final velocity you also need the initial one.

## What to take away

Go down from position to velocity to acceleration with slopes, and go up with areas. The area under the velocity is the displacement, with a minus sign below the axis, and that under the acceleration is the change of velocity. A crossing with the time axis in the velocity graph means a change of direction. If there is no formula, a tangent and some squares are enough.
