---
title: "Powers of a Matrix"
level: 5
subject: maths
unit: "A"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "How do you calculate the hundredth power of a matrix by hand? Look for a pattern, prove it, or split the matrix into two easy pieces."
---
In a city, each year 10% of the people of the center move to the suburbs, and 20% of the people of the suburbs move to the center. What will the population look like in 50 years? Multiplying by the same matrix 50 times gives the answer. Nobody does that by hand. There are three ways around it, and choosing the right one takes a minute of looking.

## How do you start?

Calculate $A^2$ and $A^3$, and then stop and look. Most matrices that appear in problems do one of these things:

| What happens | Name | Then |
| --- | --- | --- |
| $A^k = I$ for some $k$ | cyclic | the powers repeat every $k$ |
| $A^k = 0$ for some $k$ | nilpotent | all the later powers are zero |
| $A^2 = A$ | idempotent | all the powers equal $A$ |
| the entries follow a pattern | | write a formula for $A^n$ |

Remember that $A^2$ is $A \times A$, rows times columns. It isn't the matrix with each entry squared.

## What if the powers repeat?

$$
A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \qquad A^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I \qquad A^4 = I
$$

This matrix turns every vector by 90°, so four turns bring it back. To find $A^{2{,}027}$, divide the exponent by 4: $2{,}027 = 4 \times 506 + 3$. Then

$$
A^{2{,}027} = (A^4)^{506}A^3 = A^3 = -A
$$

Only the remainder counts.

## What if the entries follow a pattern?

$$
B = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix} \qquad B^2 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix} \qquad B^3 = \begin{pmatrix} 1 & 9 \\ 0 & 1 \end{pmatrix}
$$

It looks like $B^n = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$. Three cases aren't a proof, so prove it by **induction**. You check that it is true for $n = 1$, and that if it is true for $n$ it is also true for $n + 1$:

$$
B^{n+1} = B^nB = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 3 + 3n \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 3(n + 1) \\ 0 & 1 \end{pmatrix}
$$

Each case pushes the next one, like a row of dominoes. The formula holds for all $n$.

### Which patterns should you look for?

Multiples such as $3n$, powers such as $2^n$, and numbers of the type $2^n - 1$ or $\frac{n(n - 1)}{2}$. For $C = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$, the upper right entries of the powers are 1, 3, 7 and 15. They are $2^n - 1$.

## What if you split the matrix?

Write $A = I + N$, where $N$ is nilpotent. The identity commutes with everything, so you can use the binomial theorem:

$$
(I + N)^n = I + nN + \frac{n(n - 1)}{2}N^2 + \cdots
$$

The terms stop as soon as a power of $N$ is zero.

**Example.**

$$
A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix} \qquad N = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix} \qquad N^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \qquad N^3 = 0
$$

$$
A^n = I + nN + \frac{n(n-1)}{2}N^2 = \begin{pmatrix} 1 & n & \frac{n(n-1)}{2} \\ 0 & 1 & n \\ 0 & 0 & 1 \end{pmatrix}
$$

So $A^{100}$ has 100 twice and 4,950 in the corner. No multiplication was needed.

### Why must the two pieces commute?

$(X + Y)^2 = X^2 + XY + YX + Y^2$. The middle terms join into $2XY$ only if $XY = YX$. Most matrices don't commute, so never use the square of a sum with two arbitrary ones.

## What if you know an equation for the matrix?

Sometimes you are told that $A^2 = 3A - 2I$. Then every power can be brought down to a combination of $A$ and $I$:

$$
A^3 = A \cdot A^2 = 3A^2 - 2A = 3(3A - 2I) - 2A = 7A - 6I
$$

Continue in the same way: $A^4 = 15A - 14I$. Without knowing a single entry of $A$, you have its powers. The coefficients are $2^n - 1$ and $-(2^n - 2)$.

## What about the city?

With the center first, the matrix is $M = \begin{pmatrix} 0.9 & 0.2 \\ 0.1 & 0.8 \end{pmatrix}$. Its powers settle down:

$$
M^2 = \begin{pmatrix} 0.83 & 0.34 \\ 0.17 & 0.66 \end{pmatrix} \qquad M^{10} = \begin{pmatrix} 0.676 & 0.648 \\ 0.324 & 0.352 \end{pmatrix} \qquad M^{50} \approx \begin{pmatrix} 0.667 & 0.667 \\ 0.333 & 0.333 \end{pmatrix}
$$

The two columns become equal. Whatever the initial populations are, in the long run two thirds of the people live in the center. You could have found it directly: in balance, 10% of the center equals 20% of the suburbs, so the center has twice as many people.

## Your turn

**If $A^3 = I$, what is $A^{100}$?** Divide 100 by 3: the remainder is 1. So $A^{100} = (A^3)^{33}A = A$.

**Is $A^2$ the matrix with every entry squared?** It isn't. It is the product of $A$ and itself, rows times columns. Only for diagonal matrices do the two things agree.

**Why do you need induction after you find a pattern?** A pattern seen in three cases could fail later. Induction proves that each case leads to the next, so it holds for all.

**What is a nilpotent matrix good for?** Its powers become zero, so the binomial expansion of $(I + N)^n$ has only a few terms, whatever the value of $n$.

**When can you use $(A + B)^2 = A^2 + 2AB + B^2$ with matrices?** Only when $A$ and $B$ commute, so that $AB = BA$. If they don't, the middle terms are $AB + BA$.

## What to take away

Calculate the first two or three powers and look for a cycle, a zero matrix or a pattern. Prove the pattern by induction. If the matrix is the identity plus a nilpotent one, use the binomial theorem, which ends after a few terms. If you know an equation for $A^2$, use it again and again to lower the higher powers.
