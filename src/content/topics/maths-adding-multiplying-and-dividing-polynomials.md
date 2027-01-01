---
title: "Adding, Multiplying and Dividing Polynomials"
level: 2
subject: maths
unit: "E"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Polynomials behave a lot like whole numbers. You add like terms, multiply every term by every term, and divide with the same long division you already know."
---
Write 352 as $3 \times 10^2 + 5 \times 10 + 2$. Now put $x$ in the place of 10 and you have $3x^2 + 5x + 2$, a **polynomial**. That is why polynomials can be added, multiplied and divided with methods that look like ordinary arithmetic. They are even a little easier, because nothing is ever carried.

## What are the parts of a polynomial?

A polynomial is a sum of terms such as $5x^3$ or $-2x$. In $5x^3$, the number 5 is the **coefficient** and 3 is the **degree** of the term. The degree of the whole polynomial is the largest one that appears. In

$$
P(x) = 2x^3 - 7x + 4
$$

the degree is 3, the **leading coefficient** is 2 and the **constant term** is 4. There is no $x^2$, so its coefficient is 0.

To **evaluate** a polynomial, replace $x$ by a number. $P(-2) = 2(-8) - 7(-2) + 4 = -16 + 14 + 4 = 2$. Put parentheses around negative numbers and you will save yourself a lot of trouble.

## How do you add and subtract?

Only **like terms** can be combined, those with the same letter and the same exponent. Three apples and two pears aren't five of anything, and in the same way $3x^2 + 2x$ can't be shortened.

$$
(4x^2 - 3x + 5) + (x^2 + 8x - 9) = 5x^2 + 5x - 4
$$

When you subtract, change the sign of **every** term in the second polynomial:

$$
(4x^2 - 3x + 5) - (x^2 + 8x - 9) = 4x^2 - 3x + 5 - x^2 - 8x + 9 = 3x^2 - 11x + 14
$$

Changing only the first sign is the most common mistake in all of algebra.

## How do you multiply?

For single terms, multiply the coefficients and add the exponents: $3x^2 \times 4x^5 = 12x^7$.

For longer ones, multiply each term of the first by each term of the second, and then collect like terms. A rectangle shows why. If its sides measure $x + 3$ and $2x + 5$, you can cut it into four smaller rectangles with areas $2x^2$, $5x$, $6x$ and 15:

$$
(x + 3)(2x + 5) = 2x^2 + 5x + 6x + 15 = 2x^2 + 11x + 15
$$

### How do you keep a long product in order?

Write one line for each term of the second factor, with like terms in columns. For $(2x^2 - x + 3)(x - 4)$:

$$
\begin{array}{rrrr} 2x^3 & -\,x^2 & +\,3x & \\ & -\,8x^2 & +\,4x & -\,12 \\ \hline 2x^3 & -\,9x^2 & +\,7x & -\,12 \end{array}
$$

The degree of a product is the sum of the degrees. Here $2 + 1 = 3$.

You can check any product by giving $x$ an easy value. With $x = 1$ the factors are 4 and $-3$, and their product is $-12$. The result gives $2 - 9 + 7 - 12 = -12$ as well.

## How do you divide?

It works like the long division of numbers. Divide $2x^3 + 3x^2 - 8x + 5$ by $x^2 + 2x - 3$.

1. Divide the leading terms: $2x^3 \div x^2 = 2x$. That is the first term of the quotient.
2. Multiply the divisor by $2x$ to get $2x^3 + 4x^2 - 6x$, and subtract it. What remains is $-x^2 - 2x + 5$.
3. Repeat. $-x^2 \div x^2 = -1$. Multiply to get $-x^2 - 2x + 3$, and subtract. What remains is 2.
4. Stop when the degree of what is left is smaller than that of the divisor.

The quotient is $2x - 1$ and the remainder is 2. Check it as you would with numbers, dividend = divisor × quotient + remainder:

$$
(x^2 + 2x - 3)(2x - 1) + 2 = 2x^3 + 3x^2 - 8x + 5
$$

If a power is missing in the dividend, leave a gap for it or write it with a coefficient of 0. Otherwise the columns slip out of line.

## Where do polynomials come from?

They appear as soon as a formula mixes areas, volumes and lengths. Take a sheet of cardboard of 30 by 20 cm, cut a square of side $x$ from each corner and fold up the sides. You get a box with a volume of

$$
V(x) = x(30 - 2x)(20 - 2x) = 4x^3 - 100x^2 + 600x
$$

One expression holds every possible box. For $x = 4$ the volume is $256 - 1{,}600 + 2{,}400 = 1{,}056$ cm³. You can try other cuts without making a single one.

## Your turn

**Why can't you add $3x^2$ and $2x$?** They aren't like terms, because their exponents are different. For $x = 10$ they are worth 300 and 20, and no single term such as $5x^2$ or $5x^3$ gives 320.

**What is $(3x - 2) - (5x - 7)$?** Change both signs of the second polynomial: $3x - 2 - 5x + 7 = -2x + 5$.

**What is the degree of the product of polynomials of degree 4 and 3?** It is 7. The leading terms are multiplied and their exponents add up, and no other product of terms can reach that degree.

**How do you know when to stop a division of polynomials?** You stop when the remainder has a smaller degree than the divisor. At that point the leading terms can't be divided any more without getting a negative exponent.

**How can you check a product of polynomials quickly?** Give $x$ an easy value such as 1 or 2, and evaluate the factors and the result separately. If the numbers don't agree, there is a mistake.

## What to take away

Add and subtract like terms, and change every sign in what you subtract. To multiply, take each term of one factor with each term of the other. To divide, divide the leading terms, multiply, subtract and repeat until the remainder has a smaller degree than the divisor. A numerical value for $x$ is a fast check for all of them.
