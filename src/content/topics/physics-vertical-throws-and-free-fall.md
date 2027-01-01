---
title: "Vertical Throws and Free Fall"
level: 3
subject: physics
unit: "A"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Drop a stone, throw a ball upward, let something fall from a balloon. One acceleration, one direction and careful signs solve them all."
---
In 1971 an astronaut on the Moon dropped a hammer and a feather at the same time. They reached the ground together. On Earth the air spoils the experiment, but if the object is dense and doesn't fall for long, you can ignore it. Then all bodies fall with the same acceleration, whatever their mass: $g = 9.8$ m/s² downward.

## Which equations do you use?

The same as in any accelerated motion. Only the names change. Take the y-axis **upward** with zero at the ground. Then the acceleration is always $a = -g$, both when the object goes up and when it comes down:

$$
v = v_0 - gt \qquad y = y_0 + v_0 t - \frac{1}{2}gt^2 \qquad v^2 = v_0^2 - 2g(y - y_0)
$$

The situation decides the values:

| Situation | $y_0$ | $v_0$ |
| --- | --- | --- |
| dropped from a height $h$ | $h$ | $0$ |
| thrown up from the ground | $0$ | positive |
| thrown up from a terrace | $h$ | positive |
| thrown down from a terrace | $h$ | negative |

One equation covers all of them. You don't need a formula for going up and another for coming down.

## How does something fall when you drop it?

**Example 1.** A stone falls from a bridge 45 m high. How long does it take and how fast does it hit the water?

$y = 45 - 4.9t^2 = 0$, so $t = \sqrt{\frac{45}{4.9}} = 3.03$ s. $v = -9.8 \times 3.03 = -29.7$ m/s. The minus sign means downward. That is 107 km/h.

## What happens when you throw something up?

**Example 2.** You throw a ball upward at 14.7 m/s from the ground.

**Maximum height.** At the top, the velocity is zero for an instant: $14.7 - 9.8t = 0$, so $t = 1.5$ s. $y = 14.7 \times 1.5 - 4.9 \times 1.5^2 = 11.0$ m.

**Return.** $y = 0$: $14.7t - 4.9t^2 = 0$, so $t(14.7 - 4.9t) = 0$. $t = 0$ is the throw, and $t = 3$ s the return. It takes the same time to go up as to come down.

**Velocity on return.** $v = 14.7 - 9.8 \times 3 = -14.7$ m/s. The same speed, in the opposite direction.

This **symmetry** is valid between two points at the same height, whatever the height.

### Is the acceleration zero at the top?

The **velocity** is zero at the top. The acceleration is still 9.8 m/s² downward. If it were zero as well, the ball would stay there. Gravity never rests during the flight.

**Example 3. Two times for one height.** When is the ball at 9.8 m? $14.7t - 4.9t^2 = 9.8$ gives $t^2 - 3t + 2 = 0$, so $t = 1$ s, going up, and $t = 2$ s, coming down. Both solutions are real. Height 12 m gives no solution, because the ball never gets there.

## How do you solve a throw from a height?

**Example 4.** From a terrace 24.5 m high you throw a ball upward at 19.6 m/s. When does it reach the street?

$$
24.5 + 19.6t - 4.9t^2 = 0 \quad \Rightarrow \quad t^2 - 4t - 5 = 0 \quad \Rightarrow \quad t = 5 \text{ s}
$$

The other solution, $t = -1$ s, isn't valid, because the ball hadn't been thrown yet. Its velocity is $19.6 - 49 = -29.4$ m/s.

What if you throw it **down** at 19.6 m/s? $t^2 + 4t - 5 = 0$, so $t = 1$ s, and the velocity is $-19.6 - 9.8 = -29.4$ m/s. The same! The ball thrown upward comes back past the terrace at 19.6 m/s downward, and from there on both do the same thing.

## What if two bodies move at once?

**Example 5.** You drop a ball from 40 m, and at the same moment a friend throws another upward from the ground at 20 m/s. Where do they meet?

$$
y_1 = 40 - 4.9t^2 \qquad y_2 = 20t - 4.9t^2
$$

When you set them equal, $4.9t^2$ disappears: $40 = 20t$, and $t = 2$ s. The height is $40 - 19.6 = 20.4$ m. Since both have the same acceleration, they approach each other at a constant 20 m/s.

**Example 6. The balloon.** A sandbag comes loose from a balloon that is rising at 5 m/s, 60 m above the ground. The bag doesn't fall straight down from rest. It leaves with the velocity of the balloon, **upward**: $60 + 5t - 4.9t^2 = 0$, and $t = \frac{5 + \sqrt{25 + 1{,}176}}{9.8} = 4.05$ s.

## Your turn

**What is the acceleration of a ball at the highest point of its path?** It is $9.8$ m/s² downward, the same as during the rest of the flight. Only its velocity is zero.

**You throw a ball up at 12 m/s. With what velocity does it return to your hand?** $-12$ m/s: the same speed as at the start, pointing down, if air resistance can be ignored.

**Why can a problem about height have two valid times?** The body passes through that height once on its way up and again on its way down.

**An object comes loose from a helicopter that is rising. What is its initial velocity?** The velocity of the helicopter, upward. The object goes on rising for a moment before it starts to fall.

**Which falls faster in a vacuum, a stone of 1 kg or one of 10 kg?** They fall together. The acceleration of gravity doesn't depend on the mass.

## What to take away

With the axis upward, the acceleration is $-g$ during the whole flight. Choose the initial height and the sign of the initial velocity, and one equation describes the motion up and down. At the top the velocity is zero, and the acceleration isn't. Between two moments at the same height, the speed is the same and its direction is reversed. An object that comes loose keeps the velocity it had.
