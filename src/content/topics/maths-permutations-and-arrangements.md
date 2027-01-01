---
title: "Permutations and Arrangements"
level: 3
subject: maths
unit: "K"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "How many ways can you order the songs of a playlist or hand out medals? Factorials count every ordered choice, with or without repeated objects."
---
A playlist has 10 songs, and you press shuffle. How many different orders can come out? Three million, six hundred twenty-eight thousand, eight hundred. If you listened to one order every hour, day and night, you would need more than 400 years. Numbers of this kind come from very short formulas, and the hard part is choosing the right one.

## What is a permutation?

A **permutation** is an ordering of **all** the objects in a set. For the first place in the playlist there are 10 options, for the second 9, and so on down to 1. The product has its own symbol, the **factorial**:

$$
P_n = n! = n \times (n - 1) \times (n - 2) \times \cdots \times 2 \times 1
$$

So $10! = 3{,}628{,}800$. By agreement $0! = 1$, because there is exactly one way to order nothing: leave it as it is.

Factorials simplify well, so don't multiply them out. $\frac{12!}{10!} = 12 \times 11 = 132$, since everything from 10 down cancels.

## What if you use only some of the objects?

Fifteen people run a race. In how many ways can the three medals be given? $15 \times 14 \times 13 = 2{,}730$. This is an **arrangement** of 15 objects taken 3 at a time, also called a permutation of $n$ objects taken $k$ at a time:

$$
P(n, k) = n(n - 1)\cdots(n - k + 1) = \frac{n!}{(n - k)!}
$$

The product has exactly $k$ factors. That is the quickest way to write it down, and the fastest check.

### What if you may repeat?

Then each of the $k$ places has all $n$ options: $n^k$. A phone code with 6 digits has $10^6 = 1{,}000{,}000$ possibilities. If no digit could be repeated, there would be only $10 \times 9 \times 8 \times 7 \times 6 \times 5 = 151{,}200$.

It is easy to swap the base and the exponent. The base is the number of **options**, and the exponent is the number of **places**. If you answer 8 questions with true or false, there are 8 places with 2 options, so $2^8 = 256$ and not $8^2$.

## What if some objects are identical?

In how many ways can you order the letters of BANANA? If all six were different, there would be $6! = 720$. But swapping two A's changes nothing. The three A's can be ordered in $3!$ ways that look the same, and the two N's in $2!$. Divide by both:

$$
\frac{6!}{3! \times 2! \times 1!} = \frac{720}{12} = 60
$$

## How do you choose the right formula?

Ask three questions in this order.

1. Does the order matter? If not, you need combinations, which come in the next lesson.
2. Do you use all the objects?
3. Can they be repeated?

| Situation | Formula | Example |
| --- | --- | --- |
| order all, all different | $n!$ | 5 people in a line: 120 |
| order all, some equal | $\frac{n!}{a!\,b!\cdots}$ | letters of BANANA: 60 |
| order some, no repetition | $\frac{n!}{(n - k)!}$ | medals: 2,730 |
| order some, with repetition | $n^k$ | phone code: $10^6$ |

## How do you handle special conditions?

**Objects that must stay together.** Tie them into a block. Seven people sit in a row, and Ann and Ben want to be next to each other. The block and the other five make 6 objects, with $6!$ orders. Inside the block there are 2. In total, $2 \times 720 = 1{,}440$.

**Objects that must stay apart.** Count everything and subtract: $7! - 1{,}440 = 5{,}040 - 1{,}440 = 3{,}600$.

**Places with a restriction.** Fill those first. How many four-digit numbers with different digits are there? The first digit can't be 0, so it has 9 options. The second can be 0 but can't repeat the first, so it has 9 as well. The others have 8 and 7: $9 \times 9 \times 8 \times 7 = 4{,}536$.

### What changes around a round table?

Only the neighbors matter, and turning the whole table changes nothing. Seat one person anywhere and order the rest: $(n - 1)!$. Seven people have $6! = 720$ ways.

## Your turn

**How many ways are there to order 6 different books on a shelf?** All the books are used and the order matters, so there are $6! = 720$ ways.

**How do you calculate $\frac{20!}{18!}$ without huge numbers?** Everything from 18 down cancels, and $20 \times 19 = 380$ remains.

**A test has 10 questions with 4 options each. How many ways are there to answer all of it?** There are 10 places with 4 options each, so $4^{10} = 1{,}048{,}576$ ways.

**Why do you divide by $3!$ when a word has three equal letters?** Those three letters can be exchanged in $3! = 6$ ways without changing the word, so each different word has been counted 6 times.

**How do you count orders in which two people must sit together?** Treat the two as a single block, order the blocks, and multiply by 2 for the two orders inside the block.

## What to take away

When the order matters, count place by place. All the objects give $n!$, some of them give $\frac{n!}{(n-k)!}$, and repetition gives $n^k$. Identical objects reduce the count, so divide by the factorial of each group. Tie together what must be together, subtract what is forbidden, and fill the restricted places first.
