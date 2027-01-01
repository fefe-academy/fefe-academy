---
title: "The Total Probability Rule for the First Time"
level: 3
subject: maths
unit: "L"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When something can happen in several ways, work out each way and add them up. And then turn the question around: it happened, so which way was it?"
---
A positive test for a rare disease. It's 99% reliable. So you're 99% likely to be ill? Many people would say yes, and when researchers asked doctors questions like that, many of them did, too. The real answer might be 9%. That isn't a trick, and nobody made a mistake in the lab. It's what comes out if you count everybody, including the healthy ones.

## Several ways to the same end

Say that $B$ can happen in case $A_1$, in case $A_2$, or in case $A_3$. The cases can't overlap, and together, they cover everything. Then

$$
P(B) = P(A_1) \cdot P(B|A_1) + P(A_2) \cdot P(B|A_2) + P(A_3) \cdot P(B|A_3)
$$

In the tree: **multiply along a branch, and add up the branches** that end in $B$.

![A tree with two machines that make 60 and 40 percent of the parts, and from each of them, a branch for good and one for bad. The two bad branches are pink.](/figures/factorytree.svg)

**Example 1.** Machine A makes 60% of the parts, and 2% of them are bad. Machine B makes 40%, and 5% are bad. What part of everything is bad? $0.6 \cdot 0.02 + 0.4 \cdot 0.05 = 0.012 + 0.020 = 3.2\%$. It's between 2% and 5%, as it should be. It's a weighted mean.

**Example 2.** It rains on 30% of the days. If it rains, the bus is late 40% of the time, and if it doesn't, 10%. $0.3 \cdot 0.4 + 0.7 \cdot 0.1 = 19\%$.

**Example 3.** Two boxes: the first has 3 gold and 1 silver coin, and the second has 2 gold and 6 silver ones. You toss a coin to pick a box, then take something out. Gold: $\frac 12 \cdot \frac 34 + \frac 12 \cdot \frac 14 = \frac 12$. Careful, if you threw everything into one box, it'd be $\frac{5}{12}$. It isn't the same! The coins in the first box have a better chance, because there are fewer of them.

## Backward: Bayes

Now something **has** happened. A part's bad. Which machine was it?

$$
P(A|B) = \frac{P(A) \cdot P(B|A)}{P(B)} = \frac{\text{this branch}}{\text{all the branches that end in } B}
$$

**Example 4.** $\frac{0.012}{0.032} = 37.5\%$ for machine A, and $62.5\%$ for B. Although A makes more parts, the bad ones mostly come from B.

**Example 5.** The bus is late. Is it raining? $\frac{0.12}{0.19} = 63\%$. Before you knew about the bus, it was 30%. A little news has made rain twice as likely.

## The test

**Example 6.** One person in a thousand has the disease. The test finds 99% of the ill ones. But it's also wrong for 1% of the healthy ones. You're positive.

Don't calculate with percentages yet. Take **100,000 people**:

| | Ill | Healthy | Total |
| --- | --- | --- | --- |
| Positive | 99 | 999 | 1,098 |
| Negative | 1 | 98,901 | 98,902 |
| Total | 100 | 99,900 | 100,000 |

Out of 1,098 positive people, 99 are ill: **9%**. The test's good. But there are so many healthy people that even 1% of them is a crowd.

![A big crowd of positive tests as dots. One in eleven dots is red for really ill, and the others are false alarms.](/figures/testcrowd.svg)

And a second test? Now you start from 9% instead of 0.1%. Positive again: $\frac{0.09 \cdot 0.99}{0.09 \cdot 0.99 + 0.91 \cdot 0.01} = 90.7\%$. That's why doctors test again before they say anything bad.

**Example 7.** And a negative one? $\frac{1}{98902}$: one in a hundred thousand. In that case, you can really go home and relax.

## Don't mix up the two

$P(\text{positive}|\text{ill}) = 99\%$ and $P(\text{ill}|\text{positive}) = 9\%$. They sound almost the same, and they're worlds apart. Nearly every professional basketball player's tall, but hardly any tall person's a professional basketball player. Newspapers, courts and even doctors get it wrong. So always ask: **out of whom?**

**Example 8.** A spam filter. 50% of the mail is spam. The word "winner" is in 20% of the spam and in 0.5% of the good mail. A mail says "winner": $\frac{0.1}{0.1 + 0.0025} = 97.6\%$ spam. If you now look at a second word, and a third one, you've got a real filter. That's how the first good ones worked.

**Example 9.** Three coins: a normal one, one with two heads, one with two tails. You take one without looking and toss it: heads. What's the chance that the other side's heads, too? Half? Count the **sides**: there are three heads, and two of them belong to the double coin. $\frac{\frac 13 \cdot 1}{\frac 13 \cdot \frac 12 + \frac 13 \cdot 1} = \frac 23$.

## Your turn

**What do you do along a branch of the tree?** Multiply. And then you add up the branches.

**What must be true about the cases $A_1$, $A_2$, …?** They don't overlap, and together, they cover everything.

**How do you go backward, from the result to the cause?** This branch divided by all the branches with that result.

**Why are so many positive tests for a rare disease wrong?** Because there are so many healthy people that even a few percent of them are more than the ill ones.

**Is $P(A|B)$ the same as $P(B|A)$?** No. Almost all pros are tall, but hardly any tall person's a pro.

## What to take away

Total: multiply along each branch and add the branches. Backward: this branch over all of them. And when percentages confuse you, count 100,000 people in a table.
