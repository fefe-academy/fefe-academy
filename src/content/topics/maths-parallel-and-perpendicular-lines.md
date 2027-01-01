---
title: "Parallel and Perpendicular Lines"
level: 3
subject: maths
unit: "G"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Equal slopes mean parallel, and slopes that multiply to minus one mean a right angle. With these two facts, you can find feet, heights and mirror images."
---
A gas company wants to connect your house to the pipe in the street with as little pipe as possible. The street's the line $y = \frac 12 x + 1$, and your house is at $(4, 8)$. Which way should they dig? Not straight down, and not to the left. The shortest way always meets the street at a right angle. So you need a line that's perpendicular to another one, and it has to go through your front door.

## Same direction

Two lines are **parallel** if they have the same slope, or direction vectors that are multiples of each other.

**Example 1.** Parallel to $y = 3x - 2$ through $(1, 5)$: slope 3, $y - 5 = 3(x - 1)$, $y = 3x + 2$.

**Example 2.** In the general form, it's even faster. Parallel to $4x - 7y + 3 = 0$ means $4x - 7y + C = 0$. Put in the point $(2, 1)$: $8 - 7 + C = 0$, $C = -1$. Keep $A$ and $B$, and find the new $C$.

And how do you tell if two lines are parallel, the same, or crossing? For $Ax + By + C = 0$ and $A'x + B'y + C' = 0$:

| Ratios | The lines |
| --- | --- |
| $\frac{A}{A'} \ne \frac{B}{B'}$ | cross |
| $\frac{A}{A'} = \frac{B}{B'} \ne \frac{C}{C'}$ | are parallel |
| all three equal | are the same |

**Example 3.** $2x - 3y + 1 = 0$ and $-4x + 6y + 5 = 0$: $-\frac 12$ and $-\frac 12$, but $\frac 15$. Parallel.

## At a right angle

Turn the vector $(a, b)$ by 90°, and you get $(-b, a)$. Swap the numbers, and change one sign. So a slope of $\frac ba$ becomes $-\frac ab$:

$$
m_1 \cdot m_2 = -1
$$

![Two lines that cross at a right angle with their slope triangles. The first goes 3 to the right and 1 up, the second 1 to the left and 3 up.](/figures/perpturn.svg)

**Example 4.** Perpendicular to slope $\frac 13$ is slope $-3$. Perpendicular to $-\frac 25$ is $\frac 52$. Turn the fraction over and change the sign.

You can also check two vectors with $a_1b_1 + a_2b_2 = 0$: $(3, 1)$ and $(-1, 3)$ give $-3 + 3 = 0$. This number's called the **dot product**. It's zero exactly when the vectors make a right angle.

**Example 5.** In the general form, $(A, B)$ is perpendicular to the line. So perpendicular to $4x - 7y + 3 = 0$ means $7x + 4y + C = 0$.

## Digging for gas

**Example 6.** The pipe's perpendicular to $y = \frac 12x + 1$, so its slope is $-2$: $y - 8 = -2(x - 4)$, $y = -2x + 16$. Where do they meet? $\frac 12 x + 1 = -2x + 16$, $2.5x = 15$, $x = 6$, $y = 4$. Length of the pipe: from $(4, 8)$ to $(6, 4)$: $\sqrt{4 + 16} = 4.47$.

The point $(6, 4)$ is called the **foot** of the perpendicular. So you can find the distance from a point to a line in three steps: perpendicular, intersection, distance.

**Example 7.** Where's the **mirror image** of the house in the street? The foot's the middle between the two. $2 \cdot (6, 4) - (4, 8) = (8, 0)$.

![The line y equals one half x plus 1, the point 4 8 above it, its foot at 6 4 and its mirror image at 8 0 on the other side.](/figures/footmirror.svg)

## The perpendicular bisector

All the points that are equally far from $A$ and $B$ lie on the **perpendicular bisector**: through the midpoint, at a right angle to $AB$.

**Example 8.** $A(1, 2)$, $B(7, 4)$. Midpoint $(4, 3)$. Slope of $AB$: $\frac 13$, so the bisector has $-3$: $y = -3x + 15$. Test: $(5, 0)$ lies on it. Its distance to $A$ is $\sqrt{16 + 4}$, and to $B$ $\sqrt{4 + 16}$. The same!

**Example 9.** Is the triangle $(0, 0)$, $(4, 2)$, $(3, 4)$ right-angled? The slopes of the sides: $\frac 12$, $-2$, $\frac 43$. $\frac 12 \cdot (-2) = -1$: yes, at $(4, 2)$.

One case needs care. A horizontal line has the slope 0, and its perpendicular's vertical, without any slope. $m_1 \cdot m_2 = -1$ can't show you that. With vectors, there's no trouble: $(1, 0)$ and $(0, 1)$.

**Example 10.** The distance between two parallel lines is the same everywhere. So take any point on one of them, and find its distance to the other. $y = 2x$ and $y = 2x + 5$: start at $(0, 5)$. The perpendicular is $y = -\frac 12 x + 5$, and it meets $y = 2x$ at $x = 2$, $y = 4$. From $(0, 5)$ to $(2, 4)$, it's $\sqrt 5 = 2.24$. It isn't 5! The 5 is only the vertical distance, and nobody who builds a road between two fences would measure it slanted. The shortest way across is always the one at a right angle.

## Your turn

**What's the slope of a line perpendicular to $y = 4x + 1$?** $-\frac 14$.

**Are $y = 2x + 1$ and $4x - 2y = 7$ parallel?** Yes. The second is $y = 2x - 3.5$.

**Turn $(5, 2)$ by 90°.** $(-2, 5)$.

**How do you find the distance from a point to a line?** Draw the perpendicular through the point, find the foot, and measure the distance between the two points.

**What do all the points on the perpendicular bisector of $AB$ have in common?** They're equally far from $A$ and from $B$.

## What to take away

Same slope for parallels, m₁ · m₂ = −1 for right angles. Perpendicular plus intersection gives the foot, and from the foot you get distances and mirror images.
