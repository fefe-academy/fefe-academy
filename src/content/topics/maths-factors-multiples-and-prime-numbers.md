---
title: "Factors, Multiples and Prime Numbers"
level: 1
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Every whole number is built from primes in exactly one way. Learn to find its factors quickly, test it for divisibility, and break it into its prime building blocks."
---
You have 24 chairs and want to arrange them in equal rows. You could make 4 rows of 6, or 3 rows of 8, or 2 rows of 12. With 23 chairs you are stuck: one long row is the only choice. The number 24 has many factors, while 23 has almost none, and that difference runs through the whole of arithmetic.

## What are factors and multiples?

If one whole number divides another exactly, with nothing left over, it is a **factor** of that number. The factors of 24 are 1, 2, 3, 4, 6, 8, 12 and 24.

The relation can be read the other way too. Since 6 is a factor of 24, the number 24 is a **multiple** of 6. The multiples of 6 are the numbers in its times table: 6, 12, 18, 24, 30, and so on without end. A number has a limited list of factors and an endless list of multiples.

### How do you find all the factors without missing one?

Look for them in pairs. Start with 1 and go up, writing the partner each time. For 36:

$$
1 \times 36, \quad 2 \times 18, \quad 3 \times 12, \quad 4 \times 9, \quad 6 \times 6
$$

When the two numbers in the pair meet, you are done. The number 36 has nine factors. It has an odd number of them because 6 is paired with itself, which happens only with perfect squares.

## How can you tell whether a number divides another at a glance?

A few tests save a lot of long division.

| Divisible by | Test | Example |
| --- | --- | --- |
| 2 | the last digit is even | 518 |
| 3 | the sum of the digits is a multiple of 3 | 471: 4 + 7 + 1 = 12 |
| 4 | the last two digits form a multiple of 4 | 1,316 |
| 5 | it ends in 0 or 5 | 935 |
| 9 | the sum of the digits is a multiple of 9 | 5,814: the sum is 18 |
| 10 | it ends in 0 | 760 |
| 11 | the sums of alternate digits are equal, or differ by a multiple of 11 | 2,728: 2 + 2 and 7 + 8 differ by 11 |

### Why does the test for 3 work?

Take 471. It is $4 \times 100 + 7 \times 10 + 1$. Now 100 is $99 + 1$ and 10 is $9 + 1$, so

$$
471 = (4 \times 99 + 7 \times 9) + (4 + 7 + 1)
$$

The first group is always a multiple of 3, and of 9 too. Whether the whole number is divisible depends only on the sum of the digits.

A number is divisible by 6 when it passes the tests for both 2 and 3.

## What is a prime number?

A **prime number** has exactly two factors, 1 and itself. The first ones are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29. A whole number larger than 1 that isn't prime is called **composite**.

The number 1 is neither. It has a single factor, and calling it prime would spoil the most useful fact about primes, as you will see in a moment. The number 2 is the only even prime, because every other even number has 2 as an extra factor.

### How do you find out whether a number is prime?

Is 97 prime? Try to divide it by the primes in order: 2, 3, 5, 7. None of them works. Do you have to try 11? No. If 97 had a factor of 11 or more, its partner would be smaller than 10, because $11 \times 11$ is already 121. You would have found that partner. So you only need to test primes whose square is not larger than the number, and 97 is prime.

More than two thousand years ago Eratosthenes, a Greek scholar, used the same idea to list primes. Write the numbers from 2 to 100. Keep 2 and cross out its multiples. Keep 3, the next survivor, and cross out its multiples. Do the same with 5 and 7. Everything left standing is prime, and there are 25 of those.

## How do you break a number into primes?

Divide by the smallest prime that works, then again, until you reach 1. For 360:

$$
360 \div 2 = 180, \quad 180 \div 2 = 90, \quad 90 \div 2 = 45, \quad 45 \div 3 = 15, \quad 15 \div 3 = 5, \quad 5 \div 5 = 1
$$

Collect the divisors:

$$
360 = 2^3 \times 3^2 \times 5
$$

This is the **prime factorization** of 360. You could begin with $36 \times 10$ or $4 \times 90$ and take a different path, and you would still end with the same primes. Every whole number larger than 1 can be written as a product of primes in only one way, apart from the order. Mathematicians call this the **fundamental theorem of arithmetic**. If 1 were prime, you could add as many ones as you liked and the factorization would no longer be unique.

### What does the factorization tell you?

It shows all the factors at once. Any factor of 360 uses at most three 2s, two 3s and one 5. You choose how many 2s to take (0, 1, 2 or 3, so four choices), how many 3s (three choices) and how many 5s (two choices). The number of factors is $4 \times 3 \times 2 = 24$, and you never had to list them.

## Your turn

**Why is 1 not a prime number?** A prime has exactly two factors, and 1 has only one. If it counted as prime, a number could be broken into primes in endless ways by adding more ones.

**Which digit makes the number 5,3▢8 divisible by 9?** The digits you can see add up to 16, and the next multiple of 9 is 18. The missing digit is 2, which gives 5,328.

**What is the prime factorization of 84?** Dividing by 2 twice gives 21, which is $3 \times 7$. So $84 = 2^2 \times 3 \times 7$.

**To check whether 149 is prime, which primes do you have to try?** You try 2, 3, 5, 7 and 11. The next prime is 13, and $13 \times 13 = 169$ is already larger than 149. None of the five divides it, so 149 is prime.

**Why do perfect squares have an odd number of factors?** Factors come in pairs that multiply to the number. In a perfect square one of the pairs is a number with itself, such as $6 \times 6 = 36$, so that factor is counted once.

## What to take away

A factor divides a number exactly, and a multiple is what you get when you multiply it. Primes have exactly two factors, and every whole number larger than 1 is a product of primes in one way only. The divisibility tests help you find that factorization fast, and the factorization tells you everything about the factors of the number.
