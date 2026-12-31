---
title: "Horizontal Throws"
level: 4
subject: physics
unit: "A"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A bullet fired horizontally and one that is dropped reach the ground together. Separate the two motions and solve cliffs, planes and tables."
---
A marble rolls off a table at full speed while, at that very moment, another falls straight down from the edge. Which one touches the floor first? Almost everyone says the second, and almost everyone is wrong. They arrive together. The horizontal motion doesn't know that the marble is falling, and the fall doesn't know that the marble is moving forward.

## Which motions does it combine?

Without air resistance the only force is the weight, which is vertical. So:

- **Horizontal:** no acceleration. Uniform motion, $v_x = v_0$ all the time.
- **Vertical:** free fall from rest, with $a = -g$.

With the origin on the ground below the starting point, at a height $h$:

$$
\vec{r} = v_0 t\,\hat{\imath} + \left(h - \frac{1}{2}gt^2\right)\hat{\jmath} \qquad \vec{v} = v_0\,\hat{\imath} - gt\,\hat{\jmath}
$$

The only thing the two motions share is the **time**.

![A ball leaves the edge of a table. Its positions at equal times are marked. The horizontal steps are equal, and the vertical ones grow. Beside it, a ball that falls straight down is always at the same height.](/figures/horizontal-throw.svg)

## What three things do they always ask?

**The time of fall** comes from $y = 0$:

$$
t = \sqrt{\frac{2h}{g}}
$$

It depends only on the height. Neither the speed nor the mass matters.

**The range** is where it lands: $x = v_0\sqrt{\dfrac{2h}{g}}$.

**The velocity of impact** has two components, $v_x = v_0$ and $v_y = -\sqrt{2gh}$. Its magnitude is $\sqrt{v_0^2 + 2gh}$ and the angle below the horizontal, $\tan\alpha = \frac{|v_y|}{v_x}$.

**Problem 1.** A stone is thrown horizontally at 12 m/s from a cliff 35 m high.

$t = \sqrt{\frac{70}{9.8}} = 2.67$ s. $x = 12 \times 2.67 = 32.1$ m. $v_y = -26.2$ m/s, so $v = \sqrt{144 + 686} = 28.8$ m/s, at $\tan^{-1}\frac{26.2}{12} = 65.4°$ below the horizontal.

### Can you check the speed another way?

With energy: $\frac{1}{2}mv^2 = \frac{1}{2}mv_0^2 + mgh$ gives $v = \sqrt{v_0^2 + 2gh}$, the same. Energy gives you the speed at once, but not the direction or the time.

## What is the shape of the path?

Eliminate the time: $t = \frac{x}{v_0}$, so

$$
y = h - \frac{g}{2v_0^2}\,x^2
$$

It is a **parabola** with its vertex at the starting point. The faster the throw, the wider it is.

This equation is useful when you don't care about the time. For example, will the stone clear an obstacle? Put in its $x$ and compare the heights.

**Problem 2. The step.** A ball rolls off the top of a staircase at 2.5 m/s. Each step is 18 cm high and 28 cm deep. Which step does it hit first?

The corners of the steps lie on the line that goes down $\frac{18}{28}$ for each meter forward. The path is $\text{drop} = \frac{9.8}{2 \times 6.25}x^2 = 0.784x^2$. They cross when $0.784x^2 = 0.643x$, at $x = 0.82$ m. $\frac{0.82}{0.28} = 2.93$. It passes the corner of the second step, and lands on the **third**.

## What about dropping something from a plane?

A package that is dropped from a plane keeps the plane's velocity. It isn't left behind. It moves forward below the plane, always exactly under it, if there is no air resistance.

**Problem 3.** A plane at 60 m/s and 320 m of height must drop food on a boat. How far before the boat must it let go? What if the boat moves away at 8 m/s in the same direction?

$t = \sqrt{\frac{640}{9.8}} = 8.08$ s. With the boat at rest: $60 \times 8.08 = 485$ m. If the boat moves, use the relative speed: $52 \times 8.08 = 420$ m. The crew sees the target below the horizontal at an angle of $\tan^{-1}\frac{320}{420} = 37.3°$ at the moment of dropping.

**Problem 4. At a given angle.** A ball leaves a balcony horizontally at 9 m/s. After how long does its velocity make 45° with the horizontal? How far has it fallen? When $|v_y| = v_x$: $9.8t = 9$, $t = 0.918$ s, and it has fallen $4.9 \times 0.843 = 4.13$ m. Meanwhile it has advanced 8.27 m, exactly twice as much. When the velocity is at 45°, the horizontal distance is always double the fall.

## Your turn

**Why do a dropped ball and one thrown horizontally from the same height land together?** Their vertical motions are identical: both start with zero vertical velocity and have the same acceleration.

**What happens to the range of a horizontal throw if the height becomes four times as large?** It doubles, because the time of fall depends on the square root of the height.

**How does the horizontal component of the velocity change during the fall?** It doesn't change at all, since no horizontal force acts on the object if you ignore the air.

**A package falls from a plane that keeps flying straight. Where is it with respect to the plane?** Directly below it at every moment, because both have the same horizontal velocity.

**How do you find the direction in which the object hits the ground?** With the two components of the velocity at the end. The tangent of the angle is $\frac{|v_y|}{v_x}$.

## What to take away

A horizontal throw is a uniform motion forward together with a free fall from rest. They share only the time. The height decides how long it lasts, and the speed decides how far it goes. The path is a parabola, useful when the time doesn't matter. To find the impact, combine both components of the velocity. A dropped object keeps the velocity of whatever carried it.
