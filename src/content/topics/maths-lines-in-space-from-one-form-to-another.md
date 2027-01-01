---
title: "Lines in Space: From One Form to Another"
level: 5
subject: maths
unit: "I"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A line can be written in four different ways, and every problem has its favorite. Learn to change between them without getting lost, even when a component of the direction is zero."
---
A street in your town has a name, a number on the map, and something the locals call it. It's all the same street. If you want to send a letter, you need the name. If you're looking for it on the map, you need the grid square. Lines in space are like that as well. They come in four costumes, and most of the trouble in this chapter comes from people who don't recognize an old friend in a new coat.

## Four costumes

A point $P(p_1, p_2, p_3)$ and a direction $\vec d = (d_1, d_2, d_3)$:

| Form | Looks like |
| --- | --- |
| vector | $(x, y, z) = (p_1, p_2, p_3) + t(d_1, d_2, d_3)$ |
| parametric | $x = p_1 + td_1$, $\; y = p_2 + td_2$, $\; z = p_3 + td_3$ |
| continuous | $\dfrac{x - p_1}{d_1} = \dfrac{y - p_2}{d_2} = \dfrac{z - p_3}{d_3}$ |
| two planes (implicit) | $\begin{cases} Ax + By + Cz = D \\ A'x + B'y + C'z = D'\end{cases}$ |

**Example 1.** Through $P(1, 2, -1)$ with $\vec d = (3, -2, 4)$. Parametric: $x = 1 + 3t$, $y = 2 - 2t$, $z = -1 + 4t$. Continuous: $\frac{x - 1}3 = \frac{y - 2}{-2} = \frac{z + 1}4$. As planes: take two of the equal signs: $-2(x - 1) = 3(y - 2)$: $2x + 3y = 8$; $4(y - 2) = -2(z + 1)$: $2y + z = 3$.

![One and the same line in space, drawn four times, with four different labels hanging on it like coats.](/figures/fourcoats.svg)

## Reading the continuous form

It must look **exactly** like $\frac{x - p}d$. If it doesn't, repair it first.

**Example 2.** $\frac{2x - 1}3 = \frac{3 - y}2 = z$. Repair: $\frac{x - \frac12}{\frac32} = \frac{y - 3}{-2} = \frac{z - 0}1$. Point $\left(\frac12, 3, 0\right)$, direction $\left(\frac32, -2, 1\right)$, or nicer $(3, -4, 2)$. If you'd read $(3, 2, 1)$, you'd have been wrong in all three places.

So with $x = 2$, $y = 1$, $z = 1$, all three are 1. It's a point of the line, and $(2, 1, 1) - \left(\frac12, 3, 0\right) = \left(\frac32, -2, 1\right)$ ✓.

**A zero in the direction:** $\vec d = (2, 0, 5)$, point $(1, 4, -3)$. You can't divide by zero, but the form's used anyway, as a way of writing: $\frac{x - 1}2 = \frac{y - 4}0 = \frac{z + 3}5$. It means $y = 4$, and $\frac{x - 1}2 = \frac{z + 3}5$. It's better to write it like that.

## From two planes to a direction

**Example 3.** $\begin{cases} x + y - z = 2 \\ 2x - y + 3z = 1\end{cases}$. The line lies in both planes, so it's perpendicular to both normals: $\vec d = (1, 1, -1)\times(2, -1, 3) = (3 - 1, -2 - 3, -1 - 2) = (2, -5, -3)$.

A point: choose one coordinate, for example $z = 0$: $x + y = 2$, $2x - y = 1$: $x = 1$, $y = 1$. $P(1, 1, 0)$. Line: $(1, 1, 0) + t(2, -5, -3)$.

**The other way:** solve the system with a parameter. $z = t$: $3x = 3 - 2t$: $x = 1 - \frac23t$, $y = 1 + \frac53t$. Direction $\left(-\frac23, \frac53, 1\right)$, a multiple of $(2, -5, -3)$ ✓. Both ways are good. With the cross product, you've got the direction immediately; with the system, you get point and direction at once.

If $z = 0$ gives a contradiction, then the line's parallel to that plane. Choose $x = 0$ or $y = 0$ instead.

![Two sheets of paper crossing in a line. Each has its own normal arrow, and the line's direction is perpendicular to both arrows.](/figures/twosheets.svg)

## Through two points

**Example 4.** Through $A(2, 0, 1)$ and $B(5, -3, 1)$: $\vec d = (3, -3, 0)$, or $(1, -1, 0)$. $x = 2 + t$, $y = -t$, $z = 1$. It runs horizontally at height 1. You may shorten a **direction**, but never a **point**. $(4, 2, 6)$ and $(2, 1, 3)$ are the same direction and two different places.

**Example 5.** Is $C(7, -5, 1)$ on it? $7 = 2 + t$: $t = 5$; $y = -5$ ✓, $z = 1$ ✓. Yes. Is $(0, 2, 0)$? $t = -2$, $y = 2$ ✓, $z = 0 \ne 1$: no. All three have to fit with the **same** $t$.

**Example 6.** Three points on one line: $A(1, 2, 3)$, $B(3, 3, 1)$, $C(7, a, b)$. $\overrightarrow{AB} = (2, 1, -2)$, $\overrightarrow{AC} = (6, a - 2, b - 3)$: three times as long: $a = 5$, $b = -3$.

## The same line in two different coats?

**Example 7.** $r: (1, 1, 0) + t(2, -5, -3)$ and $s: \frac{x - 3}{-4} = \frac{y + 4}{10} = \frac{z + 3}6$. Directions: $(-4, 10, 6) = -2(2, -5, -3)$: parallel. Is $(3, -4, -3)$ on $r$? $t = 1$: yes. So it's the same line. Two checks: **parallel and a common point**.

## Where does it go through?

**Example 8.** Where does $(2, 1, 6) + t(1, -1, -2)$ hit the floor ($z = 0$) and the walls? $z = 6 - 2t = 0$: $t = 3$: $(5, -2, 0)$. Wall $y = 0$: $t = 1$: $(3, 0, 4)$. Wall $x = 0$: $t = -2$: $(0, 3, 10)$. These are the **traces**, and with two of them, you can draw the line.

**Example 9.** An airplane is at $(0, 0, 8)$ km at noon and at $(6, 4, 7.5)$ one minute later. Here, the parameter's the time: $(6t, 4t, 8 - 0.5t)$. Speed: $\sqrt{36 + 16 + 0.25} = 7.23$ km/min = 434 km/h. It lands at $t = 16$ min, at $(96, 64, 0)$. The direction vector's more than just a direction here. If you shortened it, the plane would fly more slowly.

**Example 10.** Which form for which problem?

| You want to | Take |
| --- | --- |
| find a general point | parametric |
| cut it with a plane | parametric line, general plane |
| check a point | continuous |
| find planes that contain it | two planes |
| compare directions | any form, after getting $\vec d$ |

My advice: turn **everything** into point plus direction first. It takes a minute, and after that, every problem looks familiar.

## Your turn

**What's the direction of $\frac{x}{2} = \frac{1 - y}{3} = z$?** $(2, -3, 1)$. The $1 - y$ has to be turned around first.

**How do you get the direction from two planes?** Cross product of the two normal vectors.

**How do you find a point of a line given by two planes?** Set one coordinate to 0 and solve for the other two.

**May you shorten $(4, 6, 2)$ to $(2, 3, 1)$?** As a direction yes, as a point no.

**When do two equations describe the same line?** When the directions are parallel and a point of one is on the other.

## What to take away

Whatever coat the line's wearing, get a point and a direction. Repair the continuous form before you read it, and use the cross product for two planes.
