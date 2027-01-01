---
title: "Combinations and the Binomial Theorem"
level: 3
subject: maths
unit: "K"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Choose a team, a hand of cards or a pizza when the order doesn't matter. The same numbers build Pascal's triangle and expand any power of a sum."
---
In a lottery you choose 6 numbers out of 49. How many tickets would you need to be sure of winning? The order in which the balls come out is irrelevant, because only the set matters. Counting sets instead of lines needs one more division, and the numbers you obtain turn out to be hidden in algebra as well.

## What is a combination?

A **combination** is a choice of $k$ objects out of $n$ in which the order doesn't matter. Start by counting as if it did: $\frac{n!}{(n - k)!}$. Each group of $k$ objects has been counted once for every one of its $k!$ orders, so divide:

$$
\binom{n}{k} = \frac{n!}{k!\,(n - k)!}
$$

The symbol is read "n choose k". For the lottery:

$$
\binom{49}{6} = \frac{49 \times 48 \times 47 \times 46 \times 45 \times 44}{6 \times 5 \times 4 \times 3 \times 2 \times 1} = 13{,}983{,}816
$$

By hand, write $k$ factors on top going down from $n$, and $k$ factors at the bottom going down from $k$.

### Which shortcuts are worth knowing?

Choosing the 6 numbers you want is the same as choosing the 43 you leave. So $\binom{n}{k} = \binom{n}{n-k}$, and $\binom{20}{18} = \binom{20}{2} = 190$. Also, $\binom{n}{0} = \binom{n}{n} = 1$ and $\binom{n}{1} = n$.

## How do you count groups with conditions?

Split the choice into independent parts and multiply.

A committee of 5 is chosen from 7 women and 6 men. How many have exactly 3 women? Choose the women and then the men: $\binom{7}{3} \times \binom{6}{2} = 35 \times 15 = 525$.

How many have **at least** one man? Count the opposite. All the committees are $\binom{13}{5} = 1{,}287$, and those without men are $\binom{7}{5} = 21$. The answer is 1,266.

A tempting but wrong method is to choose one man first, in 6 ways, and then anyone else, in $\binom{12}{4}$ ways. It counts a committee with two men twice, once for each man chosen first.

## What is Pascal's triangle?

Write the combinations in rows, one for each $n$.

$$
\begin{array}{c} 1 \\ 1 \quad 1 \\ 1 \quad 2 \quad 1 \\ 1 \quad 3 \quad 3 \quad 1 \\ 1 \quad 4 \quad 6 \quad 4 \quad 1 \\ 1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1 \end{array}
$$

Each number is the sum of the two above it. In symbols, $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$. Here is the reason. Fix one person out of $n$. The groups with that person need $k - 1$ more from the rest, and the groups without them need all $k$ from the rest.

The numbers in row $n$ add up to $2^n$, because each object can be either in the group or out of it.

## What does this have to do with powers of a sum?

You know that $(a + b)^2 = a^2 + 2ab + b^2$. The coefficients 1, 2, 1 are a row of the triangle. It isn't a coincidence.

Take $(a + b)^4 = (a + b)(a + b)(a + b)(a + b)$. Each term of the expansion takes one letter from each parenthesis. To get $a^2b^2$ you choose which two of the four parentheses give a $b$, and that can be done in $\binom{4}{2} = 6$ ways. The same argument for any power is the **binomial theorem**:

$$
(a + b)^n = \binom{n}{0}a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \cdots + \binom{n}{n}b^n
$$

### How do you use it without mistakes?

Put parentheses around each term. Expand $(2x - 3)^4$ with $a = 2x$ and $b = -3$:

$$
(2x)^4 + 4(2x)^3(-3) + 6(2x)^2(-3)^2 + 4(2x)(-3)^3 + (-3)^4 = 16x^4 - 96x^3 + 216x^2 - 216x + 81
$$

The powers apply to the 2 as well, and the signs alternate because $-3$ is raised to odd and even powers. Check with $x = 1$: $(-1)^4 = 1$ and $16 - 96 + 216 - 216 + 81 = 1$.

### Can you find one term without the rest?

Yes. The term number $k + 1$ is $\binom{n}{k}a^{n-k}b^k$. Find the coefficient of $x^3$ in $\left(x^2 + \frac{2}{x}\right)^9$. The general term is

$$
\binom{9}{k}(x^2)^{9-k}\left(\frac{2}{x}\right)^k = \binom{9}{k}2^k x^{18 - 3k}
$$

You need $18 - 3k = 3$, so $k = 5$. The coefficient is $\binom{9}{5} \times 2^5 = 126 \times 32 = 4{,}032$.

## Your turn

**What is the difference between a combination and an arrangement?** In an arrangement the order counts, so ABC and CBA are different. In a combination they are the same choice, and you divide by the number of orders.

**How many ways are there to choose 2 toppings out of 9?** $\binom{9}{2} = \frac{9 \times 8}{2} = 36$ ways.

**Why is $\binom{10}{7}$ equal to $\binom{10}{3}$?** Choosing 7 objects to take is the same as choosing the 3 that stay behind, so both count the same choices: 120.

**What are the coefficients of $(a + b)^5$?** The row of Pascal's triangle for 5: 1, 5, 10, 10, 5 and 1. Their sum is $2^5 = 32$.

**What do the exponents of $a$ and $b$ add up to in each term of $(a + b)^8$?** They always add up to 8, because each of the eight parentheses gives exactly one letter.

## What to take away

When the order doesn't matter, count the ordered choices and divide by $k!$. For groups with conditions, choose each part separately and multiply, or count the opposite. The numbers $\binom{n}{k}$ form Pascal's triangle, and they are the coefficients in the expansion of $(a + b)^n$. The general term lets you find any single term without writing all of them.
