---
title: "Transformations: Translation, Rotation, Reflection"
level: 2
subject: maths
unit: "K"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Slide a shape, turn it or flip it, and its size and its angles stay the same. Knowing the rule for each move turns a pile of coordinates into a short calculation."
---

How can you move a shape on a flat page without changing its size or its
angles? You can slide it, turn it or flip it over. These are the three
basic **rigid transformations**, and every other rigid move is a
combination of them. One combination, a flip followed by a slide along
the same line, counts as a fourth kind, because no single slide, turn or
flip can do the same job.

This lesson is about how to describe each move, and how to work out
where a point ends up.

## What are the rigid transformations?

A **rigid transformation**, also called an **isometry**, keeps every
distance and every angle the same. The shape after the move is therefore
**congruent** to the shape before it. The three basic ones are these.

- A **translation** slides every point the same distance in the same direction.
- A **rotation** turns every point about a fixed point, the **center** or **pivot**, through a fixed angle.
- A **reflection** flips every point across a fixed line, the **mirror line**.

The fourth kind is the **glide reflection**, a reflection across a line
followed by a translation along that line. A trail of footprints in the
snow is an example, because each print is a flipped and shifted copy of
the one before.

## How does a translation move a shape?

A translation is described by a **vector**, an arrow with a length and a
direction. The vector $(a, b)$ means "move $a$ units to the right and
$b$ units up", and the same vector is added to every point.

### How do you translate a point?

The point $P = (3, 1)$ is translated by the vector $(4, -2)$. Add the
components: the new $x$ is 3 plus 4, which is 7, and the new $y$ is 1
minus 2, which is minus 1.

$$
P' = (3 + 4,\; 1 + (-2)) = (7, -1)
$$

Because the same vector is added to every point, all the lengths and
angles stay as they were, and the image is congruent to the original.

## How does a rotation turn a shape?

A rotation is described by a center and an angle. A rotation of 90
degrees is a quarter turn. By convention a positive angle means
**counterclockwise** and a negative one means **clockwise**.

Three rotations about the origin are worth memorizing.

| Angle | $(x, y)$ becomes |
|---|---|
| 90 degrees counterclockwise | $(-y, x)$ |
| 180 degrees | $(-x, -y)$ |
| 270 degrees counterclockwise | $(y, -x)$ |

### How do you turn a point by a quarter turn?

The point $A = (2, 5)$ is rotated 90 degrees counterclockwise about the
origin. The rule gives the new point as $(-5, 2)$. You can check it with
the distance from the origin, which is unchanged: the original has
$\sqrt{4 + 25} = \sqrt{29}$ and so does the new one.

$$
A' = (-5,\; 2)
$$

To rotate about a point that is not the origin, you work in three steps.
Shift everything so that the center lands on the origin, rotate, and
then shift everything back.

## How does a reflection flip a shape?

A reflection flips the shape across a line, so a left hand becomes a
right hand. Translations and rotations never do that. The two easiest
cases are reflections in the coordinate axes.

Reflection across the **$x$-axis** changes the sign of the $y$ coordinate and leaves the $x$ coordinate alone, so $(x, y)$ becomes $(x, -y)$. Reflection across the **$y$-axis** changes the sign of the $x$ coordinate, so $(x, y)$ becomes $(-x, y)$.

Reflection across the line $y = x$ swaps the coordinates, so $(x, y)$ becomes $(y, x)$. Reflection across the line $y = -x$ gives $(-y, -x)$.

### How do you reflect a point?

The point $B = (4, -1)$ is reflected in the $y$-axis, and the new point is $(-4, -1)$. Its distance from the origin is unchanged, which it must be, because the origin lies on the mirror line and so stays fixed.

$$
B' = (-4,\; -1)
$$

## What happens when you combine transformations?

You can do one transformation after another, and the order often
matters. Two translations make another translation. Two rotations by 90
degrees about the same point make a rotation by 180 degrees. Two
reflections in parallel lines make a translation. Two reflections in
lines that cross make a rotation about the crossing point, through twice
the angle between the lines.

### How do two reflections make a rotation?

The point $C = (3, 1)$ is reflected in the $x$-axis and then in the
$y$-axis. The first reflection gives $(3, -1)$, and the second gives
$(-3, -1)$. A rotation of 180 degrees about the origin would have taken
it to the same place. That is what the rule predicts, because the axes
cross at 90 degrees and twice 90 is 180.

## How can a matrix describe a transformation?

Computers handle all of this with one kind of multiplication. A
**matrix** is a rectangular table of numbers, and a 2 by 2 matrix turns
the coordinates of a point into new ones.

A rotation about the origin, or a reflection in a line through the
origin, can be written as a 2 by 2 matrix. A translation cannot, because
a 2 by 2 matrix always leaves the origin where it is, but it can be
written as a 3 by 3 matrix if you carry a 1 along as a third coordinate.
The rotation by 90 degrees counterclockwise is

$$
\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
$$

Multiplying that by the column vector with entries $x$ and $y$ gives
$(-y, x)$, which is the rule from the table. The reflection in the
$y$-axis is $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$, which gives
$(-x, y)$.

Matrices like these are called **orthogonal**. Multiplying by them never
changes a length, which is the algebraic way of saying that the
transformation is rigid.

## How is symmetry a transformation?

A **symmetry** of a shape is a rigid transformation that maps the shape
onto itself. A square has eight of them: rotations by 90, 180 and 270
degrees, reflections in its four lines of symmetry, and the identity,
which leaves everything where it is. An equilateral triangle has six,
and a circle has infinitely many.

A regular polygon with $n$ sides always has $2n$ symmetries, so counting
the symmetries tells you which regular polygon you have.

## Your turn

**Which transformations turn a left hand into a right hand, and which do
not?** Reflections and glide reflections do. Translations and rotations
do not, because they never flip the shape over.

**Where does the point $(5, -2)$ go when it is reflected in the
$x$-axis, and where when it is reflected in the $y$-axis?** The $x$-axis
reflection takes it to $(5, 2)$, and the $y$-axis reflection takes it to
$(-5, -2)$.

**Where does the point $(x, y)$ end up after two counterclockwise
quarter turns about the origin?** Two quarter turns make a rotation of
180 degrees, so it ends up at $(-x, -y)$.

**Two lines cross at an angle of 60 degrees. What do reflections in the
first line and then in the second make together?** They make a rotation
about the crossing point through twice the angle, which is 120 degrees.

**Why can a rigid transformation never change the size of a shape?**
Because it keeps every distance the same, so all the sides of the shape
keep their lengths.

## What to take away

Every rigid transformation of the plane is a slide, a turn, a flip, or a
glide reflection, which combines a flip with a slide. A slide is
described by a vector, a turn by a center and an angle, and a flip by a
mirror line. The coordinate rules for the quarter turns and the axis
reflections are worth knowing by heart, because they turn a question
about shapes into arithmetic.
