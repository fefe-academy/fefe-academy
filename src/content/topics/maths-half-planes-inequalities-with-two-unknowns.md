---
title: "Half-Planes: Inequalities with Two Unknowns"
level: 3
subject: maths
unit: "E"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One inequality colors half of the plane. Several of them cut out a region, and that region shows every possible plan at a single glance."
---
You've got 24 to spend at the fair. A ride costs 3, and a hot dog costs 4. What can you do? Eight rides and nothing to eat. Or four rides and three hot dogs. Or six hot dogs, and then better no rides at all. There are dozens of plans. You could make a list. Or you could draw **one** picture with all of them in it.

## A line cuts the plane in two

$3x + 4y = 24$ is a line. On it are all the plans that cost exactly 24. What's with the other points? On one side, it's cheaper, and on the other, it's more expensive. So

$$
3x + 4y \le 24
$$

is a whole **half-plane**: everything on one side of the line, with the line.

![The line 3x plus 4y equals 24 with the side below it colored. Dots mark the plans with whole numbers of rides and hot dogs.](/figures/halfplane.svg)

To draw it:

1. Draw the **line**, with = instead of the inequality sign. Two points are enough, for example where it meets the axes: $(8, 0)$ and $(0, 6)$.
2. Solid line for $\le$ or $\ge$. **Dashed** line for $<$ or $>$, because then the border doesn't belong to it.
3. **Test one point** that isn't on the line. $(0, 0)$ is the easiest. $0 \le 24$ is true, so color the side with the origin.

**Example 1.** $2x - y > 4$. Line through $(2, 0)$ and $(0, -4)$, dashed. Test $(0, 0)$: $0 > 4$ is false. So color the **other** side.

**Example 2.** If you solve for $y$, you can see it right away. $y \le \dots$ is below the line, and $y \ge \dots$ is above it. $2x - y > 4$ becomes $-y > 4 - 2x$, so $y < 2x - 4$: below. Be careful with the minus. The sign turned.

**Example 3.** One letter's enough, too. In the plane, $x \ge 3$ is everything to the right of a vertical line. It doesn't matter that there's no $y$ in it. That only means that $y$ can be anything.

**Example 4.** If the line goes through the origin, like $y > 2x$, then $(0, 0)$ doesn't help, because it's on the line. Take $(1, 0)$: $0 > 2$ is false, so it's the other side.

## Several at once

A **system of inequalities** is the part that has all the colors. Draw each half-plane, and look where they overlap.

**Example 5.** $x \ge 0$, $y \ge 0$, $x + y \le 7$, $x + 2y \le 10$.

The first two say: top right quarter. The third cuts off a corner with the line from $(7, 0)$ to $(0, 7)$. The fourth cuts with the line from $(10, 0)$ to $(0, 5)$. A four-sided shape remains.

![A four-sided colored region in the first quarter, cut off by two lines. Its corners are at 0 0, 7 0, 4 3 and 0 5.](/figures/feasible.svg)

Its **corners** are the intersections of the lines: $(0, 0)$, $(7, 0)$, $(0, 5)$, and where $x + y = 7$ and $x + 2y = 10$ meet: $y = 3$, $x = 4$.

| Corner | $x + y \le 7$ | $x + 2y \le 10$ |
| --- | --- | --- |
| (7, 0) | 7 ✓ | 7 ✓ |
| (4, 3) | 7 ✓ | 10 ✓ |
| (0, 5) | 5 ✓ | 10 ✓ |
| (0, 7) | 7 ✓ | 14 ✗ |

The last row's a point where two lines meet, but it isn't a corner of the region. Always test.

**Example 6.** It can also be empty. $y > x + 1$ and $y < x - 1$: above one line and below another one that's parallel and deeper. Nobody can be in both. And a region can go on forever, as with $x \ge 0$, $y \ge x$.

## Why this is useful

**Example 7.** A baker has 12 kg of flour and 7 kg of butter. A tray of bread rolls takes 2 kg of flour and 0.5 kg of butter, and a tray of croissants takes 1 kg of each. $2x + y \le 12$, $0.5x + y \le 7$, both not negative. The corners: $(0, 0)$, $(6, 0)$, $(0, 7)$ and the intersection: $1.5x = 5$, $x = \frac{10}{3}$, $y = \frac{16}{3}$. Everything inside is possible. Everything outside isn't, however much she'd like it.

**Example 8.** What's the best plan? A tray of rolls brings 10, and croissants bring 15: profit $10x + 15y$. It can be shown that the best one is always at a **corner**. $(6, 0)$: 60. $(0, 7)$: 105. $\left(\frac{10}{3}, \frac{16}{3}\right)$: 113.3. So she makes a bit of both. Companies solve this kind of problem every night, with thousands of unknowns, to send trucks and planes around.

**Example 9.** Only whole numbers count at the fair, because nobody sells half a ride. So how many plans are there? Count the dots in the region: with no hot dog, 0 to 8 rides, that's 9 plans. With one, 0 to 6 rides, so 7. Then 6, 5, 3, 2 and 1. That makes 33 plans, and you can see all of them at once.

## Your turn

**Which side do you color for $x + y \ge 5$?** The side without the origin, because $0 \ge 5$ is false.

**When's the line dashed?** For $<$ and $>$, when the points on the line don't belong to it.

**Is $(2, 3)$ a solution of $4x - y < 6$?** $8 - 3 = 5 < 6$: yes.

**What's the solution of a system of inequalities?** The region where all the half-planes overlap.

**How do you find the corners of the region?** Intersect the border lines two at a time, and keep only the points that satisfy all the inequalities.

## What to take away

Draw the line, test a point, and color the right side. Several inequalities leave a region, and its corners are the most interesting points.
