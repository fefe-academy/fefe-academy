---
title: "All the Forms of the Equation of a Line"
level: 3
subject: maths
unit: "G"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One line can be written in six ways. Learn what each form shows you at a glance, and how to change one into another without learning six formulas."
---
Here are five equations: $y = 2x + 1$, $2x - y + 1 = 0$, $y - 5 = 2(x - 2)$, $\frac{x - 2}{1} = \frac{y - 5}{2}$ and $(x, y) = (2, 5) + t(1, 2)$. They look like five different things. But if you draw them, you'll need only one stroke of your pencil. They all describe the same line, just as "Mom", "Dr. Miller" and "Anna's daughter" can all be the same person.

## A point and a direction

To fix a line, you need one **point** and one **direction**. The direction can be given as a **slope** $m$ or as a **direction vector** $\vec v = (v_1, v_2)$:

$$
m = \frac{v_2}{v_1}
$$

Slope 2 means: 1 to the right, 2 up. So $\vec v = (1, 2)$. And $\vec v = (4, -3)$ means $m = -\frac 34$.

![One line through the point 2 5 with the direction vector 1 2. Around it are its different equations.](/figures/lineforms.svg)

| Form | Equation | Shows at once |
| --- | --- | --- |
| vector | $(x, y) = (x_0, y_0) + t(v_1, v_2)$ | point, direction |
| parametric | $x = x_0 + tv_1, \; y = y_0 + tv_2$ | point, direction |
| continuous | $\frac{x - x_0}{v_1} = \frac{y - y_0}{v_2}$ | point, direction |
| point-slope | $y - y_0 = m(x - x_0)$ | point, slope |
| slope-intercept | $y = mx + n$ | slope, where it meets the y-axis |
| general | $Ax + By + C = 0$ | a vector at a right angle: $(A, B)$ |

## Walk down the table

**Example 1.** The line through $A(2, 5)$ with $\vec v = (1, 2)$.

- Vector: $(x, y) = (2, 5) + t(1, 2)$.
- Parametric: read it component by component: $x = 2 + t$, $y = 5 + 2t$.
- Continuous: solve both for $t$, and set them equal: $\frac{x - 2}{1} = \frac{y - 5}{2}$.
- Point-slope: multiply by 2: $y - 5 = 2(x - 2)$.
- Slope-intercept: clean up: $y = 2x + 1$.
- General: everything on one side: $2x - y + 1 = 0$.

So you don't have to learn six formulas. You learn the first, and each of the others is one little step away.

**Example 2.** Through two points, $A(1, 4)$ and $B(3, -2)$. Direction: $(2, -6)$, or shorter $(1, -3)$. Only the direction counts, so you may shorten it. $y - 4 = -3(x - 1)$, so $y = -3x + 7$. Check with $B$: $-9 + 7 = -2$.

**Example 3.** From the general form back: $3x + 4y - 12 = 0$. Slope: $y = -\frac 34 x + 3$. Direction vector: $(4, -3)$. In general, $Ax + By + C = 0$ has $\vec v = (-B, A)$ and $m = -\frac AB$. A point: put in $x = 0$: $(0, 3)$.

## Which one do I need?

**Example 4.** Is the point $(7, 15)$ on the line $y = 2x + 1$? $2 \cdot 7 + 1 = 15$: yes. With the parameter: $7 = 2 + t$ gives $t = 5$, and $5 + 10 = 15$. The parameter even tells you **where** it is on the line: after 5 steps.

**Example 5.** The parameter's like time. A ship's at $(2, 5)$ at noon, and it moves by $(1, 2)$ each hour. Where's it at 15:00? $t = 3$: $(5, 11)$. And at 10:00? $t = -2$: $(0, 1)$. No other form can do that, because a slope doesn't know how **fast** something's moving.

**Example 6.** Where does the line meet the axes? $x = 0$: $y = 1$. $y = 0$: $x = -\frac 12$. There's even a form that shows both at once, if neither's zero: $\frac xa + \frac yb = 1$ for a line through $(a, 0)$ and $(0, b)$. For $3x + 4y = 12$: $\frac x4 + \frac y3 = 1$.

## Lines that don't play along

**Example 7.** A **horizontal** line: $\vec v = (1, 0)$, $m = 0$, $y = 5$. A **vertical** one: $\vec v = (0, 1)$. It has **no** slope, because you'd have to divide by zero. So there's no $y = mx + n$ for it. Its equation's simply $x = 2$. In the general form and with vectors, it's no problem at all. In the continuous form, you'd get a zero in the denominator, so don't use it there.

**Example 8.** One line has infinitely many equations. $2x - y + 1 = 0$ and $-4x + 2y - 2 = 0$ are the same line, since the second one's $-2$ times the first. With vectors, you can start at any point, and you can use any multiple of the direction. So if your answer doesn't look like the one in the solution, don't cross it out. Check if two points of yours satisfy the other equation.

**Example 9.** The angle with the x-axis: $m = \tan\alpha$. For $m = 2$, it's 63.4°. For $y = -x$, it's 135°.

So which form is the best one? It depends on what comes next. To draw a line or to compare slopes, take $y = mx + n$. For movement, take the parameter. For distances and right angles, take the general form.

## Your turn

**What's the direction vector of $y = 3x - 2$?** $(1, 3)$.

**What's the slope if $\vec v = (5, -2)$?** $-\frac 25$.

**Which form shows you where the line meets the y-axis?** $y = mx + n$: at $n$.

**Why doesn't $x = 4$ have a slope?** Because you never move to the right. You'd have to divide by zero.

**What are the slope and a direction vector of $2x + 5y = 10$?** $-\frac 25$ and $(5, -2)$.

## What to take away

A point and a direction make a line. Start with the vector form, eliminate the parameter, clean up, and you've walked through all the forms. Each one shows something different at a glance.
