---
title: "Probability with Combinatorics"
level: 5
subject: maths
unit: "J"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "When all outcomes are equally likely, probability is counting. Learn to count with combinations and permutations, and to check the answer with a tree."
---
A friend deals you five cards from a deck of 52. How likely is it that they're all hearts? You could draw a tree with five levels. Or you could ask two questions: how many hands are there in total, and how many of them are all red hearts? Then you only have to divide. Counting sounds like something for little kids. But when you've got 2,598,960 hands to count, it helps to know a trick or two.

## Laplace's rule

If all the outcomes are equally likely:

$$
P(A) = \frac{\text{favorable outcomes}}{\text{all outcomes}}
$$

The condition's important. With two dice, the sums 2, 3, ..., 12 **aren't** equally likely, but the 36 pairs are. Count the pairs.

## How to count

| Order matters? | With repetition? | Number |
| --- | --- | --- |
| yes | yes | $n^k$ |
| yes | no | $n(n - 1)\cdots(n - k + 1) = \frac{n!}{(n - k)!}$ |
| no | no | $\binom nk = \frac{n!}{k!\,(n - k)!}$ |
| all $n$ in a row | no | $n!$ |

**The golden rule:** count above and below the line **in the same way**. If you take order into account above, then do it below, too.

**Example 1.** Five hearts. $\dfrac{\binom{13}5}{\binom{52}5} = \dfrac{1287}{2{,}598{,}960} = 0.000495$: about 1 in 2,000. With a tree: $\frac{13}{52}\cdot\frac{12}{51}\cdot\frac{11}{50}\cdot\frac{10}{49}\cdot\frac9{48}$: the same ✓.

![A fan of five cards in front of a wall of thousands of tiny hands. A small corner of the wall is colored.](/figures/handcount.svg)

## Drawing at once

**The basic pattern:** there are $N$ things, $M$ of them special. You take $n$. Exactly $k$ special ones:

$$
P = \frac{\binom Mk\binom{N - M}{n - k}}{\binom Nn}
$$

**Example 2.** A box has 20 bulbs, and 4 of them are broken. You take 3. Exactly one broken: $\dfrac{\binom41\binom{16}2}{\binom{20}3} = \dfrac{4\cdot120}{1140} = 0.421$. None broken: $\dfrac{560}{1140} = 0.491$. At least one: $0.509$.

The top numbers add up to the top number below ($4 + 16 = 20$), and so do the bottom ones ($1 + 2 = 3$). It's a quick way of checking.

**Example 3.** From 7 women and 5 men, a team of 4 is drawn. Exactly 2 and 2: $\frac{21\cdot10}{495} = 0.424$. At least one man: $1 - \frac{35}{495} = 0.929$. 

**Example 4.** A lottery: 6 out of 49. All six: $\frac1{13{,}983{,}816}$. Exactly 3: $\frac{\binom63\binom{43}3}{\binom{49}6} = \frac{20\cdot12{,}341}{13{,}983{,}816} = 0.0177$. And nothing at all: $\frac{\binom{43}6}{\binom{49}6} = 0.436$.

## In a row

**Example 5.** Six friends sit down on a bench at random. What's the probability that Ana and Leo sit next to each other? All: $6! = 720$. Glue the two together: $5!$ orders, times 2 for who's on the left: 240. $P = \frac13$.

**Example 6.** Around a **round** table: all: $5! = 120$ (the first person's place doesn't matter). Next to each other: $2\cdot4! = 48$: 0.4. Even easier: Ana sits somewhere. Of the 5 other seats, 2 are next to her. $\frac25$. Look for the simple way first.

**Example 7.** The letters of BANANA are shuffled. What's the chance that BANANA comes out again? Different words: $\frac{6!}{3!\,2!} = 60$: $\frac1{60}$.

![Six letter tiles being shuffled in a bag and coming out as a word. Identical letters have the same color.](/figures/bananatiles.svg)

## The birthday problem

**Example 8.** 23 people in a room. Two of them have the same birthday? The opposite: all different. Order matters, without repetition over with repetition:

$$
P = 1 - \frac{365\cdot364\cdots343}{365^{23}} = 0.507
$$

More than half! Most people guess 180 and think of their **own** birthday. But there are $\binom{23}2 = 253$ pairs, and each of them has a chance.

For your own birthday, it's $1 - \left(\frac{364}{365}\right)^{22} = 5.9\%$.

## Dice and coins

**Example 9.** Five dice. All different: $\frac{6\cdot5\cdot4\cdot3\cdot2}{6^5} = \frac{720}{7776} = 0.0926$. All the same: $\frac6{7776} = 0.00077$. Exactly three sixes: $\binom53\cdot\frac{5^2}{6^5} = \frac{250}{7776} = 0.032$. The $\binom53$ says **which** dice show a six. That's the binomial distribution looking in.

**Example 10.** A full house in poker (three of one rank and two of another): $13\binom43\cdot12\binom42 = 3744$. $P = 0.00144$. For two pairs: $\binom{13}2\binom42^2\cdot44 = 123{,}552$: $0.0475$. Why 13 times 12 for the one and $\binom{13}2$ for the other? In a full house, the two ranks have different roles. In two pairs, they don't. Kings and tens are the same as tens and kings.

That's the most common mistake in this lesson: counting the same thing twice. Test it with small numbers that you can list by hand.

**Example 11.** A password of 4 different letters from 26 is chosen at random. What's the probability that the letters are in alphabetical order? Among the $4! = 24$ orders of any four letters, exactly one's right: $\frac1{24}$. The 26 doesn't matter at all.

## Your turn

**When may you use favorable over all?** Only when all the outcomes are equally likely.

**You draw 3 cards at once. Do you count with order or without?** Both work, as long as you do it in the same way above and below the line.

**How do you count rows in which two people sit together?** Glue them into one, and multiply by 2 for their order.

**How many pairs are there among 30 people?** $\binom{30}{2} = 435$.

**Why is it $\binom{13}{2}$ for two pairs, and not $13 \cdot 12$?** Both pairs have the same role, so the order of the two ranks doesn't matter.

## What to take away

Favorable over all, counted in the same way above and below. Combinations if you take everything at once, the opposite for at least one, and never count the same thing twice.
