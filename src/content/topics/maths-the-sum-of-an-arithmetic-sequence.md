---
title: "The Sum of an Arithmetic Sequence"
level: 2
subject: maths
unit: "D"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Add up a hundred numbers in ten seconds. Pair them from both ends, see it as a staircase, and use it on real problems."
---
There's a story about a boy of about nine called Carl Friedrich Gauss. The teacher wanted some peace and told the class to add up all the numbers from 1 to 100. A moment later, Carl put his slate on the desk with just one number on it: 5,050. Nobody knows whether it happened exactly like that. But you can do what he did, and it'll take you less time than it takes to read this.

## Pair them from both ends

Write the numbers in a row, and the same row backward underneath:

$$
1 + 2 + 3 + \dots + 99 + 100
$$

$$
100 + 99 + 98 + \dots + 2 + 1
$$

Look at any column. It's always **101**. There are 100 columns, so the two rows together make $100 \cdot 101 = 10{,}100$. One row is half of that, 5,050.

It works because going one step to the right adds 1 on top and takes away 1 below. And it doesn't have to be 1. It works for **every** arithmetic sequence, whatever the difference $d$ is.

## The formula

$$
S_n = \frac{n \, (a_1 + a_n)}{2}
$$

In words: the number of terms, times the average of the first and the last. Here $S_n$ stands for the sum of the first $n$ terms.

![A staircase of blocks with columns of 2, 4, 6, 8 and 10. An upside-down copy in another color fits on top and makes a rectangle 5 wide and 12 high.](/figures/stairsum.svg)

In the picture, you can see it without any algebra. A staircase and its twin, turned upside down, fit together into a rectangle. Its width is $n$, its height is $a_1 + a_n$, and the staircase is half of it.

If you don't know the last term, get it first with $a_n = a_1 + (n-1)d$.

**Example 1.** Add the first 40 terms of 7, 10, 13, 16… The last one is $a_{40} = 7 + 39 \cdot 3 = 124$. So

$$
S_{40} = \frac{40 \, (7 + 124)}{2} = 20 \cdot 131 = 2{,}620
$$

**Example 2.** Add all the numbers from 1 to 100 that are divisible by 6. They're 6, 12, …, 96. How many are there? $96 \div 6 = 16$.

$$
S = \frac{16 \, (6 + 96)}{2} = 816
$$

## How many terms are there?

That's the spot where most mistakes happen. From 15 to 40, there aren't 25 numbers, there are **26**. It's like fence posts: a fence with 25 gaps has 26 posts. In general:

$$
n = \frac{a_n - a_1}{d} + 1
$$

**Example 3.** $23 + 28 + 33 + \dots + 198$. So $n = \frac{198 - 23}{5} + 1 = 36$, and the sum is $\frac{36 \cdot 221}{2} = 3{,}978$.

## Going backward

**Example 4.** A theater has 20 rows. Each row has 2 seats more than the one in front of it, and there are 780 seats altogether. How many are in the first row?

$$
780 = \frac{20 \, (a_1 + a_1 + 19 \cdot 2)}{2} = 10(2a_1 + 38) \quad\Rightarrow\quad 2a_1 + 38 = 78 \quad\Rightarrow\quad a_1 = 20
$$

**Example 5.** You start saving with \$5 in the first week, and then always \$2 more than in the week before. When have you got more than \$400? In week $n$ you put in $5 + 2(n-1) = 2n + 3$, and altogether you've got

$$
S_n = \frac{n(5 + 2n + 3)}{2} = n(n + 4)
$$

Try it: $18 \cdot 22 = 396$, and $19 \cdot 23 = 437$. So after 19 weeks.

## Two sums that are worth remembering

- The first $n$ whole numbers: $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$.
- The first $n$ odd numbers: $1 + 3 + 5 + \dots + (2n - 1) = \dfrac{n \cdot 2n}{2} = n^2$.

**Example 6.** $1 + 3 + 5 + \dots + 39$: that's 20 odd numbers, so it's $20^2 = 400$. Try it with little squares. Each odd number fits like an L around the square before it.

| $n$ | Odd numbers | Sum |
| --- | --- | --- |
| 1 | 1 | 1 |
| 2 | 1 + 3 | 4 |
| 3 | 1 + 3 + 5 | 9 |
| 4 | 1 + 3 + 5 + 7 | 16 |

**Example 7.** A falling stone covers 4.9 m in the first second, 14.7 m in the next, then 24.5 m, always 9.8 m more. How far does it fall in 6 seconds? $a_6 = 4.9 + 5 \cdot 9.8 = 53.9$, and $S_6 = \frac{6 \cdot 58.8}{2} = 176.4$ m. That's 4.9 times 36. Galileo noticed those odd numbers about 400 years ago, rolling balls down a ramp.

Notice how different the two questions were. "How far in the sixth second?" asks for a **term**, $a_6$. "How far in six seconds?" asks for a **sum**, $S_6$. Underline that one little word before you choose a formula.

## Your turn

**What's 1 + 2 + 3 + … + 50?** 1,275, since 50 · 51 / 2 = 1,275.

**How many numbers are there from 30 to 75?** 46. Subtract and add one: 75 − 30 + 1.

**What's the sum of 10 terms, if the first is 3 and the last is 21?** 120: ten times the average, 12.

**Why does the trick with the two rows work?** Because going right adds d in one row and takes away d in the other, so every column has the same sum.

**What's the sum of the first 15 odd numbers?** 225, because it's 15 squared.

## What to take away

Sum of an arithmetic sequence: number of terms times the average of first and last. Count the terms carefully, last minus first, divided by the difference, plus one. The first n odd numbers add up to n squared.
