---
title: "The Simplest Parabola"
level: 2
subject: maths
unit: "H"
order: 10
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Square every number and draw it: you get a curve that shows up in fountains, bridges and dishes. Learn what a does in y = ax², and how to move the curve around."
---
Throw a ball, look at the water of a fountain, point a flashlight at a wall at an angle. Shine a light into a satellite dish. You keep meeting the same curve, one that isn't a circle and isn't a half-circle either. Its formula is one of the shortest there are: take a number, and multiply it by itself.

## y = x²

| $x$ | −3 | −2 | −1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y = x^2$ | 9 | 4 | 1 | 0 | 1 | 4 | 9 |

Draw the points, and connect them with a smooth curve. Don't use a ruler, and don't make a sharp point at the bottom. Down there, it's round. That's the **parabola**.

- The lowest point, $(0, 0)$, is called the **vertex**.
- The y-axis is the **axis of symmetry**: $(-3)^2 = 3^2$, so left and right are mirror images.
- It falls on the left and rises on the right, and it gets steeper and steeper.

There's a quick way to draw it. From the vertex, go 1 across and 1 up. Then 1 across and **3** up. Then 1 across and **5** up. The steps are the odd numbers, because $1 = 1$, $1 + 3 = 4$, $1 + 3 + 5 = 9$.

## What does a do?

$$
y = ax^2
$$

Everything's multiplied by $a$, so the curve's stretched up or squashed down.

![Four parabolas with the vertex at the origin. 3x squared is narrow, x squared is in the middle, one fourth x squared is wide, and minus x squared opens downward.](/figures/fourparabolas.svg)

| $a$ | The parabola |
| --- | --- |
| $a > 0$ | opens up, and the vertex is a minimum |
| $a < 0$ | opens down, and the vertex is a maximum |
| $\lvert a \rvert > 1$ | narrower than $x^2$ |
| $\lvert a \rvert < 1$ | wider |

**Example 1.** $y = -\frac{1}{2}x^2$ opens down and it's wide. At $x = 4$: $y = -8$. The square comes first, and the $-\frac{1}{2}$ after that.

**Example 2.** Which parabola $y = ax^2$ passes through $(3, 18)$? $18 = 9a$, so $a = 2$. One point's enough.

## Moving it

**Up and down.** $y = x^2 + 3$: every point's 3 higher. The vertex is $(0, 3)$.

**Left and right.** $y = (x - 2)^2$. Where's the vertex now? It's where the parentheses are zero, at $x = 2$. So the curve has moved 2 to the **right**, although there's a minus. Everybody trips over that once. Think of it like this: $x$ has to be 2 before the same thing happens as before at 0. It's 2 later.

**Both.**

$$
y = a(x - h)^2 + k \qquad \text{vertex } (h, k)
$$

**Example 3.** $y = 2(x - 1)^2 - 5$: narrow, open upward, vertex $(1, -5)$. At $x = 3$: $2 \cdot 4 - 5 = 3$.

**Example 4.** $y = -(x + 4)^2 + 6$: open downward, vertex $(-4, 6)$. The highest value's 6.

**Example 5.** Backward: a parabola has the vertex $(3, 2)$ and passes through $(5, 10)$. $y = a(x - 3)^2 + 2$, and $10 = 4a + 2$, so $a = 2$.

## Parabolas around you

**Example 6.** The cable of a suspension bridge has almost the shape of a parabola. The towers are 200 m apart and the cable hangs from a height of 50 m above its lowest point. With the vertex as the origin, $50 = a \cdot 100^2$, so $a = 0.005$. At 40 m from the middle, the cable's $0.005 \cdot 1600 = 8$ m above its lowest point.

**Example 7.** A car's stopping distance at 50 km/h is about 12.5 m of braking on a dry road. The braking distance grows with the **square** of the speed: $s = av^2$, $a = \frac{12.5}{2500} = 0.005$. At 100 km/h, it isn't 25 m. It's $0.005 \cdot 10000 = 50$ m. Twice the speed, four times the distance. It's probably the most useful parabola that you'll ever meet.

And why are satellite dishes parabolas? All the rays that come in straight from above are reflected to one and the same point, the **focus**. The other way round, a lamp in the focus sends out a straight beam. That's what's in a flashlight and in old car headlights.

## What's different from a line?

With a straight line, each step to the right adds the same amount. With $x^2$, the steps get bigger: 1, 3, 5, 7. But look at how **they** grow: always by 2. That's the secret mark of a parabola. If you've got a table with equal steps in $x$, and the differences of the differences are always the same, then it's a parabola.

| $x$ | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| $y$ | 5 | 6 | 11 | 20 | 33 |

Differences: 1, 5, 9, 13. Differences of those: 4, 4, 4. So it's a parabola, and $a$ is half of that number, 2. Here it's $y = 2x^2 - x + 5$.

## Your turn

**What's the vertex of y = x² − 7?** (0, −7). The curve has moved 7 down.

**Where is the vertex of y = (x + 3)²?** At (−3, 0), where the parentheses are zero.

**Does y = −4x² open up or down?** Down, because a is negative. And it's narrow.

**Which is wider, y = 0.2x² or y = 5x²?** 0.2x². A small a makes the curve flat.

**At twice the speed, how much longer is the braking distance?** Four times as long, since it depends on the square of the speed.

## What to take away

y = ax² is a parabola with the vertex at the origin: a > 0 opens up, a < 0 opens down, and a big a makes it narrow. y = a(x − h)² + k moves the vertex to (h, k), and minus h means right.
