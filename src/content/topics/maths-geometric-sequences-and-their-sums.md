---
title: "Geometric Sequences and Their Sums"
level: 2
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Multiply by the same number again and again and you get growth that surprises everybody. Find any term, add them all, and even add up infinitely many."
---
You send a message to 3 friends. Each of them sends it to 3 others, and so on. After 5 rounds, 243 people receive it. After 20 rounds the number would be 3,486,784,401, almost half of the people on the planet. Nobody did anything more than send three messages. This is what repeated multiplication does.

## What is a geometric sequence?

In a **geometric sequence** you go from each term to the next by multiplying by the same number, the **common ratio** $r$:

$$
2, \ 6, \ 18, \ 54, \ldots \quad (r = 3) \qquad\qquad 80, \ 40, \ 20, \ 10, \ldots \quad \left(r = \tfrac{1}{2}\right)
$$

To test a sequence, divide each term by the one before it. If the quotient is always the same, it is geometric. With a negative ratio the signs alternate: $5, -10, 20, -40$.

## How do you find any term?

From the first term to the $n$-th there are $n - 1$ steps, and each one multiplies by $r$:

$$
a_n = a_1\, r^{\,n - 1}
$$

The 8th term of 2, 6, 18, ... is $2 \times 3^7 = 4{,}374$.

If you know two terms, divide them. In a sequence with $a_2 = 12$ and $a_5 = 324$, there are three steps between them, so $r^3 = \frac{324}{12} = 27$ and $r = 3$. The first term is $\frac{12}{3} = 4$.

## How do you add the terms?

Pairing first and last doesn't work here, but another trick does. Write the sum, multiply it by $r$, and subtract. With 2, 6, 18, 54:

$$
\begin{aligned} 3S &= \quad\ \ 6 + 18 + 54 + 162 \\ S &= 2 + 6 + 18 + 54 \end{aligned}
$$

Almost everything cancels: $2S = 162 - 2$, so $S = 80$. In general:

$$
S_n = a_1\,\frac{r^n - 1}{r - 1}
$$

### How much wheat did the inventor of chess ask for?

One grain on the first square, two on the second, and doubling up to the 64th. The total is $\frac{2^{64} - 1}{2 - 1}$, about $1.84 \times 10^{19}$ grains. A thousand grains have a mass of about 40 g, so that is around $7 \times 10^{14}$ kg, or 700 billion metric tons. The world harvests about 0.8 billion metric tons of wheat a year.

## Can you add infinitely many numbers?

Walk half of the distance to a wall. Then walk half of what is left, and half again. You never quite arrive, and yet the steps add up to something definite:

$$
\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} + \cdots = 1
$$

When $r$ is between $-1$ and 1, the power $r^n$ gets as close to zero as you like. It drops out of the formula, and the sum approaches

$$
S_\infty = \frac{a_1}{1 - r}
$$

With $a_1 = \frac{1}{2}$ and $r = \frac{1}{2}$ you get exactly 1. If the ratio is 1 or more, the terms don't shrink and the sum grows without limit.

### What does this have to do with repeating decimals?

The decimal $0.\overline{27}$ is $0.27 + 0.0027 + 0.000027 + \cdots$, a geometric sequence with $a_1 = 0.27$ and $r = 0.01$. Its sum is $\frac{0.27}{0.99} = \frac{3}{11}$. A repeating decimal is an infinite sum that you have been using for years.

### How far does a ball bounce in total?

A ball falls from 2 m, and each bounce reaches 60% of the height before it. It falls 2 m. Then it goes up and down 1.2 m, then 0.72 m, and so on. The bounces, counted once, add up to $\frac{1.2}{1 - 0.6} = 3$ m. Each one is traveled twice, so the total distance is $2 + 2 \times 3 = 8$ m. The ball makes infinitely many bounces in theory, and covers a perfectly finite distance.

## Where do they appear?

Compound interest is a geometric sequence, with a ratio of 1.05 for a rate of 5%. So are the bacteria that double every 20 minutes, the light that gets through each new pane of dark glass, and the frequencies of the notes on a piano. If a quantity changes by a fixed **percentage**, think of a geometric sequence. If it changes by a fixed **amount**, think of an arithmetic one.

## Your turn

**How do you tell a geometric sequence from an arithmetic one?** Divide consecutive terms and also subtract them. If the quotients are equal it is geometric, and if the differences are equal it is arithmetic.

**What is the 6th term of 5, 10, 20, 40, ...?** The ratio is 2, so $a_6 = 5 \times 2^5 = 160$.

**When does an infinite geometric sum have a finite value?** When the ratio is between $-1$ and 1. The terms then shrink toward zero, and the sum gets as close as you like to $\frac{a_1}{1 - r}$.

**What is the sum $9 + 3 + 1 + \frac{1}{3} + \cdots$?** The ratio is $\frac{1}{3}$, so the sum is $\frac{9}{1 - \frac{1}{3}} = \frac{27}{2} = 13.5$.

**Why is a population that grows by 2% a year a geometric sequence?** Each year it is multiplied by the same number, 1.02. The number of new people is different every year, but the ratio between one year and the next doesn't change.

## What to take away

In a geometric sequence each term is the one before it times a constant ratio, so $a_n = a_1 r^{n-1}$. Multiplying the sum by the ratio and subtracting gives the formula for the sum. If the ratio lies between $-1$ and 1, even infinitely many terms add up to a finite number, $\frac{a_1}{1 - r}$. Growth by a fixed percentage is always geometric.
