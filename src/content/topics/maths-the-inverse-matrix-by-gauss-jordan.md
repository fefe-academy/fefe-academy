---
title: "The Inverse Matrix by Gauss-Jordan"
level: 5
subject: maths
unit: "A"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The inverse matrix undoes what a matrix did. Write the identity next to it, work on the rows until the identity has changed sides, and read the answer off."
---
A friend sends you a message in which every pair of letters has been scrambled by a matrix. To read it, you need the matrix that undoes the scrambling. How do you find it? Here's a method with something magical about it. You write the matrix on the left and the identity on the right, you work on both at the same time, and when the left side has become the identity, the right side has become the answer.

## What's an inverse?

For a square matrix $A$, the inverse is the matrix with

$$
A\,A^{-1} = A^{-1}A = I
$$

Not every matrix has one. If it does, it has exactly one, and we call the matrix **regular** or invertible. Otherwise, it's **singular**.

**Example 1.** $\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ and $\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$ undo each other, since their product is $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.

**Example 2.** $\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ has none. It sends both $(2, -1)$ and $(0, 0)$ to zero. From zero, nobody could find the way back.

## The method

Write $(A\,|\,I)$ and change the rows until you see $(I\,|\,A^{-1})$. Three moves are allowed: swap two rows, multiply a row by a number that isn't zero, and add a multiple of one row to another.

![Two blocks side by side: on the left the matrix A, on the right the identity. After the row operations, the identity is on the left and the inverse is on the right.](/figures/gaussjordan.svg)

**Example 3.** $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$.

$$
\left(\begin{array}{cc|cc} 2 & 1 & 1 & 0 \\ 5 & 3 & 0 & 1 \end{array}\right) \to \left(\begin{array}{cc|cc} 2 & 1 & 1 & 0 \\ 0 & 1 & -5 & 2 \end{array}\right) \to \left(\begin{array}{cc|cc} 2 & 0 & 6 & -2 \\ 0 & 1 & -5 & 2 \end{array}\right) \to \left(\begin{array}{cc|cc} 1 & 0 & 3 & -1 \\ 0 & 1 & -5 & 2 \end{array}\right)
$$

First $2R_2 - 5R_1$, then $R_1 - R_2$, and finally $R_1$ divided by 2.

**Example 4.** A $3\times3$ one: $A = \begin{pmatrix} 1 & 0 & 1 \\ 2 & 1 & 0 \\ 0 & 1 & -1 \end{pmatrix}$.

$$
\left(\begin{array}{ccc|ccc} 1 & 0 & 1 & 1 & 0 & 0 \\ 2 & 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & -1 & 0 & 0 & 1 \end{array}\right) \to \left(\begin{array}{ccc|ccc} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & -2 & -2 & 1 & 0 \\ 0 & 1 & -1 & 0 & 0 & 1 \end{array}\right) \to \left(\begin{array}{ccc|ccc} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & -2 & -2 & 1 & 0 \\ 0 & 0 & 1 & 2 & -1 & 1 \end{array}\right)
$$

Now the zeros above: $R_1 - R_3$ and $R_2 + 2R_3$.

$$
A^{-1} = \begin{pmatrix} -1 & 1 & -1 \\ 2 & -1 & 2 \\ 2 & -1 & 1 \end{pmatrix}
$$

Work in this order: column by column, first the zeros **below** the diagonal from left to right, then the zeros **above** it from right to left. If you jump around, you'll destroy zeros that you've already made.

## Why does it work?

Each move on the rows is the same as multiplying by a certain matrix **from the left**. All your moves together are one matrix $M$. If $M A = I$, then $M$ is the inverse. And what has happened on the right side? There, $M I = M$. So the right side has been keeping the minutes the whole time.

**Example 5.** What does it look like if there's no inverse? $\left(\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\ 2 & 4 & 0 & 1 \end{array}\right) \to \left(\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\ 0 & 0 & -2 & 1 \end{array}\right)$. On the left, there's a row of zeros. You can stop, $A$ is singular.

| Left side at the end | Conclusion |
| --- | --- |
| the identity | the right side is $A^{-1}$ |
| a row of zeros | there's no inverse |

## What can you do with it?

**Example 6.** Solve the system $AX = B$ with the matrix of Example 4 and $B = (3, 4, 0)^t$. Multiply by $A^{-1}$ from the left: $X = A^{-1}B = (-3 + 4,\; 6 - 4,\; 6 - 4)^t = (1, 2, 2)^t$. For another right side, you only need one more multiplication.

**Example 7.** Decode: the pair of letters $(a, b)$ was sent as $A\binom ab = \binom{19}{51}$ with the matrix of Example 3. $\binom ab = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\binom{19}{51} = \binom{6}{7}$: F and G.

**Example 8.** The rules are like those for the transpose: $(AB)^{-1} = B^{-1}A^{-1}$, $(A^t)^{-1} = (A^{-1})^t$ and $(kA)^{-1} = \frac1kA^{-1}$. First the socks, then the shoes, and at night the shoes come off first. But careful: $(A + B)^{-1}$ has **no** formula.

**Example 9.** Sometimes you can find the inverse without any calculation. $A^2 - 4A + 3I = 0$. Then $4A - A^2 = 3I$, so $A(4I - A) = 3I$, and $A^{-1} = \frac13(4I - A)$. Test it with $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$: $\frac13\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$. ✓

**Example 10.** With a parameter: $\left(\begin{array}{cc|cc} 1 & m & 1 & 0 \\ 2 & 6 & 0 & 1 \end{array}\right) \to \left(\begin{array}{cc|cc} 1 & m & 1 & 0 \\ 0 & 6 - 2m & -2 & 1 \end{array}\right)$. You may only divide by $6 - 2m$ if it isn't zero. So for $m \ne 3$, there's an inverse, and for $m = 3$, there's none.

Which method is better, this one or the one with determinants? For a $2\times2$, the formula with the determinant takes ten seconds. For a $3\times3$ full of zeros and ones, Gauss-Jordan is usually faster. For a $10\times10$, there's no choice at all: computers always use rows.

And please, **check** it. Multiply $A$ by your result. You don't have to work out all nine entries, one row and one column already catch most mistakes.

## Your turn

**What do you write next to $A$ at the beginning?** The identity matrix of the same size.

**How do you know that there's no inverse?** On the left side, a row of zeros appears.

**In what order do you make the zeros?** First the ones below the diagonal, from left to right, and then the ones above it, from right to left.

**What's $(AB)^{-1}$?** $B^{-1}A^{-1}$. The order turns around, as with socks and shoes.

**$A^2 = A + 2I$. What's $A^{-1}$?** $\frac12(A - I)$, because $A(A - I) = 2I$.

## What to take away

Write (A | I), work on the rows until the identity is on the left, and the inverse is on the right. A row of zeros on the left means there's no inverse.
