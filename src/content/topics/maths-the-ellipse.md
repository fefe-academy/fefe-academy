---
title: "The Ellipse"
level: 4
subject: maths
unit: "F"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A pin, a second pin, and a loop of string: that's how you draw the path of a planet. The equation of the ellipse, its foci, and what they can do."
---
In a whispering gallery, two people stand at two special spots, 20 meters apart, with their backs to each other. One of them whispers to the wall. In the middle of the room, nobody hears a thing. But the other one understands every word. The sound runs out in all directions, bounces off the curved wall, and, wherever it has hit, it comes together again at exactly one spot. The room's an ellipse, and the two of them are standing at its foci.

## Two pins and a string

Stick two pins into a board, put a loose string around them, and pull it tight with a pencil. What you draw is an **ellipse**: all the points $P$ for which the sum of the distances to two fixed points, the **foci**, is always the same:

$$
|PF_1| + |PF_2| = 2a
$$

![An ellipse drawn with two pins and a taut string, with the lengths a, b and c marked.](/figures/ellstring.svg)

- $2a$: major axis, $2b$: minor axis, $2c$: distance between the foci
- $a^2 = b^2 + c^2$

**Why this Pythagoras?** When the pencil's at the top of the short axis, both pieces of string are the same length, $a$. There, $a$ is a hypotenuse, with the legs $b$ and $c$.

## The equation

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1
$$

**Where does it come from?** $\sqrt{(x + c)^2 + y^2} + \sqrt{(x - c)^2 + y^2} = 2a$. Put one root on the other side, square, isolate, square again, and with $b^2 = a^2 - c^2$, everything falls into place.

**Example 1.** $\frac{x^2}{25} + \frac{y^2}{9} = 1$: $a = 5$, $b = 3$, $c = \sqrt{25 - 9} = 4$. Foci: $(\pm 4, 0)$. Check with the point $(4, 1.8)$: distances 1.8 and $\sqrt{64 + 3.24} = 8.2$. Together 10. Right.

**Example 2.** $\frac{x^2}{16} + \frac{y^2}{25} = 1$: now the **larger** number's under the $y$. The ellipse is standing up, and the foci are on the $y$-axis: $(0, \pm 3)$. The foci are always on the longer axis.

**Example 3.** $4x^2 + 9y^2 = 36$: divide by 36: $\frac{x^2}{9} + \frac{y^2}{4} = 1$. First make the right side into a 1.

## How round is it?

$$
e = \frac ca \qquad 0 \le e < 1
$$

The **eccentricity**: 0 is a circle, and close to 1, it's a cigar.

| Path | $e$ |
| --- | --- |
| Earth | 0.017 |
| Mars | 0.093 |
| Mercury | 0.206 |
| Halley's comet | 0.967 |

**Example 4.** With $e = 0.017$, the Earth's path looks like a circle. $a = 149.6$ million km, $c = 2.5$ million km. Closest: 147.1, farthest: 152.1. And in January, we're closest. So the seasons come from somewhere else, from the tilt of the axis.

**Example 5.** How much shorter is the minor axis then? $b = a\sqrt{1 - e^2} = 0.99986a$. And for Halley: $b = 0.255a$.

**Example 6.** A satellite is between 300 km and 2,100 km above the ground ($R = 6371$ km). $2a = 300 + 2100 + 2 \cdot 6371 = 15142$, $a = 7571$. $c = 7571 - 6671 = 900$. $e = 0.119$.

## Finding the equation

**Example 7.** Foci $(\pm 6, 0)$, and the sum of the distances is 20. $a = 10$, $c = 6$, $b = 8$: $\frac{x^2}{100} + \frac{y^2}{64} = 1$.

**Example 8.** Through $(3, 2)$, with $a = 5$ on the $x$-axis: $\frac{9}{25} + \frac{4}{b^2} = 1$: $b^2 = \frac{100}{16} = 6.25$.

**Example 9.** With a shifted center: $\frac{(x - 2)^2}{9} + \frac{(y + 1)^2}{4} = 1$: center $(2, -1)$. And $x^2 + 4y^2 - 6x + 16y + 9 = 0$: $(x - 3)^2 - 9 + 4(y + 2)^2 - 16 + 9 = 0$: $\frac{(x - 3)^2}{16} + \frac{(y + 2)^2}{4} = 1$.

## Mirror and area

![An ellipse with rays that leave one focus, bounce off the wall and all pass through the other focus.](/figures/ellmirror.svg)

The tangent at $P$ forms equal angles with the lines to both foci. So each ray from one focus goes to the other. And since all the ways have the same length, $2a$, all the sound arrives at the same time.

**Example 10.** The whispering room is 26 m long, and the two stand 20 m apart. Then $a = 13$, $c = 10$, and the width is $2b = 2\sqrt{69} = 16.6$ m. Each sound travels 26 m, so it takes $\frac{26}{343} = 0.076$ s.

**Example 11.** An ellipse is a circle that's been pressed flat: take the circle with the radius $a$ and multiply every height by $\frac ba$. So the area is $\pi a^2 \cdot \frac ba = \pi ab$. An elliptical table of 2 m by 1.2 m: $\pi \cdot 1 \cdot 0.6 = 1.88$ m². For the **perimeter**, there's no such simple formula, and that's annoyed mathematicians for 300 years.

## Your turn

**What's constant for all the points of an ellipse?** The sum of the distances to the two foci.

**How are $a$, $b$ and $c$ connected?** $a^2 = b^2 + c^2$.

**Where are the foci of $\frac{x^2}{9} + \frac{y^2}{25} = 1$?** At $(0, \pm 4)$.

**What's the eccentricity of a circle?** 0.

**What's the area of an ellipse with $a = 5$ and $b = 2$?** $10\pi$.

## What to take away

An ellipse is all the points whose distances to two foci add up to 2a. Its equation is x²/a² + y²/b² = 1, with a² = b² + c², and what leaves one focus arrives at the other.
