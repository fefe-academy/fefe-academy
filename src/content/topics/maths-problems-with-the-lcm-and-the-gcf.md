---
title: "Problems with the LCM and the GCF"
level: 1
subject: maths
unit: "B"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two buses, two lighthouses, a floor full of tiles and a bag of candy. Learn to recognize which problems want the least common multiple and which want the greatest common factor."
---
Two lighthouses stand on a coast. One flashes every 12 seconds, the other every 18. Right now they've flashed together. When will it happen again? And here's another one: somebody wants to cut two ropes, 12 m and 18 m long, into equal pieces that are as long as possible. It's the same pair of numbers, and the answers are 36 and 6. How do you know which one you need?

## What were they again?

- The **least common multiple** (LCM) is the smallest number that's in *both* times tables.
- The **greatest common factor** (GCF) is the biggest number that goes into *both*.

With prime factors, for 12 and 18:

$$
12 = 2^2 \times 3 \qquad 18 = 2 \times 3^2
$$

- **LCM:** take every prime with its **highest** power. $2^2 \times 3^2 = 36$.
- **GCF:** take only the primes they share, with the **lowest** power. $2 \times 3 = 6$.

Here's a check that always works: GCF × LCM gives the product of the two numbers. $6 \times 36 = 216 = 12 \times 18$.

## How do you recognize which one it is?

Ask yourself: will the answer be **bigger** or **smaller** than the numbers in the problem?

| | LCM | GCF |
| --- | --- | --- |
| The answer is | at least as big as the numbers | at most as big as the numbers |
| What happens | things **repeat** until they meet | things are **cut up or shared out** |
| Typical questions | When will they meet again? How many do I have to buy? | How long is the longest piece? How many groups at most? |

![Above, two time lines with flashes every 12 and every 18 seconds that meet at 36. Below, two ropes of 12 and 18 meters cut into pieces of 6 meters.](/figures/lcmgcf.svg)

## When will they meet?

**Example 1.** Bus A leaves every 15 minutes, and bus B every 20 minutes. Both leave at 8:00. When do they leave together again?

The times are multiples of 15 and of 20, so we need the LCM. $15 = 3 \times 5$, $20 = 2^2 \times 5$. LCM $= 2^2 \times 3 \times 5 = 60$. They meet again at 9:00. By then bus A has left 4 more times and bus B 3 more times.

**Example 2.** Three friends run laps. They need 60, 72 and 90 seconds. They start together. When are all three at the start again?

$60 = 2^2 \times 3 \times 5$, $72 = 2^3 \times 3^2$, $90 = 2 \times 3^2 \times 5$. LCM $= 2^3 \times 3^2 \times 5 = 360$ seconds, so after 6 minutes. They've run 6, 5 and 4 laps.

## How big is the biggest piece?

**Example 3.** A floor is 420 cm by 360 cm. It's to be covered with square tiles, as large as possible, without cutting any. How large are they, and how many do you need?

The side must go into both lengths, so we need the GCF. $420 = 2^2 \times 3 \times 5 \times 7$, $360 = 2^3 \times 3^2 \times 5$. GCF $= 2^2 \times 3 \times 5 = 60$. The tiles measure 60 cm, and you need $7 \times 6 = 42$ of them.

**Example 4.** You've got 48 pencils and 36 erasers, and you want to make identical packs for as many children as possible, with nothing left over. The number of packs must divide both: GCF $= 12$. There are 12 packs with 4 pencils and 3 erasers each.

## What if something is left over?

**Example 5.** A farmer has fewer than 200 eggs. Packed in sixes, one is left. Packed in eights, one is left. In tens, one is left as well. How many eggs are there?

Take that one egg away. What remains is divisible by 6, 8 and 10. LCM $= 2^3 \times 3 \times 5 = 120$. So there are $120 + 1 = 121$ eggs. The next possibility would be 241, which is too many.

## A quick way to the GCF

For big numbers there's an old trick by Euclid. Divide the bigger one by the smaller one and keep the **remainder**. Then divide the smaller one by that remainder. Go on until the remainder is 0. The last divisor is the GCF.

**Example 6.** 1,071 and 462:

- $1{,}071 = 462 \times 2 + 147$
- $462 = 147 \times 3 + 21$
- $147 = 21 \times 7 + 0$

GCF $= 21$, and you never needed a prime number.

## Your turn

**Two lights blink every 4 and every 6 seconds. Do you need the LCM or the GCF to find out when they blink together?** The LCM: 12 seconds. They repeat until they meet.

**You want to share two kinds of candy into as many equal bags as possible. Which one do you need?** The GCF, because the number of bags must go into both amounts.

**Which powers do you take for the GCF?** Only the primes that both numbers have, each with its lowest power.

**What is the GCF of 8 and 15?** 1. They share no prime, so they're called relatively prime.

**The GCF of two numbers is 4 and their product is 96. What is the LCM?** $96 \div 4 = 24$. They could be 8 and 12.

## What to take away

When things repeat until they meet, you need the LCM. When things are cut or shared as large as possible, you need the GCF. Ask first whether the answer should be bigger or smaller than the numbers, and then use the prime factors.
