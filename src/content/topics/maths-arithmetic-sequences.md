---
title: "Arithmetic Sequences"
level: 2
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A sequence that grows by equal steps can be predicted as far as you like. Find any term in one line, and add up a hundred of them the way a boy named Gauss did."
---
There is a story about the mathematician Carl Friedrich Gauss as a boy. His teacher wanted some peace and told the class to add all the numbers from 1 to 100. Gauss put his slate on the table almost at once, with 5,050 written on it. He hadn't added anything one by one. He had noticed how the numbers are arranged.

## What is an arithmetic sequence?

A **sequence** is an ordered list of numbers. Each one is a **term**, and its place is written as a small number below: $a_1$ is the first, $a_2$ the second, and $a_n$ the one in position $n$.

In an **arithmetic sequence** you go from each term to the next by adding the same number, the **common difference** $d$:

$$
5, \ 8, \ 11, \ 14, \ 17, \ldots \qquad d = 3
$$

If $d$ is negative, the sequence goes down: 20, 16, 12, 8. To find out whether a sequence is arithmetic, subtract each term from the next one. If you always get the same result, it is.

## How do you find a term without writing all the others?

To reach the fourth term from the first you take three steps. To reach the $n$-th you take $n - 1$:

$$
a_n = a_1 + (n - 1)d
$$

The 50th term of the sequence above is $5 + 49 \times 3 = 152$. The most common mistake is to use 50 steps instead of 49. Between 50 fence posts there are only 49 gaps.

You can also simplify the formula: $a_n = 5 + 3(n - 1) = 3n + 2$. This is the **general term**. Now ask whether 200 belongs to the sequence: $3n + 2 = 200$ gives $n = 66$, a whole number, so 200 is the 66th term. For 201 you would get $n = 66.33$, so it isn't in the list.

### What if you know two terms that aren't together?

The 4th term is 19 and the 10th is 61. From one to the other there are 6 steps, and they add up to $61 - 19 = 42$, so $d = 7$. Going back three steps from the fourth, $a_1 = 19 - 21 = -2$.

## How do you add up the terms?

Write the sum from 1 to 100, and write it again backward underneath:

$$
\begin{array}{ccccccc} 1 & + & 2 & + \cdots + & 99 & + & 100 \\ 100 & + & 99 & + \cdots + & 2 & + & 1 \end{array}
$$

Every column adds up to 101, and there are 100 columns. That makes 10,100, which is twice the sum we want. So the answer is 5,050.

It works for any arithmetic sequence, since one row goes up exactly as fast as the other goes down. In general:

$$
S_n = \frac{(a_1 + a_n) \times n}{2}
$$

You can read it as the average of the first and the last term, times the number of terms.

### How many seats does the theater have?

The first row of a theater has 18 seats, and each row has 2 more than the one in front. There are 25 rows. The last one has $18 + 24 \times 2 = 66$ seats. The total is

$$
S_{25} = \frac{(18 + 66) \times 25}{2} = 1{,}050 \text{ seats}
$$

### What if the number of terms is unknown?

A plan to save money starts with 10 dollars in the first week, and each week you save 2 dollars more. After how many weeks do you have 460 dollars?

The term is $a_n = 10 + 2(n - 1) = 2n + 8$. The sum is

$$
\frac{(10 + 2n + 8)\,n}{2} = n^2 + 9n = 460
$$

This is a quadratic equation, $n^2 + 9n - 460 = 0$, with $\Delta = 81 + 1{,}840 = 1{,}921$. Its positive solution is $n = \frac{-9 + 43.83}{2} = 17.4$. After 17 weeks you don't have it yet, and after 18 weeks you do. A number of weeks has to be whole, so round up.

## Where do these sequences appear?

They appear whenever something changes by equal amounts in equal times: the cost of a taxi for each kilometer, the simple interest on savings, the length of a spring as you hang equal weights on it. If you plot the terms, the points lie on a straight line, and its slope is the difference $d$. An arithmetic sequence is a straight line that is visited only at the whole numbers.

One result appears for free. The average of two terms at the same distance on either side of a third is that third one. In 5, 8, 11, 14, 17 the middle term 11 is the average of 8 and 14, and also of 5 and 17.

## Your turn

**How do you check that a sequence is arithmetic?** Subtract each term from the next one. All the differences must be equal, and that common value is $d$.

**Why does the formula for the $n$-th term use $n - 1$ and not $n$?** The first term needs no steps, the second needs one, and so on. To reach term number $n$ you add the difference $n - 1$ times.

**What is the 30th term of 7, 11, 15, 19, ...?** The difference is 4, so $a_{30} = 7 + 29 \times 4 = 123$.

**What idea did Gauss use to add the numbers from 1 to 100?** He paired the first with the last, the second with the one before the last, and so on. Each of the 50 pairs adds up to 101, which gives 5,050.

**In an arithmetic sequence the third term is 12 and the fifth is 20. What is the fourth?** It is the average of its two neighbors: $\frac{12 + 20}{2} = 16$. The difference is 4.

## What to take away

An arithmetic sequence grows by a constant difference, so its general term is $a_1 + (n - 1)d$. The sum of its first $n$ terms is the average of the first and the last one, multiplied by $n$. If two terms are known, divide their difference by the number of steps between them to find $d$. Plotted, the terms lie on a straight line.
