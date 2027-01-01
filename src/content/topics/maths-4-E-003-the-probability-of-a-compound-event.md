---
title: "Compound Events: Sequences and Dependence"
level: 4
subject: maths
unit: "L"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Some events happen in stages, and some stages depend on each other. Knowing whether they do tells you which probabilities to multiply."
---
What do you have to check before you calculate the probability of a
**compound event**? A compound event is made of two or more simpler
events that happen together or one after the other. You have to check
whether the stages are independent, or whether what happens at one stage
changes the chances at the next.

If you skip that check, you can get an answer that looks perfectly
reasonable and is wrong.

## What makes events independent or dependent?

Two events are **independent** when the probability of one is the same
whether or not the other happens, and **dependent** otherwise.

A fair coin and a fair die are independent, because the way the coin
lands has no effect on the die. Two draws from a bag without replacement
are dependent, because the first draw changes what is in the bag.

### How can you answer the same question in two ways?

A bag holds 4 red and 6 blue marbles, and two are drawn at random
without replacement. You want the probability of drawing one of each
color.

The first way is to add up the two possible orders.
$P(\text{red then blue}) = \frac{4}{10} \times \frac{6}{9} = 0.267$, and
$P(\text{blue then red}) = \frac{6}{10} \times \frac{4}{9} = 0.267$,
which makes 0.533 in total.

The second way is to count combinations. There are $\binom{10}{2} = 45$
pairs of marbles, and $\binom{4}{1}\binom{6}{1} = 24$ of them have one
of each color. $\frac{24}{45} = 0.533$, so the two ways agree.

There are two ways to go wrong here. If you treat the draws as
independent, you get $2 \times 0.4 \times 0.6 = 0.48$, which is too low.
If you count only one of the two orders, you get half of the right
answer.

## What is the general rule for a sequence?

For three stages $A$, $B$ and $C$, the multiplication rule is:

$$
P(A \cap B \cap C) = P(A) \times P(B \mid A) \times P(C \mid A \cap B)
$$

When the stages are independent, every conditional probability is the
same as the ordinary one, and you multiply the individual probabilities.
When they are dependent, you have to work out the conditional
probability at each step.

## How much difference does dependence make?

It makes the most difference when there are only a few things to choose
from, because each draw then changes the mixture a lot.

### How do you calculate without replacement?

A drawer holds 3 good batteries and 1 dead one, and you take two at
random. You want the probability that both are good. The first is good
with probability $\frac{3}{4}$. Once it has been taken, 2 of the 3
batteries left are good, so the second is good with probability
$\frac{2}{3}$. The answer is
$\frac{3}{4} \times \frac{2}{3} = \frac{1}{2}$.

Treating the draws as independent would give
$\left(\frac{3}{4}\right)^2 = 0.5625$. That is too high, because taking
out a good battery leaves a smaller share of good ones behind.

## How do you find the chance of at least one?

Two rules help with "at least one".

The **addition rule** says $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
The **complement rule** says:

$$
P(\text{at least one}) = 1 - P(\text{none})
$$

The second rule is often much easier to use, and it is the standard
technique for questions about reliability.

### How do you calculate reliability?

A system has two components in series, which means that it works only if
both of them do. The first works 90% of the time and the second 95% of
the time, and they fail independently of each other. The system works
with probability $0.9 \times 0.95 = 0.855$, so it fails 14.5% of the
time.

If the same components are in parallel, the system works as long as
either of them does. It fails only when both fail, with probability
$0.1 \times 0.05 = 0.005$, so it works 99.5% of the time. A series
system is less reliable than its weakest part, and a parallel system is
more reliable than its best one.

## What is conditional probability in reverse?

Sometimes you know the outcome and want the probability of the cause.
You know that a part is defective, for example, and you want to know
which machine made it. For that you need two more tools, the total
probability theorem and Bayes' theorem, and they have a lesson of their
own.

## Where are compound event probabilities used?

Reliability engineering is built on this. A car needs both its engine
and its transmission, so it is less reliable than either of them alone.
Its brakes have two separate hydraulic circuits, so that one still works
if the other fails. The designers of aircraft choose between the two
arrangements all the time.

In medicine, the chance of a false positive and the chance of a false
negative both affect how much you can trust a test, and the same
arithmetic helps to decide whether a screening program is worth running.

In chemistry, a synthesis often has many steps. If a molecule has a 90%
chance of getting through each of 10 steps, only $0.9^{10} = 0.35$, or
35%, of the starting material reaches the end.

In genetics, the chance that a child inherits a particular pair of
alleles is the chance from one parent times the chance from the other.
If each parent passes on the allele with probability $\frac{1}{2}$, the
child gets both with probability $\frac{1}{4}$.

In epidemiology, one particular chain of infections becomes less likely
with every link. An outbreak is different, because it branches, and each
case can infect several other people. What matters is the average number
of new cases that each case causes. If it is above 1 the outbreak grows,
and if it is below 1 it dies out.

## Your turn

**A bag holds 5 red and 5 white marbles, and two are drawn without
replacement. What is the probability of one of each color?** There are
two orders, so it is $2 \times \frac{5}{10} \times \frac{5}{9} = 0.556$.

**A machine has two independent parts, each working 80% of the time.
What is the probability that at least one of them works?** Neither works
with probability $0.2 \times 0.2 = 0.04$, so at least one does with
probability $1 - 0.04 = 0.96$.

**Why are two draws from a bag without replacement dependent?** Because
the first draw changes what is left in the bag, so it changes the
chances for the second one.

**Three independent steps each succeed with probability 0.9. What is the
probability that all three succeed?** You multiply the three
probabilities, which gives $0.9^3 = 0.729$.

**Which is more reliable, two independent 90% components in series or in
parallel?** In parallel, because the system then fails only if both
fail. That has a probability of $0.1 \times 0.1 = 0.01$, so it works 99%
of the time.

## What to take away

A compound event is a sequence or a combination of simpler events. The
stages are independent when what happens at one of them does not change
the chances at the others, and dependent when it does. The
multiplication rule uses the conditional probability at each step, so it
works in both cases. For "at least one", it is usually quickest to
subtract the probability of none from 1.
