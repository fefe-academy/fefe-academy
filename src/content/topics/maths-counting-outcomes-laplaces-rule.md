---
title: "Counting Outcomes: Laplace's Rule"
level: 1
subject: maths
unit: "S"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When every outcome is equally likely, a probability is just a fraction: the good cases over all the cases. The skill lies in counting them."
---
Roll a die. What is the probability of getting a 5? There are six faces, and nothing makes one more likely than another, so the answer is 1 out of 6. In 1812 the French mathematician Pierre-Simon Laplace wrote down that reasoning as a rule:

$$
P(A) = \frac{\text{number of favorable outcomes}}{\text{number of possible outcomes}}
$$

The favorable outcomes are the ones that make $A$ happen. The rule has one condition, and it is easy to forget: all the possible outcomes must be **equally likely**.

## How do you use the rule?

A bag has 4 red marbles, 5 blue ones and 3 green ones. You take one without looking. There are 12 marbles, and each has the same chance of being picked.

- Red: $\frac{4}{12} = \frac{1}{3}$
- Blue: $\frac{5}{12}$
- Green or blue: $\frac{3 + 5}{12} = \frac{2}{3}$

You can give a probability as a fraction, a decimal or a percentage. It always lies between 0, for something impossible, and 1, for something certain. If you get 1.3, look for a mistake.

### What is the probability that something doesn't happen?

Either the marble is red or it isn't, so the two probabilities add up to 1:

$$
P(\text{not } A) = 1 - P(A)
$$

The probability of not getting red is $1 - \frac{1}{3} = \frac{2}{3}$. This is a great help when the opposite is easier to count.

## How do you count when there are two dice?

Roll two dice and add them. The sum goes from 2 to 12, so there are 11 possible results. Is the probability of a 7 equal to $\frac{1}{11}$?

Here is the trap. The eleven sums are not equally likely. A sum of 2 needs a double 1, while a 7 can come from many combinations. You have to count the outcomes that are equally likely, which are the pairs. Put the first die in the rows and the second in the columns:

| + | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| **1** | 2 | 3 | 4 | 5 | 6 | 7 |
| **2** | 3 | 4 | 5 | 6 | 7 | 8 |
| **3** | 4 | 5 | 6 | 7 | 8 | 9 |
| **4** | 5 | 6 | 7 | 8 | 9 | 10 |
| **5** | 6 | 7 | 8 | 9 | 10 | 11 |
| **6** | 7 | 8 | 9 | 10 | 11 | 12 |

There are 36 pairs, and 7 appears in six of them. So $P(7) = \frac{6}{36} = \frac{1}{6}$, while $P(2) = \frac{1}{36}$. Seven is the most likely sum, which is why so many board games give it a special role.

Notice that a 3 followed by a 4 and a 4 followed by a 3 are different outcomes. Imagine one red die and one blue die, and it becomes obvious.

## How do you count coins and children?

With three coins, write every possible result in order, so that you don't forget any:

HHH, HHT, HTH, HTT, THH, THT, TTH, TTT

There are 8, because each coin doubles the number: $2 \times 2 \times 2$. Exactly two heads appear in three of them, so the probability is $\frac{3}{8}$. At least one head appears in all except TTT, so its probability is $1 - \frac{1}{8} = \frac{7}{8}$. Counting the single bad case was much faster than counting the seven good ones.

## When does the rule fail?

Drop a thumbtack. It can land with its point up or on its side. There are two outcomes, but nobody can say that they are equally likely, because the shape isn't symmetric. The rule gives no answer here.

What you can do is try. Drop it 200 times. If it lands point up 126 times, the probability is about $\frac{126}{200} = 0.63$. The fraction observed in an experiment is the **relative frequency**, and it gets closer to the true probability as you repeat the experiment more times. This is the **law of large numbers**.

"Either it rains tomorrow or it doesn't, so the chance is 50%" is the same mistake. Two outcomes don't have to share the probability equally.

### Does a coin remember?

After five heads in a row, is tails more likely? The coin has no memory. The probability of tails is still $\frac{1}{2}$. The law of large numbers doesn't work by correcting the past. The five heads simply matter less and less as the number of throws grows.

## Your turn

**What condition must be met before you use Laplace's rule?** All the possible outcomes must be equally likely. A fair die satisfies that, while a thumbtack, which can land in two ways that aren't symmetric, does not.

**A bag has 6 white balls and 9 black ones. What is the probability of taking a white one?** There are 15 balls and 6 are favorable, so the probability is $\frac{6}{15} = \frac{2}{5}$, or 40%.

**Why is a sum of 7 more likely than a sum of 12 with two dice?** Six of the 36 equally likely pairs add up to 7, and only one of them, the double 6, adds up to 12. More combinations mean a larger probability.

**What is the probability of getting at least one tail with two coins?** The only result without tails is two heads, which has a probability of $\frac{1}{4}$. So at least one tail has a probability of $\frac{3}{4}$.

**A spinner lands on red 240 times out of 1,000. What can you say about the probability of red?** It is close to 0.24. The relative frequency after many trials is a good estimate, and it gets better as the number of trials grows.

## What to take away

If all the outcomes are equally likely, the probability of an event is the number of favorable outcomes divided by the number of possible ones. List the outcomes in order, and treat pairs such as (3, 4) and (4, 3) as different. When the opposite is easier to count, subtract its probability from 1. When the outcomes aren't equally likely, repeat the experiment and use the relative frequency.
