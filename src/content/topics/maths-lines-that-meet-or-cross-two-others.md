---
title: "Lines That Meet or Cross Two Others"
level: 5
subject: maths
unit: "I"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Find a line through a point that touches two given lines, or the one that's perpendicular to both. Learn two methods that always work: two planes, or two unknown points."
---
You're hanging up a lamp between two wires that pass each other in the air without touching. The cord is supposed to run from one to the other, and it should go through a certain hook. Or it should be as short as possible. Or parallel to the curtain rod. Each of these is a line in space with two meeting points that you don't know. And the nice thing is that there are only two methods, and both of them always work.

## Method one: two planes

If a line goes through $P$ and touches $r$, then it lies in the plane of $P$ and $r$. If it touches $s$ too, it also lies in the plane of $P$ and $s$. So **it's the intersection of these two planes**.

**Example 1.** Through $P(1, 1, 1)$, touching $r: (0, 0, 2) + t(1, 0, 0)$ and $s: (0, 2, 0) + u(0, 0, 1)$.

Plane of $P$ and $r$: directions $(1, 0, 0)$ and $(1, 1, -1)$: normal $(0, 1, 1)$: $y + z = 2$. Plane of $P$ and $s$: $(0, 0, 1)$ and $(1, -1, 1)$: normal $(1, 1, 0)$: $x + y = 2$. Line: $\begin{cases} y + z = 2 \\ x + y = 2\end{cases}$. Finished.

![Two wires passing each other in the air, a hook at a point, and a cord through the hook that touches both wires.](/figures/lampcord.svg)

## Method two: two unknown points

Write a general point $R$ on $r$ (with $t$) and a general point $S$ on $s$ (with $u$). Turn the condition into equations for $t$ and $u$. This is longer but gives you the meeting points as well.

**Example 2.** The same problem: $R(t, 0, 2)$, $S(0, 2, u)$. $P, R, S$ on one line: $\overrightarrow{PR} = (t - 1, -1, 1)$, $\overrightarrow{PS} = (-1, 1, u - 1)$ parallel: the factor's $-1$: $t - 1 = 1$, $u - 1 = -1$: $t = 2$, $u = 0$. $R(2, 0, 2)$, $S(0, 2, 0)$. And $P$ is exactly in the middle.

Does there always have to be such a line? No. If the two planes are parallel, or if the line in the end runs parallel to $r$, it doesn't exist. So check whether the result really **touches** both.

## With a given direction

**Example 3.** Touching $r: (1, 0, 0) + t(1, 1, 0)$ and $s: (0, 0, 3) + u(1, 0, 1)$, parallel to $\vec v = (1, 2, -2)$. $R(1 + t, t, 0)$, $S(u, 0, 3 + u)$. $\overrightarrow{RS} = (u - 1 - t, -t, 3 + u) = k(1, 2, -2)$. $t = -2k$, $u = -2k - 3$; first: $-2k - 3 - 1 + 2k = k$: $k = -4$. $t = 8$, $u = 5$. $R(9, 8, 0)$, $S(5, 0, 8)$. Check: $\overrightarrow{RS} = (-4, -8, 8) = -4(1, 2, -2)$ ✓.

Three equations, three unknowns. With $k$ as the third unknown, it always works out.

**Example 4.** With planes: plane 1 contains $r$ and is parallel to $\vec v$, plane 2 contains $s$ and is parallel to $\vec v$. $(1, 1, 0)\times(1, 2, -2) = (-2, 2, 1)$: $-2x + 2y + z = -2$. $(1, 0, 1)\times(1, 2, -2) = (-2, 3, 2)$: $-2x + 3y + 2z = 6$. Does $R(9, 8, 0)$ fit? $-18 + 16 = -2$ ✓, $-18 + 24 = 6$ ✓.

## The common perpendicular

Two skew lines have exactly one line that meets both **at right angles**. It's the shortest connection.

**Example 5.** $r: (1, 0, 0) + t(1, 1, 0)$ and $s: (0, 0, 3) + u(1, 0, 1)$. $\overrightarrow{RS} = (u - 1 - t, -t, 3 + u)$.

- Perpendicular to $(1, 1, 0)$: $u - 1 - 2t = 0$.
- Perpendicular to $(1, 0, 1)$: $2u + 2 - t = 0$.

$u = 1 + 2t$: $2 + 4t + 2 - t = 0$: $t = -\frac43$, $u = -\frac53$. $R\left(-\frac13, -\frac43, 0\right)$, $S\left(-\frac53, 0, \frac43\right)$. $\overrightarrow{RS} = \left(-\frac43, \frac43, \frac43\right)$: direction $(-1, 1, 1)$, length $\frac4{\sqrt3} = 2.31$.

Check with the cross product: $(1, 1, 0)\times(1, 0, 1) = (1, -1, -1)$ ✓. You know the direction from the start, and that's a wonderful check for the long calculation.

![Two skew lines and the one segment between them that meets both at right angles. Longer connections are drawn in gray.](/figures/shortbridge.svg)

## Perpendicular through a point

**Example 6.** The line through $P(3, 1, 4)$ that meets $r: (1, 0, 1) + t(1, 2, 1)$ at a right angle. $R(1 + t, 2t, 1 + t)$, $\overrightarrow{PR} = (t - 2, 2t - 1, t - 3)$. Dot product with $(1, 2, 1)$: $t - 2 + 4t - 2 + t - 3 = 6t - 7 = 0$: $t = \frac76$. The foot is $\left(\frac{13}6, \frac73, \frac{13}6\right)$. Direction $\left(-\frac56, \frac43, -\frac{11}6\right)$, or $(5, -8, 11)$.

Don't confuse it with: "the line through $P$ perpendicular to $r$". There are infinitely many of those, a whole plane full. The word **meets** turns them into one.

**Example 7.** Through $P(0, 1, 1)$, meets $r: (2, 0, t)$ and perpendicular to $s$ with the direction $(1, 1, 1)$. $\overrightarrow{PR} = (2, -1, t - 1)$: $2 - 1 + t - 1 = 0$: $t = 0$: $R(2, 0, 0)$. Direction $(2, -1, -1)$.

| The text | Start with |
| --- | --- |
| through $P$, touches $r$ and $s$ | planes $(P, r)$ and $(P, s)$ |
| direction $\vec v$, touches $r$ and $s$ | $\overrightarrow{RS} = k\vec v$ |
| meets $r$ and $s$ at right angles | $\overrightarrow{RS}\cdot\vec d = 0$, $\overrightarrow{RS}\cdot\vec e = 0$ |
| through $P$, meets $r$ at a right angle | $\overrightarrow{PR}\cdot\vec d = 0$ |
| through $P$, parallel to $\pi$, touches $r$ | $\overrightarrow{PR}\cdot\vec n = 0$ |

**Example 8.** Through $P(1, 2, 0)$, parallel to $\pi: x + y + z = 9$, touching $r: (t, 1, 2t)$. $\overrightarrow{PR} = (t - 1, -1, 2t)$: $3t - 2 = 0$: $t = \frac23$: direction $\left(-\frac13, -1, \frac43\right)$, or $(1, 3, -4)$. $1 + 3 - 4 = 0$ ✓.

It's always the same idea: **a general point with one unknown, and a condition as an equation**. If you've understood this, you can forget all the formulas in this chapter.

## Your turn

**A line passes through $P$ and touches $r$. In which plane is it?** In the plane that contains $P$ and $r$.

**How many common perpendiculars do two skew lines have?** Exactly one, and it's the shortest connection.

**Which two equations do you write for the common perpendicular?** $\overrightarrow{RS} \cdot \vec{d} = 0$ and $\overrightarrow{RS} \cdot \vec{e} = 0$.

**How do you check the direction of the common perpendicular?** It has to be parallel to the cross product of the two directions.

**Why are there infinitely many lines through $P$ perpendicular to $r$, but only one that meets it?** They fill a plane, and this plane cuts $r$ in just one point.

## What to take away

Take a general point on each line and turn the condition into equations. Or cut two planes. Then check that the line really touches both.
