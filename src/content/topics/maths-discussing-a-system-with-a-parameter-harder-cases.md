---
title: "Discussing a System with a Parameter: Harder Cases"
level: 5
subject: maths
unit: "B"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two parameters, a parameter on the right side, or a system that isn't square. Learn to keep the discussion tidy when there are many cases."
---
Solving a system is a craft. Discussing one is more like being a judge. You don't decide one case, you decide all of them: for these values, there's one solution, for those, there's none, and here, there are infinitely many. Each verdict needs a reason, and no case may be left out. With a single parameter, that's routine. Now there'll be two of them, or one sitting in an unpleasant place.

## The tool and the table

The **theorem of Rouché-Frobenius** compares the rank of $A$ with the rank of the augmented matrix $A^*$:

| | Verdict |
| --- | --- |
| $\operatorname{rank}A = \operatorname{rank}A^* = n$ | one solution |
| $\operatorname{rank}A = \operatorname{rank}A^* < n$ | infinitely many, $n - \operatorname{rank}$ free unknowns |
| $\operatorname{rank}A \ne \operatorname{rank}A^*$ | none |

**Example 1.** $\begin{cases} x + y + z = m + 2 \\ x - my + z = 1 \\ mx + y + z = 4 \end{cases}$. $|A| = -m + m + 1 + m^2 - 1 - 1 = m^2 - 1$.

- $m \ne \pm1$: one solution.
- $m = 1$: $\begin{cases} x + y + z = 3 \\ x - y + z = 1 \\ x + y + z = 4 \end{cases}$: $3 = 4$? None.
- $m = -1$: $\begin{cases} x + y + z = 1 \\ x + y + z = 1 \\ -x + y + z = 4 \end{cases}$: infinitely many, $x = -1.5$, $y + z = 2.5$.

Look how different the two special values are. That's why you have to write each of them out with numbers. You can't treat them together.

## Two parameters

**Example 2.** $\begin{cases} x + y + z = 2 \\ x + 2y + 3z = 5 \\ x + 3y + az = b \end{cases} \to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 2 & 3 \\ 0 & 2 & a - 1 & b - 2 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & a - 5 & b - 8 \end{array}\right)$

| | | |
| --- | --- | --- |
| $a \ne 5$ | one solution | for **every** $b$ |
| $a = 5$, $b = 8$ | infinitely many | $0 = 0$ |
| $a = 5$, $b \ne 8$ | none | $0 = b - 8$ |

The one on the left side, $a$, decides whether it's a normal case. Only if it isn't does the one on the right, $b$, get a say. Draw it as a tree, and nothing can go missing.

![A tree of decisions. First question: is a equal to 5? If not, one solution. If yes, second question: is b equal to 8? Yes leads to infinitely many, no leads to none.](/figures/casetree.svg)

**Example 3.** $\begin{cases} ax + y = 1 \\ x + y = b \end{cases}$. $|A| = a - 1$. $a \ne 1$: one. $a = 1$: both left sides are $x + y$, so $b = 1$: infinitely many, $b \ne 1$: none.

## When you can't use the determinant

**Example 4.** Three equations, two unknowns: $\begin{cases} x + y = 3 \\ 2x - y = m \\ x + my = 5 \end{cases}$. $A$ has rank 2 always, since $\begin{vmatrix} 1 & 1 \\ 2 & -1 \end{vmatrix} = -3$. For a solution, $|A^*|$ has to be zero:

$$
\begin{vmatrix} 1 & 1 & 3 \\ 2 & -1 & m \\ 1 & m & 5 \end{vmatrix} = -5 + m + 6m + 3 - m^2 - 10 = -(m^2 - 7m + 12) = 0 \;\Rightarrow\; m = 3,\; 4
$$

For $m = 3$: $(2, 1)$. For $m = 4$: $\left(\frac73, \frac23\right)$. For all other values, there's none. Here, it's turned around: consistent is the exception.

**Example 5.** Two equations, three unknowns: $\begin{cases} x + my + z = 1 \\ mx + 4y + 2z = 2 \end{cases}$. Minors: $4 - m^2$, $2 - m$, $2m - 4$. All of them are zero only at $m = 2$. Then the second equation is twice the first: infinitely many with two parameters. For $m \ne 2$: infinitely many with one. Never just one solution, and here never none.

## The parameter inside a product

**Example 6.** $\begin{cases} x + y + mz = 1 \\ x + my + z = m \\ mx + y + z = m^2 \end{cases}$. All the rows add up to $m + 2$: $|A| = -(m + 2)(m - 1)^2$.

- $m = 1$: three times $x + y + z = 1$: infinitely many, two parameters.
- $m = -2$: add all three: on the left $0$, on the right $1 - 2 + 4 = 3$: none.
- otherwise: one. Add all three: $(m + 2)(x + y + z) = 1 + m + m^2$.

**Adding all the equations** is a trick worth remembering. If the system's symmetric, it often tells you more than any determinant.

## Solving the general case

**Example 7.** In Example 1, for $m \ne \pm1$, solve with Cramer's rule or by looking carefully. $R_3 - R_1$: $(m - 1)x = 2 - m$, so $x = \frac{2 - m}{m - 1}$. $R_1 - R_2$: $(1 + m)y = m + 1$, so $y = 1$. Then $z = m + 1 - x$. Check with $m = 2$: $x = 0$, $y = 1$, $z = 3$: $4$ ✓, $0 - 2 + 3 = 1$ ✓, $0 + 1 + 3 = 4$ ✓.

Always use the critical values as an alarm: in the general solution, there has to be something like $m - 1$ in a denominator. If nothing there breaks down at $m = 1$, something's wrong.

**Example 8.** Turned around: find $m$ so that $\begin{cases} x + 2y - z = 1 \\ 2x + y + z = m \\ 5x + 7y - 2z = m + 1 \end{cases}$ has a solution. $3R_1 + R_2 = (5, 7, -2)$. So the right side has to fit: $3 + m = m + 1$. Never! For no $m$ at all.

![Three little drawings of planes: meeting in one point, sharing a line, and forming a triangular tunnel with no common point.](/figures/threeverdicts.svg)

**Example 9.** What does no solution look like with three planes? They can be parallel. Or any two of them meet in a line, and the three lines are parallel, like the edges of a tent. In Example 8, it's the tent.

Write your discussion so that somebody can check it: the determinant, its zeros, and a separate paragraph for each value, with the ranks of both matrices. Then a small table. It looks fussy, but with two parameters it's the only thing that protects you from contradicting yourself.

## Your turn

**Which parameter do you look at first, one on the left or one on the right?** The one on the left, because it decides the rank of $A$. The one on the right only matters if the rank drops.

**Three equations with two unknowns. What's needed for a solution?** The augmented determinant has to be zero, so that its rank isn't larger than that of $A$.

**What can a system with fewer equations than unknowns never have?** Exactly one solution.

**In a symmetric system, what's a good first step?** Add all the equations.

**What should you see in the general solution at a critical value?** A denominator that becomes zero.

## What to take away

Find the critical values from A, write each one out with numbers, compare the two ranks, and only then let the parameter on the right decide between none and infinitely many.
