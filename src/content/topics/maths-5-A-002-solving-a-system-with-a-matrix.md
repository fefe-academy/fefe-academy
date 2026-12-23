---
title: "Solving a System with a Matrix"
level: 5
subject: maths
unit: "A"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "You can write a whole system of equations as one matrix equation, and three simple operations on the rows are enough to solve it."
---
How do you solve a system of linear equations with a matrix? In a linear
equation each unknown appears only to the first power and is never
multiplied by another unknown. You collect the numbers in front of the
unknowns into a matrix, and then a few operations on its rows give you
the solution, however many equations there are.

The standard form is:

$$
A\mathbf{x} = \mathbf{b}
$$

$A$ is the matrix of **coefficients**, $\mathbf{x}$ is the column of
unknowns, and $\mathbf{b}$ is the column of constants. Written this way
the system is a single equation, and you can work on all of it at once.

## How do you write a system as a matrix?

Take the equations $2x + y = 5$ and $x - 3y = -1$. As a matrix equation
they are:

$$
\begin{pmatrix} 2 & 1 \\ 1 & -3 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ -1 \end{pmatrix}
$$

You can check it by multiplying out. The first row gives $2x + y$ and
the second gives $x - 3y$, which are the left sides of the original
equations.

## What is Gaussian elimination?

The standard method is **Gaussian elimination**. It is the elimination
you already use for a pair of equations, carried out on the rows of the
matrix.

You start by writing the **augmented matrix**, which is the coefficient
matrix with the constants added on the right after a vertical bar:

$$
\left(\begin{array}{cc|c} 2 & 1 & 5 \\ 1 & -3 & -1 \end{array}\right)
$$

Then you can use three **row operations**. Each of them changes how the
system looks without changing its solutions.

You can **swap** two rows, you can **multiply** a row by a number that
is not zero, and you can **add** a multiple of one row to another.

### How do you carry out the elimination?

First you swap the two rows, so that there is a 1 in the top left
corner. The matrix becomes
$\left(\begin{array}{cc|c} 1 & -3 & -1 \\ 2 & 1 & 5 \end{array}\right)$.

Then you subtract twice the top row from the bottom one, which turns the
bottom row into $0$, $7$ and $7$:

$$
\left(\begin{array}{cc|c} 1 & -3 & -1 \\ 0 & 7 & 7 \end{array}\right)
$$

The bottom row now says $7y = 7$, so $y = 1$. The top row says
$x - 3y = -1$, and with $y = 1$ that gives $x = 2$.

Now check both equations: $2(2) + 1 = 5$ and $2 - 3(1) = -1$.

## What is back substitution?

Elimination turns the matrix into an **upper triangular** one, where
everything below the diagonal is zero. You read the answer from it by
**back substitution**, which means that you solve the bottom row first
and work upward.

The result also tells you how many solutions there are. Here the
diagonal entries are 1 and 7. Neither of them is zero, so each unknown
gets exactly one value, and the system has a unique solution.

## What is the inverse matrix?

There is another route, and it is useful when you have to solve the same
system again and again with different constants on the right.

If $A$ has an inverse $A^{-1}$, multiplying both sides of
$A\mathbf{x} = \mathbf{b}$ by $A^{-1}$ gives:

$$
\mathbf{x} = A^{-1}\mathbf{b}
$$

The **inverse** is the matrix that undoes $A$, so that
$AA^{-1} = A^{-1}A = I$, where $I$ is the identity matrix. You can find
it with row operations as well. Write $A$ and $I$ side by side, and
apply the same row operations to both until the left half has become
$I$. The right half is then the inverse.

### How do you invert a 2 by 2 matrix?

For a $2 \times 2$ matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$
the inverse is
$\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$, as
long as $ad - bc$ is not zero. Take the matrix of the system above,
$A = \begin{pmatrix} 2 & 1 \\ 1 & -3 \end{pmatrix}$. Here
$ad - bc = 2 \times (-3) - 1 \times 1 = -7$, so:

$$
A^{-1} = -\frac{1}{7}\begin{pmatrix} -3 & -1 \\ -1 & 2 \end{pmatrix} = \frac{1}{7}\begin{pmatrix} 3 & 1 \\ 1 & -2 \end{pmatrix}
$$

Multiplying it by the constants
$\mathbf{b} = \begin{pmatrix} 5 \\ -1 \end{pmatrix}$ gives
$\mathbf{x} = \frac{1}{7}\begin{pmatrix} 15 - 1 \\ 5 + 2 \end{pmatrix} = \frac{1}{7}\begin{pmatrix} 14 \\ 7 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$.

That is $x = 2$ and $y = 1$, the same solution that elimination gave.

## What does a row of zeros mean?

Sometimes elimination gives you a row that has only zeros to the left of
the bar. Then the constant on the right tells you what is going on.

If the constant is not zero, the row says $0 = c$ for some $c \ne 0$.
That is impossible, so the system has **no solution**. If the constant
is zero as well, the row says $0 = 0$, which tells you nothing new,
because one of the equations repeated what the others already said. If
no row is impossible and you end up with fewer useful equations than
unknowns, the system has **infinitely many solutions**.

When a model of a real situation gives you a system with no solution,
its equations contradict each other, so at least one of the measurements
or assumptions behind it must be wrong.

## Where is this method used?

Many practical problems turn into a system of linear equations.
Kirchhoff's laws turn an electrical circuit into one, with the currents
as the unknowns. Balancing a chemical equation gives another, with one
equation for each element. The growth of a population divided into age
groups is described by a matrix as well.

In physics, a set of masses joined by springs is described by a matrix,
and the eigenvectors of that matrix are the **normal modes**, the
patterns in which everything vibrates at a single frequency.

Engineers who simulate a bridge or the air around a wing solve systems
with millions of unknowns. Most of the entries in those matrices are
zero, and special methods take advantage of that.

## Your turn

**What are the three row operations allowed in Gaussian elimination?**
You can swap two rows, multiply a row by a number that is not zero, and
add a multiple of one row to another.

**What does a row of zeros with a nonzero constant in the augmented
matrix mean?** It means that the system has no solution, because the row
says that zero equals a number that is not zero.

**What is the matrix equation for $3x + 2y = 7$ and $x - y = 1$?** It is
$\begin{pmatrix} 3 & 2 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 7 \\ 1 \end{pmatrix}$.

**What is the inverse of a matrix?** It is the matrix that undoes it, so
that $AA^{-1} = A^{-1}A = I$.

**Why does row reduction on an augmented matrix leave the solution
unchanged?** Each row stands for an equation, and each row operation is
something you can do to equations without changing their solutions.

## What to take away

You can write a system of linear equations as
$A\mathbf{x} = \mathbf{b}$. Gaussian elimination turns the augmented
matrix into upper triangular form, and back substitution then gives you
the unknowns one by one. If $A$ has an inverse, multiplying it by
$\mathbf{b}$ gives the same solution. The rows that are left at the end
tell you whether there is one solution, none, or infinitely many.
