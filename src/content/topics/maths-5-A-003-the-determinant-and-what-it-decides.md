---
title: "The Determinant and What It Decides"
level: 5
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "One number computed from a matrix decides whether it can be inverted, whether it stretches or flattens the plane, and whether a system has a solution."
---
And the **determinant** of a square matrix is a single number computed from its entries, and it turns out to carry an astonishing amount of information. And it tells you whether the matrix can be inverted, and it tells you the factor by which the matrix stretches area, and it tells you how many solutions a system has.

And for a $2 \times 2$ matrix the formula is short enough to memorize:

$$
\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc
$$

And for a $3 \times 3$ matrix it is the sum of three products of entries along the diagonals, with signs:

$$
\det A = a(ei - fh) - b(di - fg) + c(dh - eg)
$$

### Worked calculation: a 3 by 3 determinant

And $A = \begin{pmatrix} 2 & 1 & 0 \\ 3 & -1 & 2 \\ 1 & 4 & 5 \end{pmatrix}$. And expanding along the first row gives $2((-1)(5) - (2)(4)) - 1((3)(5) - (2)(1)) + 0$, which is $2(-5 - 8) - 1(15 - 2) = -26 - 13 = -39$.

And the check is that the determinant must be zero if the matrix is singular, and if one row is a combination of the others. And here no row is, so a nonzero determinant is what we expect.

## What the determinant decides

And the fundamental fact about determinants is this: **a square matrix is invertible if and only if its determinant is nonzero**.

And that single statement is why the determinant is worth computing. And it also decides the number of solutions of a system, because $A\mathbf{x} = \mathbf{b}$ has a unique solution when $\det A \ne 0$, and either none or infinitely many when $\det A = 0$.

And there is a second property that is just as useful, and it is about **area**. And the determinant of a matrix is the factor by which the matrix scales area, and a determinant of 2 means the transformation doubles every area, and a determinant of $\frac{1}{2}$ halves it, and a determinant of $-1$ preserves area but reverses the orientation, which is what a reflection does.

### Worked calculation: the determinant as a scale factor

And $A = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}$. And the determinant is 6, and the matrix stretches the $x$-direction by 3 and the $y$-direction by 2, so it multiplies every area by 6. And a unit square becomes a rectangle of area 6.

And $B = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, the rotation matrix, has determinant 1, and a rotation preserves area exactly, which is a nice consistency check.

## The rules of determinants

And there are a handful of properties that let you compute determinants without expanding, and they are worth having.

And **Laplace expansion** along any row or column gives the determinant as a sum of signed minors, and you expand along the row or column with the most zeros. And **row operations** change the determinant in predictable ways: adding a multiple of one row to another leaves the determinant unchanged, swapping two rows changes its sign, and multiplying a row by $k$ multiplies the determinant by $k$. And the **determinant of a product** is the product of the determinants, and the **determinant of a transpose** equals the determinant.

### Worked calculation: using row operations

And $A = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}$. And subtracting twice the first row from the second row leaves the determinant unchanged and gives $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, whose determinant is $1 \times 1 - 0 \times 1 = 1$. And the original determinant is $1 \times 3 - 1 \times 2 = 1$ as well.

## The determinant in three dimensions

And the area interpretation generalizes. And the absolute value of the determinant of three vectors is the volume of the parallelepiped they span, and if the determinant is zero then the three vectors are coplanar, and one of them is a combination of the other two.

### Worked calculation: the volume of a parallelepiped

And the vectors are $\mathbf{u} = (1, 0, 0)$, $\mathbf{v} = (0, 1, 0)$ and $\mathbf{w} = (1, 1, 1)$. And the determinant of the matrix with those as rows is 1, and the volume of the parallelepiped is 1 cubic unit. And $\mathbf{w}$ is the sum of $\mathbf{u}$ and $\mathbf{v}$ plus one in the third direction, and the parallelepiped really is a unit cube sheared a little.

## Cramer's rule

And when the determinant is nonzero you can solve a system with determinants alone, and this is **Cramer's rule**.

And for $A\mathbf{x} = \mathbf{b}$ with $A$ a $2 \times 2$ matrix, the first unknown is:

$$
x = \frac{\det A_1}{\det A}
$$

And where $A_1$ is the matrix $A$ with its first column replaced by $\mathbf{b}$.

### Worked calculation: Cramer's rule

And the system is $2x + y = 5$ and $x - 3y = -1$. And $\det A = 2(-3) - 1(1) = -7$. And $A_1 = \begin{pmatrix} 5 & 1 \\ -1 & -3 \end{pmatrix}$, whose determinant is $5(-3) - 1(-1) = -15 + 1 = -14$, so $x = \frac{-14}{-7} = 2$.

And $A_2 = \begin{pmatrix} 2 & 5 \\ 1 & -1 \end{pmatrix}$, whose determinant is $2(-1) - 5(1) = -7$, so $y = \frac{-7}{-7} = 1$.

And Cramer's rule is elegant but it is slower than elimination in practice, and it is taught because it shows the structure clearly.

## The determinant and the sciences

And in physics the determinant appears wherever you have a system of coupled equations, and the vanishing of a determinant is often a **resonance condition**, because it says that a nontrivial solution exists at that particular value of the parameter.

And in chemistry the determinant of the rate matrix of a reaction network gives the rates, and the vanishing of the determinant of the matrix of a conservation law gives the equilibrium.

And in geometry the determinant of three vectors gives the volume of the parallelepiped they span, and setting it to zero says they are coplanar.

And in structural engineering the determinant of the stiffness matrix of a frame decides whether the frame is rigid, and a zero determinant means there is a mechanism and the structure can move without the members being stressed at all.

## Your turn

**Find the determinant of $\begin{pmatrix} 4 & 2 \\ 3 & 1 \end{pmatrix}$.** It is $4 \times 1 - 2 \times 3 = 4 - 6 = -2$.

**What does a determinant of zero tell you?** That the matrix is singular, that it has no inverse, and that the corresponding system has either no solution or infinitely many.

**A matrix has determinant 3. What happens to area under the transformation it represents?** Every area is multiplied by 3.

**Why is a reflection's determinant negative?** Because it reverses the orientation of the plane, and the sign of the determinant records that orientation.

**Apply Cramer's rule to $3x + 2y = 7$ and $x - y = 1$.** The determinant is $3(-1) - 2(1) = -5$, and replacing the first column gives $\begin{pmatrix} 7 & 2 \\ 1 & -1 \end{pmatrix}$ with determinant $-9$, so $x = \frac{-9}{-5} = 1.8$, and replacing the second gives $\begin{pmatrix} 3 & 7 \\ 1 & 1 \end{pmatrix}$ with determinant $-4$, so $y = \frac{-4}{-5} = 0.8$.

## What to take away

The determinant of a matrix is one number computed from its entries, and it is nonzero exactly when the matrix is invertible. And it scales area, and its sign records orientation. And it decides the number of solutions of a system, and Cramer's rule uses it to find them without any row reduction.
