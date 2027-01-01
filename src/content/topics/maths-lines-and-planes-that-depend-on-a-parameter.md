---
title: "Lines and Planes That Depend on a Parameter"
level: 5
subject: maths
unit: "I"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Change one number, and a line swings from crossing a plane to lying in it. Learn to discuss every case with ranks and dot products, without missing one."
---
Push a pencil through a sheet of paper, and there's a hole. Now tilt the pencil slowly. The hole wanders away, farther and farther, and at one certain angle it's gone: the pencil's parallel to the paper. Tilt it only a hair more, and the hole comes back from the other side. This one special angle is what these problems are about. Everything else is normal. You only have to find the place where things tip over.

## Line and plane

Line $P + t\vec d$, plane with the normal $\vec n$.

| $\vec d\cdot\vec n$ | $P$ in the plane? | Position |
| --- | --- | --- |
| $\ne 0$ | | they cross in one point |
| $0$ | no | parallel |
| $0$ | yes | the line lies in the plane |

**Example 1.** $r: (1, 2, a) + t(2, m, 1)$ and $\pi: x - 2y + 3z = 6$. $\vec d\cdot\vec n = 2 - 2m + 3 = 5 - 2m$.

- $m \ne \frac52$: they cross, whatever $a$ is.
- $m = \frac52$: $P$ in the plane? $1 - 4 + 3a = 6$: $a = 3$. So for $a = 3$, the line's inside the plane; for $a \ne 3$, they're parallel.

Two parameters, but the order's clear: **direction first, then the point**.

![A pencil pierces a sheet of paper. In four pictures, it's tilted more and more, until it's parallel to the sheet and no longer touches it.](/figures/tiltpencil.svg)

**Example 2.** When is the line **perpendicular** to the plane? If $\vec d \parallel \vec n$. $(2, m, 1)$ and $(1, -2, 3)$: the ratios 2 and $\frac13$ don't agree: never. For $\vec d = (2, m, k)$: $m = -4$, $k = 6$.

Here people often mix things up. For perpendicular, $\vec d$ and $\vec n$ are **parallel**. For parallel, they're **perpendicular**. The normal stands on its head, and so does everything you say about it.

## Two planes

**Example 3.** $\pi_1: x + ay - z = 2$ and $\pi_2: 2x + 4y - 2z = b$. Normals parallel? $\frac12 = \frac a4 = \frac{-1}{-2}$: $a = 2$. Then $b = 4$ gives the same plane, and every other $b$ gives parallel ones. For $a \ne 2$, they cross in a line. Perpendicular: $2 + 4a + 2 = 0$: $a = -1$.

## Two lines

With the points $P$, $Q$ and the directions $\vec d$, $\vec e$:

| Directions | $[\overrightarrow{PQ}, \vec d, \vec e]$ | Position |
| --- | --- | --- |
| parallel | | the same, if $Q$ is on the first line; otherwise parallel |
| not parallel | $0$ | they cross |
| not parallel | $\ne 0$ | skew |

**Example 4.** $r: (1, 0, 2) + t(1, 2, -1)$, $s: (3, 1, a) + u(1, 0, 1)$. Not parallel. $\overrightarrow{PQ} = (2, 1, a - 2)$. $\vec d\times\vec e = (2, -2, -2)$: $4 - 2 - 2(a - 2) = 6 - 2a$. So they're skew, except for $a = 3$.

Where do they cross for $a = 3$? $1 + t = 3 + u$, $2t = 1$: $t = \frac12$, $u = -\frac32$; $z$: $2 - \frac12 = 1.5$ and $3 - \frac32 = 1.5$ ✓. The point is $(1.5, 1, 1.5)$.

**Example 5.** $r: \frac{x - 1}2 = \frac y k = \frac{z + 1}{-1}$ and $s: \frac{x}{-4} = \frac{y - 1}{6} = \frac z2$. Parallel for $k = -3$ (factor $-2$). Is $(0, 1, 0)$ on $r$? $\frac{-1}2$, $\frac1{-3}$: no. Parallel, and not the same. For $k \ne -3$: $[\overrightarrow{PQ}, \vec d, \vec e]$ with $(-1, 1, 1)$, $(2, k, -1)$, $(-4, 6, 2)$: $-1(2k + 6) - 1(4 - 4) + 1(12 + 4k) = 2k + 6$. Zero only for $k = -3$. So for all other values, they're skew.

![A fixed line and a second one that swings around a point. In one position they cross, in one they're parallel, in all the others they pass each other at a distance.](/figures/swingline.svg)

## Three planes

It's a system with three unknowns. The ranks of $A$ and $A^*$ tell you everything.

**Example 6.** $x + y + z = 1$, $x + ay + z = 1$, $x + y + az = a$. $\det A = (a - 1)^2$.

- $a \ne 1$: one point. $y = 0$ (second minus first), $z = 1$ (third minus first), $x = 0$: $(0, 0, 1)$, always the same one.
- $a = 1$: all three equations are $x + y + z = 1$: one single plane.

**Example 7.** $x - y = 1$, $2y + z = k$, $x + y + z = 4$. $\det = 1(2 - 1) + 1(0 - 1) = 0$ always. The first plus the second: $x + y + z = 1 + k$. For $k = 3$: three planes through one line, like the pages of an open book. For $k \ne 3$: a tent, in which each pair meets in a line and the three lines are parallel.

## A plane that swings around a line

All the planes through the line $\begin{cases}\pi_1 = 0 \\ \pi_2 = 0\end{cases}$ can be written as $\pi_1 + \lambda\pi_2 = 0$ (only $\pi_2$ itself is missing). It's called a **pencil of planes**.

**Example 8.** The plane through the line $x + y - z = 1$, $2x - y + 1 = 0$ and through the point $(1, 1, 3)$: $(x + y - z - 1) + \lambda(2x - y + 1) = 0$. Put in the point: $-2 + 2\lambda = 0$: $\lambda = 1$: $3x - z = 0$. No point, no direction, no determinant. Two lines of work.

**Example 9.** In the same pencil, which one's parallel to the $z$-axis? The $z$ has to disappear: only $\pi_2$. And which one's perpendicular to $x + 2y = 0$? $(1 + 2\lambda, 1 - \lambda, -1)\cdot(1, 2, 0) = 3$: never equal to 0. So again only $\pi_2$: $2 - 2 = 0$ ✓. That's the trap with the pencil: one plane's always missing, so check it separately.

## How to write it up

Make a table with the cases, and put **one sentence** next to each. "For $m = \frac52$ and $a = 3$, the line lies in the plane." The most frequent mistake isn't a wrong calculation. It's a case that's been found and then not answered.

## Your turn

**When is a line parallel to a plane?** When its direction is perpendicular to the plane's normal, so the dot product is 0, and its point isn't in the plane.

**When is a line perpendicular to a plane?** When its direction is parallel to the normal.

**How do you tell crossing lines from skew ones?** With the triple product of the connection and the two directions. If it's 0, they cross.

**What's a pencil of planes?** All the planes that contain the same line: $\pi_1 + \lambda \pi_2 = 0$.

**Which plane is missing from $\pi_1 + \lambda \pi_2 = 0$?** $\pi_2$ itself.

## What to take away

Find the values where a dot product or a determinant becomes zero. Then look at the point. And answer every case in a sentence.
