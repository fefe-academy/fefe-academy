---
title: "The Transpose, Symmetric and Antisymmetric Matrices"
level: 5
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Turn the rows into columns, and you get the transpose. It reverses products, it finds hidden symmetry, and it splits every square matrix into two simple parts."
---
In a table of distances between cities, you can look up Boston to Chicago, or Chicago to Boston. Both cells say the same. The table is its own mirror image along the diagonal. Now think of a soccer league where each cell says by how many goals the row team beat the column team. If it's 3 in one cell, it's $-3$ in its mirror cell. These two kinds of tables, as it turns out, are enough to build all the others.

## What's the transpose?

Write the rows as columns. The entry in row $i$ and column $j$ moves to row $j$ and column $i$:

**Example 1.** $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix} \;\Rightarrow\; A^t = \begin{pmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{pmatrix}$. A $2\times3$ matrix becomes a $3\times2$ matrix. The numbers on the diagonal stay where they are.

| Rule | In words |
| --- | --- |
| $(A^t)^t = A$ | twice, and you're back |
| $(A + B)^t = A^t + B^t$ | piece by piece |
| $(kA)^t = kA^t$ | numbers don't care |
| $(AB)^t = B^tA^t$ | **the order turns around** |

**Example 2.** $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 1 \\ 5 & 2 \end{pmatrix}$. $AB = \begin{pmatrix} 10 & 5 \\ 20 & 11 \end{pmatrix}$, so $(AB)^t = \begin{pmatrix} 10 & 20 \\ 5 & 11 \end{pmatrix}$. And $B^tA^t = \begin{pmatrix} 0 & 5 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix} = \begin{pmatrix} 10 & 20 \\ 5 & 11 \end{pmatrix}$. ✓

Why does the order turn around? Look at the sizes. If $A$ is $2\times3$ and $B$ is $3\times5$, then $A^t$ is $3\times2$ and $B^t$ is $5\times3$. $A^tB^t$ wouldn't even exist, but $B^tA^t$ does.

![A square matrix with its main diagonal highlighted as a mirror. Arrows swap the entries on both sides of it.](/figures/mirrordiag.svg)

## Symmetric and antisymmetric

- **Symmetric:** $A^t = A$. Each entry equals its mirror image, $a_{ij} = a_{ji}$.
- **Antisymmetric** (or skew-symmetric): $A^t = -A$. Each entry is the opposite of its mirror image, $a_{ij} = -a_{ji}$.

**Example 3.** $S = \begin{pmatrix} 2 & 7 & -1 \\ 7 & 0 & 4 \\ -1 & 4 & 5 \end{pmatrix}$ is symmetric. $T = \begin{pmatrix} 0 & 3 & -2 \\ -3 & 0 & 6 \\ 2 & -6 & 0 \end{pmatrix}$ is antisymmetric.

What has to be on the diagonal of an antisymmetric matrix? There, $a_{ii} = -a_{ii}$, so only **zeros**. No team beats itself.

**Example 4.** For which $a$, $b$, $c$ is $\begin{pmatrix} 1 & a + 1 & 4 \\ 3 & 2 & b \\ c & -1 & 0 \end{pmatrix}$ symmetric? $a + 1 = 3$, $c = 4$, $b = -1$: $a = 2$.

**Example 5.** How many free numbers does a symmetric $3\times3$ matrix have? Three on the diagonal and three above it: 6. An antisymmetric one has only 3. Remember that number, because three numbers are also a vector in space, and that's no coincidence.

## Two matrices that are always symmetric

**Example 6.** For every matrix $A$, even if it isn't square, $AA^t$ is symmetric: $(AA^t)^t = (A^t)^tA^t = AA^t$. Try it: $\begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 1 \end{pmatrix}$ gives $AA^t = \begin{pmatrix} 5 & 1 \\ 1 & 11 \end{pmatrix}$.

On its diagonal, there are the sums of the squares of each row. So if $AA^t = 0$, then all of $A$ is zero. And off the diagonal, there are the dot products of the rows.

**Example 7.** For a square $A$: $A + A^t$ is symmetric and $A - A^t$ is antisymmetric. Proof of the second: $(A - A^t)^t = A^t - A = -(A - A^t)$.

## Every matrix is a sum of the two

And now put them together:

$$
A = \underbrace{\frac{A + A^t}{2}}_{\text{symmetric}} + \underbrace{\frac{A - A^t}{2}}_{\text{antisymmetric}}
$$

**Example 8.** $A = \begin{pmatrix} 1 & 6 \\ 2 & 3 \end{pmatrix}$: $S = \begin{pmatrix} 1 & 4 \\ 4 & 3 \end{pmatrix}$ and $T = \begin{pmatrix} 0 & 2 \\ -2 & 0 \end{pmatrix}$. Add them, and you've got $A$ again. In each pair of mirror cells, $S$ holds the average and $T$ holds what's missing.

![A square matrix is written as the sum of two: one that equals its mirror image, and one whose mirror image has the opposite signs and zeros on the diagonal.](/figures/splitmatrix.svg)

It's the same as with functions, by the way. Every function can be split into an even and an odd part, with the same formula. If an idea works twice, it's usually a good one.

## Working with proofs

Problems about symmetry are often proofs. The recipe is short. Write down the transpose of the whole expression, use the rules, and see whether you get the same thing back.

**Example 9.** $A$ and $B$ are symmetric. Is $AB$ symmetric, too? $(AB)^t = B^tA^t = BA$. That's only $AB$ if they commute. So in general, no: $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}$.

**Example 10.** $A$ is antisymmetric. What about $A^2$? $(A^2)^t = A^tA^t = (-A)(-A) = A^2$. It's symmetric. And $A^3$ is antisymmetric again.

**Example 11.** $A$ is symmetric and $B$ is any square matrix of the same size. Then $B^tAB$ is symmetric: $(B^tAB)^t = B^tA^tB = B^tAB$. The outer ones swap places and turn into each other.

**Example 12.** A matrix with $A^tA = I$ is called **orthogonal**. A rotation is one: with $c = \cos\alpha$ and $s = \sin\alpha$, $\begin{pmatrix} c & s \\ -s & c \end{pmatrix}\begin{pmatrix} c & -s \\ s & c \end{pmatrix} = \begin{pmatrix} c^2 + s^2 & 0 \\ 0 & s^2 + c^2 \end{pmatrix} = I$. To undo a rotation, you only have to flip the table across its diagonal. A game console does that millions of times a second, and it's glad that it never has to calculate an inverse.

## Your turn

**$A$ is $4 \times 2$. What size is $A^t A$?** $2 \times 2$, and it's symmetric.

**What's $(ABC)^t$?** $C^t B^t A^t$: the order turns around.

**What's on the diagonal of an antisymmetric matrix?** Only zeros, because each of those entries has to be its own opposite.

**Is the product of two symmetric matrices always symmetric?** No, only if the two matrices commute.

**How do you split a square matrix $A$ into a symmetric and an antisymmetric part?** $\frac{A + A^t}{2}$ is the symmetric part and $\frac{A - A^t}{2}$ the antisymmetric one.

## What to take away

The transpose swaps rows and columns and turns products around. Symmetric means equal to its mirror image, antisymmetric means opposite, and every square matrix is a sum of both.
