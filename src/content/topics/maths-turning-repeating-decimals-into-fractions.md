---
title: "Turning Repeating Decimals into Fractions"
level: 2
subject: maths
unit: "A"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A decimal that repeats forever is hiding a fraction. A short trick with powers of ten brings it out, and it also settles the question of whether 0.999... is really 1."
---
Divide 1 by 3 on a calculator and the screen fills with threes. Divide 1 by 7 and you get 0.142857142857..., a block of six digits that comes back again and again. Every fraction does something like this: its decimal either ends or repeats. The surprising part is that the way back always works too. Give me any repeating decimal and I can tell you the exact fraction it came from.

## Why does a fraction have to end or repeat?

Think about the long division $1 \div 7$. At every step there is a remainder, and it can only be 1, 2, 3, 4, 5 or 6. After at most six steps one of them has to come back. From that moment on, the division goes through the same steps in the same order, so the digits repeat.

If a remainder of 0 appears, the division stops and the decimal ends. That happens when the denominator, in lowest terms, has only 2s and 5s as prime factors. The fraction $\frac{7}{40}$ ends, because $40 = 2^3 \times 5$. The fraction $\frac{7}{30}$ doesn't, because of the 3 in 30.

The repeating block is written once with a bar over it: $0.\overline{3}$ for $0.333\ldots$ and $0.1\overline{6}$ for $0.1666\ldots$

## How do you turn a terminating decimal into a fraction?

Read its name and simplify. $0.375$ is 375 thousandths:

$$
0.375 = \frac{375}{1{,}000} = \frac{3}{8}
$$

## How do you do it when the decimal repeats?

The idea is to make two numbers with the same tail and subtract them, so that the endless part disappears.

### What fraction is 0.272727...?

Call it $x$. The block has two digits, so multiply by 100 to move it exactly one block to the left:

$$
\begin{aligned} 100x &= 27.2727\ldots \\ x &= 0.2727\ldots \end{aligned}
$$

Subtract the second line from the first. The tails are identical and cancel:

$$
99x = 27 \quad \Rightarrow \quad x = \frac{27}{99} = \frac{3}{11}
$$

### What if some digits don't repeat?

Take $x = 2.4\overline{16} = 2.4161616\ldots$ The digit 4 stands before the block. You need two multiples of $x$ in which the tail starts right after the decimal point. Multiply by 10 to get past the 4, and by 1,000 to get past the 4 and one block:

$$
\begin{aligned} 1{,}000x &= 2{,}416.1616\ldots \\ 10x &= 24.1616\ldots \end{aligned}
$$

Now subtract: $990x = 2{,}392$, so $x = \frac{2{,}392}{990} = \frac{1{,}196}{495}$.

### Is there a rule you can apply directly?

Look at what happened. The numerator is the number written without the decimal point, minus the part that doesn't repeat: $2{,}416 - 24$. The denominator has a 9 for each digit that repeats, followed by a 0 for each decimal digit that doesn't: 990. The rule is quick, but the subtraction is easier to remember, because you can rebuild it whenever you need it.

## Is 0.999... equal to 1?

Try the method. If $x = 0.999\ldots$, then $10x = 9.999\ldots$. Subtracting gives $9x = 9$ and $x = 1$.

Many people feel that something must be missing, a last tiny gap. But there is no last digit, and so there is no gap. If two numbers are different, you can always find another one between them, and nothing fits between $0.999\ldots$ and 1. They are two names for the same number, just as $\frac{1}{2}$ and $0.5$ are. You can also start from $\frac{1}{3} = 0.333\ldots$ and multiply both sides by 3.

## Why bother with the fraction?

A calculator rounds. If you replace $0.\overline{6}$ by 0.67 and multiply by 3,000, you get 2,010 instead of 2,000. With $\frac{2}{3}$ the result is exact. It is a good habit to change repeating decimals into fractions before you calculate:

$$
0.\overline{3} + 0.1\overline{6} = \frac{1}{3} + \frac{1}{6} = \frac{1}{2}
$$

There are also decimals that never end and never repeat, such as $0.1010010001\ldots$, where each group has one more zero than the last. They can't be written as a fraction, and they are called **irrational**.

## Your turn

**How can you tell, without dividing, whether a fraction has a decimal that ends?** Write it in lowest terms and factor the denominator. If the only primes are 2 and 5 the decimal ends, and if there is any other prime it repeats.

**Why do you multiply by 100 when the repeating block has two digits?** It moves the decimal point by exactly one block, so the two numbers have the same endless tail. When you subtract them the tail disappears.

**What fraction is $0.\overline{45}$?** $100x - x = 45$, so $x = \frac{45}{99} = \frac{5}{11}$.

**Why can the repeating block of $\frac{1}{7}$ have at most six digits?** The remainders in the division by 7 can only be 1 to 6. Once one of them comes back the digits start again, and that happens after six steps at the latest.

**Is there a number between $0.\overline{9}$ and 1?** There is none, because they are the same number. The subtraction $10x - x = 9$ gives exactly $x = 1$.

## What to take away

The decimal of a fraction either ends or repeats, because a division has only a limited number of possible remainders. To go back, multiply by powers of ten until two numbers have the same tail, subtract them and solve for $x$. Change repeating decimals into fractions before you calculate, and you'll avoid rounding errors.
