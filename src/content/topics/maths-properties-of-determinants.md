---
title: "Properties of Determinants"
level: 5
subject: maths
unit: "A"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A few rules let you find most determinants with hardly any calculation. See what happens when you swap rows, pull out a factor or add one row to another."
---
A determinant of order 3 has six products. One of order 10 would have over three million, and for order 25, all the computers in the world wouldn't finish before the Sun burns out. Nobody calculates them that way. People use a handful of properties instead, which turn a horrible determinant into one where nearly everything's zero. They're also what the trickiest questions about matrices are made of.

## The properties, one by one

We'll say **line** for a row or a column, because every rule is true for both: $|A^t| = |A|$.

| | What you do | What happens to the determinant |
| --- | --- | --- |
| 1 | swap two parallel lines | changes its sign |
| 2 | multiply **one** line by $k$ | is multiplied by $k$ |
| 3 | add a multiple of a line to a parallel one | **nothing** |
| 4 | a line of zeros | it's 0 |
| 5 | two equal or proportional lines | it's 0 |
| 6 | a line is a combination of the others | it's 0 |
| 7 | triangular matrix | product of the diagonal |

**Example 1.** $\begin{vmatrix} 1 & 2 \\ 3 & 4 \end{vmatrix} = -2$, and $\begin{vmatrix} 3 & 4 \\ 1 & 2 \end{vmatrix} = 2$.

**Example 2.** $\begin{vmatrix} 10 & 20 \\ 3 & 4 \end{vmatrix} = 10\begin{vmatrix} 1 & 2 \\ 3 & 4 \end{vmatrix} = -20$. You take the factor out of **one** row. That's different from matrices, where a factor belongs to all of them.

Why does rule 5 follow from rule 1? If you swap two equal rows, nothing changes, but the sign should. The only number that equals its own opposite is zero.

![Two arrows span a parallelogram. When one arrow is slid along the direction of the other, the shape leans over, but its area stays the same.](/figures/detarea.svg)

## The picture behind it

The determinant of a $2\times2$ matrix is the area of the parallelogram spanned by its rows, with a sign. Look at the rules again. If you double one side, the area doubles. If you slide one side along the other, the base and the height stay the same, so the area does, too: that's rule 3. And if both arrows lie on one line, there's no area at all. In space, it's the volume of a box.

**Example 3.** $(3, 1)$ and $(1, 2)$ span an area of $\begin{vmatrix} 3 & 1 \\ 1 & 2 \end{vmatrix} = 5$. Add three times the second to the first: $\begin{vmatrix} 6 & 7 \\ 1 & 2 \end{vmatrix} = 5$.

## The whole matrix

$$
|AB| = |A|\cdot|B| \qquad |A^{-1}| = \frac{1}{|A|} \qquad |A^n| = |A|^n \qquad |kA| = k^n|A|
$$

where $n$ in the last one is the order of the matrix. That's where most points are lost.

**Example 4.** $A$ is $3\times3$ with $|A| = 5$. $|2A| = 2^3\cdot5 = 40$, and not 10, because each of the three rows gives a 2. $|A^{-1}| = 0.2$, $|A^2| = 25$, $|-A| = -5$.

**Example 5.** $A$ and $B$ are $3\times3$, $|A| = 2$, $|B| = -3$. $|3A^{-1}B^t| = 27\cdot\frac12\cdot(-3) = -40.5$.

**Example 6.** There's **no** rule for a sum. $|I + I| = |2I| = 4$ for order 2, while $|I| + |I| = 2$.

But there is one if you look at a single line: $\begin{vmatrix} a + b & c \\ d + e & f \end{vmatrix} = \begin{vmatrix} a & c \\ d & f \end{vmatrix} + \begin{vmatrix} b & c \\ e & f \end{vmatrix}$. You can split **one** line, and the others have to stay as they are.

**Example 7.** If $A^2 = A$, which values can $|A|$ have? $|A|^2 = |A|$, so 0 or 1. And if $A^tA = I$? Then $|A|^2 = 1$, so $\pm1$.

## Calculating with the rules

The plan: make zeros in a line with rule 3, then expand along that line.

**Example 8.** $\begin{vmatrix} 2 & 3 & 1 \\ 4 & 7 & 5 \\ 6 & 10 & 9 \end{vmatrix}$. With $R_2 - 2R_1$ and $R_3 - 3R_1$: $\begin{vmatrix} 2 & 3 & 1 \\ 0 & 1 & 3 \\ 0 & 1 & 6 \end{vmatrix} = 2(6 - 3) = 6$.

**Example 9.** $\begin{vmatrix} 101 & 102 & 103 \\ 104 & 105 & 106 \\ 107 & 108 & 109 \end{vmatrix}$. Column 2 minus column 1 gives ones. So does column 3 minus column 2. Two equal columns: it's 0. No calculator, no big products.

**Example 10.** $\begin{vmatrix} 1 & 2 & 3 & 4 \\ 2 & 5 & 7 & 9 \\ 1 & 3 & 5 & 7 \\ 1 & 2 & 4 & 7 \end{vmatrix} \to \begin{vmatrix} 1 & 2 & 3 & 4 \\ 0 & 1 & 1 & 1 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 1 & 3 \end{vmatrix} = \begin{vmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 0 & 1 & 3 \end{vmatrix} = 1$.

One trap: rule 3 says that you add something to a row, and that the row itself isn't multiplied. $3R_2 - 2R_1$ in place of $R_2$ **does** change the determinant. It becomes three times as large. In Gauss's method for systems, that didn't matter. Here, it does.

**Example 11.** $\begin{vmatrix} 2 & 1 \\ 3 & 5 \end{vmatrix} = 7$. Replace $R_2$ by $2R_2 - 3R_1$: $\begin{vmatrix} 2 & 1 \\ 0 & 7 \end{vmatrix} = 14$. Twice as much, so divide by 2 again at the end.

**Example 12.** Given $\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = 4$, find $\begin{vmatrix} 2a & 2b & 2c \\ g & h & i \\ d + 3a & e + 3b & f + 3c \end{vmatrix}$. Take out the 2, remove the $3a, 3b, 3c$ by rule 3, and swap the last two rows: $2\cdot(-1)\cdot4 = -8$. You don't know a single entry, and you know the result.

## Your turn

**What happens to the determinant if you swap two columns?** It changes its sign.

**$A$ is $4 \times 4$ with $|A| = 3$. What's $|2A|$?** $2^4 \cdot 3 = 48$: each of the four rows gives a factor of 2.

**What happens if you add five times one row to another row?** Nothing. The determinant stays the same.

**Is $|A + B| = |A| + |B|$?** No. There's a rule for the product, $|AB| = |A||B|$, but none for the sum.

**Why is a determinant with two proportional rows zero?** Take the factor out, and there are two equal rows. Swapping them changes the sign but not the value, so it must be 0.

## What to take away

Swapping changes the sign, a factor comes out of one line, adding a multiple of a parallel line changes nothing. And |kA| = kⁿ|A|, because every line gives its own k.
