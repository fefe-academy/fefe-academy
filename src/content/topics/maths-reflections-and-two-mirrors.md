---
title: "Reflections and Two Mirrors"
level: 2
subject: maths
unit: "K"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A mirror swaps left and right, and two mirrors make a turn or a slide. Learn the rules for reflected points and use them to find the shortest way."
---
Stand in front of a mirror and raise your right hand. Your reflection raises its left one. Now stand in a corner where two mirrors meet, and raise your right hand again. In the corner, somebody's looking at you who raises the **right** one, too. For the first time in your life, you're seeing yourself the way other people do. Two mirrors don't make twice as much mirror. They make something new.

## What a mirror does

A **reflection** needs only one thing: a line, the **axis**. For every point $P$, its picture $P'$ is straight across the line, just as far behind it as $P$ is in front of it. So the axis is the perpendicular bisector of $PP'$. Points on the axis stay where they are.

Lengths and angles don't change. But the **orientation** does. If you read the corners $A$, $B$, $C$ counterclockwise, then $A'$, $B'$, $C'$ go clockwise. No turning and no sliding can fix that. That's why a left glove never fits on the right hand, however you turn it.

| Mirror | $(x, y)$ goes to |
| --- | --- |
| x-axis | $(x, \; -y)$ |
| y-axis | $(-x, \; y)$ |
| line $y = x$ | $(y, \; x)$ |
| line $x = a$ | $(2a - x, \; y)$ |
| line $y = b$ | $(x, \; 2b - y)$ |

**Example 1.** $P(5, 2)$: in the x-axis $(5, -2)$, in the y-axis $(-5, 2)$, in $y = x$ it's $(2, 5)$.

**Example 2.** In the line $x = 3$: $(2 \cdot 3 - 5, \; 2) = (1, 2)$. It was 2 to the right of the mirror, and now it's 2 to the left.

## Mirror lines inside

If a figure lands on itself, the axis is one of its **lines of symmetry**. A rectangle has 2, a square 4, an equilateral triangle 3, a regular polygon $n$, a circle endlessly many. A parallelogram has none.

## Two parallel mirrors

Reflect in $x = 2$ and then in $x = 5$. $P(1, 4)$ goes to $(3, 4)$, and then to $(7, 4)$. Another one: $(0, 1) \to (4, 1) \to (6, 1)$. Each time, it moves 6 to the right. That's **twice the distance** between the mirrors.

Two parallel mirrors make a **translation**. It's what you see in an elevator with mirrors on both sides: an endless row of you, all the same distance apart, one from the front, one from the back.

## Two mirrors that cross

Reflect in the x-axis and then in the y-axis. $(x, y) \to (x, -y) \to (-x, -y)$. That's half a turn! And the mirrors cross at 90°.

![Left: two parallel mirrors, and a flag that is reflected twice and ends up shifted by twice their distance. Right: two mirrors crossing at 45 degrees, and a flag that ends up turned by 90 degrees.](/figures/twomirrors.svg)

In general: two mirrors that cross at an angle $\alpha$ make a **rotation by $2\alpha$** around the point where they cross.

**Example 3.** The mirrors $y = 0$ and $y = x$ cross at 45°. $(4, 1) \to (4, -1) \to (-1, 4)$. That's exactly what the rule for 90° says: $(-y, x)$.

**Example 4.** In a kaleidoscope, two mirrors make an angle of 60°. How many pictures do you see? They turn by 120° at a time, and with the mirrored ones in between, there are $360 \div 60 = 6$ of them around the center, the original included.

Two reflections bring the orientation back: flipped twice is like not flipped. Three reflections flip it again. In fact, **every** isometry of the plane can be made with at most three mirrors.

## The shortest way

**Example 5.** From $A(1, 3)$ you want to touch the x-axis and then go to $B(9, 5)$. Where should you touch it? Reflect $B$: $B'(9, -5)$. The straight line from $A$ to $B'$ is the shortest. Its slope's $\frac{-8}{8} = -1$, so $y = 4 - x$, and it crosses the axis at $(4, 0)$. The length's $\sqrt{64 + 64} \approx 11.3$.

Look at the angles: on both sides, they're 45°. A ray of light does the same when it hits a mirror. It "finds" the shortest way, without calculating anything. And so does a ball on a pool table if you don't give it any spin.

**Example 6.** A mirror only has to be **half** as tall as you, to see yourself from head to toe. Your picture's as far behind the mirror as you're in front of it. So the glass is halfway between your eyes and the picture, and there, everything's half as big. And it makes no difference how far away you stand. Measure it if you don't believe it.

## Your turn

**What's the axis for the points P and P'?** The perpendicular bisector of the segment between them.

**Where does (−3, 7) go if you reflect it in the x-axis?** To (−3, −7).

**And (2, 6) in the line y = x?** To (6, 2). The two numbers swap places.

**What do two parallel mirrors make?** A translation by twice the distance between them.

**Two mirrors cross at 30°. What do they make?** A rotation by 60° around the point where they cross.

## What to take away

A reflection keeps lengths and flips the orientation. Two parallel mirrors give a slide of twice their distance, and two crossing mirrors a turn of twice their angle. To find a shortest way with one touch, reflect the goal and draw a straight line.
