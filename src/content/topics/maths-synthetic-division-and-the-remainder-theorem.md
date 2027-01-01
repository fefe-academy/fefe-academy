---
title: "Synthetic Division and the Remainder Theorem"
level: 3
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Divide a polynomial by x minus a in three lines, get its value for free, and use both tricks to factor polynomials of any degree."
---
Dividing polynomials the long way fills half a page. When the divisor has the form $x - a$, almost everything you write is unnecessary, and what remains fits in three short rows. That shortcut, **synthetic division**, has a second gift: it tells you the value of the polynomial at $a$ without a single power.

## How does synthetic division work?

Divide $P(x) = 2x^3 - 5x^2 + 3x - 7$ by $x - 3$.

Write the coefficients in a row, with a 0 for any missing power. Put $a = 3$ on the left. It is the number that makes the divisor zero, so for $x + 2$ you would write $-2$.

$$
\begin{array}{r|rrrr} & 2 & -5 & 3 & -7 \\ 3 & & 6 & 3 & 18 \\ \hline & 2 & 1 & 6 & 11 \end{array}
$$

1. Bring down the first coefficient, 2.
2. Multiply it by 3 and write the result, 6, under the next coefficient.
3. Add the column: $-5 + 6 = 1$.
4. Repeat until the end.

The last number, 11, is the remainder. The others are the coefficients of the quotient, which starts one degree lower: $2x^2 + x + 6$. So

$$
2x^3 - 5x^2 + 3x - 7 = (x - 3)(2x^2 + x + 6) + 11
$$

## What does the remainder theorem say?

Put $x = 3$ in the last line. The product becomes zero because of the factor $x - 3$, and what is left is $P(3) = 11$. It works for every polynomial and every number:

$$
\text{the remainder of } P(x) \div (x - a) \text{ is } P(a)
$$

You can use it in both directions. If you need a remainder, evaluate. If you need the value of a complicated polynomial, divide, because each step is only a product and a sum.

### What if the remainder is zero?

Then $P(a) = 0$, so $a$ is a **root** of the polynomial, and $x - a$ is a **factor** of it. This special case is the **factor theorem**, and it is the key to factoring.

## Which numbers should you try as roots?

Take a polynomial with integer coefficients. If it has an integer root, that root divides the constant term. You can see why with $x^3 + 2x^2 - 5x - 6 = 0$. Move the 6 across and take out $x$: $x(x^2 + 2x - 5) = 6$. If $x$ is an integer, it is a factor of 6. So you only have to try $\pm 1, \pm 2, \pm 3$ and $\pm 6$.

If the leading coefficient isn't 1, there can also be fractional roots $\frac{p}{q}$, where $p$ divides the constant term and $q$ divides the leading coefficient. For $2x^3 + \cdots + 3$, add $\pm\frac{1}{2}$ and $\pm\frac{3}{2}$ to the list.

## How do you factor a polynomial of degree 3 or more?

Factor $P(x) = x^3 + 2x^2 - 5x - 6$.

Try $x = 1$: $1 + 2 - 5 - 6 = -8$. It fails. Try $x = -1$: $-1 + 2 + 5 - 6 = 0$. It is a root, so divide by $x + 1$:

$$
\begin{array}{r|rrrr} & 1 & 2 & -5 & -6 \\ -1 & & -1 & -1 & 6 \\ \hline & 1 & 1 & -6 & 0 \end{array}
$$

The quotient is $x^2 + x - 6$. Once you are down to degree 2, stop trying numbers and solve the quadratic. Its roots are 2 and $-3$:

$$
x^3 + 2x^2 - 5x - 6 = (x + 1)(x - 2)(x + 3)
$$

### What about repeated roots and a leading coefficient?

Take $Q(x) = 2x^4 - 6x^3 + 8x - 0$. First comes the common factor: $2x(x^3 - 3x^2 + 4)$. For the parentheses, $x = -1$ gives $-1 - 3 + 4 = 0$. Dividing the coefficients $1, -3, 0, 4$ by it leaves $x^2 - 4x + 4 = (x - 2)^2$. So

$$
Q(x) = 2x(x + 1)(x - 2)^2
$$

The root 2 appears twice. It has **multiplicity** 2. The graph of $Q$ touches the x-axis there and turns back, while at the simple roots 0 and $-1$ it crosses the axis.

Don't forget the 0 for the missing term in $x$. Without it, the columns would belong to the wrong powers.

## How do you find an unknown coefficient?

For which $k$ is $x^3 - kx^2 + 4x - 12$ divisible by $x - 3$? You don't need to divide. The value at 3 must be zero:

$$
27 - 9k + 12 - 12 = 0 \quad \Rightarrow \quad k = 3
$$

If instead you want a remainder of 5, set the same expression equal to 5.

## Your turn

**What number do you write on the left when you divide by $x + 4$?** You write $-4$, the value that makes the divisor zero.

**How can you find the remainder of $x^{50} - 3x + 1$ divided by $x - 1$ without dividing?** Evaluate the polynomial at 1. It gives $1 - 3 + 1 = -1$, so the remainder is $-1$.

**Which integers could be roots of $x^3 - 4x^2 + x + 6$?** Only the factors of 6: $\pm 1$, $\pm 2$, $\pm 3$ and $\pm 6$. Trying them shows that $-1$, 2 and 3 work.

**What does it mean for a polynomial if its division by $x - 5$ is exact?** It means that 5 is a root of the polynomial and that $x - 5$ is one of its factors.

**Why do you have to write a zero for a missing power?** Each column stands for one power of $x$. If a column is missing, all the coefficients after it move to the wrong place and the result is false.

## What to take away

Synthetic division divides by $x - a$ with only products and sums, and its last number is both the remainder and the value $P(a)$. If it is zero, $a$ is a root and $x - a$ is a factor. To factor a polynomial, take out common factors, try the divisors of the constant term, divide each time you find a root, and solve the quadratic at the end.
