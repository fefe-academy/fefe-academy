---
title: "Solving a System with a Matrix"
level: 5
subject: maths
unit: "A"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Three equations in three unknowns looks hopeless until you notice they are all one kind of statement. Then the algebra does itself."
---
How do you solve a system of linear equations with a matrix? A system of linear equations is a set of equations where each unknown appears only to the first power and is never multiplied by another unknown; a matrix handles one so well because a system of equations is a single algebraic object, and the matrix is the way of writing it down.

The standard form is:

$$
A\mathbf{x} = \mathbf{b}
$$

$A$ is the matrix of **coefficients**, $\mathbf{x}$ is the column of unknowns, and $\mathbf{b}$ is the column of constants. Writing it this way is not a trick, it is the observation that lets you manipulate the whole system at once.

### How do you write a system as a matrix?

The equations are $2x + y = 5$ and $x - 3y = -1$. The matrix equation is:

$$
\begin{pmatrix} 2 & 1 \\ 1 & -3 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ -1 \end{pmatrix}
$$

You check it by multiplying out, and the first row gives $2x + y$ and the second gives $x - 3y$, which are the original equations.

## What is Gaussian elimination?

The method for solving the system is **Gaussian elimination**, and it is the same method as ordinary elimination done with the whole equation at once.

You write the system as an **augmented matrix**, which is the coefficient matrix with a vertical bar and the constants on the right:

$$
\left(\begin{array}{cc|c} 2 & 1 & 5 \\ 1 & -3 & -1 \end{array}\right)
$$

Then you use three **row operations**, and only three, and they are all things you can do to an equation without changing its solution.

You can **swap** two rows. You can **multiply** a row by a nonzero number. You can **add** a multiple of one row to another.

### How do you carry out the elimination?

The augmented matrix is $\left(\begin{array}{cc|c} 2 & 1 & 5 \\ 1 & -3 & -1 \end{array}\right)$.

The first step is to swap the rows, so that there is a 1 in the top left, and then the matrix is $\left(\begin{array}{cc|c} 1 & -3 & -1 \\ 2 & 1 & 5 \end{array}\right)$.

Then you subtract twice the top row from the bottom row, and the bottom row becomes $0$, $7$ and $7$:

$$
\left(\begin{array}{cc|c} 1 & -3 & -1 \\ 0 & 7 & 7 \end{array}\right)
$$

The bottom row now says $7y = 7$, so $y = 1$, and the top row says $x - 3(1) = -1$, so $x = 2$.

The check: $2(2) + 1 = 5$ and $2 - 3(1) = -1$. Both hold.

## How do back substitution and upper triangular form work?

What the elimination has produced is an **upper triangular** matrix, where everything below the diagonal is zero, and that is a form you can read the answer from by **back substitution**, working from the bottom row upward.

The shape of the result is worth noticing. You can see the diagonal $1, 7$ and the fact that no row has become all zeros means the system has a unique solution.

## What is the inverse matrix?

There is another route, and it is worth knowing because it is the one that generalizes.

If $A$ has an inverse $A^{-1}$, then multiplying both sides of $A\mathbf{x} = \mathbf{b}$ by $A^{-1}$ gives:

$$
\mathbf{x} = A^{-1}\mathbf{b}
$$

The inverse is the matrix that undoes $A$, so that $AA^{-1} = A^{-1}A = I$. Finding it is itself a piece of row reduction, because you augment $A$ with the identity matrix and row-reduce the left half to $I$, and whatever happens to the right half is the inverse.

### How do you invert a 2 by 2 matrix?

$A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$. For a $2 \times 2$ matrix the inverse is $\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$, and here $ad - bc = 6 - 1 = 5$, so:

$$
A^{-1} = \frac{1}{5}\begin{pmatrix} 3 & -1 \\ -1 & 2 \end{pmatrix}
$$

Then $\mathbf{x} = A^{-1}\mathbf{b}$ with $\mathbf{b} = \begin{pmatrix} 5 \\ -1 \end{pmatrix}$ gives $\frac{1}{5}\begin{pmatrix} 15 + 1 \\ -5 - 2 \end{pmatrix} = \frac{1}{5}\begin{pmatrix} 16 \\ -7 \end{pmatrix} = \begin{pmatrix} 3.2 \\ -1.4 \end{pmatrix}$.

The check is $A\mathbf{x} = \begin{pmatrix} 2(3.2) - 1.4 \\ 3.2 + 3(-1.4) \end{pmatrix} = \begin{pmatrix} 5 \\ -1 \end{pmatrix}$, which is right.

## Which cases have no answer?

Sometimes the elimination gives you a row of zeros, and then you have to stop and read the situation rather than push on.

A row of zeros with a nonzero constant means $0 = c$ with $c \ne 0$, which is a contradiction, and the system has **no solution**. A row of all zeros including the constant means $0 = 0$, which is no information at all, and the system has **infinitely many solutions**.

The first case is the one worth checking for in the sciences, because it means the model you set up cannot be satisfied by any physical situation.

## Where is this method used?

This is the standard tool of applied mathematics. The equilibrium of a network of chemical reactions is a matrix equation, and the growth of a population with age structure is a matrix equation, and the circuit equations of an electrical network are a matrix equation.

In physics the equations of motion of a coupled system of oscillators are a matrix equation, and diagonalizing that matrix is how you find the normal modes.

In computing, the fast solution of a large sparse system is the practical reason that matrix methods dominate numerical work.

## Your turn

**What are the three row operations allowed in Gaussian elimination?** Swapping two rows, multiplying a row by a nonzero number, and adding a multiple of one row to another.

**What does a row of zeros with a nonzero constant in the augmented matrix mean?** That the system has no solution, because it says that a nonzero number equals zero.

**Write the matrix equation for $3x + 2y = 7$ and $x - y = 1$.** It is $\begin{pmatrix} 3 & 2 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 7 \\ 1 \end{pmatrix}$.

**What is the inverse of a matrix?** The matrix that undoes it, so that $AA^{-1} = A^{-1}A = I$.

**Why does row reduction work on an augmented matrix?** Because each row operation corresponds to an operation on the equation that row represents, and each of the three operations leaves the solution set unchanged.

## What to take away

A system of linear equations is the matrix equation $A\mathbf{x} = \mathbf{b}$, and Gaussian elimination row-reduces the augmented matrix to upper triangular form so you can back-substitute. The inverse matrix solves the same system in one multiplication. The shape of the reduced matrix tells you which of the three cases you are in: a unique solution, none, or infinitely many.
