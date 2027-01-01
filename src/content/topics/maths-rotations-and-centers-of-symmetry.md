---
title: "Rotations and Centers of Symmetry"
level: 2
subject: maths
unit: "K"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Turn a figure around a point. Find the picture of a point after 90 and 180 degrees, find the center of a rotation, and see which shapes look the same upside down."
---
Look at the letters on this page. Turn the screen upside down, and most of them become nonsense. But not all. N is still N, S is still S, and Z is still Z. And the word SWIMS is still SWIMS. Turning isn't flipping, even if it looks like it at first. Every rotation has one point that stays completely still while everything else moves around it, and if you know that point, you know everything.

## Three things you need

For a **rotation**, you have to say:

1. the **center** $O$, the point that doesn't move,
2. the **angle**,
3. the **direction**. Counterclockwise counts as **positive**, and clockwise as negative.

Every point stays at the same distance from the center. So it travels along a circle. Points far out travel a long way, and points near the center hardly move.

![A triangle turned by 90 degrees counterclockwise around the origin. Dashed arcs join each corner to its picture, and two equal radii make a right angle at the center.](/figures/turntriangle.svg)

To draw it by hand, connect a corner to the center, measure the angle with a protractor, and mark the same distance with a compass. Do it for each corner.

## Around the origin

For the most important angles, there are little rules:

| Rotation around $(0, 0)$ | $(x, y)$ goes to |
| --- | --- |
| 90° | $(-y, \; x)$ |
| 180° | $(-x, \; -y)$ |
| 270° (or −90°) | $(y, \; -x)$ |
| 360° | $(x, \; y)$ |

**Example 1.** $A(4, 1)$: after 90° at $(-1, 4)$, after 180° at $(-4, -1)$, after 270° at $(1, -4)$. All of them are $\sqrt{17}$ from the center.

If you forget the rule, take the point $(1, 0)$ and turn your paper. After 90°, it has to be at $(0, 1)$. If your rule says something else, it's the wrong one.

**Example 2.** Around another center, go there first. Turn $P(7, 3)$ by 90° around $C(5, 2)$. From $C$ to $P$ it's $(2, 1)$. Turned: $(-1, 2)$. Starting from $C$ again: $(4, 4)$.

## Half a turn

A rotation by 180° has a name of its own: **point reflection**, or symmetry about a center. The center's the **midpoint** between every point and its picture. So

$$
P' = 2C - P
$$

**Example 3.** $P(1, 6)$ around $C(3, 4)$: $P'(6 - 1, \; 8 - 6) = (5, 2)$.

Here every line turns into a parallel one. That's why a parallelogram has a center of symmetry, where its diagonals cross. Turn it by half, and it lands on itself. It has no mirror line, however. Try it with paper, and you'll see.

## How many times does it fit?

Turn a figure once all the way around. How often does it look exactly as it did at the start? That number is its **order** of symmetry.

- A regular polygon with $n$ sides: order $n$. The smallest angle is $\frac{360°}{n}$.
- A parallelogram, an S and a playing card: order 2.
- A wind turbine: order 3.
- A circle: every angle works.
- Most things in the world: order 1, which means only after a full turn.

**Example 4.** Which rotations take a regular hexagon to itself? 60°, 120°, 180°, 240°, 300° and 360°. And a regular pentagon? Multiples of 72°. Is 180° one of them? $180 \div 72 = 2.5$. No. So a pentagon has no center of symmetry in the sense of half a turn. Only the ones with an even number of sides do.

## Where was the center?

Somebody shows you a figure and its turned copy. Where's the center? It's just as far from $A$ as from $A'$, so it's on the perpendicular bisector of $AA'$. The same goes for $B$ and $B'$. Draw both bisectors, and **where they cross** is the center.

![Two flags, one the turned copy of the other. The perpendicular bisectors of the segments AA' and BB' cross at the center of the rotation.](/figures/findcenter.svg)

**Example 5.** $A(0, 2)$ went to $A'(4, 2)$ and $B(0, 0)$ went to $B'(2, 2)$. The bisector of $AA'$ is $x = 2$. For $BB'$, the midpoint's $(1, 1)$, and the perpendicular line has the slope $-1$: $y = -x + 2$. So at $x = 2$, $y = 0$: the center's $(2, 0)$. Check: from there, $A$ is at $(-2, 2)$ and $A'$ at $(2, 2)$. Both are $\sqrt{8}$ away, and the angle's 90°, clockwise.

## One after the other

Two rotations around the same center: just add the angles. 90° and then 130° makes 220°. And 200° and then 250° makes 450°, which is the same as 90°.

With different centers, it gets exciting. Two half-turns around two different points make a **translation**, by twice the vector between the centers. It's hard to believe until you've tried it with a pencil on your desk.

## Your turn

**What do you need to describe a rotation?** The center, the angle and the direction.

**Where does (3, −2) go in a 180° rotation around the origin?** To (−3, 2). Both signs change.

**Where does (5, 0) go after a 90° turn around the origin?** To (0, 5), since counterclockwise is positive.

**What's the order of a square's rotational symmetry?** 4. It fits after 90°, 180°, 270° and 360°.

**How do you find the center of a rotation?** Draw the perpendicular bisectors of two segments that connect points with their pictures. They cross at the center.

## What to take away

A rotation needs a center, an angle and a direction, with counterclockwise positive. Around the origin, 90° turns (x, y) into (−y, x), and 180° into (−x, −y). The center lies on every perpendicular bisector between a point and its picture.
