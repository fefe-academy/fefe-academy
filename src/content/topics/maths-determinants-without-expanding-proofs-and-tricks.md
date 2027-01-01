---
title: "Determinants Without Expanding: Proofs and Tricks"
level: 5
subject: maths
unit: "A"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Some determinants are zero and you can show it in one line. Others fall apart into factors. Learn the tricks that replace a page of calculation."
---
"Show, without expanding, that this determinant is zero." When you read a sentence like that, somebody has hidden something for you. Two columns add up to a constant, or a row is the average of its neighbors, or there's a common factor that you can only see after one small step. It's like one of those pictures with a hidden animal. Once you've seen it, you can't understand how you missed it.

## Finding the hidden zero

**Example 1.** $\begin{vmatrix} a & b + c & 1 \\ b & c + a & 1 \\ c & a + b & 1 \end{vmatrix}$. Add the first column to the second. Now it says $a + b + c$ everywhere. Take it out, and there are two columns of ones: 0.

**Example 2.** $\begin{vmatrix} 1 & a & bc \\ 1 & b & ca \\ 1 & c & ab \end{vmatrix}$ isn't zero, but take a look at $\begin{vmatrix} \frac1a & a & bc \\ \frac1b & b & ca \\ \frac1c & c & ab \end{vmatrix}$. Multiply the first column by $abc$: $bc$, $ca$, $ab$. It's the same as the third one. So it's 0.

**Example 3.** Numbers in a regular pattern: $\begin{vmatrix} 1 & 4 & 7 \\ 2 & 5 & 8 \\ 3 & 6 & 9 \end{vmatrix} = 0$, since the middle column is the average of the two others. Or: $C_1 - 2C_2 + C_3 = 0$.

What to look for:

| You see | Try |
| --- | --- |
| the sum of each row is the same | add all the columns to the first |
| $a$, $b$, $c$ in a circle | add all the rows |
| consecutive numbers | subtract neighbors |
| ones in a line | make zeros next to them |
| squares | differences of squares |

![A table of letters in which adding two columns makes every entry of one column the same, and that column lights up.](/figures/hiddenzero.svg)

## Taking out factors

**Example 4.** $\begin{vmatrix} x & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{vmatrix}$. Every row adds up to $x + 2$. Add the columns to the first one and take the factor out: $(x + 2)\begin{vmatrix} 1 & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{vmatrix}$. Subtract the first row from the others: $(x + 2)\begin{vmatrix} 1 & 1 & 1 \\ 0 & x - 1 & 0 \\ 0 & 0 & x - 1 \end{vmatrix} = (x + 2)(x - 1)^2$.

If you'd expanded it, you'd have got $x^3 - 3x + 2$. And then you'd have had to find its roots. This way, you've got them for free: it's zero for $x = -2$ and $x = 1$.

**Example 5.** Solve $\begin{vmatrix} x & 2 & 2 & 2 \\ 2 & x & 2 & 2 \\ 2 & 2 & x & 2 \\ 2 & 2 & 2 & x \end{vmatrix} = 0$. Every row adds up to $x + 6$: $(x + 6)(x - 2)^3 = 0$, so $x = -6$ or $x = 2$.

## The Vandermonde determinant

$$
\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (b - a)(c - a)(c - b)
$$

**Example 6.** Let's prove it. Subtract the first column from the others: $\begin{vmatrix} b - a & c - a \\ b^2 - a^2 & c^2 - a^2 \end{vmatrix}$. In each column, there's a common factor: $(b - a)(c - a)\begin{vmatrix} 1 & 1 \\ b + a & c + a \end{vmatrix} = (b - a)(c - a)(c - b)$.

**Example 7.** $\begin{vmatrix} 1 & 1 & 1 \\ 3 & 7 & 10 \\ 9 & 49 & 100 \end{vmatrix} = 4\cdot7\cdot3 = 84$. You can do that while you're standing in line. It's zero only if two of the numbers are equal, which makes sense, since then two columns are equal.

Why does anybody care? Because this is the reason why there's always exactly one parabola through three points, as long as the three $x$ values are different.

## Splitting a line

**Example 8.** $\begin{vmatrix} a + 1 & b & c \\ a & b + 1 & c \\ a & b & c + 1 \end{vmatrix}$. Each row adds up to $a + b + c + 1$. Add the columns to the first, take it out, and subtract the first row: the rest is 1. So it's $1 + a + b + c$.

**Example 9.** Show that $\begin{vmatrix} a + x & b + y \\ c + x & d + y \end{vmatrix}$ has no term with $xy$. Subtract the rows: $\begin{vmatrix} a + x & b + y \\ c - a & d - b \end{vmatrix} = (a + x)(d - b) - (b + y)(c - a)$. True, there are only $x$ and $y$ by themselves.

## Divisible without calculating

**Example 10.** 204, 527 and 255 are multiples of 17. Show that $\begin{vmatrix} 2 & 0 & 4 \\ 5 & 2 & 7 \\ 2 & 5 & 5 \end{vmatrix}$ is one, too. Add to the last column 100 times the first and 10 times the second. This doesn't change the determinant, and now the last column says 204, 527, 255. Take out 17. What's left has whole entries, so it's a whole number. Check: the determinant is 34.

That's a really nice one. You've proved something about a number that you don't even know yet.

## How to write it down

In these problems, each step has to be justified. Write what you're doing above the arrow, $C_2 + C_1$ or $F = a + b + c$ taken out of $C_2$, and name the property. An answer without a reason is worth little here, and a calculation isn't what they asked for. And if you don't see anything for two minutes? Then make a zero anywhere you can. Often the hidden animal shows itself after one step.

**Example 11.** $\begin{vmatrix} \sin^2\alpha & \cos^2\alpha & 1 \\ \sin^2\beta & \cos^2\beta & 1 \\ \sin^2\gamma & \cos^2\gamma & 1 \end{vmatrix} = 0$, because the first two columns add up to the third. The angles don't matter at all.

## Your turn

**Every row of a determinant adds up to the same number $s$. What do you do?** Add all the columns to the first one and take out $s$. What's left is a column of ones.

**What's the value of $\begin{vmatrix} 1 & 1 & 1 \\ 2 & 3 & 5 \\ 4 & 9 & 25 \end{vmatrix}$?** $(3 - 2)(5 - 2)(5 - 3) = 6$, a Vandermonde determinant.

**Why is the determinant of $1, 2, \dots, 9$ in rows zero?** The middle row is the average of the other two, so the rows are dependent.

**For which $x$ is $\begin{vmatrix} x & 3 & 3 \\ 3 & x & 3 \\ 3 & 3 & x \end{vmatrix} = 0$?** For $x = 3$ and $x = -6$: it's $(x + 6)(x - 3)^2$.

**Does adding 10 times one column to another change a determinant?** No, and that's how you can prove that it's divisible by a number.

## What to take away

Look for equal sums, averages and common factors before you calculate. Add lines, take out factors, and name the property you use in every step.
