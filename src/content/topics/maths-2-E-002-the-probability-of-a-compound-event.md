---
title: "The Probability of a Compound Event"
level: 2
subject: maths
unit: "E"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Getting a head and then a tail is one event with two parts, and combining the parts is what probability is mostly made of."
---

How do you find the probability of a compound event? A **compound
event** is made of two or more simpler ones, such as two sixes when you
roll a die twice. You multiply the probabilities along each way it can
happen, and if there are several ways, you add the results. Two sixes
have a probability of $\frac{1}{6} \times \frac{1}{6} = \frac{1}{36}$.
Before you multiply, you have to check whether the first event changes
the chances of the second. With a die it does not, and in many other
cases it does.

This lesson is about those two rules, and about the binomial
distribution, which covers the case where the same trial is repeated
several times.

## What are the two rules?

Two rules cover almost everything.

The **addition rule** is for "this or that". The probability that at
least one of two events $A$ and $B$ happens is the sum of their
probabilities minus the probability of both, because the overlap was
counted twice.

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

The **multiplication rule** is for "this and that". The probability of both is the probability of the first times the probability of the second **given** that the first has happened.

$$
P(A \cap B) = P(A) \times P(B \mid A)
$$

The second rule is the one people get wrong. Once the first event has
happened, the chance of the second may no longer be what it was before,
so you have to use the chance it has now.

### How do you calculate two stages that depend on each other?

A factory makes 60 percent good parts and 40 percent defective ones, and a good part passes inspection with probability 0.9, while a defective part passes with probability 0.1. You want the probability that a randomly chosen part passes.

There are two ways to pass, and they cannot both happen to the same
part. Either the part was good and passed, or it was defective and
passed anyway. You work out each path and add them.

The first path has a probability of 0.6 times 0.9, which is 0.54. The
second has 0.4 times 0.1, which is 0.04. Together they make 0.58.

$$
P(\text{pass}) = (0.6 \times 0.9) + (0.4 \times 0.1) = 0.54 + 0.04 = 0.58
$$

Compound events all work this way: multiply along the branches, and add
across the branches. With a perfect inspection, every good part would
pass and no defective part would, and the answer would be 0.6.

## What happens when events are independent?

When the second stage is unaffected by the first, the events are **independent**, and then the multiplication rule simplifies, because $P(B \mid A) = P(B)$.

### How do you calculate independent stages?

A spinner has three equal sectors colored red, white and blue, and you spin it twice. You want both spins to be the same color. The second spin is unaffected by the first, so the events are independent.

There are three ways to get a match: red then red, white then white, blue then blue. Each has probability 1 over 3 times 1 over 3, which is 1 over 9. You add the three, giving 3 over 9, which is 1 over 3.

$$
P = \frac{1}{9} + \frac{1}{9} + \frac{1}{9} = \frac{1}{3}
$$

You can also see it without any arithmetic. Whatever color comes up
first, the second spin has one chance in three of matching it.

## What is the binomial distribution?

Suppose you repeat the same trial $n$ times. The trials are independent,
and each one succeeds with probability $p$. The **binomial
distribution** gives the probability of exactly $k$ successes:

$$
P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}
$$

The **binomial coefficient** counts the ways of choosing which $k$ of
the $n$ trials are the successes. It is written

$$
\binom{n}{k} = \frac{n!}{k!(n-k)!}
$$

### How do you calculate exactly three heads?

You toss a fair coin 5 times, and you want exactly 3 heads. Here
$n = 5$, $k = 3$ and $p = 0.5$. The binomial coefficient is
$\binom{5}{3} = 10$, because there are 10 ways to choose which 3 of the
5 tosses are heads. Then $p^3 = 0.125$ and $(1-p)^2 = 0.25$, so the
probability is 10 times 0.125 times 0.25, which is 0.3125.

$$
P(X=3) = \binom{5}{3}(0.5)^3(0.5)^2 = 10 \times 0.03125 = 0.3125
$$

The binomial coefficients are the entries of **Pascal's triangle**,
where each number is the sum of the two above it. The rows run 1, then 1
1, then 1 2 1, then 1 3 3 1, then 1 4 6 4 1, then 1 5 10 10 5 1. The
last of these contains the 10 ways to get three heads in five tosses.

## What are tree diagrams used for?

A **tree diagram** shows both rules at once. The first branches carry
the probabilities of what can happen first, and the second branches
carry the conditional probabilities, given what happened first. You
multiply along a path, because both things must happen, and you add
across the paths, because any one of them will do.

A tree is also the right tool when there are more than two stages,
because it lays the calculation out one step at a time, and each step is
easy to check.

## What do you do with "at least one" and with three events?

Two more rules are worth having alongside these. The first is the
**complement rule**, $P(A^c) = 1 - P(A)$, where $A^c$ means that $A$
does not happen. It is often the fastest way to an answer. The chance of
no six in two rolls of a die is
$\frac{5}{6} \times \frac{5}{6} = \frac{25}{36}$, so the chance of at
least one six is $\frac{11}{36}$.

The second is the addition rule for more than two events, called the
**inclusion-exclusion formula**. For three events it is
$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$.
Each overlap of two events is subtracted because it was counted twice,
and the overlap of all three is added back because it was then removed
once too often.

### How do you calculate three events?

You roll a die, and you want the probability of a number that is prime,
or even, or greater than 4. The primes on a die are 2, 3 and 5, the even
numbers are 2, 4 and 6, and the numbers greater than 4 are 5 and 6.
Together they make 2, 3, 4, 5 and 6, which is 5 outcomes out of 6.

The formula gives the same answer. The three probabilities add up to
$\frac{3}{6} + \frac{3}{6} + \frac{2}{6} = \frac{8}{6}$. Each pair of
events shares exactly one number, so you subtract $\frac{3}{6}$. No
number belongs to all three, so nothing is added back, and the result is
$\frac{5}{6}$.

## What is the expected value?

The **expected value** is the long-run average of a random quantity. You
find it by multiplying each outcome by its probability and adding the
results.

### How do you calculate an expected value?

A delivery company pays back 10 dollars whenever a parcel arrives late,
and that happens with probability 0.2. The expected cost per parcel is
10 times 0.2 plus 0 times 0.8, which is 2 dollars. No single parcel ever
costs 2 dollars, because each one costs either 10 or nothing. Over
thousands of parcels the average settles near 2 dollars each, so that is
the amount the company should plan for.

For a binomial distribution the expected value is $np$. Five tosses of a
fair coin have an expected number of heads of 2.5, although no single
run of five tosses can give 2.5 heads.

## Your turn

**What is the difference between independent and dependent events?**
Independent events do not affect each other's probabilities. With
dependent events, the first one changes the chances of the second.

**A spinner has four equal sectors in four colors, and you spin it
twice. What is the probability that both spins give the same color?**
There are four ways to match, each with probability $\frac{1}{16}$, so
the answer is $\frac{4}{16} = \frac{1}{4}$.

**What is the probability of exactly 2 heads in 3 tosses of a fair
coin?** There are $\binom{3}{2} = 3$ ways to place the two heads, and
each has probability $0.5^3 = 0.125$, so the answer is 0.375.

**A coin comes up heads with probability 0.6. What is the probability of
two heads in a row?** The tosses are independent, so you multiply and
get $0.6 \times 0.6 = 0.36$.

**Why can the second branches of a tree diagram carry different
probabilities for each first branch?** Because the chance of the second
stage can depend on what happened in the first, which is what dependence
means.

## What to take away

The addition rule handles "or" and the multiplication rule handles
"and". The multiplication rule uses the conditional probability for the
second stage, and for independent events that is the same as its
ordinary probability. The binomial distribution gives the chance of a
certain number of successes in a fixed number of independent trials, and
its binomial coefficient counts the ways they can be arranged.
