---
title: "Rank with a Parameter"
level: 5
subject: maths
unit: "A"
order: 13
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A letter in a matrix decides how much information it holds. Learn to find the critical values, treat them one by one and never divide by something that could be zero."
---
Somebody gives you a matrix with a letter in it and asks for its rank. You can't just answer with a number, because the rank depends on what the letter is. For nearly all values, everything's normal. And then there are one or two special numbers, where two rows suddenly say the same thing and a piece of information goes missing. Your job is to find those numbers, like a doctor looking for the one spot that hurts.

## The plan

1. Take the largest square minor that contains the parameter, and calculate its determinant.
2. Set it equal to zero. The solutions are the **critical values**.
3. For all other values, the rank is the full size of that minor.
4. Put each critical value into the matrix, and find the rank there, with numbers.

**Example 1.** $A = \begin{pmatrix} 1 & 2 \\ 3 & m \end{pmatrix}$. $|A| = m - 6$. If $m \ne 6$, the rank is 2. If $m = 6$, the rows are $(1, 2)$ and $(3, 6)$: rank 1.

**Example 2.** $A = \begin{pmatrix} 1 & 1 & 2 \\ 2 & m & 3 \\ 1 & 2 & m \end{pmatrix}$. $|A| = m^2 + 3 + 8 - 2m - 6 - 2m = m^2 - 4m + 5$. The discriminant's $16 - 20 < 0$: it's never zero. So the rank is 3 for every real $m$. That's possible, too.

![A dial with a parameter m. Almost everywhere it shows rank 3, and at two marked positions the rank drops.](/figures/rankdial.svg)

**Example 3.** $A = \begin{pmatrix} m & 1 & 2 \\ 1 & m & 2 \\ 1 & 1 & m + 1 \end{pmatrix}$. Every row adds up to $m + 3$. So $|A| = (m + 3)\begin{vmatrix} 1 & 1 & 2 \\ 1 & m & 2 \\ 1 & 1 & m + 1 \end{vmatrix} = (m + 3)(m - 1)(m - 1)$.

| $m$ | Rank | Why |
| --- | --- | --- |
| $m \ne -3, 1$ | 3 | the determinant isn't zero |
| $m = -3$ | 2 | the minor $\begin{vmatrix} -3 & 1 \\ 1 & -3 \end{vmatrix} = 8$ |
| $m = 1$ | 1 | all the rows are $(1, 1, 2)$ |

At $m = 1$, which is a double root, the rank drops by two. That happens often with double roots, but not always, so you have to look each time.

## When the matrix isn't square

A $3\times4$ matrix has four minors of order 3. The rank is 3 if **at least one** of them isn't zero. So you need the values of $m$ for which all of them vanish **at the same time**.

**Example 4.** $A = \begin{pmatrix} 1 & 1 & 1 & 2 \\ 1 & m & 1 & 2 \\ 1 & 1 & m & 3 \end{pmatrix}$. Take the first three columns: $(m - 1)^2$. So for $m \ne 1$, the rank is 3. For $m = 1$: $\begin{pmatrix} 1 & 1 & 1 & 2 \\ 1 & 1 & 1 & 2 \\ 1 & 1 & 1 & 3 \end{pmatrix}$: two different rows, rank 2.

**Example 5.** $A = \begin{pmatrix} 1 & m & 2 \\ 2 & 4 & m \end{pmatrix}$. The minors: $4 - 2m$, $m - 4$ and $m^2 - 8$. The first is zero at $m = 2$, the second at $m = 4$. Never both. So the rank is always 2. Choose the two easiest minors, and if they have no common zero, you're done.

## Or by elimination

**Example 6.** $\begin{pmatrix} 1 & 2 & -1 \\ 2 & m & 1 \\ 3 & 6 & m \end{pmatrix} \to \begin{pmatrix} 1 & 2 & -1 \\ 0 & m - 4 & 3 \\ 0 & 0 & m + 3 \end{pmatrix}$. Now you can see everything. For $m \ne 4, -3$, it's 3. For $m = -3$, the last row is zero: 2. For $m = 4$: $\begin{pmatrix} 1 & 2 & -1 \\ 0 & 0 & 3 \\ 0 & 0 & 7 \end{pmatrix}$: also 2.

It's a good method if the parameter sits low and to the right. Then it stays out of your way. You may swap rows and columns to get it there, since the rank doesn't change.

But watch out. **Never multiply a row by an expression that could be zero**, and never divide by one. If you replace $R_2$ by $mR_2 - R_1$, then for $m = 0$, you've thrown $R_2$ away and lost a piece of information. Write such values on a list and look at them at the end.

**Example 7.** $\begin{pmatrix} m & 1 \\ 1 & m \end{pmatrix}$. Swap first: $\begin{pmatrix} 1 & m \\ m & 1 \end{pmatrix} \to \begin{pmatrix} 1 & m \\ 0 & 1 - m^2 \end{pmatrix}$. Here, you've multiplied the first row by $m$ and subtracted it from the second. That's always allowed. Rank 1 for $m = \pm1$.

## Two parameters

**Example 8.** $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & a & 1 \\ 1 & 1 & b \end{pmatrix} \to \begin{pmatrix} 1 & 1 & 1 \\ 0 & a - 1 & 0 \\ 0 & 0 & b - 1 \end{pmatrix}$. Rank 3 if $a \ne 1$ and $b \ne 1$; rank 2 if exactly one of them is 1; rank 1 if both are.

![A plane with a and b on the axes. Two lines, a = 1 and b = 1, have rank 2, the point where they cross has rank 1, and the rest has rank 3.](/figures/twoparam.svg)

## Turning the question around

**Example 9.** For which $a$ and $b$ does $\begin{pmatrix} 1 & 2 & a \\ 3 & b & 9 \end{pmatrix}$ have rank 1? The second row has to be three times the first: $b = 6$, $a = 3$.

**Example 10.** Can the vectors $(1, m, 1)$, $(m, 1, 1)$ and $(1, 1, m)$ lie in one plane? If and only if the rank is less than 3: $m^3 - 3m + 2$ with a sign, so for $m = 1$ and $m = -2$. At $m = 1$, they're even all the same.

**Example 11.** What's the rank of $A - mI$ for $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$? $(4 - m)(3 - m) - 2 = m^2 - 7m + 10$: 1 for $m = 2$ and $m = 5$, otherwise 2. These two numbers have a name, **eigenvalues**, and they describe how bridges swing and how search engines rank pages. You'll meet them again if you study anything with numbers in it.

At the end, write a summary in a table like the one in Example 3. Everybody who reads your work wants to see it at a glance, and you'll notice at once if a case is missing.

## Your turn

**What do you do first when a matrix has a parameter?** Calculate the largest minor that contains it and find the values where it's zero.

**Is the rank at a double root always two lower?** No. It often is, but you have to put the value in and check.

**When does a $3 \times 4$ matrix have rank 3?** When at least one of its four minors of order 3 isn't zero.

**Why shouldn't you replace $R_2$ by $mR_2 - R_1$?** Because for $m = 0$, the row $R_2$ would be lost.

**What's the rank of $\begin{pmatrix} 2 & 4 \\ m & 6 \end{pmatrix}$?** 1 for $m = 3$, and 2 for all the other values.

## What to take away

Find the values where the largest minor is zero, give the full rank to all the others, and put each critical value into the matrix by itself.
