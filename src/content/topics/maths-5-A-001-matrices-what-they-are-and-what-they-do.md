---
title: "Matrices: What They Are and What They Do"
level: 5
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A matrix is a table of numbers with rules about how the tables combine. And once you see that it is a machine for doing the same operation to many things at once, it stops being frightening."
---
And a **matrix** is a rectangular array of numbers, or of other mathematical objects, arranged in **rows** and **columns**, and the numbers in it are called its **entries** or its **elements**. And the size of a matrix is its number of rows and columns, written $m \times n$ and read "m by n".

And at first a matrix seems to be nothing more than a table, and it is worth sitting with that for a moment. And a table of numbers is exactly what you have when you record many measurements of many subjects, or many coefficients of many equations, or the state of many things at once. And what a matrix gives you is the ability to operate on all of those numbers together, as one object.

## The operations

And three operations matter.

And you can **add** two matrices, but only if they have the same size, and then you add entry by entry. And you can **multiply** a matrix by a number, and then you multiply every entry by it. And you can **multiply** two matrices, and that one has a rule that catches everybody the first time.

And the rule is that you multiply rows by columns. And so the entry in row $i$ and column $j$ of the product $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$. And the size of the result is set by the inner dimensions: an $m \times n$ matrix times an $n \times p$ matrix gives an $m \times p$ matrix.

### Worked calculation: matrix multiplication

And $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$. And the top left entry of $AB$ is row 1 of $A$ dotted with column 1 of $B$, which is $1 \times 5 + 2 \times 7 = 19$. And the top right is $1 \times 6 + 2 \times 8 = 22$. And the bottom left is $3 \times 5 + 4 \times 7 = 43$. And the bottom right is $3 \times 6 + 4 \times 8 = 50$.

And notice that $AB \ne BA$, because $BA$ has top left entry $5 \times 1 + 6 \times 3 = 23$. And matrix multiplication is not commutative, and that is one of the things that makes matrices different from numbers.

## The identity and the transpose

And there are two special matrices that come up constantly.

And the **identity matrix** $I$ has ones on the diagonal and zeros elsewhere, and it does nothing: $AI = A$ and $IA = A$. And for a $2 \times 2$ it is $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.

And the **transpose** of a matrix is what you get by exchanging rows and columns, and the transpose of $A$ above is $\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$, and it matters because $(AB)^T = B^T A^T$.

## Matrices as transformations

And the reason matrices matter is that they perform transformations of the plane, and the same matrix that encodes a system of equations also encodes a rotation or a stretch.

And a matrix that scales the $x$-direction by 2 and the $y$-direction by 3 is $\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$, and applying it to the point $(1, 1)$ gives $(2, 3)$.

And a matrix that rotates by an angle $\theta$ is:

$$
\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
$$

And that single object encodes a whole geometric operation, and it is the foundation of the computer graphics you use every day.

### Worked calculation: a rotation

And you want to rotate the point $(1, 0)$ by 90 degrees. And $\cos 90^\circ = 0$ and $\sin 90^\circ = 1$, and the matrix is $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, and multiplying gives $(0, 1)$, which is the point a quarter turn counterclockwise from $(1, 0)$. And that is right.

## Solving systems with matrices

And the reason matrices exist as a subject is that they are the natural form for a system of equations, and that comes next in this topic.

And for now it is enough to see that a matrix equation is a compressed way of writing several equations at once, and that matrix multiplication is the operation that updates all of them together.

### Worked calculation: a matrix equation that is a recurrence

And a population of bacteria grows with 20% each generation, and 10% of the population is removed each generation. And then the next generation's population is $0.9$ times the current one plus $0.1$ times the current one, which is $0.8N$. And a more interesting case has two populations that feed each other, and then the update is a matrix multiplication.

And if $\begin{pmatrix} N_1' \\ N_2' \end{pmatrix} = \begin{pmatrix} 0.9 & 0.2 \\ 0.1 & 1.0 \end{pmatrix}\begin{pmatrix} N_1 \\ N_2 \end{pmatrix}$, then everything about the future of the system is contained in that one matrix.

## The mathematics of matrices

And the set of all $n \times n$ matrices forms what is called **matrix algebra**, and the important facts are these.

And the **rank** of a matrix is the number of linearly independent rows or columns, and it tells you how much independent information the matrix carries. And a matrix with more rows than columns, or the other way round, is **rectangular** and cannot be inverted. And the **trace** of a square matrix is the sum of its diagonal entries.

And the eigenvalue equation $A\mathbf{v} = \lambda \mathbf{v}$ says that applying $A$ to a particular vector $\mathbf{v}$ leaves it pointing in the same direction and scales its length by $\lambda$, and those directions are the ones a transformation leaves unchanged, and they turn out to govern almost everything about how a matrix behaves.

## Where matrices are used

And matrices are the standard tool in almost every quantitative science. And a system of linear equations becomes a matrix equation. And the equilibrium of a chemical reaction network is a matrix equation with a zero eigenvalue, because the amounts at equilibrium are the vector that does not change. And the rotation of a rigid body in three dimensions is a matrix, and so is the stress in a structure, and so is the covariance matrix of a Gaussian distribution.

And in computing, a matrix is how you store a linear transformation, and the fast algorithms for multiplying matrices are among the most studied code in existence.

And there is one more idea that makes matrices feel less arbitrary. And the eigenvalues of a matrix, the special vectors it leaves pointing the same way, tell you how the transformation behaves over many repetitions. And if an eigenvalue is larger than 1 then repeated application grows along that direction, and if it is smaller than 1 then it decays, and if it is exactly 1 then it stays, and that single statement explains the stability of a chemical network, the growth of a population and the oscillation of a coupled system.

## Your turn

**What is the size of the product of a $3 \times 5$ matrix and a $5 \times 2$ matrix?** It is $3 \times 2$, because the inner dimensions 5 and 5 must match.

**Compute the entry in row 1, column 2 of $AB$ where $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$.** It is $1 \times 6 + 2 \times 8 = 22$.

**Why is matrix multiplication not commutative?** Because the top left entry of $AB$ and of $BA$ are different numbers in general, $1 \times 5 + 2 \times 7 = 19$ against $5 \times 1 + 6 \times 3 = 23$.

**What does the identity matrix do?** Nothing, because $AI = A$, and it is the multiplicative equivalent of the number zero for addition.

**What does it mean for a vector to be an eigenvector of a matrix?** That applying the matrix to it leaves it pointing in the same direction, only longer or shorter by the eigenvalue.

## What to take away

A matrix is a rectangular array of numbers with addition, scaling and multiplication defined on it, and multiplication works by taking dot products of rows with columns. And matrices are not commutative and the identity leaves everything alone. And the reason they matter is that they encode transformations of the plane and space, and the same object solves systems of equations.
