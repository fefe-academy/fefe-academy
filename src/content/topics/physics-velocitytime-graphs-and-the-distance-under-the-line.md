---
title: "Velocity–Time Graphs and the Distance Under the Line"
level: 2
subject: physics
unit: "B"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Here is a small piece of magic: draw the speed of a car against time, measure an area, and you get the distance it has traveled. See why it works, and get an equation for free."
---
A friend writes down the speed of a bus every second during a whole trip, but forgets to look at the distance. Is it lost? No. It's hidden in the list, in a place where you wouldn't think of looking: the space **under** the line.

## What does a velocity–time graph show?

Now the vertical axis is the velocity. The same line that meant one thing in a position graph means something else here, so always read the label on the axis first.

| Line | In a position–time graph | In a velocity–time graph |
| --- | --- | --- |
| flat | at rest | constant velocity |
| climbs steadily | constant velocity | constant acceleration |
| falls steadily | comes back at a constant velocity | slows down at a steady rate |
| on the horizontal axis | at the starting point | at rest |

The **slope** is now the acceleration:

$$
a = \frac{v_2 - v_1}{t_2 - t_1}
$$

## Why is the area the distance?

Start with an easy case. A bike goes at a steady 6 m/s for 10 s. It covers $6 \times 10 = 60$ m. Now look at the graph. Under the flat line there is a rectangle 6 high and 10 wide, and its area is also $6 \times 10$. That isn't a coincidence. Height times width is velocity times time.

![A velocity–time graph that climbs from 0 to 12 m/s in 4 s, stays flat until 14 s and falls to 0 at 20 s. The space under the line is shaded and split into a triangle, a rectangle and a triangle.](/figures/vtarea.svg)

What if the velocity changes? Cut the time into very thin slices. In each slice the velocity hardly changes, so it's almost a thin rectangle. Add them all up, and you get the whole area under the line. So this is always true:

**The area under a velocity–time graph is the displacement.**

The units agree: $\frac{\text{m}}{\text{s}} \times \text{s} = \text{m}$.

## How do you work out a trip?

**Example.** A subway train speeds up from 0 to 12 m/s in 4 s, keeps that velocity for 10 s, and brakes to a stop in 6 s.

1. First triangle: $\frac{4 \times 12}{2} = 24$ m.
2. Rectangle: $10 \times 12 = 120$ m.
3. Second triangle: $\frac{6 \times 12}{2} = 36$ m.
4. Total: $24 + 120 + 36 = 180$ m.

The accelerations are the slopes: $\frac{12}{4} = 3$ m/s² at the start and $\frac{-12}{6} = -2$ m/s² at the end.

## Can you get an equation from the area?

Suppose that a body starts at $v_0$ and accelerates steadily. Its line begins at $v_0$ and climbs. Split the area in two.

- A rectangle of height $v_0$ and width $t$: its area is $v_0\,t$.
- A triangle on top, of width $t$ and height $a\,t$, which is what the velocity has gained: its area is $\frac{1}{2}\,t \times a\,t = \frac{1}{2}\,a\,t^2$.

Together they give the displacement:

$$
\Delta x = v_0\,t + \frac{1}{2}\,a\,t^2
$$

You didn't have to believe it. You saw where each piece comes from. The one half is there because a triangle is half of a rectangle.

**Example.** A car at 10 m/s speeds up at 2 m/s² for 5 s.

$$
\Delta x = 10 \times 5 + \frac{1}{2} \times 2 \times 5^2 = 50 + 25 = 75 \text{ m}
$$

## What does a stone do when it falls?

Starting from rest, $v_0 = 0$ and only the triangle is left: $\Delta x = \frac{1}{2}\,a\,t^2$. With $a = 9.8$ m/s², a stone falls 4.9 m in the first second, 19.6 m in two and 44.1 m in three. In double the time it falls **four** times as far. To find the depth of a dry well, drop a pebble and count.

## What if the line goes below the axis?

Then the velocity is negative and the body is coming back. The area below the axis counts as negative. Add the areas with their signs, and you get the displacement. Add them without signs, and you get the distance.

Here is a way to choose between the two tools. If the question is "how far?", look for an area. If it is "how quickly does the speed change?", look for a slope. And if the line is curved, count the little squares of the graph paper under it. Each square is worth its height in m/s times its width in s. It sounds like a game for children, but engineers did exactly that before there were computers.

## Your turn

**What does a flat line mean in a velocity–time graph?** The velocity is constant. The body isn't at rest unless the line lies on the axis.

**What is the slope of a velocity–time graph?** The acceleration.

**What is the area under the line?** The displacement.

**A bike speeds up from 0 to 8 m/s in 5 s. How far does it go?** The area of the triangle: $\frac{5 \times 8}{2} = 20$ m.

**Why does the ½ appear in the equation?** The extra distance due to the acceleration is the area of a triangle, which is half of a rectangle.

## What to take away

In a velocity–time graph, the slope is the acceleration and the area under the line is the displacement. Split the area into rectangles and triangles and add them up. With constant acceleration, that area gives $\Delta x = v_0\,t + \frac{1}{2}a\,t^2$. Read the label on the axis before you read the line.
