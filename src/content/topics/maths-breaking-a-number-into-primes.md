---
title: "Breaking a Number into Primes"
level: 1
subject: maths
unit: "B"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Every number is built from prime numbers in exactly one way, like a word from letters. Learn to take numbers apart with a tree and with a ladder, and see what you can read from the pieces."
---
Two children take the number 60 apart. One says $6 \times 10$, the other says $4 \times 15$. They go on, each in their own way, until nothing can be taken apart anymore. Then they compare their pieces. One has 2, 3, 2, 5. The other has 2, 2, 3, 5. They're the same. It isn't luck. It happens with every number in the world.

## What are the bricks?

A **prime number** has exactly two divisors, 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29… You can't split it into smaller factors. All the others (except 1) are **composite**: they're built from primes.

To find the **prime factorization** of a number is to write it as a product of primes only:

$$
60 = 2 \times 2 \times 3 \times 5 = 2^2 \times 3 \times 5
$$

The little 2 up there is a **power**. It says that the factor 2 is used twice.

And no matter how you start, you always get the same bricks. Only their order can change. It's such an important fact that it has a grand name, the *fundamental theorem of arithmetic*. It's also the reason why 1 isn't called a prime. If it were, you could add as many ones as you liked, and there'd be no end of ways.

## The tree

Split the number into any two factors. Split those again. Stop when a branch ends in a prime.

![Two factor trees for 60. The left one begins with 6 times 10, the right one with 4 times 15. Both end in the primes 2, 2, 3 and 5.](/figures/primetree.svg)

**Example 1.** $84 = 4 \times 21 = (2 \times 2) \times (3 \times 7)$. So $84 = 2^2 \times 3 \times 7$.

Draw a circle around each prime as soon as you get it. Then you'll see at a glance which branches still have to grow, and you won't lose a brick when you collect them at the end.

The tree is good for numbers in which you can see a factor right away.

## The ladder

For bigger numbers, go in order. Divide by 2 as often as you can, then by 3, then by 5, 7, 11… Write the primes on the right and the results on the left.

**Example 2.** Take 360 apart.

| Number | Prime |
| --- | --- |
| 360 | 2 |
| 180 | 2 |
| 90 | 2 |
| 45 | 3 |
| 15 | 3 |
| 5 | 5 |
| 1 | |

Three twos, two threes and a five: $360 = 2^3 \times 3^2 \times 5$.

Check it: $8 \times 9 \times 5 = 360$. The divisibility rules tell you which prime to try next.

**Example 3.** 1,001 looks like a prime, doesn't it? 2, 3 and 5 don't go into it. But 7 does: $1{,}001 = 7 \times 143$. And $143 = 11 \times 13$. So $1{,}001 = 7 \times 11 \times 13$.

**Example 4.** Take 252 apart. Half is 126, half of that is 63. Now 2 doesn't fit anymore. $63 \div 3 = 21$, $21 \div 3 = 7$, and 7 is prime. So $252 = 2^2 \times 3^2 \times 7$.

## When can you stop looking?

Is 97 prime? You don't have to try every number up to 96. Divisors come in **pairs**, and the smaller one of a pair can't be bigger than the square root. Since $10 \times 10 = 100$ is already more than 97, try the primes below 10: 2, 3, 5 and 7. None of them goes into 97, so it's prime.

**Example 5.** Is 221 prime? $15 \times 15 = 225$, so try 2, 3, 5, 7, 11, 13. The last one works: $221 = 13 \times 17$. It isn't prime.

## What can you read from the bricks?

- **Is one number a divisor of another?** Look whether all its bricks are in there. $12 = 2^2 \times 3$ is inside $360 = 2^3 \times 3^2 \times 5$. But $16 = 2^4$ isn't, because there are only three twos.
- **Is it a perfect square?** Then every brick appears an *even* number of times: $144 = 2^4 \times 3^2$.
- **How many zeros are at the end?** Each zero needs a 2 and a 5. $2^3 \times 5^2 \times 7$ has two pairs, so it ends in two zeros: 1,400.

## And what is it good for?

Multiplying two primes is easy. Finding them again is hard. What are the two primes in 8,633? You'd need a while. (They're 89 and 97.) Now imagine a number with 600 digits. The fastest computers we have would need longer than the age of the universe. That's what protects messages and payments on the internet: everybody may see the big number, and only the owner knows its two bricks.

## Your turn

**What is a prime number?** A number with exactly two divisors, 1 and itself.

**Write 50 as a product of primes.** $50 = 2 \times 5 \times 5 = 2 \times 5^2$.

**Two people start the tree of 72 differently. What will be the same at the end?** The primes: three twos and two threes. Only the order can be different.

**Which primes do you have to try to find out whether 113 is prime?** 2, 3, 5 and 7, because $11 \times 11 = 121$ is more than 113. None of them fits, so it's prime.

**$N = 2^3 \times 7$. Does 14 go into it?** Yes. $14 = 2 \times 7$, and both bricks are in there. It goes in 4 times.

## What to take away

Every whole number greater than 1 is a product of primes in exactly one way. Use a tree or divide by 2, 3, 5, 7… in order. To test whether a number is prime, try the primes up to its square root.
