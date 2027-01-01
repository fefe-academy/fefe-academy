---
title: "Total Probability and Bayes: The Problems"
level: 5
subject: maths
unit: "J"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Six complete problems with trees, tables and letters. Learn to recognize the question behind the words, which is where most people go wrong."
---
"Of the people with a positive test, how many are sick?" and "of the sick people, how many test positive?" sound alike, and their answers can be 14% and 98%. In these problems the calculations are short. What decides whether you are right is reading. We will solve each problem in the same way: name the events, translate the data, draw, calculate, and ask whether the result makes sense.

## How do you translate the words?

| The text says | It means |
| --- | --- |
| "30% are women and 12% of the women…" | $P(W) = 0.30$, $P(S \mid W) = 0.12$ |
| "12% are women who smoke" | $P(W \cap S) = 0.12$ |
| "of those who…", "if we know that…", "given that…" | conditional probability |
| "at least one" | $1 - P(\text{none})$ |
| "exactly one of the two" | $P(A) + P(B) - 2P(A \cap B)$ |
| "neither" | $1 - P(A \cup B)$ |

The word "of" followed by a group is the signal of a condition. That group is the new total.

## Problem 1. Three suppliers

*A store buys phones from three factories: 50% from A, 30% from B and 20% from C. The faulty ones are 1%, 2% and 4%. A phone is faulty. Where does it most likely come from?*

Paths to "faulty": $0.50 \times 0.01 = 0.005$, $0.30 \times 0.02 = 0.006$, $0.20 \times 0.04 = 0.008$. The total is 0.019.

$P(A|F) = \frac{5}{19} = 26\%$, $P(B|F) = \frac{6}{19} = 32\%$, $P(C|F) = \frac{8}{19} = 42\%$.

The answer is C, the smallest supplier. And 1.9% of all the phones are faulty.

## Problem 2. Two tests

*A spam filter detects 95% of the spam and marks by mistake 3% of the good mail. 60% of the mail is spam. What fraction of the unmarked mail is spam?*

Unmarked: $0.60 \times 0.05 + 0.40 \times 0.97 = 0.030 + 0.388 = 0.418$. Of these, spam is $\frac{0.030}{0.418} = 7.2\%$.

Don't use the paths to "marked". The condition here is "unmarked", and it uses the complements.

## Problem 3. Only letters

*$P(A) = 0.6$, $P(B|A) = 0.5$ and $P(A \cup B) = 0.8$. Find $P(B)$, $P(A|B)$ and $P(A|\bar{B})$. Are A and B independent?*

$P(A \cap B) = 0.6 \times 0.5 = 0.3$. From the union, $P(B) = 0.8 - 0.6 + 0.3 = 0.5$. $P(A|B) = \frac{0.3}{0.5} = 0.6$, which equals $P(A)$: they are independent.

$P(A|\bar{B}) = \dfrac{P(A) - P(A \cap B)}{1 - P(B)} = \dfrac{0.3}{0.5} = 0.6$. If two events are independent, so are their opposites.

The bar means "not". A small table with $B$ and $\bar{B}$ in the columns answers all these questions without formulas.

## Problem 4. Draws without return

*A box has 5 green and 3 red balls. You take two in a row. (a) What is the probability that the second is red? (b) If the second is red, what is the probability that the first was red?*

(a) $\frac{5}{8} \times \frac{3}{7} + \frac{3}{8} \times \frac{2}{7} = \frac{15 + 6}{56} = \frac{21}{56} = \frac{3}{8}$.

It is the same as for the first ball. If nobody tells you what came out first, the second ball is as good as any other. The order of the draws doesn't change the probability.

(b) $\frac{6/56}{21/56} = \frac{2}{7}$. The time goes backward and nothing happens. Information isn't limited by the order of the events.

## Problem 5. An unknown probability

*In a town, 40% of the people read newspaper X, and 25% of them also read Y. Among those who don't read X, a fraction $p$ reads Y. We know that 28% read Y. Find $p$, and the probability that a reader of Y also reads X.*

$0.40 \times 0.25 + 0.60p = 0.28$, so $p = 0.30$. Then $P(X|Y) = \frac{0.10}{0.28} = 35.7\%$.

An unknown on a branch isn't a problem. The total gives you the equation.

## Problem 6. Three doors

*Behind one of three doors there is a car. You choose door 1. The host, who knows where the car is, opens door 3, which is empty, and offers you door 2. Should you switch?*

Let $H$ be "the host opens door 3". If the car is behind 1, the host chooses between 2 and 3: $P(H|C_1) = \frac{1}{2}$. If it is behind 2, the host must open 3: $P(H|C_2) = 1$. If it is behind 3, never: 0.

$$
P(C_2|H) = \frac{\frac{1}{3} \times 1}{\frac{1}{3} \times \frac{1}{2} + \frac{1}{3} \times 1 + 0} = \frac{2}{3}
$$

Switching doubles your chances. The host didn't open a door at random, and that choice carries information. When this result was published in a magazine in 1990, thousands of readers, among them many mathematicians, wrote to say that it was wrong. It wasn't.

## Your turn

**What is the difference between "20% of the cars are red diesels" and "20% of the diesels are red"?** The first is the probability of both things at once. The second is conditional, and its total is only the diesels.

**Which paths go in the denominator of Bayes' theorem?** All those that lead to the event that has been observed, including the one in the numerator.

**How do you find $P(A \cap \bar{B})$ if you know $P(A)$ and $P(A \cap B)$?** Subtract: $P(A) - P(A \cap B)$. It is the part of $A$ that stays outside $B$.

**Can an event that happens later change the probability of an earlier one?** It doesn't change what happened, but it changes what you know about it. The conditional probability is calculated in the same way in both directions.

**What should you do when one of the probabilities in the tree is unknown?** Give it a letter. The total probability that the problem gives you becomes an equation for that letter.

## What to take away

Name the events and translate each percentage, asking yourself "percent of whom?". Draw a tree when there are steps and a table when there are two classifications. Add the paths for a total, and divide one path by the total to go backward. Use a letter for any unknown branch. At the end, compare the result with the starting probability and ask whether the change makes sense.
