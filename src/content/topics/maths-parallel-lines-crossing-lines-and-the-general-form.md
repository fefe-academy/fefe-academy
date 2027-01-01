---
title: "Parallel Lines, Crossing Lines and the General Form"
level: 2
subject: maths
unit: "H"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Ax + By = C is another coat for the same line. Switch between the forms, and find parallels, perpendiculars and crossing points."
---
On a city map, First Street and Second Street never meet, no matter how far you walk. Main Street cuts both of them. And City Hall is where Main and Oak cross. Streets do exactly what lines do. So if every street had an equation, you could work out where to meet without looking at the map.

## The general form

$y = -\frac{2}{3}x + 4$ has a fraction in it. Multiply by 3 and bring $x$ to the left:

$$
2x + 3y = 12
$$

That's the **general form** $Ax + By = C$. It's got only whole numbers, and it can describe vertical lines, too: $x = 5$ is $1x + 0y = 5$.

**Example 1.** Back the other way, solve for $y$: $5x - 2y = 8$ gives $-2y = -5x + 8$, so $y = \frac{5}{2}x - 4$. The slope's $\frac{5}{2}$.

Each form has its strength.

| Form | You see at once |
| --- | --- |
| $y = mx + b$ | slope and y-intercept |
| $y - y_0 = m(x - x_0)$ | slope and one point |
| $Ax + By = C$ | both intercepts: $\frac{C}{A}$ and $\frac{C}{B}$ |

A shortcut: the slope of $Ax + By = C$ is $-\dfrac{A}{B}$.

**Example 2.** $3x + 4y = 24$: slope $-\frac{3}{4}$, intercepts $(8, 0)$ and $(0, 6)$.

## Parallel

Two lines are **parallel** if they've got the same slope.

**Example 3.** Parallel to $y = 3x - 7$ through $(2, 5)$: the slope stays 3, and $5 = 6 + b$ gives $b = -1$. So $y = 3x - 1$.

**Example 4.** In the general form, it's even faster. Parallel to $4x - 7y = 3$ through $(5, 1)$: keep the left side, $4x - 7y = C$, and put the point in: $C = 20 - 7 = 13$. So $4x - 7y = 13$. Ready.

## At right angles

Turn a slope triangle by 90°, and "3 across, 2 up" becomes "2 back, 3 up". So across and up swap places, and one sign changes:

$$
m_1 \cdot m_2 = -1
$$

![Two lines crossing at a right angle on a grid. One has a slope triangle with 3 across and 2 up, the other the same triangle turned by 90 degrees, 2 back and 3 up.](/figures/perpslopes.svg)

**Example 5.** Perpendicular to $y = \frac{2}{3}x + 1$ through $(4, 1)$: the slope's $-\frac{3}{2}$. $1 = -6 + b$, so $y = -\frac{3}{2}x + 7$.

Perpendicular to slope 5? $-\frac{1}{5}$. To slope $-1$? It's 1. And perpendicular to a flat line is a vertical one. There the rule with $-1$ doesn't work, because vertical lines have no slope.

## Where do they cross?

Where two lines cross, both equations are true. So it's a system.

**Example 6.** $y = 2x - 3$ and $x + y = 9$. Put the first into the second: $3x - 3 = 9$, $x = 4$, $y = 5$. They cross at $(4, 5)$.

## All the lines through one point

**Example 7.** Every line through $(1, 2)$, except for the vertical one, is $y - 2 = m(x - 1)$. Change $m$, and the line turns around that point like the hand of a clock. Which one of them also passes through the origin? $-2 = -m$, so $m = 2$.

## The shortest way

**Example 8.** How far is the point $P(7, 1)$ from the line $y = 2x - 3$? The shortest way hits the line at a right angle. So take the perpendicular through $P$: slope $-\frac{1}{2}$, $y - 1 = -\frac{1}{2}(x - 7)$, so $y = -\frac{1}{2}x + 4.5$. Crossing: $2x - 3 = -\frac{1}{2}x + 4.5$, $2.5x = 7.5$, $x = 3$, $y = 3$. From $(7, 1)$ to $(3, 3)$ it's 4 across and 2 up. By the Pythagorean theorem: $\sqrt{16 + 4} = \sqrt{20} \approx 4.5$.

That was four ideas in one: perpendicular slope, point-slope form, a system, and Pythagoras. None of them was hard.

## Why minus one?

Take a slope triangle with 3 across and 2 up, made of cardboard, and turn it by 90° to the left. The side that went 3 to the right now goes 3 **up**. The side that went 2 up now goes 2 to the **left**. So the new slope is $\frac{3}{-2}$. Multiply the two slopes, $\frac{2}{3} \cdot \left(-\frac{3}{2}\right)$, and everything cancels except for the sign. That works with any triangle, and not just with this one.

So you can also test whether an angle is exactly 90° without a protractor. Two beams in a plan have the slopes 0.4 and $-2.6$. Is the corner square? $0.4 \cdot (-2.6) = -1.04$. Nearly, but no. A carpenter would notice it at the latest when the door doesn't close.

**Example 9.** And what if two lines aren't parallel and aren't perpendicular? Then they cross at some other angle, and there's still exactly one crossing point. For example, $2x + 3y = 12$ and $x - y = 1$: put $x = y + 1$ into the first, $5y + 2 = 12$, so $y = 2$ and $x = 3$. If you had drawn them, you'd have seen it at once. But if the answer had been $\left(\frac{17}{5}, \frac{26}{15}\right)$, no drawing in the world would've shown you that.

## Your turn

**What's the slope of 6x + 2y = 5?** −3, because y = −3x + 2.5.

**When are two lines parallel?** When they've got the same slope, but different intercepts.

**Which slope's perpendicular to 4/5?** −5/4. Turn the fraction over and change the sign.

**How do you find where two lines cross?** Solve the system of their two equations.

**Which lines can't be written as y = mx + b?** The vertical ones, like x = 3.

## What to take away

Parallel: same slope. Perpendicular: turn the fraction over and change the sign. Crossing point: solve the system. Use y = mx + b to see the slope, and Ax + By = C for whole numbers and intercepts.
