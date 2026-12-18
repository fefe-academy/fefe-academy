---
title: "Matrices: What They Are and What They Do"
level: 5
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "A matrix is a table of numbers with rules about how the tables combine. Once you see that it is a machine for doing the same operation to many things at once, it stops being frightening."
---
What is a matrix, and how is its size written? A **matrix** is a rectangular array of numbers, or of other mathematical objects, arranged in **rows** and **columns**, and the numbers in it are called its **entries** or its **elements**. The size of a matrix is its number of rows and columns, written $m \times n$ and read "m by n".

At first a matrix seems to be nothing more than a table, and it is worth sitting with that for a moment. A table of numbers is exactly what you have when you record many measurements of many subjects, or many coefficients of many equations, or the state of many things at once. What a matrix gives you is the ability to operate on all of those numbers together, as one object.

## What operations can you do with matrices?

Three operations matter.

You can **add** two matrices, but only if they have the same size, and then you add entry by entry. You can **multiply** a matrix by a number, and then you multiply every entry by it. You can **multiply** two matrices, and that one has a rule that catches everybody the first time.

The rule is that you multiply rows by columns. The entry in row $i$ and column $j$ of the product $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$. The size of the result is set by the inner dimensions: an $m \times n$ matrix times an $n \times p$ matrix gives an $m \times p$ matrix.

### How do you multiply two matrices?

$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$. The top left entry of $AB$ is row 1 of $A$ dotted with column 1 of $B$, which is $1 \times 5 + 2 \times 7 = 19$. The top right is $1 \times 6 + 2 \times 8 = 22$. The bottom left is $3 \times 5 + 4 \times 7 = 43$. The bottom right is $3 \times 6 + 4 \times 8 = 50$.

Notice that $AB \ne BA$, because $BA$ has top left entry $5 \times 1 + 6 \times 3 = 23$. Matrix multiplication is not commutative, and that is one of the things that makes matrices different from numbers.

## What are the identity and the transpose?

There are two special matrices that come up constantly.

The **identity matrix** $I$ has ones on the diagonal and zeros elsewhere, and it does nothing: $AI = A$ and $IA = A$. For a $2 \times 2$ it is $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.

The **transpose** of a matrix is what you get by exchanging rows and columns, and the transpose of $A$ above is $\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$, and it matters because $(AB)^T = B^T A^T$.

## How do matrices transform the plane?

The reason matrices matter is that they perform transformations of the plane, and the same matrix that encodes a system of equations also encodes a rotation or a stretch.

A matrix that scales the $x$-direction by 2 and the $y$-direction by 3 is $\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$, and applying it to the point $(1, 1)$ gives $(2, 3)$.

A matrix that rotates by an angle $\theta$ is:

$$
\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
$$

That single object encodes a whole geometric operation, and it is the foundation of the computer graphics you use every day.

### How do you rotate a point with a matrix?

You want to rotate the point $(1, 0)$ by 90 degrees. $\cos 90^\circ = 0$ and $\sin 90^\circ = 1$, and the matrix is $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, and multiplying gives $(0, 1)$, which is the point a quarter turn counterclockwise from $(1, 0)$. That is right.

## How are systems of equations solved with matrices?

The reason matrices exist as a subject is that they are the natural form for a system of equations, and that comes next in this topic.

For now it is enough to see that a matrix equation is a compressed way of writing several equations at once, and that matrix multiplication is the operation that updates all of them together.

### How is a recurrence written as a matrix equation?

A population of bacteria grows with 20% each generation, and 10% of the population is removed each generation. Then the next generation's population is $0.9$ times the current one plus $0.1$ times the current one, which is $0.8N$. A more interesting case has two populations that feed each other, and then the update is a matrix multiplication.

If $\begin{pmatrix} N_1' \\ N_2' \end{pmatrix} = \begin{pmatrix} 0.9 & 0.2 \\ 0.1 & 1.0 \end{pmatrix}\begin{pmatrix} N_1 \\ N_2 \end{pmatrix}$, then everything about the future of the system is contained in that one matrix.

## What is the mathematics of matrices?

The set of all $n \times n$ matrices forms what is called **matrix algebra**, and the important facts are these.

The **rank** of a matrix is the number of linearly independent rows or columns, and it tells you how much independent information the matrix carries. A matrix with more rows than columns, or the other way round, is **rectangular** and cannot be inverted. The **trace** of a square matrix is the sum of its diagonal entries.

The eigenvalue equation $A\mathbf{v} = \lambda \mathbf{v}$ says that applying $A$ to a particular vector $\mathbf{v}$ leaves it pointing in the same direction and scales its length by $\lambda$, and those directions are the ones a transformation leaves unchanged, and they turn out to govern almost everything about how a matrix behaves.

## Where are matrices used?

Matrices are the standard tool in almost every quantitative science. A system of linear equations becomes a matrix equation. The equilibrium of a chemical reaction network is a matrix equation with a zero eigenvalue, because the amounts at equilibrium are the vector that does not change. The rotation of a rigid body in three dimensions is a matrix, and so is the stress in a structure, and so is the covariance matrix of a Gaussian distribution.

In computing, a matrix is how you store a linear transformation, and the fast algorithms for multiplying matrices are among the most studied code in existence.

There is one more idea that makes matrices feel less arbitrary. The eigenvalues of a matrix, the special vectors it leaves pointing the same way, tell you how the transformation behaves over many repetitions. If an eigenvalue is larger than 1 then repeated application grows along that direction, and if it is smaller than 1 then it decays, and if it is exactly 1 then it stays, and that single statement explains the stability of a chemical network, the growth of a population and the oscillation of a coupled system.

## Your turn

**What is the size of the product of a $3 \times 5$ matrix and a $5 \times 2$ matrix?** It is $3 \times 2$, because the inner dimensions 5 and 5 must match.

**Compute the entry in row 1, column 2 of $AB$ where $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$.** It is $1 \times 6 + 2 \times 8 = 22$.

**Why is matrix multiplication not commutative?** Because the top left entry of $AB$ and of $BA$ are different numbers in general, $1 \times 5 + 2 \times 7 = 19$ against $5 \times 1 + 6 \times 3 = 23$.

**What does the identity matrix do?** Nothing, because $AI = A$, and it is the multiplicative equivalent of the number zero for addition.

**What does it mean for a vector to be an eigenvector of a matrix?** That applying the matrix to it leaves it pointing in the same direction, only longer or shorter by the eigenvalue.

## What to take away

A matrix is a rectangular array of numbers with addition, scaling and multiplication defined on it, and multiplication works by taking dot products of rows with columns. Matrices are not commutative and the identity leaves everything alone. The reason they matter is that they encode transformations of the plane and space, and the same object solves systems of equations.
