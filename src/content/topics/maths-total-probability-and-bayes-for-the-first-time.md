---
title: "Total Probability and Bayes for the First Time"
level: 4
subject: maths
unit: "L"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Several roads lead to the same result. How likely is the result, and if it happens, which road was it? Two formulas, one tree."
---
Your email program has thrown a message from your best friend into the spam folder. Why? It had the word "free" in it three times. A machine had looked at it and asked: "If I see this word, how likely is it that this is junk?" It doesn't understand a single word. It only calculates backward, from the effect to the cause, with a formula that an English minister had left in his drawer when he died in 1761.

## Adding up all the roads

If $B_1, B_2, \dots, B_n$ cover everything and don't overlap, then

$$
P(A) = P(B_1)P(A \mid B_1) + P(B_2)P(A \mid B_2) + \dots
$$

In the tree: **multiply along each branch, and add all the branches that end in $A$**.

![A tree: 40 percent of the mails are spam and 60 percent are not. Of the spam, 30 percent contain the word free, and of the others 2 percent.](/figures/spamtree.svg)

**Example 1.** 40% of all emails are spam. Of those, 30% contain the word "free", and of the real ones only 2%. $P(\text{free}) = 0.4 \cdot 0.3 + 0.6 \cdot 0.02 = 0.12 + 0.012 = 0.132$.

**Example 2.** Three machines make 50%, 30% and 20% of the screws, with 2%, 3% and 5% bad ones. $P(\text{bad}) = 0.01 + 0.009 + 0.01 = 0.029$. It isn't the mean of 2, 3 and 5. It's **weighted**, since the first one makes more.

It has to lie between the smallest and the largest. If you get 0.06, something's wrong.

## Backward

$$
P(B_1 \mid A) = \frac{P(B_1) \cdot P(A \mid B_1)}{P(A)}
$$

**This branch, divided by all the branches that lead there.** That's Bayes' theorem. It's nothing but the definition of a conditional probability, with the tree in the denominator.

**Example 3.** An email contains "free". Is it spam? $\frac{0.12}{0.132} = 0.909$. Before you'd seen the word, it was 40%, and now it's 91%. **Prior** and **posterior**: the evidence has changed your opinion.

**Example 4.** A screw's bad. Which machine did it come from? First: $\frac{0.010}{0.029} = 34.5\%$. Second: 31.0%. Third: 34.5%. Together 100%, always check. The best machine is responsible for as many bad screws as the worst one, because it makes more.

## Count with 1,000

If the formula confuses you, take 1,000 cases:

| | "free" | not | total |
| --- | --- | --- | --- |
| spam | 120 | 280 | 400 |
| real | 12 | 588 | 600 |
| total | 132 | 868 | 1,000 |

Of 132 emails with the word, 120 are spam. That's all there is to Bayes. And at the same time, you can see something else: of 868 without it, 280 are spam as well: 32%.

**Example 5.** A second clue. The same email also contains three exclamation marks. Spam has those in 20% of the cases, and real emails in 1%. Now your starting point is 0.909: $\frac{0.909 \cdot 0.2}{0.909 \cdot 0.2 + 0.091 \cdot 0.01} = 0.995$. Yesterday's posterior is today's prior. That's how machines learn.

(Here, we've assumed that the two clues are independent of each other within each group. It isn't quite true, but it works amazingly well.)

## Bags and coins

**Example 6.** Bag 1 has 3 red and 1 white ball, and bag 2 has 1 red and 3 white. You choose one with a coin and draw a red one. Which bag was it? $\frac{\frac 12 \cdot \frac 34}{\frac 12 \cdot \frac 34 + \frac 12 \cdot \frac 14} = \frac 34$. You put it back and draw red again, from the same bag: $\frac{\frac 34 \cdot \frac 34}{\frac 34 \cdot \frac 34 + \frac 14 \cdot \frac 14} = 0.9$.

**Example 7.** Three boxes, each with two drawers: gold-gold, silver-silver, gold-silver. You open one drawer: gold. What's in the other drawer of the same box? "Fifty-fifty," most people say. But there are three gold drawers, and behind two of them, there's gold again: $\frac 23$. With Bayes: $\frac{\frac 13 \cdot 1}{\frac 13 \cdot 1 + \frac 13 \cdot \frac 12} = \frac 23$.

![Three boxes with two drawers each: two gold coins, two silver coins, and one of each.](/figures/threeboxes.svg)

## An unknown in the tree

**Example 8.** In a factory, 90% of the alarms come from a real fault. The alarm goes off with 99% of the faults, and with 1% of the good parts. How many of the parts are faulty? $\frac{0.99p}{0.99p + 0.01(1 - p)} = 0.9$: $0.99p = 0.891p + 0.009 - 0.009p$: $0.108p = 0.009$: $p = 0.083$.

**Example 9.** You want to know how many students have cheated, but nobody would admit it. So everybody tosses a coin in secret: heads means "say yes", and tails means "answer honestly". 62% say yes. $0.5 + 0.5p = 0.62$: $p = 24\%$. And nobody's given themselves away, since a yes could always be the coin.

Notice what all of these have in common: the question doesn't ask about the future. The ball has been drawn, and the screw is broken. You only don't **know** which one it was. So a probability isn't always about chance. It can also measure how much you know.

## Your turn

**What do you do along a branch, and what between branches?** Multiply along a branch, and add the different branches.

**What does Bayes' theorem calculate?** The probability of a cause, when you've seen the effect.

**What goes into the denominator?** The total probability of what was observed: all the branches that lead there.

**How do you check the results for several causes?** They have to add up to 1.

**What's a posterior?** The probability after you've taken the new information into account.

## What to take away

For the total probability, add all the branches that end in the event. For Bayes, take the one branch you're interested in and divide it by all of them. If you get lost, count with 1,000 cases.
