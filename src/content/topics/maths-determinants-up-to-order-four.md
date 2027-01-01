---
title: "Determinants up to Order Four"
level: 5
subject: maths
unit: "A"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Sarrus for order three, and zeros plus cofactors for anything larger. Know the properties and you will rarely multiply big numbers."
---
With the formula for a determinant of order 4 you would have to add 24 products of four factors. For order 10 there are more than three million. But if you first fill a column with zeros, a determinant of order 4 becomes one of order 3, and that one takes a minute. This lesson is about working less.

## How do you calculate orders two and three?

$$
\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc
$$

For order 3, use the **rule of Sarrus**. Multiply along the three diagonals that go down to the right and add them. Subtract the three that go down to the left.

$$
\begin{vmatrix} 2 & 1 & 3 \\ 0 & -1 & 4 \\ 5 & 2 & 1 \end{vmatrix} = (-2 + 20 + 0) - (-15 + 16 + 0) = 18 - 1 = 17
$$

Sarrus works **only** for order 3. Copying the pattern in order 4 gives a wrong result, since it takes 8 products and there should be 24.

## How does expansion by cofactors work?

Choose any row or column. Each of its entries is multiplied by its **cofactor**: the determinant that remains when you cross out its row and its column, with a sign from this chessboard:

$$
\begin{pmatrix} + & - & + & - \\ - & + & - & + \\ + & - & + & - \\ - & + & - & + \end{pmatrix}
$$

$$
|A| = a_{i1}C_{i1} + a_{i2}C_{i2} + \cdots + a_{in}C_{in} \qquad C_{ij} = (-1)^{i+j}M_{ij}
$$

If the row has three zeros, only one term survives. So the plan is to **make zeros** first.

## Which properties help you make zeros?

1. Adding to a row a multiple of **another** row doesn't change the determinant.
2. Swapping two rows changes its sign.
3. A common factor of a row can be taken out in front.
4. The determinant is zero if a row is all zeros, if two rows are equal or proportional, or if one row is a combination of the others.
5. $|A^T| = |A|$, so everything said about rows is true for columns.
6. $|AB| = |A||B|$, and therefore $|A^{-1}| = \dfrac{1}{|A|}$.
7. For a matrix of order $n$, $|kA| = k^n|A|$.

The first is the tool. The row that you **replace** must not be multiplied by a number. If you do $R_2 \to 3R_2 - R_1$, the determinant has been multiplied by 3, and you must divide by it.

## How do you do an order four?

$$
D = \begin{vmatrix} 1 & 2 & -1 & 3 \\ 2 & 5 & 0 & 4 \\ -1 & 1 & 2 & 1 \\ 3 & 4 & 1 & 2 \end{vmatrix}
$$

There is a 1 in the first place. Use it to make zeros in the first column: $R_2 - 2R_1$, $R_3 + R_1$ and $R_4 - 3R_1$.

$$
D = \begin{vmatrix} 1 & 2 & -1 & 3 \\ 0 & 1 & 2 & -2 \\ 0 & 3 & 1 & 4 \\ 0 & -2 & 4 & -7 \end{vmatrix} = 1 \times \begin{vmatrix} 1 & 2 & -2 \\ 3 & 1 & 4 \\ -2 & 4 & -7 \end{vmatrix}
$$

Finish with Sarrus: $(-7 - 16 - 24) - (4 + 16 - 42) = -47 + 22 = -25$.

### What if there is no 1?

Create one by subtracting two rows, or by taking out a common factor. The column with a zero already in it is often the best choice.

## How do you deal with letters?

Look for sums that repeat. In

$$
E = \begin{vmatrix} x & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{vmatrix}
$$

every row adds up to $x + 2$. Add the second and the third columns to the first, and take out the factor:

$$
E = (x + 2)\begin{vmatrix} 1 & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{vmatrix} = (x + 2)\begin{vmatrix} 1 & 1 & 1 \\ 0 & x - 1 & 0 \\ 0 & 0 & x - 1 \end{vmatrix} = (x + 2)(x - 1)^2
$$

Now you see at once that it is zero for $x = -2$ and for $x = 1$. With Sarrus you would get $x^3 - 3x + 2$ and would still have to factor it.

A triangular matrix, with only zeros on one side of the diagonal, has the easiest determinant of all: the product of the diagonal.

### Can you find a determinant without its entries?

If $\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = 5$, what is $\begin{vmatrix} 2a & 2b & 2c \\ g & h & i \\ d + 3a & e + 3b & f + 3c \end{vmatrix}$? The 2 comes out of the first row. The $3a, 3b, 3c$ disappear by property 1. The last two rows are swapped, and the sign changes. The result is $-10$.

## Your turn

**Can you use the rule of Sarrus for a determinant of order 4?** You can't. It is valid only for order 3. For order 4, make zeros and expand along the line that has them.

**What happens to a determinant if you multiply one of its rows by 5?** It is multiplied by 5. If you multiply the whole matrix of order $n$ by 5, it is multiplied by $5^n$.

**If $|A| = 4$ and $A$ has order 3, what is $|2A^{-1}|$?** The factor 2 comes out of three rows: $2^3 \times \frac{1}{4} = 2$.

**Why is a determinant with two equal rows zero?** Swapping them changes the sign, but the determinant is the same as before. The only number equal to its opposite is zero.

**Which row or column should you choose for the expansion?** The one with the most zeros, because each zero saves you a whole determinant of lower order.

## What to take away

Use Sarrus for order 3 and never beyond it. For larger ones, make zeros in one row or column by adding multiples of another line, and expand along it with the chessboard of signs. Take out common factors, and look for equal sums when there are letters. A determinant is zero when one line is a combination of the others.
