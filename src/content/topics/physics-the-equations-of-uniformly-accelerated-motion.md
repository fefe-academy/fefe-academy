---
title: "The Equations of Uniformly Accelerated Motion"
level: 3
subject: physics
unit: "A"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A plane speeds up on the runway, a car brakes at a light. Two equations describe both, and you can see where they come from in a simple graph."
---
A plane needs a certain speed to take off and a certain length of runway to reach it. An airport 100 meters too short is not an airport. Engineers calculate that length with the same equations that you are going to learn now. They describe every motion whose velocity changes at a steady rate, from a rocket leaving the ground to a bicycle that brakes.

## What is uniformly accelerated motion?

It is motion in a straight line with **constant acceleration**. In each second, the velocity changes by the same amount. The acceleration is that change divided by the time:

$$
a = \frac{v - v_0}{t}
$$

If $a = 2$ m/s², the velocity increases by 2 m/s every second. A car that starts from rest has 2 m/s after one second, 4 m/s after two and 6 m/s after three.

## What are the equations?

Isolate $v$ in the definition and you have the first one:

$$
v = v_0 + at
$$

The second gives the position:

$$
x = x_0 + v_0 t + \frac{1}{2}at^2
$$

### Where does the $\frac{1}{2}$ come from?

Draw the velocity against time. With constant acceleration, it is a sloping straight line. The **area** under that line is the distance traveled, since area is velocity times time.

The figure is a rectangle with a triangle on top. The rectangle has the base $t$ and the height $v_0$, and its area is $v_0 t$. The triangle has the base $t$ and the height $at$, the velocity gained. Its area is half of base times height: $\frac{1}{2}t \cdot at = \frac{1}{2}at^2$. There is your half.

![A velocity-time graph with a rising straight line. The area under it is divided into a rectangle of height v0 and a triangle of height at.](/figures/vt-area.svg)

### Is there an equation without time?

Isolate $t = \frac{v - v_0}{a}$ in the first equation and substitute it in the second. After simplifying:

$$
v^2 - v_0^2 = 2a\,\Delta x
$$

There is one more shortcut. Because the velocity grows steadily, its average is halfway between the first and the last: $\Delta x = \frac{v_0 + v}{2}\,t$.

## How do you choose the equation?

Make a list of what you know and what you want: $v_0$, $v$, $a$, $t$, $\Delta x$. Choose the equation that contains only one unknown.

**Example 1. The runway.** A plane starts from rest and accelerates at 2.5 m/s². It takes off at 270 km/h. How long does it need, in time and in runway?

$v = \frac{270}{3.6} = 75$ m/s, $v_0 = 0$.

$$
t = \frac{v - v_0}{a} = \frac{75}{2.5} = 30 \text{ s} \qquad \Delta x = \frac{v^2 - v_0^2}{2a} = \frac{5{,}625}{5} = 1{,}125 \text{ m}
$$

**Example 2.** A cyclist rides at 4 m/s and accelerates at 0.5 m/s² for 6 s. Find the final velocity and the distance.

$v = 4 + 0.5 \times 6 = 7$ m/s. $\Delta x = 4 \times 6 + \frac{1}{2} \times 0.5 \times 6^2 = 24 + 9 = 33$ m.

Check with the average: $\frac{4 + 7}{2} \times 6 = 33$ m.

## What does the sign of $a$ mean?

If the acceleration points in the **same direction** as the velocity, the object speeds up. If it points in the **opposite** direction, it slows down. In a problem of braking with positive velocity, $a$ is negative.

But a negative acceleration doesn't always mean braking. A car that moves backward, with negative velocity, and has a negative acceleration goes backward faster and faster. Compare the signs of $v$ and $a$: equal signs mean speeding up.

**Example 3.** A car at 20 m/s brakes at 5 m/s². $v = 20 - 5t$. It stops when $v = 0$, after 4 s, and it has traveled $20 \times 4 - \frac{1}{2} \times 5 \times 16 = 40$ m. What happens at $t = 6$ s? The equation says $v = -10$ m/s, but a car doesn't go backward because it brakes. The equation is valid only until the car stops.

## What do the graphs look like?

| Graph | Uniform motion | Uniformly accelerated motion |
| --- | --- | --- |
| $x$–$t$ | sloping straight line | parabola |
| $v$–$t$ | horizontal line | sloping straight line, slope $a$ |
| $a$–$t$ | zero | horizontal line |

In the $x$–$t$ graph, the parabola opens upward if $a$ is positive and downward if it is negative. It gets steeper as the object gains speed, because the slope of that graph is the velocity.

There is a nice pattern when an object starts from rest. In equal times it covers distances that grow like 1, 3, 5, 7… Galileo discovered it by letting balls roll down a ramp, and he measured the time with drops of water.

## Your turn

**What does an acceleration of 3 m/s² mean?** That the velocity changes by 3 m/s in each second.

**Which equation do you use if you don't know the time and nobody asks for it?** $v^2 - v_0^2 = 2a\,\Delta x$, which relates the velocities, the acceleration and the displacement.

**What does the area under a velocity-time graph represent?** The displacement. For accelerated motion it is a rectangle plus a triangle, which is why the formula has a $\frac{1}{2}$.

**An object starts from rest with constant acceleration. If the time doubles, what happens to the distance?** It becomes four times as large, because the distance depends on the square of the time.

**A body has $v = -6$ m/s and $a = -2$ m/s². Is it speeding up or slowing down?** It is speeding up. The velocity and the acceleration have the same sign, so it moves backward faster and faster.

## What to take away

With constant acceleration, the velocity is $v = v_0 + at$ and the position is $x = x_0 + v_0t + \frac{1}{2}at^2$. The area under the velocity graph explains the second. If the time doesn't appear, use $v^2 - v_0^2 = 2a\Delta x$. List what you know, choose the equation with a single unknown, and compare the signs of $v$ and $a$ to see whether the object speeds up or slows down.
