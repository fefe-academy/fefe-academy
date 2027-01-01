---
title: "Straight-Line Motion with Two Moving Bodies"
level: 4
subject: physics
unit: "A"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two objects, two clocks and accelerations of different signs. Learn to solve the demanding versions of the chase, and to ask whether the answer is possible."
---
A freight train appears around a bend, and the driver of a fast train sees it 400 meters ahead on the same track. The brakes are on at once. Will they crash? You can't answer by looking at where each will stop, because the slow train keeps moving and that helps. What matters is whether at some instant both are at the same point. In this lesson we work through that kind of question on the board.

## What is the general method?

1. A **drawing** with one origin, one positive direction and one clock.
2. A **table** with $x_0$, $v_0$, $a$ and the starting time of each body.
3. The two equations of position, and those of velocity.
4. The **condition**, in the form of an equation: meeting, $x_1 = x_2$; largest or smallest separation, $v_1 = v_2$.
5. The **interpretation**: are the times valid? Was each body still moving?

## Problem 1. Will the trains crash?

*The fast train travels at 40 m/s and brakes at 0.8 m/s². The freight train, 400 m ahead, moves in the same direction at a constant 15 m/s.*

$$
x_1 = 40t - 0.4t^2 \qquad x_2 = 400 + 15t
$$

Set them equal: $0.4t^2 - 25t + 400 = 0$. The discriminant is $625 - 640 = -15 < 0$. There is no solution, so they don't crash.

How close do they get? The separation is smallest when the speeds are equal: $40 - 0.8t = 15$, at $t = 31.25$ s. Then $x_2 - x_1 = 400 - 25 \times 31.25 + 0.4 \times 31.25^2 = 9.4$ m. It was close.

### Is there a faster way?

Use the motion **relative** to the freight train. Seen from it, the fast train approaches at 25 m/s and brakes at 0.8 m/s². It needs $\frac{25^2}{2 \times 0.8} = 390.6$ m to stop with respect to it. There are 400 m, so 9.4 m remain. One line.

$$
v_{\text{rel}}^2 - v_{0,\text{rel}}^2 = 2a_{\text{rel}}\,\Delta x_{\text{rel}}
$$

## Problem 2. Different starting times

*A stone is dropped from a cliff 80 m high. One second later, another is thrown downward so that both reach the ground together. With what speed was it thrown?*

The first: $t = \sqrt{\frac{2 \times 80}{9.8}} = 4.04$ s. The second has only 3.04 s:

$$
80 = v_0 \times 3.04 + 4.9 \times 3.04^2 \quad \Rightarrow \quad v_0 = \frac{80 - 45.3}{3.04} = 11.4 \text{ m/s}
$$

Use $t$ for the first and $t - 1$ for the second. Never use the same letter for two different stretches of time.

## Problem 3. The elevator

*An elevator goes up with an acceleration of 1.2 m/s². When its speed is 2.4 m/s, a screw falls from the ceiling, 2.7 m above the floor. How long does it take to hit the floor? How far has the screw moved, seen from the building?*

The floor comes up to meet the screw. Relative to the elevator, the screw starts from **rest** and falls with an acceleration of $9.8 + 1.2 = 11.0$ m/s²: $2.7 = 5.5t^2$, so $t = 0.70$ s.

Seen from the building, the screw leaves **upward** at 2.4 m/s: $\Delta y = 2.4 \times 0.70 - 4.9 \times 0.49 = -0.72$ m. It has fallen 0.72 m. In that time the floor has risen 1.98 m, and together they make 2.7 m.

![An elevator going up and a screw that falls from its ceiling. Arrows show the floor rising and the screw falling until they meet.](/figures/elevator.svg)

## Problem 4. Where the equation stops being valid

*A car at 30 m/s brakes at 6 m/s². A motorcycle, 100 m behind, travels at a constant 25 m/s. When does it reach the car?*

$x_c = 100 + 30t - 3t^2$ and $x_m = 25t$. Set them equal: $3t^2 - 5t - 100 = 0$, so $t = \frac{5 + \sqrt{1{,}225}}{6} = 6.67$ s. Is that right?

The car stops at $t = \frac{30}{6} = 5$ s. After that, its equation would make it go backward, which is false. The answer isn't valid. The car stops at $100 + \frac{900}{12} = 175$ m, and the motorcycle arrives at $\frac{175}{25} = 7$ s.

The difference is small here, but the first answer describes a car that reverses at 10 m/s. **Always check that each body is still doing what its equation says.**

## Your turn

**At what moment is the distance between two bodies that move along a line largest or smallest?** When their velocities are equal, because the derivative of their separation is the difference of the velocities.

**What does a negative discriminant tell you in a chase problem?** That the two bodies never meet. In a braking problem it is good news.

**You are in an elevator that accelerates upward and you drop a key. With what acceleration does it fall as you see it?** With $g + a$, because the floor also accelerates toward the key.

**How do you write the equation of a body that starts 3 s after the clock?** Replace $t$ with $t - 3$, and remember that it is valid only for $t \geq 3$ s.

**Why must you check the time at which a braking car stops?** After that moment the equation of motion would make it go backward. It is no longer valid, and the car stays where it stopped.

## What to take away

Use one origin and one clock for both bodies. They meet when the positions are equal, and they are at their closest or farthest when the velocities are. Looking at one from the other often reduces the problem to a single line. Finally, read the solutions: discard the times before the start, and check that nobody had already stopped.
