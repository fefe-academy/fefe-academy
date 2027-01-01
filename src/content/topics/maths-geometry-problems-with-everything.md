---
title: "Geometry Problems with Everything"
level: 5
subject: maths
unit: "I"
order: 11
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Houses, antennas, mirrors and shadows: problems that mix lines, planes, angles and distances. Learn to break them down into small steps that you already know."
---
An architect doesn't get problems that say "calculate the cross product". They get a roof, a chimney, a neighbor who complains about the shadow and a fire inspector who wants to know how far it is to the cable. Nobody tells them which formula to use. So they do what you'll do here: make a drawing, name the corners, and go from one small question to the next.

## The plan

1. **Draw** it, even if it's ugly, and set up coordinates in a smart way.
2. Write next to each object: point, direction, normal.
3. Break up the question: "For the shadow, I need the line. For the line, I need a direction."
4. Calculate. Check after each step.
5. Answer in words.

![A house with a slanted roof, a chimney and an antenna. Coordinate axes start at one corner, and the roof's normal is drawn as an arrow.](/figures/roofhouse.svg)

## A house

**Example 1.** A house: floor $A(0, 0, 0)$, $B(8, 0, 0)$, $C(8, 6, 0)$, $D(0, 6, 0)$ (in meters). The walls are 4 m high on the front side ($y = 0$) and 7 m at the back ($y = 6$). The roof contains $E(0, 0, 4)$, $F(8, 0, 4)$ and $H(0, 6, 7)$.

- **Roof plane:** $(8, 0, 0)\times(0, 6, 3) = (0, -24, 48)$, so $\vec n = (0, -1, 2)$: $-y + 2z = 8$.
- **Slope:** angle with the floor: $\cos\alpha = \frac2{\sqrt5}$: $26.6^\circ$.
- **Roof area:** $8\cdot\sqrt{36 + 9} = 53.7$ m².

**Example 2.** An antenna stands at $(4, 2)$ and goes up to a height of 9 m. Where does it go through the roof? $z = \frac{8 + 2}2 = 5$. So 4 m stick out. What's the distance from its tip to the roof? $\frac{|-2 + 18 - 8|}{\sqrt5} = 3.58$ m. That's less than 4, since the antenna isn't perpendicular to the roof.

**Example 3.** The sun shines in the direction $(1, 2, -2)$. Where does the shadow of the tip $(4, 2, 9)$ fall? On the roof: $(4 + t, 2 + 2t, 9 - 2t)$: $-2 - 2t + 18 - 4t = 8$: $t = \frac43$: $(5.33, 4.67, 6.33)$. Is that still on the roof? $x \le 8$, $y \le 6$: yes. So the shadow is $\sqrt{1.78 + 7.11 + 1.78} = 3.27$ m long, measured from the foot $(4, 2, 5)$.

Always ask: **is the point still on the object?** A plane's infinite, and a roof isn't.

## Mirrors

**Example 4.** A laser at $L(1, 2, 5)$ should hit the target $T(7, 4, 3)$ after one reflection on the floor $z = 0$. Where do you have to aim? Reflect the target: $T'(7, 4, -3)$. The line from $L$ to $T'$: $(1, 2, 5) + t(6, 2, -8)$: $z = 0$ at $t = \frac58$: $(4.75, 3.25, 0)$. The path's as long as $LT' = \sqrt{36 + 4 + 64} = 10.2$.

![A laser beam hits the floor and bounces up to a target. Below the floor, the mirrored target lies on the extended straight beam.](/figures/laserfloor.svg)

**Example 5.** The same with the slanted mirror $x + y + z = 3$, and a light ray that arrives with the direction $\vec v = (1, 0, 0)$. The reflected direction is $\vec v - 2\frac{\vec v\cdot\vec n}{|\vec n|^2}\vec n = (1, 0, 0) - \frac23(1, 1, 1) = \left(\frac13, -\frac23, -\frac23\right)$. Length 1 again ✓. That's exactly how computer games calculate reflections, millions of times per second.

## A pyramid

**Example 6.** Base $A(0, 0, 0)$, $B(6, 0, 0)$, $C(6, 6, 0)$, $D(0, 6, 0)$, tip $S(3, 3, 4)$.

- **Side edge:** $|AS| = \sqrt{34} = 5.83$.
- **Angle of the edge with the base:** $\sin\alpha = \frac4{\sqrt{34}}$: $43.3^\circ$.
- **Side face** $ABS$: normal $(6, 0, 0)\times(3, 3, 4) = (0, -24, 18)$, $(0, -4, 3)$: angle with the base $\cos\beta = \frac35$: $53.1^\circ$.
- **Between two neighboring faces:** $(0, -4, 3)$ and $(4, 0, 3)$: $\cos\gamma = \frac9{25}$: $68.9^\circ$ between the normals, so inside the pyramid $111.1^\circ$.
- **Volume:** $\frac13\cdot36\cdot4 = 48$.

**Example 7.** At what height do you have to cut the pyramid horizontally so that both parts have the same volume? The small one on top is similar: factor $k$ with $k^3 = \frac12$: $k = 0.794$: it's 3.17 high, so the cut's at a height of 0.83 m. Not even a quarter of the way up!

## A point on a line with a condition

**Example 8.** $A(1, 0, 0)$, $B(0, 1, 0)$, and $C$ on $r: (1, 1, t)$. For which $t$ is $ABC$ equilateral? $|AB|^2 = 2$, $|AC|^2 = 1 + t^2$, $|BC|^2 = 1 + t^2$: $t = \pm1$. For which is there a right angle at $C$? $(0, -1, -t)\cdot(-1, 0, -t) = t^2 = 0$: $t = 0$. For which is the area $\frac{\sqrt3}2$? $\overrightarrow{AB}\times\overrightarrow{AC} = (-1, 1, 0)\times(0, 1, t) = (t, t, -1)$: $\frac12\sqrt{2t^2 + 1} = \frac{\sqrt3}2$: $t = \pm1$ ✓.

**Example 9.** A cable car travels from $T(0, 0, 0.8)$ to $G(3, 2, 2)$ (in km). A power line runs from $(0, 2, 1.5)$ in the direction $(1, -1, 0)$. Is there at least 0.1 km between them? $\vec d = (3, 2, 1.2)$, $\vec e = (1, -1, 0)$: cross product $(1.2, 1.2, -5)$, length 5.28. $\overrightarrow{PQ} = (0, 2, 0.7)$: $2.4 - 3.5 = -1.1$: 0.208 km. Yes, it's allowed.

## If you're stuck

- Is there a **right angle** somewhere? Dot product.
- Is there an **area**? Cross product.
- Do you need a **point**? Take a general one with $t$.
- Is something **symmetric**? Put the origin there.
- Is the result possible? A distance can't be negative, and an antenna isn't 400 m long.

And if the first part of a problem went wrong, go on with your result anyway. The second part will still be judged on whether your way was right. An architect also has to go on building when one measurement is off.

## Your turn

**What's the first step in a problem with a solid?** A drawing with clever coordinates, and a name for every point.

**How do you find where a shadow falls?** Line through the tip with the sun's direction, cut with the plane. Then check if the point's still on the surface.

**How do you aim with a mirror?** Reflect the target in the mirror plane and aim at the mirror image.

**How do you get the angle between two side faces of a pyramid?** From the normals of both faces. Inside the solid, it may be the supplementary angle.

**You've found a point of the roof plane at $x = 12$, but the roof ends at 8. What then?** The shadow doesn't fall on the roof but next to it. You have to look on the ground.

## What to take away

Draw, name, and go in small steps. Each step is something you already know: a dot product for angles, a cross product for areas and normals, and a general point for everything else.
