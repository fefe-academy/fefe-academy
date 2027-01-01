---
title: "Gauss's Method: Every Case"
level: 5
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One method solves every linear system and tells you how many solutions it has. Practice it with one solution, with infinitely many, with none, and with more unknowns than equations."
---
Three friends go shopping and keep their receipts. From three receipts, you'd like to find out the prices of an apple, a banana and a mango. Sometimes it works. Sometimes the third receipt just repeats what the first two said, and then the mango could cost anything. And sometimes the receipts contradict each other, so that somebody has made a mistake. The same method deals with all three, and it tells you at the end which one you've got.

## The method in one picture

Write only the numbers, in an **augmented matrix**, and make a staircase of zeros. Three moves are allowed, and none of them changes the solutions: swap equations, multiply one by a number that isn't zero, and add a multiple of one to another.

![Three augmented matrices with their zeros forming a staircase. The last rows say number times z equals number, zero equals zero, and zero equals five.](/figures/zerostairs.svg)

| The last row says | Meaning | The system is |
| --- | --- | --- |
| $0\;0\;a\,|\,b$ with $a \ne 0$ | $z$ is fixed | consistent, **one** solution |
| $0\;0\;0\,|\,0$ | it says nothing | consistent, **infinitely many** |
| $0\;0\;0\,|\,b$ with $b \ne 0$ | $0 = b$, impossible | **inconsistent** |

## One solution

**Example 1.** $\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$

$$
\left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -3 & -1 & -9 \\ 0 & 1 & -2 & -4 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & -7 & -21 \end{array}\right)
$$

From the bottom up: $z = 3$, $y = -4 + 6 = 2$, $x = 6 - 2 - 3 = 1$.

I swapped the last two rows before the second step, because a 1 is nicer to work with than a $-3$. A little laziness at the right moment keeps the fractions away.

## Infinitely many

**Example 2.** $\begin{cases} x + y - z = 2 \\ 2x + 3y + z = 5 \\ 3x + 4y = 7 \end{cases} \to \left(\begin{array}{ccc|c} 1 & 1 & -1 & 2 \\ 0 & 1 & 3 & 1 \\ 0 & 1 & 3 & 1 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 1 & -1 & 2 \\ 0 & 1 & 3 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right)$

One unknown is free. Call $z = t$. Then $y = 1 - 3t$ and $x = 2 - y + z = 1 + 4t$. The solutions are $(1 + 4t,\; 1 - 3t,\; t)$ for every real $t$.

Check your result with **one** value of $t$ in all three equations. It takes half a minute. In space, these solutions form a line, the one along which three planes meet, like the pages of an open book.

**Example 3.** And if two rows vanish? $\begin{cases} x + 2y - z = 3 \\ 2x + 4y - 2z = 6 \\ -x - 2y + z = -3 \end{cases}$. Only one equation is left. Two unknowns are free: $y = s$, $z = t$, $x = 3 - 2s + t$. All three planes are the same one.

The number of free unknowns is always the same: unknowns minus the rows that are left. That's the whole secret of the theorem by Rouché and Frobenius.

## None at all

**Example 4.** $\begin{cases} x + y + z = 1 \\ x - y + 2z = 3 \\ 2x + 3z = 5 \end{cases} \to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\ 0 & -2 & 1 & 2 \\ 0 & -2 & 1 & 3 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\ 0 & -2 & 1 & 2 \\ 0 & 0 & 0 & 1 \end{array}\right)$: $0 = 1$. No solution.

You could've noticed it earlier: on the left, the third equation is the sum of the first two. But on the right, $1 + 3$ isn't 5.

## More unknowns than equations, and the other way around

**Example 5.** $\begin{cases} x + 2y - z + w = 4 \\ x + 3y + z = 5 \end{cases} \to \left(\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 4 \\ 0 & 1 & 2 & -1 & 1 \end{array}\right)$. Two rows, four unknowns: two are free. $z = s$, $w = t$: $y = 1 - 2s + t$, $x = 2 + 5s - 3t$. With fewer equations than unknowns, there's never exactly one solution.

**Example 6.** Three equations, two unknowns: $\begin{cases} x + y = 5 \\ 2x - y = 4 \\ x - 2y = -1 \end{cases}$. The first two give $(3, 2)$. The third: $3 - 4 = -1$. ✓ It fits, so there's one solution. If it said $x - 2y = 0$, there'd be none.

## Keep the numbers small

**Example 7.** $\begin{cases} 3x + 2y + 4z = 19 \\ 2x + 3y + z = 11 \\ x + y + z = 6 \end{cases}$. Put the last equation on top: then the 1 is at the top left and you don't need fractions. $\left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -1 & -1 \\ 0 & -1 & 1 & 1 \end{array}\right)$: infinitely many, $(7 - 2t,\; t - 1,\; t)$.

**Example 8.** You may also swap **columns**, as long as you remember which unknown belongs to which column. Write $x$, $y$, $z$ above them. If $z$ has nice numbers and $x$ has ugly ones, let $z$ go first.

**Example 9.** The receipts. An apple, a banana and a mango cost \$5 together. Two apples and a mango: \$5. An apple, two bananas and two mangoes: \$8. $\left(\begin{array}{ccc|c} 1 & 1 & 1 & 5 \\ 2 & 0 & 1 & 5 \\ 1 & 2 & 2 & 8 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 5 \\ 0 & -2 & -1 & -5 \\ 0 & 1 & 1 & 3 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 5 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & 1 & 1 \end{array}\right)$: mango \$1, banana \$2, apple \$2.

Gauss wrote his method down around 1809 to calculate the orbit of an asteroid from a handful of observations. But in China, people had done the same thing with bamboo sticks on a board almost two thousand years earlier.

## Your turn

**What does a row of zeros with a 5 on the right mean?** $0 = 5$. The system has no solution.

**How many unknowns are free?** The number of unknowns minus the number of rows that aren't zero in the staircase.

**Can a system with 2 equations and 3 unknowns have exactly one solution?** No. It has none or infinitely many.

**Why is it good to have a 1 at the top left?** Because then you can make the zeros below it without any fractions.

**How do you check a solution with a parameter $t$?** Choose one value of $t$ and put the numbers into all the equations.

## What to take away

Make a staircase. Number times z = number: one solution. 0 = 0: infinitely many, with free unknowns. 0 = number: none.
