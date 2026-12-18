---
title: "The Transformations: Translation, Rotation, Reflection"
level: 2
subject: maths
unit: "C"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Move a shape, turn it, or flip it, and there are only three ways to do it. Knowing them turns a pile of coordinates into a short calculation."
---

What are the only three ways to pick up a shape and put it down somewhere else? Put a shape on a piece of paper, then pick it up and put it down again somewhere else: there are only three ways that can happen, and they are the three **rigid transformations**: you can slide it, you can turn it, or you can flip it over. Nothing else is possible, because a rigid transformation has to preserve every length and every angle.

This lesson is about the three of them, about how to describe each one, and about how to work out where a point ends up.

## What are the rigid transformations?

A **rigid transformation**, also called an **isometry**, moves every point of the plane by the same rules and preserves distances and angles. That means the shape after the move is **congruent** to the shape before it. The three of them are:

- A **translation** slides every point the same distance in the same direction.
- A **rotation** turns every point about a fixed point, the **center** or **pivot**, through a fixed angle.
- A **reflection** flips every point across a fixed line, the **mirror line**.

There is a fourth that is a combination, and it turns up often enough to name. A **glide reflection** is a reflection across a line followed by a translation along that line. A reflection across the $x$-axis followed by a reflection across the $y$-axis is a rotation of 180 degrees about the origin, and that is worth knowing because it is a common test question.

## How does a translation move a shape?

A translation is described by a **vector**, which is a directed arrow from one point to another. The vector $(a, b)$ means move $a$ units to the right and $b$ units up, and the same vector is applied to every point.

### How do you translate a point?

The point $P = (3, 1)$ is translated by the vector $(4, -2)$. You add the components: the new $x$ is 3 plus 4, which is 7, and the new $y$ is 1 plus 2 minus 2, which is 1. The image is $(7, -1)$.

$$
P' = (3 + 4,\; 1 + (-2)) = (7, -1)
$$

Because the same vector is added to every point, a translation preserves every length and every angle, and so the image of a shape is congruent to the original.

## How does a rotation turn a shape?

A rotation is described by a center and an angle, and the angle is measured in degrees, and a rotation of 90 degrees is a quarter turn. There are two directions, **clockwise** and **anticlockwise**, and by convention a positive angle means anticlockwise.

There is a table worth memorizing, and it is the quarter-turn rotations about the origin:

| Angle | $(x, y)$ becomes |
|---|---|
| 90 degrees anticlockwise | $(-y, x)$ |
| 180 degrees | $(-x, -y)$ |
| 270 degrees anticlockwise | $(y, -x)$ |

### How do you calculate a quarter turn?

The point $A = (2, 5)$ is rotated 90 degrees anticlockwise about the origin. The rule gives the new point as $(-5, 2)$. You can check it with the distance from the origin, which is unchanged: the original has $\sqrt{4 + 25} = \sqrt{29}$ and so does the new one.

$$
A' = (-5,\; 2)
$$

A rotation about a point that is not the origin is done in two stages: move the center to the origin, rotate, and move back.

## How does a reflection flip a shape?

A reflection flips the shape across a line. The two easiest cases are the coordinate axes.

Reflection across the **$x$-axis** changes the sign of the $y$ coordinate and leaves the $x$ coordinate alone, so $(x, y)$ becomes $(x, -y)$. Reflection across the **$y$-axis** changes the sign of the $x$ coordinate, so $(x, y)$ becomes $(-x, y)$.

Reflection across the line $y = x$ swaps the coordinates, so $(x, y)$ becomes $(y, x)$. Reflection across the line $y = -x$ gives $(-y, -x)$.

### How do you reflect a point?

The point $B = (4, -1)$ is reflected in the $y$-axis, and the new point is $(-4, -1)$. Its distance from the origin is unchanged, which it must be, because the origin lies on the mirror line and so stays fixed.

$$
B' = (-4,\; -1)
$$

## What happens when transformations are combined?

Transformations compose, and the order matters. A translation followed by a translation is a translation. Two reflections in lines that meet at an angle give a rotation by twice that angle about the point where the lines meet. Two reflections in parallel lines give a translation. A rotation by 90 degrees followed by a rotation by 90 degrees is a rotation by 180 degrees.

### How do you calculate two reflections?

The point $C = (1, 0)$ is reflected in the $x$-axis and then in the $y$-axis. The first reflection gives $(1, 0)$ again, since $y = 0$ is unchanged. The second gives $(-1, 0)$. The two reflections together have produced a rotation of 180 degrees about the origin, exactly as the rule predicts.

## How do transformations relate to matrices?

There is a compact way to write all three of these down, and it is worth knowing because it is the same machinery that later handles every linear change of coordinates. A transformation can be written as a 2 by 2 array of numbers, called a **matrix**, and you apply it to a point by multiplying.

A translation cannot be written this way, because a translation does not fix the origin, but it can be written as a 3 by 3 matrix if you carry a 1 along as a third coordinate. A rotation and a reflection can both be written as 2 by 2 matrices. The rotation by 90 degrees anticlockwise is

$$
\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
$$

Multiplying that by the column vector $(x, y)$ gives $(-y, x)$, which is exactly the rule from the table. The reflection in the $y$-axis is $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$, which gives $(-x, y)$.

The important fact is that these matrices are **orthogonal**, which means that multiplying by them preserves lengths, and that is the algebraic form of the statement that a rigid transformation does not distort anything.

## How is symmetry a transformation?

A **symmetry** of a shape is a rigid transformation that maps the shape onto itself. A shape's symmetries are what classify it. A square has eight: four rotations, by 90, 180 and 270 degrees and the identity, and four reflections, in the four lines of symmetry. An equilateral triangle has six, and a circle has infinitely many.

The order of the symmetry group is a number that identifies the shape among the regular polygons, and it is one of the ways that mathematics turns a visual observation into a quantity you can compute with.

## Your turn

**Which transformation preserves orientation and which reverses it?** Translations and rotations preserve it; reflections reverse it.

**What are the images of $(3, 1)$ under a reflection in the $x$-axis and in the $y$-axis?** $(3, -1)$ and $(-3, 1)$.

**What is the result of a 90 degree anticlockwise rotation about the origin applied twice?** A 180 degree rotation, so $(x, y)$ becomes $(-x, -y)$.

**Two reflections in lines meeting at 60 degrees produce what transformation?** A rotation of 120 degrees about the point where the lines meet.

**Why can a rigid transformation never change a shape's size?** Because it preserves all distances, and the distances between the vertices are what fix the shape.

## What to take away

There are exactly three rigid transformations, sliding, turning and flipping, and each is described by a vector, a pivot and angle, or a mirror line. The coordinate rules for the quarter-turn rotations and the axis reflections are worth knowing by heart, because they turn a transformation question into arithmetic. Compositions of these three give every other motion you will meet in the plane.
