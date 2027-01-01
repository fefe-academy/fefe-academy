---
title: "Laplace's Rule with Cards, Dice and Marbles"
level: 2
subject: maths
unit: "M"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Favorable over possible: the simplest formula in probability, when it's allowed, and how to count without forgetting anything."
---
In the 1600s, a gambler noticed something strange. With three dice, he got a sum of 10 a tiny bit more often than a sum of 9. But both of them can be made in six ways! He asked Galileo. Galileo sat down, counted, and found the mistake. It had nothing to do with dice. It was about counting. If you can count properly, you can do probability.

## Favorable over possible

If all the outcomes are **equally likely**, then

$$
P(A) = \frac{\text{favorable outcomes}}{\text{possible outcomes}}
$$

That's **Laplace's rule**. The result's always between 0 (impossible) and 1 (certain). You can give it as a fraction, a decimal or a percentage.

**Example 1.** One card from a deck of 52. A queen: $\frac{4}{52} = \frac{1}{13} \approx 7.7\%$. A heart: $\frac{13}{52} = \frac{1}{4}$. The queen of hearts: $\frac{1}{52}$.

**Example 2.** A bag has 5 red, 3 blue and 4 green marbles. $P(\text{blue}) = \frac{3}{12} = \frac{1}{4}$. $P(\text{not green}) = \frac{8}{12} = \frac{2}{3}$.

## Equally likely? Really?

That's the important condition, and it's the one people forget. "Either I win the lottery or I don't. Two possibilities, so 50%." If only! A thumbtack lands on its side or on its back, but not equally often. Laplace's rule is allowed for fair dice, well-shuffled cards, marbles of the same size, and names drawn from a hat.

**Example 3.** Two dice, and we look at the sum. There are 11 possible sums, from 2 to 12. Is each of them $\frac{1}{11}$? No! For a 2, there's just one way, 1 + 1. For a 7, there are six. So you must count **pairs**. There are $6 \cdot 6 = 36$ of those, all equally likely.

![A table of the sums of two dice, 6 by 6. Equal sums lie on diagonals, and the diagonal of 7 is highlighted with its six fields.](/figures/dicesums.svg)

| Sum | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ways | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

$P(7) = \frac{6}{36} = \frac{1}{6}$, and $P(2) = \frac{1}{36}$. And $P(\text{at least } 10) = \frac{3 + 2 + 1}{36} = \frac{1}{6}$.

Imagine one die's red and the other blue. Then it's clear that (3, 4) and (4, 3) are two different things, even if your dice look the same.

## Galileo's answer

Three dice: $6^3 = 216$ outcomes. A 9 can be made from 126, 135, 144, 225, 234, 333. A 10 from 136, 145, 226, 235, 244, 334. Six each. But 135 can be thrown in 6 orders, 144 in 3, and 333 in only **one**. Count them:

- 9: $6 + 6 + 3 + 3 + 6 + 1 = 25$
- 10: $6 + 6 + 3 + 6 + 3 + 3 = 27$

So $P(9) = \frac{25}{216} \approx 11.6\%$, and $P(10) = \frac{27}{216} = 12.5\%$. The gambler had noticed a difference of less than one percent. He must have played a **lot**.

## Three rules that save work

1. $P(\overline{A}) = 1 - P(A)$.
2. If $A$ and $B$ exclude each other: $P(A \cup B) = P(A) + P(B)$.
3. Always: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

**Example 4.** A card from 52: a king **or** a heart. $\frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}$. The king of hearts was in both of them, so it has to be taken away once.

**Example 5.** Two dice: at least one 6? The opposite is no 6: $5 \cdot 5 = 25$ pairs. So $1 - \frac{25}{36} = \frac{11}{36} \approx 30.6\%$. Lots of people say $\frac{1}{6} + \frac{1}{6} = \frac{1}{3}$. That counts the double six twice.

**Example 6.** In a raffle with 500 tickets, there are 1 first prize and 24 small ones. You've bought one. $P(\text{something}) = \frac{25}{500} = 5\%$. $P(\text{nothing}) = 95\%$.

## How to count without getting lost

If there are few outcomes, write them all down, **in a system**. With three coins, don't just write whatever comes to mind. Keep the first one fixed for as long as you can: HHH, HHT, HTH, HTT, and then THH, THT, TTH, TTT. That way, you can't forget any, and you can't have any twice. If there are more, make a table like the one with the dice. And if there are even more, use a tree, and multiply the numbers of branches.

**Example 7.** In a game, you spin a wheel with the numbers 1 to 5, and you throw a coin. There are $5 \cdot 2 = 10$ outcomes. "An odd number and heads": 1H, 3H, 5H, so $\frac{3}{10}$. "An odd number **or** heads": the three odd ones with both sides of the coin are 6, and then there are 2H and 4H. So $\frac{8}{10}$. With rule 3, you get the same: $\frac{6}{10} + \frac{5}{10} - \frac{3}{10}$.

## Your turn

**When may you use Laplace's rule?** Only if all the outcomes are equally likely.

**What's the probability of an even number on a die?** One half: 3 of 6.

**How many outcomes do two dice have?** 36. You have to tell the two dice apart.

**P(rain) = 0.35. What's P(no rain)?** 0.65.

**How do you get P(at least one six) for two dice?** 1 minus the probability of no six: 1 − 25/36 = 11/36.

## What to take away

P(A) = favorable over possible, but only for equally likely outcomes. Tell the dice apart when you count. Use the complement for "at least one", and when two events overlap, subtract the overlap once.
