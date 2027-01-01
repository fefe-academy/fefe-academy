---
title: "The Least Common Multiple and the Greatest Common Factor"
level: 1
subject: maths
unit: "B"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When do two buses meet again, and what is the largest tile that fits a floor exactly? Two numbers answer both questions, and prime factors find them."
---
Two buses leave the station together at 8:00. One leaves every 12 minutes and the other every 18. When do they next leave at the same time? You need a number that is in both times tables, and you want the first one. That number is the **least common multiple**.

## How do you find the least common multiple?

With small numbers you can list multiples. For 12 they are 12, 24, 36, 48, and for 18 they are 18, 36, 54. The first number on both lists is 36, so the buses leave together again at 8:36.

$$
\text{LCM}(12, 18) = 36
$$

With larger numbers, prime factors are faster. Write each number as a product of primes:

$$
12 = 2^2 \times 3 \qquad 18 = 2 \times 3^2
$$

A multiple of 12 needs at least two 2s and one 3. A multiple of 18 needs one 2 and two 3s. To satisfy both, take each prime with its **highest** power: $2^2 \times 3^2 = 36$.

## What is the greatest common factor?

The **greatest common factor** is the largest number that divides both exactly. The factors of 12 are 1, 2, 3, 4, 6 and 12. Those of 18 are 1, 2, 3, 6, 9 and 18. The largest one they share is 6.

$$
\text{GCF}(12, 18) = 6
$$

With prime factors, a common factor can only use what both numbers have. Take only the primes that appear in both, each with its **lowest** power: $2 \times 3 = 6$.

| | Which primes | Which power | Size |
| --- | --- | --- | --- |
| LCM | all of them | the highest | at least as large as the larger number |
| GCF | only the shared ones | the lowest | at most as large as the smaller number |

The last column is a good check. If your least common multiple comes out smaller than one of the numbers, you have mixed up the two.

### Can you do it with three numbers?

Yes, in the same way. Take 24, 60 and 90.

$$
24 = 2^3 \times 3 \qquad 60 = 2^2 \times 3 \times 5 \qquad 90 = 2 \times 3^2 \times 5
$$

The least common multiple is $2^3 \times 3^2 \times 5 = 360$. The primes that all three share are 2 and 3, each once, so the greatest common factor is 6.

## How do you know which one a problem needs?

Ask what the answer has to do. If something repeats and you want the moment when everything coincides, the answer is a multiple, and you need the LCM. If something is cut or shared into equal parts that should be as large as possible, the answer is a factor, and you need the GCF.

### What is the largest square tile for a floor?

A room measures 420 cm by 300 cm. You want to cover it with square tiles, all equal, without cutting any. What is the largest tile you can use, and how many do you need?

The side of the tile must divide both lengths, and it should be as large as possible, so this is a GCF.

$$
420 = 2^2 \times 3 \times 5 \times 7 \qquad 300 = 2^2 \times 3 \times 5^2
$$

The shared part is $2^2 \times 3 \times 5 = 60$. The tiles measure 60 cm. Along one side you fit $420 \div 60 = 7$ of them and along the other $300 \div 60 = 5$, so you need 35 tiles.

### When do three lights flash together?

Three lighthouses flash every 10, 12 and 15 seconds. They have just flashed together. When will it happen again?

Now you want something that repeats, so this is an LCM. The factorizations are $2 \times 5$, $2^2 \times 3$ and $3 \times 5$. Taking the highest powers gives $2^2 \times 3 \times 5 = 60$. They flash together once every minute.

## Is there a shortcut for two numbers?

There is a relation between the two results:

$$
\text{LCM}(a, b) \times \text{GCF}(a, b) = a \times b
$$

For 12 and 18 you get $36 \times 6 = 216$ and $12 \times 18 = 216$. It works because the higher and the lower powers of each prime, taken together, are exactly the powers in the two numbers. So if you know the GCF, one multiplication and one division give you the LCM.

When two numbers share no prime at all, such as 8 and 15, their GCF is 1. They are called **relatively prime**, and their LCM is simply their product, 120.

### How did Euclid find the GCF of large numbers?

Around 300 BCE Euclid described a method that needs no prime factors. Divide the larger number by the smaller one and keep the remainder. Then divide the smaller number by that remainder, and repeat. The last remainder that isn't zero is the GCF.

For 1,071 and 462: the first division leaves 147, then 462 divided by 147 leaves 21, and 147 divided by 21 leaves 0. The GCF is 21. Computers still use this method today.

## Your turn

**How do you find the least common multiple from prime factorizations?** Take every prime that appears in any of the numbers, each with its highest power, and multiply them. For 12 and 18 that gives $2^2 \times 3^2 = 36$.

**Can the greatest common factor of two numbers be larger than the smaller number?** A factor of a number is never larger than the number itself, so the greatest common factor can at most be equal to the smaller one. That happens when the smaller number divides the larger, as with 6 and 24.

**You want to cut two ropes of 84 cm and 126 cm into equal pieces, as long as possible. Which quantity do you need?** You need the greatest common factor, because the length of a piece must divide both ropes. It is 42 cm, which gives 2 pieces from the first rope and 3 from the second.

**What is the least common multiple of two numbers that share no prime factor?** It is their product. With no prime in common there is nothing to save, so the first multiple they share is one number times the other, such as 120 for 8 and 15.

**How can you check a pair of results for the LCM and the GCF of two numbers?** Multiply them. The product of the LCM and the GCF must be equal to the product of the two original numbers.

## What to take away

The least common multiple takes every prime with its highest power, and the greatest common factor takes only the shared primes with their lowest power. Use the LCM when things repeat and you want them to coincide. Use the GCF when you cut or share into the largest equal parts. For two numbers, the two results multiply to the product of the numbers.
