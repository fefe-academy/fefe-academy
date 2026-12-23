---
title: "Matrices: What They Are and What They Do"
level: 5
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A matrix is a table of numbers that you can treat as a single object. You can add two of them, multiply them, and use one to turn or stretch the whole plane."
---
What is a matrix, and how is its size written? A **matrix** is a
rectangular array of numbers arranged in **rows** and **columns**. The
numbers in it are called its **entries** or its **elements**. The size
of a matrix is its number of rows and its number of columns, written
$m \times n$ and read "m by n".

At first a matrix looks like nothing more than a table, and tables of
numbers turn up whenever you record many measurements, the coefficients
of many equations, or the state of many things at once. What a matrix
adds is that you can work with all of those numbers together, as one
object.

## What operations can you do with matrices?

There are three operations to learn.

You can **add** two matrices of the same size by adding them entry by
entry. You can **multiply a matrix by a number** by multiplying every
entry by that number. You can also **multiply two matrices**, and that
rule surprises almost everyone the first time.

You multiply rows by columns. The entry in row $i$ and column $j$ of the
product $AB$ is the dot product of row $i$ of $A$ with column $j$ of
$B$. This only works if the rows of $A$ are as long as the columns of
$B$, so an $m \times n$ matrix times an $n \times p$ matrix gives an
$m \times p$ matrix.

### How do you multiply two matrices?

Take $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and
$B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$. The top left entry
of $AB$ is row 1 of $A$ times column 1 of $B$, which is
$1 \times 5 + 2 \times 7 = 19$. The top right is
$1 \times 6 + 2 \times 8 = 22$. The bottom left is
$3 \times 5 + 4 \times 7 = 43$, and the bottom right is
$3 \times 6 + 4 \times 8 = 50$. The product is
$AB = \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix}$.

$BA$ is a different matrix. Its top left entry is
$5 \times 1 + 6 \times 3 = 23$, so $AB \ne BA$. Matrix multiplication is
not commutative, which is one of the big differences between matrices
and numbers.

## What are the identity and the transpose?

Two more ideas come up constantly.

The **identity matrix** $I$ has ones on the diagonal and zeros
everywhere else. Multiplying by it changes nothing, so $AI = A$ and
$IA = A$. The $2 \times 2$ version is
$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.

The **transpose** of a matrix, written $A^T$, is what you get when you
turn its rows into columns. The transpose of the matrix $A$ above is
$\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$. If you transpose a
product, the order of the two matrices is reversed: $(AB)^T = B^T A^T$.

## How do matrices transform the plane?

A matrix can also describe a transformation of the plane. If you write a
point as a column with its two coordinates and multiply it by a
$2 \times 2$ matrix, you get the coordinates of a new point.

For example, $\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ stretches
the plane by 2 in the $x$-direction and by 3 in the $y$-direction, so it
sends the point $(1, 1)$ to $(2, 3)$.

The matrix that rotates the plane counterclockwise around the origin by
an angle $\theta$ is:

$$
\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
$$

Those four numbers describe the whole rotation. Computer graphics use
matrices like this one to turn and move everything you see on a screen.

### How do you rotate a point with a matrix?

You want to rotate the point $(1, 0)$ by 90 degrees. Because
$\cos 90^\circ = 0$ and $\sin 90^\circ = 1$, the matrix is
$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$. Multiplying it by the
column for $(1, 0)$ gives $(0, 1)$, which is a quarter turn
counterclockwise from where the point started.

## How does a matrix hold a system of equations?

Two equations such as $2x + y = 5$ and $x - 3y = -1$ can be written as a
single one:

$$
\begin{pmatrix} 2 & 1 \\ 1 & -3 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ -1 \end{pmatrix}
$$

If you multiply out the left side row by row, you get the two original
equations back. Solving an equation like this has a lesson of its own,
and the method works for a hundred unknowns as well as for two.

### How does a matrix describe change from one step to the next?

Suppose a population grows by 20% in each generation, and then 10% of it
is removed. The next generation is $1.2 \times 0.9 = 1.08$ times the
current one, so a single number describes the change. Two populations
that affect each other need a matrix.

Suppose animals live in two regions. Every year 10% of those in region 1
move to region 2, and 20% of those in region 2 move to region 1. The
numbers for the next year are then
$\begin{pmatrix} N_1' \\ N_2' \end{pmatrix} = \begin{pmatrix} 0.9 & 0.2 \\ 0.1 & 0.8 \end{pmatrix}\begin{pmatrix} N_1 \\ N_2 \end{pmatrix}$.
If you multiply by the same matrix again you get the year after that,
and so on for as long as the pattern lasts.

## What else can a matrix tell you?

Three more ideas come up whenever people work with matrices: the rank,
the trace and the eigenvalues.

The **rank** of a matrix is the number of rows that are independent of
each other, which means that none of them can be built from the others.
It tells you how much separate information the matrix holds, and
counting columns instead gives the same number. The **trace** of a
square matrix is the sum of its diagonal entries. Only a square matrix
can have an **inverse**, which is a matrix that undoes it.

An **eigenvector** of a matrix $A$ is a nonzero vector that the matrix
only stretches, shrinks or flips, and the number it is multiplied by is
its **eigenvalue** $\lambda$. In symbols,
$A\mathbf{v} = \lambda \mathbf{v}$. The matrix for the two regions has
the eigenvector $(200, 100)$, because
$0.9 \times 200 + 0.2 \times 100 = 200$ and
$0.1 \times 200 + 0.8 \times 100 = 100$. Its eigenvalue is 1, so with
200 animals in region 1 and 100 in region 2 the numbers stay the same
year after year.

## Where are matrices used?

Matrices are a standard tool in almost every quantitative science. When
substances turn into one another at rates proportional to their
concentrations, the rates can be collected in a matrix, and at
equilibrium the concentrations form a vector that this matrix sends to
zero. The rotation of a rigid body in three dimensions is a matrix, and
so is the stress at a point inside a structure. In statistics, the
covariances between many variables form a matrix too.

In computing, both the images in a video game and the neural networks
behind speech recognition come down to huge numbers of matrix
multiplications, so a lot of work goes into doing them quickly.

Eigenvalues also tell you what happens when the same matrix is applied
again and again. If the absolute value of an eigenvalue is greater than
1, vectors in that direction grow at every step. If it is less than 1
they shrink, and if the eigenvalue is exactly 1 they stay as they are. A
negative eigenvalue also flips the direction each time. That is how you
find out whether a population grows, dies out or settles down.

## Your turn

**What is the size of the product of a $3 \times 5$ matrix and a
$5 \times 2$ matrix?** It is $3 \times 2$. The two inner numbers, 5 and
5, have to match, and the two outer ones give the size of the result.

**What is the entry in row 1, column 2 of $AB$ when
$A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$ and
$B = \begin{pmatrix} 4 & 5 \\ 6 & 7 \end{pmatrix}$?** It is row 1 of $A$
times column 2 of $B$, which is $2 \times 5 + 1 \times 7 = 17$.

**Why is matrix multiplication not commutative?** Because $AB$ combines
the rows of $A$ with the columns of $B$, while $BA$ combines the rows of
$B$ with the columns of $A$, and those usually give different numbers.

**What does the identity matrix do when you multiply by it?** It changes
nothing, so $AI = A$. It plays the same role for matrices as the number
1 does when you multiply numbers.

**What does it mean for a vector to be an eigenvector of a matrix?** The
matrix only stretches, shrinks or flips it. The result is the same
vector multiplied by a number, and that number is the eigenvalue.

## What to take away

A matrix is a rectangular array of numbers that you can add, scale and
multiply, and you multiply two of them by taking dot products of rows
with columns. The order matters in a product, so $AB$ and $BA$ are
usually different, and multiplying by the identity changes nothing. A
matrix can describe a transformation of the plane, a system of
equations, or a change from one step to the next.
