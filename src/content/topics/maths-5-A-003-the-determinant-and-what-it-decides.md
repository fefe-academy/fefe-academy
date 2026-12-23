---
title: "The Determinant and What It Decides"
level: 5
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "One number calculated from a matrix tells you whether it can be inverted, how much it stretches the plane, and whether a system of equations has exactly one solution."
---
What is the determinant, and what does it decide? The **determinant** of
a square matrix is a single number calculated from its entries. It tells
you whether the matrix can be inverted, by what factor it stretches
areas, and whether a system of equations has exactly one solution.

For a $2 \times 2$ matrix the formula is short enough to memorize:

$$
\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc
$$

For a $3 \times 3$ matrix you go along the first row. You multiply each
entry by the $2 \times 2$ determinant that is left when you cross out
its row and its column, and the signs alternate:

$$
\det\begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)
$$

## How do you calculate a 3 by 3 determinant?

Take
$A = \begin{pmatrix} 2 & 1 & 0 \\ 3 & -1 & 2 \\ 1 & 4 & 5 \end{pmatrix}$.
Expanding along the first row gives
$2((-1)(5) - (2)(4)) - 1((3)(5) - (2)(1)) + 0$, which is
$2(-13) - 13 = -39$.

You can check it by expanding along a different line. Down the third
column the calculation is
$0 - 2((2)(4) - (1)(1)) + 5((2)(-1) - (1)(3)) = -14 - 25 = -39$, which
agrees.

## What does the determinant decide?

The most important fact about determinants is this: **a square matrix
has an inverse if and only if its determinant is not zero**.

That also decides how many solutions a system has.
$A\mathbf{x} = \mathbf{b}$ has exactly one solution when $\det A \ne 0$,
and it has either none or infinitely many when $\det A = 0$.

The determinant also measures **area**. When a matrix transforms the
plane, it multiplies every area by the absolute value of its
determinant, so a determinant of 2 doubles every area and a determinant
of $\frac{1}{2}$ halves it. A negative determinant means that the plane
has been flipped over as well. A reflection has a determinant of $-1$,
so it keeps every area the same and reverses the orientation.

### How do you find the scale factor for area?

Take $A = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}$. It stretches
the $x$-direction by 3 and the $y$-direction by 2, so a unit square
becomes a rectangle with an area of 6. The determinant,
$3 \times 2 - 0 \times 0$, is 6 as well.

The matrix $B = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ rotates
the plane by 90 degrees, and its determinant is
$0 \times 0 - (-1) \times 1 = 1$. That fits, because turning a shape
does not change its area.

## What are the rules of determinants?

A few rules let you find a determinant with much less work.

You can expand along any row or column, which is called **Laplace
expansion**, so you choose the one with the most zeros. **Row
operations** change the determinant in predictable ways. Adding a
multiple of one row to another leaves it unchanged, swapping two rows
changes its sign, and multiplying a row by $k$ multiplies the
determinant by $k$. The determinant of a product is the product of the
determinants, and a matrix and its transpose have the same determinant.

### How do you calculate determinants using row operations?

Take $A = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}$. Subtracting
twice the first row from the second gives
$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ and leaves the
determinant unchanged. When everything below the diagonal is zero, the
determinant is the product of the diagonal entries, which is
$1 \times 1 = 1$. The original matrix gives
$1 \times 3 - 1 \times 2 = 1$ as well.

## How does the determinant work in three dimensions?

The same idea works one dimension up. Three vectors in space span a
slanted box called a **parallelepiped**, and its volume is the absolute
value of the determinant of the matrix that has the three vectors as its
rows. If the determinant is zero the box is flat, which means that the
three vectors lie in one plane.

### How do you calculate the volume of a parallelepiped?

The vectors are $\mathbf{u} = (1, 0, 0)$, $\mathbf{v} = (0, 1, 0)$ and
$\mathbf{w} = (1, 1, 1)$. The determinant of the matrix with those rows
is 1, so the volume is 1 cubic unit. That makes sense, because the box
is a unit cube whose top has been slid sideways, and sliding the top
does not change the volume.

## What is Cramer's rule?

When the determinant is not zero, you can solve a system with
determinants alone. The method is called **Cramer's rule**.

For a system of two equations, $A\mathbf{x} = \mathbf{b}$, the first
unknown is:

$$
x = \frac{\det A_1}{\det A}
$$

Here $A_1$ is the matrix $A$ with its first column replaced by
$\mathbf{b}$. The second unknown is $y = \frac{\det A_2}{\det A}$, where
$A_2$ has its second column replaced instead.

### How do you use Cramer's rule?

The system is $2x + y = 5$ and $x - 3y = -1$, so
$\det A = 2(-3) - 1(1) = -7$. Replacing the first column gives
$A_1 = \begin{pmatrix} 5 & 1 \\ -1 & -3 \end{pmatrix}$, whose
determinant is $5(-3) - 1(-1) = -14$, so $x = \frac{-14}{-7} = 2$.

Replacing the second column gives
$A_2 = \begin{pmatrix} 2 & 5 \\ 1 & -1 \end{pmatrix}$, whose determinant
is $2(-1) - 5(1) = -7$, so $y = \frac{-7}{-7} = 1$.

Cramer's rule is convenient for two or three unknowns. For larger
systems elimination is far quicker, because the work of expanding a
determinant grows enormously with its size.

## How is the determinant used in the sciences?

In physics, setting a determinant to zero picks out special values. A
structure or a molecule can vibrate freely only at certain frequencies,
and those are the ones that make a certain determinant zero. They are
its **natural frequencies**, where resonance happens.

In chemistry, when substances turn into one another at rates
proportional to their concentrations, the rates form a matrix. If
nothing enters or leaves, the total amount is conserved, and that makes
the determinant of the matrix zero. The equilibrium is the mixture that
the matrix sends to zero.

In geometry, a determinant gives you the area of a triangle. You write
the vectors along two of its sides as the rows of a $2 \times 2$ matrix
and take half of the absolute value of its determinant.

In structural engineering, the determinant of the stiffness matrix of a
frame on its supports tells you whether the frame is rigid. If it is
zero, the frame is a **mechanism**, and it can move without any of its
parts being stretched or bent.

## Your turn

**What is the determinant of
$\begin{pmatrix} 4 & 2 \\ 3 & 1 \end{pmatrix}$?** You multiply along the
two diagonals and subtract, which gives $4 \times 1 - 2 \times 3 = -2$.

**What does it tell you when the determinant of a matrix is zero?** The
matrix has no inverse, so a system of equations with that matrix has
either no solution or infinitely many.

**A matrix has determinant 3. What happens to areas under the
transformation it represents?** Every area is multiplied by 3, and the
orientation stays the same because the determinant is positive.

**Why is the determinant of a reflection negative?** Because a
reflection flips the plane over, and the sign of the determinant records
whether the orientation has been reversed.

**What does Cramer's rule give for $3x + 2y = 7$ and $x - y = 1$?** The
determinant is $3(-1) - 2(1) = -5$. Replacing the first column gives
$7(-1) - 2(1) = -9$, so $x = 1.8$. Replacing the second gives
$3(1) - 7(1) = -4$, so $y = 0.8$.

## What to take away

The determinant is one number calculated from the entries of a square
matrix, and it is nonzero exactly when the matrix has an inverse. Its
absolute value is the factor by which the matrix scales areas, or
volumes in three dimensions, and its sign tells you whether the
orientation is reversed. When it is not zero, a system of equations has
exactly one solution, and Cramer's rule finds it from determinants
alone.
