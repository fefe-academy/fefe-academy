---
title: "The Inverse Matrix by Determinants"
level: 5
subject: maths
unit: "A"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The inverse undoes a matrix. Find it with cofactors, check it in one product, and learn which matrices have none."
---
A message is turned into numbers and multiplied by a secret matrix. To read it, the receiver multiplies by the **inverse**, the matrix that undoes the work of the first. If a spy finds the secret matrix, the spy can find the inverse too, with the method of this lesson. If the sender chose the matrix badly, nobody can ever read the message, and the determinant tells you so in advance.

## Which matrices have an inverse?

The inverse of a square matrix $A$ satisfies $AA^{-1} = A^{-1}A = I$. Take determinants: $|A||A^{-1}| = 1$, so $|A|$ can't be zero. It turns out that this is the only condition:

$$
A \text{ has an inverse} \iff |A| \neq 0
$$

A matrix with an inverse is called **regular** or invertible, and one without is **singular**.

## How do you find it with determinants?

$$
A^{-1} = \frac{1}{|A|}\left(\operatorname{adj} A\right) \qquad \operatorname{adj} A = C^T
$$

$C$ is the matrix of cofactors, and its transpose is the **adjugate**. There are four steps, always in this order: determinant, cofactors, transpose, divide.

For order 2 the result is short enough to remember. Swap the diagonal, change the sign of the other two and divide:

$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}
$$

## How does an order three look on the board?

$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 1 & 1 \end{pmatrix}
$$

**Step 1. The determinant.** $(1 + 12 + 0) - (0 + 3 + 0) = 10$. It isn't zero, so go on.

**Step 2. The cofactors.** Cross out the row and the column of each entry, and use the signs of the chessboard.

$$
C_{11} = \begin{vmatrix} 1 & 3 \\ 1 & 1 \end{vmatrix} = -2 \qquad C_{12} = -\begin{vmatrix} 0 & 3 \\ 2 & 1 \end{vmatrix} = 6 \qquad C_{13} = \begin{vmatrix} 0 & 1 \\ 2 & 1 \end{vmatrix} = -2
$$

$$
C_{21} = -\begin{vmatrix} 2 & 0 \\ 1 & 1 \end{vmatrix} = -2 \qquad C_{22} = \begin{vmatrix} 1 & 0 \\ 2 & 1 \end{vmatrix} = 1 \qquad C_{23} = -\begin{vmatrix} 1 & 2 \\ 2 & 1 \end{vmatrix} = 3
$$

$$
C_{31} = \begin{vmatrix} 2 & 0 \\ 1 & 3 \end{vmatrix} = 6 \qquad C_{32} = -\begin{vmatrix} 1 & 0 \\ 0 & 3 \end{vmatrix} = -3 \qquad C_{33} = \begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} = 1
$$

**Steps 3 and 4. Transpose and divide.** The first row of cofactors becomes the first **column**:

$$
A^{-1} = \frac{1}{10}\begin{pmatrix} -2 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 3 & 1 \end{pmatrix}
$$

**Check** a row or two of $AA^{-1}$. First row by first column: $\frac{1}{10}(-2 + 12 + 0) = 1$. First row by second column: $\frac{1}{10}(-2 + 2 + 0) = 0$. If you forgot to transpose, this check would catch it.

Leave the fraction in front. It makes the products that come later much cleaner.

## What if the matrix has a parameter?

For which $k$ does $B = \begin{pmatrix} k & 1 & 0 \\ 1 & k & 1 \\ 0 & 1 & k \end{pmatrix}$ have an inverse?

$|B| = k^3 - k - k = k(k^2 - 2)$. It is zero for $k = 0$ and $k = \pm\sqrt{2}$. For every other value of $k$, the inverse exists. When a problem asks for the inverse "when it exists", this is the first thing to write.

## Which properties save time?

- $(A^{-1})^{-1} = A$
- $(AB)^{-1} = B^{-1}A^{-1}$, with the order **reversed**. You put on your socks and then your shoes, and to undo it you begin with the shoes.
- $(A^T)^{-1} = (A^{-1})^T$
- $(kA)^{-1} = \frac{1}{k}A^{-1}$

### Can an equation give you the inverse without calculating?

If $A^2 - 5A + 3I = 0$, isolate the identity: $5A - A^2 = 3I$, so $A(5I - A) = 3I$ and

$$
A^{-1} = \frac{1}{3}(5I - A)
$$

You found something that multiplies $A$ and gives $I$, and that is the definition of the inverse. No determinants were needed.

### Are there other methods?

Write $A$ and $I$ side by side and transform the rows until $A$ becomes $I$. What was $I$ becomes $A^{-1}$. This is the Gauss-Jordan method, and it is what computers use, because for large matrices the cofactors would take forever. For order 3 by hand, and above all with a parameter, determinants are usually cleaner.

## Your turn

**How can you know in advance whether a matrix has an inverse?** Calculate its determinant. If it isn't zero, the inverse exists, and if it is zero, there is none.

**Which step is most often forgotten?** The transpose. The cofactors of a row of $A$ go in a column of the inverse. Checking one product with $A$ reveals the mistake.

**What is the inverse of $\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$?** The determinant is 1, so it is $\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$.

**Why is $(AB)^{-1}$ equal to $B^{-1}A^{-1}$ and not $A^{-1}B^{-1}$?** $ABB^{-1}A^{-1} = AIA^{-1} = I$. In the other order the inner matrices wouldn't meet and nothing would cancel.

**If $A^2 = I$, what is the inverse of $A$?** $A$ itself, because $A \cdot A = I$. Reflections behave like that: doing them twice changes nothing.

## What to take away

A square matrix has an inverse exactly when its determinant isn't zero. Find the determinant, the nine cofactors with their signs, transpose and divide, and check one or two entries of the product. For order 2, swap the diagonal and change two signs. The inverse of a product reverses the order, and an equation satisfied by $A$ may give its inverse at once.
