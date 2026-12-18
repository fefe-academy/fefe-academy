---
title: "The Probability of a Compound Event"
level: 2
subject: maths
unit: "E"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Getting a head and then a tail is one event with two parts, and combining the parts is what probability is mostly made of."
---

Roll a die twice. And that is one experiment with two stages, and you can ask about the two stages separately or together. And when you ask about them together, you are dealing with a **compound event**, and the arithmetic has to account for the fact that the two stages are not independent.

And this lesson is about the two rules that handle this, and about the binomial distribution, which is the case where the same trial is repeated.

## The two rules

And there are only two rules, and they are used constantly.

And the **addition rule** is for "this or that". And for events $A$ and $B$ that can both happen, the probability of at least one is the sum of their probabilities minus the probability of both, because the overlap was counted twice.

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

And the **multiplication rule** is for "this and that". And the probability of both is the probability of the first times the probability of the second **given** that the first has happened.

$$
P(A \cap B) = P(A) \times P(B \mid A)
$$

And the second rule is the one people get wrong, and the subtlety is in the conditioning: the probability of the second stage is usually **not** what it was before the first stage happened.

### Worked calculation: two stages that are not independent

And a factory makes 60 percent good parts and 40 percent defective ones, and a good part passes inspection with probability 0.9, while a defective part passes with probability 0.1. And you want the probability that a randomly chosen part passes.

And there are two ways to be a pass, and they are disjoint: the part was good and passed, or it was defective and passed anyway. And so you add the two paths.

And the first path has probability 0.6 times 0.9, which is 0.54. And the second has 0.4 times 0.1, which is 0.04. And you add them, giving 0.58.

$$
P(\text{pass}) = (0.6 \times 0.9) + (0.4 \times 0.1) = 0.54 + 0.04 = 0.58
$$

And that structure is the whole of compound probability: multiply along the branches, add across the branches. And if the inspection were perfect for good parts and hopeless for defective ones, the answer would be 0.6, which is the fraction of parts that are worth anything.

## Independent events

And when the second stage is unaffected by the first, the events are **independent**, and then the multiplication rule simplifies, because $P(B \mid A) = P(B)$.

### Worked calculation: independent stages

And a spinner has three equal sectors colored red, white and blue, and you spin it twice. And you want both spins to be the same color. And the second spin is unaffected by the first, so the events are independent.

And there are three ways to get a match: red then red, white then white, blue then blue. And each has probability 1 over 3 times 1 over 3, which is 1 over 9. And you add the three, giving 3 over 9, which is 1 over 3.

$$
P = \frac{1}{9} + \frac{1}{9} + \frac{1}{9} = \frac{1}{3}
$$

And the answer is obvious once you see it: with three colors, one in three of all the pairs will match.

## The binomial distribution

And now the case that comes up most often in practice. And you repeat the same trial $n$ times, each time with the same chance $p$ of success, and the trials are independent, and you want the probability of getting exactly $k$ successes. And that is the **binomial distribution**, and it has this formula:

$$
P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}
$$

And the **binomial coefficient** counts the ways of choosing which $k$ of the $n$ trials are the successes, and it is written

$$
\binom{n}{k} = \frac{n!}{k!(n-k)!}
$$

### Worked calculation: exactly three heads

And you toss a fair coin 5 times, and you want exactly 3 heads. And $n = 5$, $k = 3$ and $p = 0.5$. And the binomial coefficient is $\binom{5}{3} = 10$, because there are 10 ways to choose which 3 of the 5 tosses are heads. And $p^3 = 0.125$, and $(1-p)^2 = 0.25$, and so the probability is 10 times 0.125 times 0.25, which is 0.3125.

$$
P(X=3) = \binom{5}{3}(0.5)^3(0.5)^2 = 10 \times 0.03125 = 0.3125
$$

And the binomial coefficients are the entries of **Pascal's triangle**, where each number is the sum of the two above it: 1, then 1 1, then 1 2 1, then 1 3 3 1, then 1 4 6 4 1.

## Tree diagrams

And the general tool for compound events is the **tree diagram**, and it shows both rules at once. And the branches of the first stage carry the probabilities of what can happen first, and the branches of the second stage carry the conditional probabilities given what happened first. And you multiply along a path and add across the paths, and the tree makes it obvious why those are the two operations.

And a tree is also the right tool when there are more than two stages, because it unrolls the calculation instead of nesting it, and nesting is where mistakes get made.

## The complement, and the union of many events

And there are two more rules worth having alongside these. And the first is the complement rule, $P(A^c) = 1 - P(A)$, which is often the fastest way to get an answer, because it is easier to calculate the probability of what you want to avoid.

And the second is the **general addition rule** for more than two events, the inclusion-exclusion formula. And for three events it is $P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$, where each pairwise overlap is subtracted because it was counted twice, and the triple overlap added back.

### Worked calculation: three events

And you roll a die and want the probability of rolling a number that is prime or even or greater than 4. And the primes below 6 are 2, 3 and 5, the even numbers are 2, 4 and 6, and the numbers greater than 4 are 5 and 6. And the union is 2, 3, 4, 5, 6, which is 5 outcomes out of 6.

And the formula gives the same answer: 3 over 6 plus 3 over 6 plus 2 over 6, minus three pairwise overlaps of 1 over 6, plus a triple overlap of 0, which is 8 over 6 minus 3 over 6, which is 5 over 6.

## The expected value

And the last piece of machinery is the **expected value**, the long-run average of a random variable, found by multiplying each outcome by its probability and adding.

### Worked calculation: an expected value

And a game pays 10 dollars with probability 0.2 and nothing otherwise. And the expected value is 10 times 0.2 plus 0 times 0.8, which is 2 dollars. And over many repetitions the average payout converges on 2 dollars a game, which is the number to use when deciding whether the game is worth playing.

And the expected value of a binomial is $np$, so 5 tosses of a fair coin gives an expected number of heads of 2.5, even though 2.5 heads is impossible.

## Your turn

**What is the difference between independent and dependent events?** Independent events do not affect each other's probabilities; in dependent events, the first changes the chances of the second.

**A spinner has four equal sectors and you spin twice. What is the probability of two matches?** Four paths of probability 1 over 16 each, so 4 over 16, which is 1 over 4.

**What is the probability of exactly 2 heads in 3 fair coin tosses?** $\binom{3}{2}(0.5)^3 = 3 \times 0.125 = 0.375$.

**A coin comes up heads with probability 0.6. What is the probability of two heads in a row?** $0.6 \times 0.6 = 0.36$.

**Why does a tree diagram need different probabilities on the second set of branches for each first branch?** Because the probability of the second stage depends on what happened in the first, and that is exactly what dependence means.

## What to take away

The addition rule handles "or" and the multiplication rule handles "and", and the multiplication rule always uses the conditional probability for the second stage. Independent events are the special case where that conditional probability does not change. And the binomial distribution, with its binomial coefficient counting the arrangements, is the standard tool for the number of successes in a fixed number of independent trials.
