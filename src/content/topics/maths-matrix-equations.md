---
title: "Matrix Equations"
level: 5
subject: maths
unit: "A"
order: 11
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Solve for a whole matrix at once. The algebra is almost the usual one, except that you can't divide and the order matters."
---
In ordinary algebra, $ax = b$ gives $x = \frac{b}{a}$. With matrices there is no division. You multiply by the inverse, and it matters on which side you do it. Every mistake in this topic comes from forgetting one of those two facts, so we will put them first.

## What changes when the letters are matrices?

- There is no division. To remove $A$, multiply by $A^{-1}$.
- $AB$ and $BA$ are usually different. If you multiply one side of an equation from the **left**, multiply the other side from the left too.
- You can't cancel. $AB = AC$ doesn't imply $B = C$ unless $A$ has an inverse.
- $AX + X$ isn't $(A + 1)X$. A matrix and a number can't be added. It is $(A + I)X$.

## How do you isolate $X$?

Do all the algebra with letters. Only at the end do you put in the numbers.

| Equation | Steps | Solution |
| --- | --- | --- |
| $AX = B$ | multiply by $A^{-1}$ on the left | $X = A^{-1}B$ |
| $XA = B$ | multiply by $A^{-1}$ on the right | $X = BA^{-1}$ |
| $AXB = C$ | one on each side | $X = A^{-1}CB^{-1}$ |
| $AX + B = C$ | subtract first | $X = A^{-1}(C - B)$ |
| $AX = X + B$ | $AX - X = B$, so $(A - I)X = B$ | $X = (A - I)^{-1}B$ |
| $AX + BX = C$ | common factor on the right | $X = (A + B)^{-1}C$ |

In the last one, $X$ is on the right in both terms, so it comes out on the right. In $AX + XB = C$ there is no common factor, because $X$ is on the right in one term and on the left in the other. You have to write $X$ with letters and solve a system.

## How does a complete example go?

Solve $AX - B = 2X$ with $A = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 3 & 4 \end{pmatrix}$.

**With letters:** $AX - 2X = B$, so $(A - 2I)X = B$ and $X = (A - 2I)^{-1}B$.

**With numbers:** $A - 2I = \begin{pmatrix} 1 & 1 \\ 2 & 2 \end{pmatrix}$. Its determinant is $2 - 2 = 0$. There is no inverse!

What now? The equation doesn't have to be impossible. Write $X = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$ and look: the first column needs $x + z = 1$ and $2x + 2z = 3$. They contradict each other, so there is no solution. Always check the determinant before you write an inverse.

Change $A$ to $\begin{pmatrix} 3 & 1 \\ 2 & 5 \end{pmatrix}$. Then $A - 2I = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}$, with determinant 1, and

$$
X = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} 0 & -4 \\ 1 & 4 \end{pmatrix}
$$

**Check:** $AX = \begin{pmatrix} 1 & -8 \\ 5 & 12 \end{pmatrix}$, and $AX - B = \begin{pmatrix} 0 & -8 \\ 2 & 8 \end{pmatrix} = 2X$.

### What size does $X$ have?

Find out before you calculate. If $A$ is $2 \times 2$ and $B$ is $2 \times 3$, then in $AX = B$ the matrix $X$ must be $2 \times 3$. If the sizes don't fit, you have put the inverse on the wrong side.

## What do you do with a transpose?

Transpose both sides. The transpose of a product reverses the order: $(AB)^T = B^TA^T$.

Solve $(AX)^T = B$. Transposing, $AX = B^T$, so $X = A^{-1}B^T$. If the unknown is under the transpose, as in $X^TA = B$, solve for $X^T = BA^{-1}$ and transpose at the end.

## How do you find all the matrices that commute with one?

Find all $X$ with $AX = XA$ for $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. No inverse will help here. Write $X = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$:

$$
AX = \begin{pmatrix} a + c & b + d \\ c & d \end{pmatrix} \qquad XA = \begin{pmatrix} a & a + b \\ c & c + d \end{pmatrix}
$$

Compare the entries: $c = 0$ and $d = a$. So $X = \begin{pmatrix} a & b \\ 0 & a \end{pmatrix}$, with any $a$ and $b$. The equation has infinitely many solutions, something you would miss if you wrote $X = A^{-1}XA$ and stopped there.

## How do you solve a system of matrix equations?

Like any system. From $\begin{cases} 2X + Y = A \\ X - Y = B \end{cases}$, add: $3X = A + B$. So $X = \frac{1}{3}(A + B)$, and $Y = X - B = \frac{1}{3}(A - 2B)$. Here there is no problem with the order, because the coefficients are numbers.

## Your turn

**How do you isolate $X$ in $XA = B$?** Multiply both sides by $A^{-1}$ on the right, where $A$ stands: $X = BA^{-1}$.

**What is the common factor of $AX + 3X$?** It is $(A + 3I)X$. The number 3 has to become $3I$, because you can't add a number to a matrix.

**If $AB = AC$, can you conclude that $B = C$?** Only if $A$ has an inverse. If its determinant is zero, different matrices $B$ and $C$ can give the same product.

**What must you check before you write $(A - I)^{-1}$?** That the determinant of $A - I$ isn't zero. It isn't enough that $A$ itself has an inverse.

**How do you solve $AX = XA$?** Write $X$ with letters, calculate both products and compare the entries. You get a system, usually with infinitely many solutions.

## What to take away

Isolate the unknown with letters before you use any number. Multiply by the inverse on the side where the matrix stands, take out common factors with the identity in the place of 1, and check that the determinant isn't zero. If there is no inverse, or if the unknown appears on both sides, write it entry by entry and solve the system. Check the result in the original equation.
