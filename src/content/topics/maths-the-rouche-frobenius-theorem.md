---
title: "The Rouché-Frobenius Theorem"
level: 5
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Compare two ranks, and you know whether a system has one solution, none or infinitely many before you solve it."
---
Before an expedition sets off for a treasure, it would be nice to know whether the treasure exists. With systems of equations you can know. The theorem in this lesson compares the rank of two matrices and tells you, without solving anything, whether there is a solution and whether there is only one.

## Which two matrices do you compare?

Take a system with $n$ unknowns. Its coefficients form the matrix $A$. If you add the column of constants you get the **augmented matrix** $A^*$.

$$
\begin{cases} x + y - z = 1 \\ 2x - y + z = 5 \\ x - 2y + 2z = 4 \end{cases} \qquad A = \begin{pmatrix} 1 & 1 & -1 \\ 2 & -1 & 1 \\ 1 & -2 & 2 \end{pmatrix} \qquad A^* = \left(\begin{array}{rrr|r} 1 & 1 & -1 & 1 \\ 2 & -1 & 1 & 5 \\ 1 & -2 & 2 & 4 \end{array}\right)
$$

$A^*$ has one more column, so its rank is either the same as that of $A$ or one more.

## What does the theorem say?

| Ranks | The system is | Solutions |
| --- | --- | --- |
| $\operatorname{rank} A \neq \operatorname{rank} A^*$ | inconsistent | none |
| $\operatorname{rank} A = \operatorname{rank} A^* = n$ | consistent and determinate | one |
| $\operatorname{rank} A = \operatorname{rank} A^* < n$ | consistent and indeterminate | infinitely many, with $n - \operatorname{rank} A$ free parameters |

### Why is it true?

Write the system as a combination of columns:

$$
x\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix} + y\begin{pmatrix} 1 \\ -1 \\ -2 \end{pmatrix} + z\begin{pmatrix} -1 \\ 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 1 \\ 5 \\ 4 \end{pmatrix}
$$

Solving the system means building the last column from the others. If that is possible, it depends on them and adding it doesn't raise the rank. If it isn't, it is independent of them and the rank goes up by one.

## How do you apply it to the example?

**The rank of $A$.** Its determinant is zero, because the second and the third columns are opposite. The minor $\begin{vmatrix} 1 & 1 \\ 2 & -1 \end{vmatrix} = -3$ isn't zero. So $\operatorname{rank} A = 2$.

**The rank of $A^*$.** Border that minor with the third row and the column of constants:

$$
\begin{vmatrix} 1 & 1 & 1 \\ 2 & -1 & 5 \\ 1 & -2 & 4 \end{vmatrix} = (-4 + 5 - 4) - (-1 - 10 + 8) = -3 + 3 = 0
$$

So $\operatorname{rank} A^* = 2$.

**Conclusion.** Both are 2 and there are 3 unknowns, so there are infinitely many solutions with $3 - 2 = 1$ parameter.

### How do you write the solutions?

Keep the rows and the unknowns of the nonzero minor, the first two equations and $x$ and $y$. Move the other unknown to the right as a parameter, $z = \lambda$:

$$
\begin{cases} x + y = 1 + \lambda \\ 2x - y = 5 - \lambda \end{cases} \quad \Rightarrow \quad 3x = 6 \quad \Rightarrow \quad x = 2, \ y = \lambda - 1, \ z = \lambda
$$

The third equation is a consequence of the others, and you can forget it.

## What does it mean in space?

Each equation with three unknowns is a **plane**. The system asks for the points that three planes share.

| rank $A$ | rank $A^*$ | The three planes |
| --- | --- | --- |
| 3 | 3 | meet at a point, like the corner of a room |
| 2 | 3 | have no common point: a prism, or two parallel planes cut by the third |
| 2 | 2 | share a line, like the pages of a book |
| 1 | 2 | are parallel, and at least two are different |
| 1 | 1 | are the same plane |

In the example, the planes share the line $(2, \lambda - 1, \lambda)$.

## What happens with a homogeneous system?

If all the constants are zero, the system always has the solution $(0, 0, 0)$, called **trivial**. The two ranks are equal automatically, since a column of zeros never raises the rank. The only question is whether there are more solutions.

- $|A| \neq 0$: only the trivial one.
- $|A| = 0$: infinitely many.

So for a square homogeneous system, "has solutions other than zero" and "the determinant is zero" mean the same.

## What if there are more or fewer equations than unknowns?

With **fewer** equations than unknowns, the rank can't reach $n$, so the solution can never be unique. With **more**, there may still be a solution if some equations depend on others. For four equations with three unknowns, $A^*$ is square of order 4. If $|A^*| \neq 0$, its rank is 4 while that of $A$ is at most 3, so there is no solution. That single determinant saves a lot of work.

## Your turn

**What is the difference between $A$ and $A^*$?** $A$ contains only the coefficients of the unknowns. $A^*$ has one more column, with the constant terms.

**If $\operatorname{rank} A = 2$ and $\operatorname{rank} A^* = 3$, how many solutions are there?** None. The column of constants can't be obtained from the columns of the coefficients.

**A system with 4 unknowns has both ranks equal to 2. How many parameters does the solution have?** $4 - 2 = 2$ free parameters, so the solutions form a plane inside a space of four dimensions.

**Can a homogeneous system be inconsistent?** It can't, because all the unknowns equal to zero always satisfy it.

**Can two equations with three unknowns have a unique solution?** They can't. The rank is 2 at most, which is less than the number of unknowns, so there are none or infinitely many.

## What to take away

Compare the rank of the coefficients with that of the augmented matrix. If they are different, there is no solution. If they are equal, the solution is unique when the rank equals the number of unknowns, and otherwise there is one free parameter for each unit of difference. In space, the three equations are planes, and the ranks tell you how they meet.
