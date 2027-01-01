---
title: "Combinatorics for Probability"
level: 4
subject: maths
unit: "L"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Equally likely cases, and a good way to count them: poker hands, lottery tickets and birthdays, all with the same three questions."
---
Shuffle a deck of cards for a minute, and lay them down in a row. What you've got in front of you has most likely never existed before, anywhere, in the whole history of the world. There are 52! possible orders, a number with 68 digits. If every person had shuffled once a second since the Big Bang, they wouldn't even have begun. And it's just with numbers of this kind that we have to work, without ever writing the cases down.

## Laplace's rule

If all the cases are equally likely:

$$
P(A) = \frac{\text{favorable cases}}{\text{possible cases}}
$$

So you have to count twice, and it has to be **in the same way** both times. If you look at the order in the denominator, then also in the numerator.

| | with order | without order |
| --- | --- | --- |
| no repetition | $\frac{n!}{(n - k)!}$ | $\binom nk$ |
| repetition allowed | $n^k$ | (not equally likely!) |

Three questions: Does the order matter? Can something be repeated? Do I use all of them?

## Without order

**Example 1.** From 7 girls and 5 boys, 4 are drawn for a team. $P(\text{2 and 2}) = \frac{\binom 72\binom 52}{\binom{12}{4}} = \frac{21 \cdot 10}{495} = 0.424$.

Choose from each group separately, and **multiply**. Above, the lower numbers add up to 4, and the upper ones to 12. That's a quick check.

**Example 2.** At least one girl: the opposite's only boys: $1 - \frac{\binom 54}{495} = 1 - \frac{5}{495} = 0.990$. For "at least one", always go through the opposite.

**Example 3.** Lottery 6 out of 49: $\binom{49}{6} = 13{,}983{,}816$. All six: 1 in 14 million. Exactly 3: $\frac{\binom 63\binom{43}{3}}{\binom{49}{6}} = \frac{20 \cdot 12341}{13983816} = 1.77\%$.

![The 49 numbers divided into 6 winning ones and 43 others. From the first group 3 are chosen and from the second group 3.](/figures/lottosplit.svg)

## Poker

There are $\binom{52}{5} = 2{,}598{,}960$ hands.

**Example 4.** Four of a kind: choose the rank (13), and the fifth card (48): 624. $P = 0.00024$.

**Example 5.** Full house, 3 + 2: rank of the three (13), which three ($\binom 43 = 4$), rank of the pair (12), which two ($\binom 42 = 6$): 3,744: 0.0014.

**Example 6.** Exactly one pair: $13 \cdot \binom 42 \cdot \binom{12}{3} \cdot 4^3 = 1{,}098{,}240$: 42.3%. Nearly every second hand has one. That's why a pair isn't worth much.

A frequent mistake in the full house: the two ranks play **different roles** (three and two), so $13 \cdot 12$. With two pairs, they play the same role, so $\binom{13}{2}$, and not $13 \cdot 12$. Otherwise, you count everything twice.

**Example 7.** Two pairs: $\binom{13}{2} \cdot 6 \cdot 6 \cdot 44 = 123{,}552$: 4.75%.

## With order

**Example 8.** In a class of 23, do two have the same birthday? The opposite: all different: $\frac{365 \cdot 364 \cdots 343}{365^{23}} = 0.493$. So $P = 50.7\%$. With 23 people! Most expect something like 180. But there are $\binom{23}{2} = 253$ pairs, and it only has to work with one of them.

![The probability that two people share a birthday as a function of the size of the group: it passes one half at 23 and is almost certain at 60.](/figures/bdaycurve.svg)

**Example 9.** Four friends each think of a day of the week. All different: $\frac{7 \cdot 6 \cdot 5 \cdot 4}{7^4} = \frac{840}{2401} = 0.35$.

**Example 10.** The letters of MISSISSIPPI are shuffled. Number of words: $\frac{11!}{4! \cdot 4! \cdot 2!} = 34{,}650$. Probability that all four S stand together: treat them as one block: $\frac{8!}{4! \cdot 2!} = 840$: $\frac{840}{34650} = 2.4\%$.

## Around a table

**Example 11.** Six people sit down at random in a row. What's the probability that Anna and Tom are next to each other? As a block: $5! \cdot 2 = 240$ out of 720: $\frac 13$. At a **round** table: Anna sits down. Of the 5 other places, 2 are next to her: $\frac 25$. Sometimes, you don't need any formula, if you only look at the one person who matters.

## The trap with the coins

**Example 12.** Two coins. "There are three cases: two heads, two tails, one of each. So $\frac 13$ each." Wrong! One of each has **two** ways, so $\frac 12$. If repetition's allowed, the cases without order aren't equally likely. Number the coins in your head, and count with order.

And the same with dice: a sum of 9 with three dice has 25 ways out of 216, and a sum of 10 has 27. Some gamblers in Galileo's time had noticed the tiny difference, $0.116$ against $0.125$. That's how much they were playing.

## Your turn

**What has to be true for Laplace's rule?** All the cases must be equally likely.

**In how many ways can you choose 3 out of 10?** $\binom{10}{3} = 120$.

**How do you calculate "at least one"?** 1 minus the probability of none.

**How many people do you need for a shared birthday with more than 50%?** 23.

**Why's "one head and one tail" more likely than "two heads"?** Because there are two ways to get it.

## What to take away

Count the possible and the favorable cases in the same way. Choose group by group and multiply, go through the opposite for "at least one", and number things that look alike, so that all the cases are equally likely.
