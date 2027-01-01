---
title: "Gaussian Elimination with Three Unknowns"
level: 4
subject: maths
unit: "B"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Turn any system into a staircase and solve it from the bottom up. The last row also tells you when there is no solution or infinitely many."
---
Three friends buy the same things in different amounts. With three receipts you can find the price of each item, but with three unknowns the methods you know for two become a maze. Carl Friedrich Gauss used an orderly way to do it, known in China long before him, that never gets lost. The computer that forecasts tomorrow's weather follows the same steps with millions of unknowns.

## What is the idea?

Compare these two systems:

$$
\begin{cases} x + y + z = 6 \\ 2x - y + 3z = 9 \\ 3x + 2y - z = 4 \end{cases} \qquad\qquad \begin{cases} x + y + z = 6 \\ -3y + z = -3 \\ -13z = -39 \end{cases}
$$

They have the same solution, but the second is a **staircase**. The last equation gives $z = 3$. The one above gives $-3y + 3 = -3$, so $y = 2$. The first gives $x = 1$. Gaussian elimination is the way to get from the first form to the second.

## Which moves are allowed?

Those that don't change the solutions:

1. Swap two equations.
2. Multiply an equation by a number other than zero.
3. Add to one equation a multiple of another.

To write less, keep only the numbers, in a table with a line before the constants. It is the **augmented matrix**. Each row is an equation, written $R_1$, $R_2$, $R_3$.

## How do you do it step by step?

$$
\left(\begin{array}{rrr|r} 1 & 1 & 1 & 6 \\ 2 & -1 & 3 & 9 \\ 3 & 2 & -1 & 4 \end{array}\right)
$$

**Step 1. Zeros below the first number.** Use row 1: $R_2 \to R_2 - 2R_1$ and $R_3 \to R_3 - 3R_1$.

$$
\left(\begin{array}{rrr|r} 1 & 1 & 1 & 6 \\ 0 & -3 & 1 & -3 \\ 0 & -1 & -4 & -14 \end{array}\right)
$$

**Step 2. A zero below the second number of the diagonal.** Use row 2 and never row 1, which would spoil the zeros you have. $R_3 \to 3R_3 - R_2$:

$$
\left(\begin{array}{rrr|r} 1 & 1 & 1 & 6 \\ 0 & -3 & 1 & -3 \\ 0 & 0 & -13 & -39 \end{array}\right)
$$

**Step 3. Go up.** $z = 3$, $y = 2$, $x = 1$.

**Step 4. Check** in the original equations: $1 + 2 + 3 = 6$, $2 - 2 + 9 = 9$, $3 + 4 - 3 = 4$.

It helps to have a 1 at the top of the first column. If another equation starts with 1, or if one of the unknowns has a coefficient of 1, swap rows or change the order of the unknowns.

## What if the last row looks strange?

Look at the last row once you have the staircase.

| Last row | Meaning | Number of solutions |
| --- | --- | --- |
| $(0 \ \ 0 \ \ a \mid b)$ with $a \neq 0$ | $az = b$ | one |
| $(0 \ \ 0 \ \ 0 \mid b)$ with $b \neq 0$ | $0 = b$, impossible | none |
| $(0 \ \ 0 \ \ 0 \mid 0)$ | $0 = 0$, says nothing | infinitely many |

A system with solutions is **consistent**, and one without is **inconsistent**.

### How do you write infinitely many solutions?

Suppose you arrive at

$$
\left(\begin{array}{rrr|r} 1 & 2 & -1 & 4 \\ 0 & 1 & -2 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right)
$$

There are two useful equations for three unknowns, so one unknown is free. Call it $z = \lambda$. Then $y = 1 + 2\lambda$ and $x = 4 - 2(1 + 2\lambda) + \lambda = 2 - 3\lambda$. The solutions are $(2 - 3\lambda, \ 1 + 2\lambda, \ \lambda)$, one for each number $\lambda$. With $\lambda = 0$ you get (2, 1, 0), and with $\lambda = 1$, $(-1, 3, 1)$. In space they form a straight line.

### What does it mean for the original equations?

A row of zeros says that one of the equations was a combination of the others and brought no new information. An impossible row says that two of them contradict each other.

## How do you solve a problem in words?

A theater sold 500 tickets for 11,600 dollars. An adult ticket costs 30 dollars, a student ticket 20 and a child's 10. There were twice as many student tickets as children's tickets.

$$
\begin{cases} a + s + c = 500 \\ 30a + 20s + 10c = 11{,}600 \\ s - 2c = 0 \end{cases}
$$

Divide the second by 10 and subtract three times the first: $-s - 2c = -340$. Add the third: $-4c = -340$, so $c = 85$, $s = 170$ and $a = 245$. Check the money: $7{,}350 + 3{,}400 + 850 = 11{,}600$.

## Your turn

**Why does adding a multiple of one equation to another not change the solutions?** Any solution of both equations also satisfies the combination, and the step can be undone by subtracting the same multiple. So no solution is lost or created.

**Which row do you use to make the zero in the second column?** The second row, since it already has a zero in the first column. Using the first row would destroy the zeros you made before.

**What does the row $(0 \ \ 0 \ \ 0 \mid 7)$ mean?** It says $0 = 7$, which is impossible. The system is inconsistent and has no solution.

**How many solutions does a system have if its last row is all zeros and the rest is a staircase?** Infinitely many. There are fewer useful equations than unknowns, so one unknown can take any value.

**How do you check the solution of a system?** Substitute the values in all the original equations, and not only in the last staircase, where an earlier mistake would go unseen.

## What to take away

Write the coefficients in a table, make zeros below the diagonal column by column, and solve from the last row up. If the last row says that zero equals a number, there is no solution. If it is all zeros, one unknown is free, and you write the others in terms of it. Check every answer in the original equations.
