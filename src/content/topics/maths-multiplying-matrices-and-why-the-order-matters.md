---
title: "Multiplying Matrices and Why the Order Matters"
level: 5
subject: maths
unit: "A"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Rows times columns looks like a strange way to multiply, until you see what it does. Learn when two matrices can be multiplied, why AB isn't BA, and which rules survive."
---
A bakery sells three kinds of bread in two stores. One table says how many loaves of each kind a store sells in a day. Another one says how much flour, water and salt each kind needs. You'd like to know how much flour each store uses. You multiply loaves by flour, kind by kind, and add. Do it for all the ingredients and both stores, and without noticing it, you've multiplied two matrices.

## How do you multiply two matrices?

Take a **row** of the first and a **column** of the second. Multiply the numbers that match, and add them up. The result goes where that row and that column cross.

$$
c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{in}b_{nj}
$$

**Example 1.** $\begin{pmatrix} 2 & 1 \\ 3 & -1 \end{pmatrix}\begin{pmatrix} 4 & 0 \\ 5 & 2 \end{pmatrix} = \begin{pmatrix} 2\cdot4 + 1\cdot5 & 2\cdot0 + 1\cdot2 \\ 3\cdot4 - 1\cdot5 & 3\cdot0 - 1\cdot2 \end{pmatrix} = \begin{pmatrix} 13 & 2 \\ 7 & -2 \end{pmatrix}$.

**Example 2.** The bakery. Stores A and B sell $\begin{pmatrix} 100 & 50 & 20 \\ 80 & 60 & 40 \end{pmatrix}$ loaves. Flour and water per loaf, in kilograms, are $\begin{pmatrix} 0.5 & 0.3 \\ 0.6 & 0.4 \\ 0.4 & 0.3 \end{pmatrix}$. The product is $\begin{pmatrix} 88 & 56 \\ 92 & 60 \end{pmatrix}$. So store B needs 92 kg of flour. The kinds of bread have disappeared: they were the bridge between the two tables.

![A row of the first matrix and a column of the second one are highlighted, and arrows lead from both to one cell of the product where they cross.](/figures/rowcol.svg)

## When is it possible?

The row and the column must have the same length. So the **inner** sizes have to agree, and the **outer** ones give the size of the result:

$$
(m \times n)\cdot(n \times p) = (m \times p)
$$

| Sizes | Possible? | Result |
| --- | --- | --- |
| $(2\times3)(3\times4)$ | yes | $2\times4$ |
| $(3\times4)(2\times3)$ | no | |
| $(1\times3)(3\times1)$ | yes | $1\times1$, a number |
| $(3\times1)(1\times3)$ | yes | $3\times3$ |

**Example 3.** $\begin{pmatrix} 1 & 2 & 3 \end{pmatrix}\begin{pmatrix} 4 \\ 5 \\ 6 \end{pmatrix} = (32)$, but $\begin{pmatrix} 4 \\ 5 \\ 6 \end{pmatrix}\begin{pmatrix} 1 & 2 & 3 \end{pmatrix} = \begin{pmatrix} 4 & 8 & 12 \\ 5 & 10 & 15 \\ 6 & 12 & 18 \end{pmatrix}$. The same two things in a different order give you a number or a whole table.

Write the sizes under the matrices before you start. It takes three seconds, and it saves you from products that don't exist.

## Why does the order matter?

**Example 4.** With $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ (a quarter turn) and $B = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ (a flip across the horizontal axis):

$$
AB = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \qquad BA = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}
$$

Take a sheet of paper and try it. Flip it first and then turn it, and after that turn it first and then flip it. It ends up in two different positions. Every matrix is an action, and the product means that you do one action after the other. In $AB$, the one on the right is done first. Actions have an order, so matrices do as well.

![The letter F is transformed in two ways. Flipping first and turning afterward leaves it in one position, turning first and flipping afterward in another.](/figures/flipturn.svg)

Two matrices with $AB = BA$ are said to **commute**. That's an exception, and you can look for it.

**Example 5.** Which matrices commute with $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$? Take $X = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. $AX = \begin{pmatrix} a + c & b + d \\ c & d \end{pmatrix}$ and $XA = \begin{pmatrix} a & a + b \\ c & c + d \end{pmatrix}$. Comparing: $c = 0$ and $d = a$. So $X = \begin{pmatrix} a & b \\ 0 & a \end{pmatrix}$.

## Which rules are still true?

| True | Not true in general |
| --- | --- |
| $(AB)C = A(BC)$ | $AB = BA$ |
| $A(B + C) = AB + AC$ | $(A + B)^2 = A^2 + 2AB + B^2$ |
| $AI = IA = A$ | $(A+B)(A-B) = A^2 - B^2$ |
| $(kA)B = k(AB)$ | $AB = 0 \Rightarrow A = 0$ or $B = 0$ |
| | $AB = AC \Rightarrow B = C$ |

**Example 6.** $(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2$. You can only write $2AB$ if they commute.

**Example 7.** $\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}\begin{pmatrix} 2 & -4 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$. Neither of them is zero, and the product is! With numbers, that never happens. So you can't cancel a matrix on both sides, unless it has an inverse.

**Example 8.** Factor $A^2 + 3A$. It's $A(A + 3I)$, with the **identity matrix** $I$, and not $A(A + 3)$, because you can't add a number to a matrix.

**Example 9.** $A$ satisfies $A^2 = A$. Calculate $(I - A)^2$. It's $I - 2A + A^2 = I - 2A + A = I - A$. Here, you may use the usual formula, since $I$ commutes with everything.

**Example 10.** Three matrices are $2\times3$, $3\times50$ and $50\times1$. In which order would you multiply? $(AB)C$ needs $2\cdot3\cdot50 + 2\cdot50\cdot1 = 400$ multiplications, $A(BC)$ needs $3\cdot50\cdot1 + 2\cdot3\cdot1 = 156$. The result is the same. You may move the brackets, but never the letters.

**Example 11.** A system of equations is a product: $\begin{cases} 2x + 3y = 8 \\ x - y = -1 \end{cases}$ is $\begin{pmatrix} 2 & 3 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 8 \\ -1 \end{pmatrix}$, in short $AX = B$. That's the real reason for rows times columns. It was made so that a whole system fits into three letters.

## Your turn

**When can you multiply a $2 \times 4$ matrix by another one on its right?** When the other one has 4 rows. The number of columns of the first must equal the number of rows of the second.

**What size does a $(3 \times 2)\cdot(2 \times 5)$ product have?** $3 \times 5$, the two outer numbers.

**Why isn't $(A + B)^2 = A^2 + 2AB + B^2$ in general?** Because you get $AB + BA$ in the middle, and these two are usually different.

**$AB = 0$. Does one of them have to be zero?** No. Two matrices that aren't zero can have a product of zero.

**How do you write $A^2 - 5A$ as a product?** $A(A - 5I)$, with the identity matrix instead of the plain number.

## What to take away

Rows times columns, if the inner sizes agree. You may move the brackets, never the order, and don't cancel a matrix unless it has an inverse.
