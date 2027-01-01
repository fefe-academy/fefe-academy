---
title: "Position, Velocity and Acceleration Graphs Together"
level: 3
subject: physics
unit: "A"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One trip gives three graphs, and each can be drawn from another. The slope takes you down the chain and the area takes you back up."
---
A delivery drone takes off, flies along a street, stops over a house and comes back. Its computer saves one number a hundred times a second: the position. From that single list you can work out its velocity at every moment, and even its acceleration, although nobody measured them. It's all hidden in the shape of the curve.

## How are the three graphs connected?

You know two facts already. Put them side by side.

- On a position–time graph, the **slope** is the velocity.
- On a velocity–time graph, the **slope** is the acceleration.

So you go **down** the chain with slopes: $x \to v \to a$. To go back **up**, you use areas.

- The **area** under a velocity–time graph is the displacement.
- The **area** under an acceleration–time graph is the change of velocity.

Areas below the axis count as negative.

![Three graphs, one under the other, with the same time axis. The position curve bends upward, becomes straight and then flattens. The velocity rises in a straight line, stays level and falls to zero. The acceleration is a positive block, then zero, then a negative block.](/figures/threegraphs.svg)

## What shapes should you expect?

| Motion | $x$–$t$ | $v$–$t$ | $a$–$t$ |
| --- | --- | --- | --- |
| at rest | level line | on the axis | on the axis |
| uniform | sloping straight line | level line | on the axis |
| speeding up forward | curve that gets steeper | line going up | level line above the axis |
| braking forward | curve that flattens | line going down to zero | level line below the axis |

The curve of an accelerated motion is a **parabola**, since $x$ depends on $t^2$. If it opens upward, like a cup, the acceleration is positive. If it opens downward, like a hill, it's negative.

## How do you draw all three?

**Example 1.** A tram starts from rest, speeds up for 5 s at $2\ \text{m/s}^2$, goes on for 10 s at constant speed and brakes to a stop in 4 s. Draw everything and find how far it went.

*Acceleration.* $+2$ for the first 5 s, then 0. During the braking it loses 10 m/s in 4 s: $-2.5\ \text{m/s}^2$.

*Velocity.* It climbs by $2 \times 5 = 10$ m/s, stays at 10, and falls to 0.

*Position.* Use the areas.

1. Triangle: $\frac{1}{2} \times 5 \times 10 = 25$ m.
2. Rectangle: $10 \times 10 = 100$ m.
3. Triangle: $\frac{1}{2} \times 4 \times 10 = 20$ m.

So the position goes from 0 to 25, to 125, to 145 m. It rises as a cup for 5 s, then as a straight line, and it ends as a hill that becomes level exactly when the tram stops.

Here is a good check. Where two pieces of the position graph meet, there can't be a corner. A corner would be a sudden change of slope, and so of velocity, and no tram can do that.

## What does it mean when the velocity crosses the axis?

**Example 2.** A ball rolls up a ramp. Its velocity is $v = 6 - 2t$, in m/s.

1. The slope is $-2$, so $a = -2\ \text{m/s}^2$ all the time, on the way up, at the top and on the way down.
2. It crosses the axis when $6 - 2t = 0$, at $t = 3$ s. There the ball **turns around**. On the position graph that's the top of the hill.
3. Area from 0 to 3 s: $\frac{1}{2} \times 3 \times 6 = 9$ m up.
4. From 3 to 5 s the area is below the axis: $\frac{1}{2} \times 2 \times (-4) = -4$ m.
5. After 5 s the ball is at $9 - 4 = 5$ m, but it has rolled $9 + 4 = 13$ m.

**Displacement** adds the areas with their signs. **Distance** adds them all as positive.

Many people think that at the top, where $v = 0$, the acceleration must be zero as well. Look at the graph. The velocity line crosses the axis without changing its slope. If the acceleration were zero up there, the ball would stay where it is for ever.

## Which questions should you ask a graph?

1. **What is on the vertical axis?** The same picture means very different things. A level line is "at rest" on one graph and "constant speed" on another.
2. **What does the slope mean here?** Divide the units: $\frac{\text{m/s}}{\text{s}} = \text{m/s}^2$, so it's an acceleration.
3. **What does the area mean?** Multiply the units: $\text{m/s} \times \text{s} = \text{m}$, so it's a displacement.
4. **Where does it cross the axis, and where does it change direction?**

The units tell you everything, even for graphs that you've never seen before.

## Your turn

**What does the slope of a position–time graph give you?** The velocity at that moment.

**And the area under an acceleration–time graph?** The change of velocity.

**What shape has the position graph of a car that speeds up?** A curve that gets steeper and steeper, part of a parabola that opens upward.

**The velocity is zero for an instant. Must the acceleration be zero too?** No. A ball at its highest point has zero velocity and still accelerates at 9.8 m/s² downward.

**How do you tell distance from displacement on a velocity graph?** For the displacement, the areas below the axis count as negative. For the distance, all of them count as positive.

## What to take away

The slope takes you from position to velocity and from velocity to acceleration. The area takes you back: from acceleration to the change of velocity, and from velocity to displacement. Where the velocity crosses the axis, the body turns around. The units tell you what a slope or an area means.
