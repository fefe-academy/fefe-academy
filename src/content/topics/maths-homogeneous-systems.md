---
title: "Homogeneous Systems"
level: 5
subject: maths
unit: "B"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When every right side is zero, there's always a solution. The question is whether there's another one, and a single determinant decides it."
---
You want to balance a chemical equation: so many molecules of this, so many of that, and every kind of atom must turn up on both sides equally often. Write it down, and you get a system of equations in which every right side is zero. One solution is obvious: take zero molecules of everything. Then it's balanced, and nothing happens. What you're really looking for is another one.

## What's special about them?

A system is **homogeneous** if all its constant terms are zero: $AX = 0$.

It can never be inconsistent, because $x = y = z = 0$ always works. That's the **trivial** solution. So there are only two possibilities:

| | Solutions |
| --- | --- |
| $\operatorname{rank} A = $ number of unknowns | only the trivial one |
| $\operatorname{rank} A < $ number of unknowns | infinitely many |

If $A$ is square, you only need to look at its determinant:

$$
|A| \ne 0:\;\text{only the trivial solution} \qquad\qquad |A| = 0:\;\text{infinitely many}
$$

![Two drawings of three planes through the origin. In one, they only share the origin, in the other, they share a whole line.](/figures/homoplanes.svg)

In a picture, each equation is a plane through the origin. Three planes through the origin either have only that point in common, or a line, or they're all the same plane. They can't miss each other.

**Example 1.** $\begin{cases} x + y - z = 0 \\ 2x - y + z = 0 \\ x + 2y + z = 0 \end{cases}$. $|A| = -1 + 1 - 4 - 1 - 2 - 2 = -9$. Only $(0, 0, 0)$. Done in one line.

**Example 2.** $\begin{cases} x + y - z = 0 \\ 2x - y + z = 0 \\ 4x + y - z = 0 \end{cases}$. $|A| = 0$, since the third row is twice the first plus the second. So throw it away. From the first two: $3x = 0$, $x = 0$, $y = z$: $(0, t, t)$.

You don't have to carry the column of zeros along, by the way. Whatever you do to the rows, it stays a column of zeros.

## The solutions have a structure

If $X_1$ and $X_2$ are solutions, so are $X_1 + X_2$ and $5X_1$: $A(X_1 + X_2) = AX_1 + AX_2 = 0 + 0$. So as soon as there's one solution besides zero, all its multiples are solutions as well, and that's infinitely many.

**Example 3.** $\begin{cases} x + 2y - z = 0 \\ 2x + 4y - 2z = 0 \end{cases}$. Rank 1, three unknowns: two are free. $x = -2s + t$: $(-2s + t,\; s,\; t) = s(-2, 1, 0) + t(1, 0, 1)$. Two basic solutions, and all the others are mixtures of them. It's a plane.

And here's something useful. **Every solution of $AX = B$ is one particular solution plus a solution of $AX = 0$.** In Example 2 of the lesson on Gauss's method, the solution was $(1, 1, 0) + t(4, -3, 1)$. The second part belongs to the homogeneous system. You'll meet the same structure again with lines in space and with differential equations.

## With a parameter

**Example 4.** For which $m$ does $\begin{cases} x + y + z = 0 \\ x + my + z = 0 \\ x + y + m^2z = 0 \end{cases}$ have more than one solution? $|A| = (m - 1)(m^2 - 1) = (m - 1)^2(m + 1)$.

- $m \ne \pm1$: only the trivial one.
- $m = -1$: the rows are $(1,1,1)$, $(1,-1,1)$, $(1,1,1)$: $y = 0$, $x = -z$: $(-t, 0, t)$.
- $m = 1$: only $x + y + z = 0$ is left: $(-s - t,\; s,\; t)$.

**Example 5.** Two equations and three unknowns: $\begin{cases} 2x - y + 3z = 0 \\ x + y - z = 0 \end{cases}$. The rank can't be 3, so there are always infinitely many. There's a shortcut: the three $2\times2$ minors with alternating signs give you a solution: $x : y : z = \begin{vmatrix} -1 & 3 \\ 1 & -1 \end{vmatrix} : -\begin{vmatrix} 2 & 3 \\ 1 & -1 \end{vmatrix} : \begin{vmatrix} 2 & -1 \\ 1 & 1 \end{vmatrix} = -2 : 5 : 3$.

If you know vectors in space, you'll recognize the cross product: it finds something perpendicular to two arrows, and that's exactly what these two equations ask for.

## Where do they turn up?

**Example 6.** Balance $a\,\text{C}_3\text{H}_8 + b\,\text{O}_2 \to c\,\text{CO}_2 + d\,\text{H}_2\text{O}$. Carbon: $3a = c$. Hydrogen: $8a = 2d$. Oxygen: $2b = 2c + d$. Three equations, four unknowns, one is free. With $a = 1$: $c = 3$, $d = 4$, $b = 5$. The free parameter means that you can cook for one person or for a thousand.

**Example 7.** Are $(1, 2, 3)$, $(0, 1, 4)$ and $(2, 3, 2)$ linearly dependent? That means: is there a combination $au + bv + cw = 0$ that isn't trivial? $|A| = 2 + 16 + 0 - 6 - 12 - 0 = 0$: yes. Solve it: $a + 2c = 0$, $2a + b + 3c = 0$: $a = -2c$, $b = c$: $w = 2u - v$.

**Example 8.** A distribution that doesn't change anymore: $TX = X$ is the same as $(T - I)X = 0$. For $T = \begin{pmatrix} 0.7 & 0.2 \\ 0.3 & 0.8 \end{pmatrix}$: $-0.3x + 0.2y = 0$, so $x : y = 2 : 3$. There's always a solution here, since the columns of $T - I$ add up to zero, and therefore its determinant is zero.

![A balance with molecules on both pans. Doubling everything on both sides keeps it balanced.](/figures/balancescale.svg)

**Example 9.** A trap. $\begin{cases} 2x - 3y = 0 \\ 5x + y = 0 \end{cases}$. Someone writes $\frac xy = \frac32$ and $\frac xy = -\frac15$, sees a contradiction, and says there's no solution. But they divided by $y$. The solution is $x = y = 0$. In a homogeneous system, the words "no solution" are always wrong.

## Your turn

**Why can a homogeneous system never be inconsistent?** Because all the unknowns equal to zero is always a solution.

**When does a square homogeneous system have solutions other than zero?** When its determinant is zero.

**You know that $(2, -1, 3)$ is a solution of $AX = 0$. Name another one.** Any multiple, for example $(4, -2, 6)$.

**A homogeneous system has 2 equations and 3 unknowns. What can you say?** It always has infinitely many solutions, because the rank is at most 2.

**How are the solutions of $AX = B$ and $AX = 0$ connected?** All the solutions of $AX = B$ are one of them plus any solution of $AX = 0$.

## What to take away

Zero always works. For a square system, |A| ≠ 0 means nothing else does, and |A| = 0 means infinitely many, which are all combinations of a few basic ones.
