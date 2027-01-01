---
title: "The Rank of a Matrix"
level: 5
subject: maths
unit: "A"
order: 12
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "How much independent information does a table of numbers hold? The rank answers it, by elimination or by determinants, with or without a parameter."
---
You ask three witnesses about a robbery. If the third only repeats what the first two said, you have three statements but only two pieces of information. A matrix works in the same way. Each row is a statement, and some of them may be combinations of others. The **rank** counts how many are truly independent.

## What is the rank?

The **rank** of a matrix is the number of rows that are linearly independent. A row depends on the others if you can obtain it by multiplying them by numbers and adding.

$$
\begin{pmatrix} 1 & 2 & 3 \\ 2 & 0 & 1 \\ 4 & 4 & 7 \end{pmatrix}
$$

The third row is twice the first plus the second, so it adds nothing new. The first two aren't proportional. The rank is 2.

A surprising theorem says that the number of independent **columns** is always the same as that of rows. So the rank can't exceed either of them. A $3 \times 5$ matrix has a rank of 3 at most.

## How do you find it by elimination?

Make zeros as in Gaussian elimination. The row operations don't change the rank. When you have a staircase, count the rows that aren't all zeros.

$$
\begin{pmatrix} 1 & 2 & -1 & 3 \\ 2 & 5 & 1 & 4 \\ 1 & 3 & 2 & 1 \end{pmatrix} \to \begin{pmatrix} 1 & 2 & -1 & 3 \\ 0 & 1 & 3 & -2 \\ 0 & 1 & 3 & -2 \end{pmatrix} \to \begin{pmatrix} 1 & 2 & -1 & 3 \\ 0 & 1 & 3 & -2 \\ 0 & 0 & 0 & 0 \end{pmatrix}
$$

The rank is 2.

## How do you find it by determinants?

A **minor** of order $k$ is a determinant made with $k$ rows and $k$ columns of the matrix. The rank is the order of the largest minor that isn't zero.

For a square matrix of order 3:

1. If $|A| \neq 0$, the rank is 3.
2. If $|A| = 0$, look for a minor of order 2 that isn't zero. If you find **one**, the rank is 2.
3. If all the minors of order 2 are zero, the rank is 1, unless the matrix is all zeros.

One nonzero minor is enough to prove that the rank is at least that large. To prove that it is smaller, all of them must be zero.

### What if the matrix isn't square?

For a $3 \times 4$ matrix there are four minors of order 3. You don't have to calculate all of them. Find a nonzero minor of order 2 and **border** it, that is, add the remaining row and each of the remaining columns in turn. If all the bordered minors are zero, the rank is 2.

In the example above, take $\begin{vmatrix} 1 & 2 \\ 2 & 5 \end{vmatrix} = 1$. Border it with the third row and the third column, and then with the fourth:

$$
\begin{vmatrix} 1 & 2 & -1 \\ 2 & 5 & 1 \\ 1 & 3 & 2 \end{vmatrix} = 0 \qquad \begin{vmatrix} 1 & 2 & 3 \\ 2 & 5 & 4 \\ 1 & 3 & 1 \end{vmatrix} = 0
$$

Two determinants instead of four, and the rank is 2 again.

## How do you discuss the rank with a parameter?

Find the rank of $A = \begin{pmatrix} m & 1 & 1 \\ 1 & m & 1 \\ 1 & 1 & m \end{pmatrix}$ for each value of $m$.

**Step 1.** $|A| = (m + 2)(m - 1)^2$. It is zero for $m = -2$ and $m = 1$.

**Step 2.** If $m \neq -2$ and $m \neq 1$, the rank is 3.

**Step 3.** Study each special value by itself, with its number written in the matrix.

- $m = -2$: the matrix is $\begin{pmatrix} -2 & 1 & 1 \\ 1 & -2 & 1 \\ 1 & 1 & -2 \end{pmatrix}$. The minor $\begin{vmatrix} -2 & 1 \\ 1 & -2 \end{vmatrix} = 3$ isn't zero. The rank is 2.
- $m = 1$: all the entries are 1. Every minor of order 2 is zero. The rank is 1.

Don't assume that a zero determinant means a rank of 2. As the last case shows, it can fall further.

### And if it isn't square?

For $B = \begin{pmatrix} 1 & k & 2 \\ 2 & 4 & 4 \end{pmatrix}$, the rank is 2 unless all the minors of order 2 are zero: $4 - 2k = 0$, $4 - 4 = 0$ and $4k - 8 = 0$. All of them vanish for $k = 2$. So the rank is 1 for $k = 2$ and 2 otherwise.

## What is the rank good for?

- It tells you if a system of equations has a solution, and how many. That is the next lesson.
- It tells you if vectors are independent. Three vectors in space form a basis exactly when the matrix of their components has rank 3.
- It tells you how much of an image can be compressed. A photograph is a huge matrix, and if its rank is low you can store it with far fewer numbers.

## Your turn

**What does it mean that the rank of a $4 \times 4$ matrix is 2?** Only two of its rows are independent, and the other two can be obtained by combining them. Its determinant is therefore zero.

**What is the largest possible rank of a $2 \times 5$ matrix?** It is 2, because the rank can't exceed the number of rows or the number of columns.

**How many nonzero minors do you need to show that the rank is at least 2?** One is enough. If a minor of order 2 isn't zero, those two rows are independent.

**If the determinant of a $3 \times 3$ matrix is zero, is its rank 2?** Not always. It is 2 if some minor of order 2 isn't zero, and 1 if all of them vanish.

**Do row operations change the rank of a matrix?** They don't. Swapping rows, multiplying a row by a number other than zero and adding multiples of another row all keep the number of independent rows.

## What to take away

The rank is the number of independent rows, equal to the number of independent columns. Find it by elimination, counting the rows that survive, or by determinants, as the order of the largest minor that isn't zero. With a parameter, find where the determinant vanishes, and then study each of those values separately, because the rank may fall by more than one.
