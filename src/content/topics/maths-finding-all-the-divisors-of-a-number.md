---
title: "Finding All the Divisors of a Number"
level: 1
subject: maths
unit: "B"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A prime factorization is like a box of bricks. Every divisor is something you can build from them. Learn to list all the divisors without missing any, and to count them without writing them down."
---
How many divisors has 360 got? You could start trying: 1, 2, 3, 4, 5, 6… After a while you'd lose count or forget one. But if you know that $360 = 2^3 \times 3^2 \times 5$, you can answer in five seconds: 24. And you can write them all down in perfect order, sure that none of them is missing. Let's see how.

## What is a divisor made of?

Take 12. Its bricks are $2 \times 2 \times 3$. If a number goes into 12, it can only be made of bricks that are in 12. So to build a divisor you decide:

- How many twos do I take? 0, 1 or 2.
- How many threes? 0 or 1.

| | no 3 | one 3 |
| --- | --- | --- |
| no 2 | 1 | 3 |
| one 2 | 2 | 6 |
| two 2s | 4 | 12 |

There they are: 1, 2, 3, 4, 6, 12. If you take nothing at all, you get 1. If you take everything, you get the number itself.

## How do you list them all?

Build it up, one prime after the other.

**Example 1.** All the divisors of $72 = 2^3 \times 3^2$.

1. Write the powers of 2: **1, 2, 4, 8**.
2. Multiply that whole row by 3: **3, 6, 12, 24**.
3. Multiply it by 9: **9, 18, 36, 72**.

![A table with the columns 1, 2, 4, 8 and the rows 1, 3, 9. The products are 1, 2, 4, 8, then 3, 6, 12, 24, then 9, 18, 36, 72.](/figures/divisorgrid.svg)

Twelve divisors, and you can be sure that they're all there.

**Example 2.** All the divisors of $60 = 2^2 \times 3 \times 5$.

- Powers of 2: 1, 2, 4
- times 3: 3, 6, 12
- All six of those times 5: 5, 10, 20, 15, 30, 60

That makes 12 as well.

## How do you count them without listing?

In the table for 72 there were 4 columns and 3 rows. The 4 comes from the exponent 3, because you can take 0, 1, 2 or 3 twos. It's one **more** than the exponent. So:

**Add 1 to each exponent, and multiply.**

- $72 = 2^3 \times 3^2$: $\;(3+1) \times (2+1) = 12$
- $360 = 2^3 \times 3^2 \times 5^1$: $\;4 \times 3 \times 2 = 24$
- A prime, such as $13 = 13^1$: $\;1 + 1 = 2$. Of course.

It's the same way of thinking as with outfits. If you've got 4 shirts and 3 pairs of pants, you can dress in $4 \times 3 = 12$ ways. Each choice of twos goes with each choice of threes.

**Example 3.** Which has more divisors, 64 or 30? $64 = 2^6$ has $6 + 1 = 7$. $30 = 2 \times 3 \times 5$ has $2 \times 2 \times 2 = 8$. The smaller number wins, because it has more *different* bricks.

**Example 4.** Take 1,500. Its factorization is $2^2 \times 3 \times 5^3$. That gives $3 \times 2 \times 4 = 24$ divisors, just as many as 360 has. Although 1,500 is four times as big, it isn't any easier to divide. What counts isn't the size. It's how many different ways there are to pick the bricks.

You can also go backward. Which numbers have exactly **three** divisors? Three can only be $2 + 1$, so there's a single prime with the exponent 2: 4, 9, 25, 49… They're the squares of the primes. And a number with exactly **five** divisors must be a prime to the fourth power, such as 16 or 81.

## How do you check your list?

- **Pairs.** First times last, second times second to last, and so on, must always give the number. For 72: $1 \times 72$, $2 \times 36$, $3 \times 24$, $4 \times 18$, $6 \times 12$, $8 \times 9$.
- **Count.** The formula tells you how many there should be.

If a number is left alone in the middle, its partner is itself, and your number is a perfect square. $36 = 2^2 \times 3^2$ has $3 \times 3 = 9$ divisors, and the 6 is the one in the middle.

## A hundred lockers

Here's a famous riddle. A hallway has 100 closed lockers. Student 1 opens every one. Student 2 changes every second one (open to closed, closed to open). Student 3 changes every third one, and it goes on until student 100. Which lockers are open at the end?

Locker 12 is touched by students 1, 2, 3, 4, 6 and 12. They're its divisors! It stays open only if it's touched an **odd** number of times. And which numbers have an odd number of divisors? The perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81 and 100. Ten lockers are open. Without divisors, you'd have to walk a very long way.

## Your turn

**How many twos can a divisor of $2^4 \times 3$ contain?** 0, 1, 2, 3 or 4. That makes five possibilities.

**How do you count the divisors of $3^2 \times 7$?** $(2 + 1) \times (1 + 1) = 6$. They are 1, 3, 9, 7, 21 and 63.

**Why do you add 1 to each exponent?** Because you may also take none of that prime.

**What's special about numbers with exactly two divisors?** They're the primes.

**Which numbers have an odd number of divisors?** The perfect squares, because one divisor is its own partner.

## What to take away

Every divisor is built from the prime bricks of the number. List the powers of the first prime, multiply the row by the powers of the next one, and so on. To count them, add 1 to each exponent and multiply.
