---
title: "Finding the Resultant by Components"
level: 3
subject: physics
unit: "B"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Several people pull on the same object in different directions. Replace all their forces with a single one, using a table and two sums."
---
Three dogs on three leashes pull on one person. Each leash points somewhere different. Where will the person go? You could draw the three arrows to scale, one after another, and measure the result with a ruler. It works, but your pencil has a thickness. With components you get the same answer with as many digits as you want, for three dogs or for thirty.

## What is the resultant?

The **resultant** or net force is the single force that has the same effect as all the others together:

$$
\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 + \dots = \sum \vec{F}
$$

It is the one that decides how the object moves. If it is zero, the velocity doesn't change.

## What are the simple cases?

- **Same direction:** add. Two people push a car with 300 N and 250 N, and the net force is 550 N.
- **Opposite directions:** subtract. The larger one wins.
- **Perpendicular:** the Pythagorean theorem. 6 N to the east and 8 N to the north give $\sqrt{36 + 64} = 10$ N.

For any other angle, use components.

## What is the method?

1. Draw all the forces from **one point** and choose axes.
2. Find the components of each, with their signs.
3. Add the x column and the y column.
4. Put the resultant together again: $F = \sqrt{F_x^2 + F_y^2}$ and $\tan\theta = \frac{F_y}{F_x}$, with a look at the quadrant.

**Example 1. The dogs.** The forces are 60 N at 0°, 80 N at 60° and 50 N at 150°.

| Force | $F_x$ (N) | $F_y$ (N) |
| --- | --- | --- |
| 60 N at 0° | 60 | 0 |
| 80 N at 60° | $80\cos 60° = 40$ | $80\sin 60° = 69.3$ |
| 50 N at 150° | $50\cos 150° = -43.3$ | $50\sin 150° = 25$ |
| **Sum** | 56.7 | 94.3 |

$F = \sqrt{56.7^2 + 94.3^2} = 110$ N, and $\theta = \tan^{-1}\frac{94.3}{56.7} = 59°$. The person ends up going almost where the second dog wants.

![Three force arrows that start at one point, at 0, 60 and 150 degrees, and a thicker arrow for their resultant at 59 degrees.](/figures/resultant.svg)

### How can you check it?

With the **head-to-tail** drawing. Put each arrow at the end of the previous one. The resultant goes from the beginning of the first to the end of the last. If your numbers don't look like your drawing, one of them is wrong, and it is usually a sign.

## What is an equilibrium force?

If you want the object to stay still, add a force **equal and opposite** to the resultant. In example 1, 110 N at $59° + 180° = 239°$.

An object is in equilibrium when the resultant is zero, and that gives two equations, one for each axis:

$$
\sum F_x = 0 \qquad \sum F_y = 0
$$

**Example 2. The hanging lamp.** A lamp of 6 kg hangs from two cables. One makes 30° with the ceiling and the other 60°. Find the tension of each cable.

The weight is $P = 58.8$ N, downward. Let $T_1$ be the tension at 30° and $T_2$ the one at 60°, on opposite sides.

- Horizontal: $T_1\cos 30° = T_2\cos 60°$, so $T_2 = \sqrt{3}\,T_1$.
- Vertical: $T_1\sin 30° + T_2\sin 60° = 58.8$.

Substitute: $0.5T_1 + 1.5T_1 = 58.8$. So $T_1 = 29.4$ N and $T_2 = 50.9$ N. The steeper cable holds more.

### Why do the tensions add up to more than the weight?

$29.4 + 50.9 = 80.3$ N, more than 58.8 N. The cables also pull sideways against each other, and that part doesn't lift anything. The flatter the cables, the more they waste. With both cables at only 5° above the horizontal, each would have to bear $\frac{58.8}{2\sin 5°} = 337$ N, almost six times the weight. For that reason a tightrope always sags, and nobody can make it perfectly straight.

The same idea works in reverse. A crane operator who sees two cables spread wide knows, without calculating, that they are suffering. Rigging manuals recommend keeping the cables steeper than 45°, and never flatter than 30°.

## Your turn

**What does the resultant of several forces represent?** A single force that would produce the same effect as all of them acting together.

**How do you find the x component of a force of 20 N at 120°?** $20\cos 120° = -10$ N. The negative sign shows that it points to the left.

**What force balances a resultant of 35 N at 40°?** Another of 35 N in the opposite direction, at $40° + 180° = 220°$.

**How many equations does equilibrium give in a plane?** Two, one for each axis: the sum of the horizontal components is zero, and so is that of the vertical ones.

**Why does a rope from which something hangs in the middle suffer more if it is almost horizontal?** Only the vertical part of each tension holds the weight. If the rope is flat, that part is a tiny fraction, so the tension must be very large.

## What to take away

To add forces, split each one into its components, add the two columns with their signs, and put the total back together. The resultant decides the motion. If it is zero in both axes, the object is in equilibrium, and those two equations let you find the tensions of the ropes that hold it. Always compare the result with a drawing.
