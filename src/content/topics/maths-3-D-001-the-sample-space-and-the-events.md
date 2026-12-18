---
title: "The Sample Space and the Events"
level: 3
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Every probability problem starts by listing what could possibly happen. And once you have that list, most of the work is done."
---
And **probability** is the mathematics of how likely something is, and it begins with a list. And the list of everything that could possibly happen in an experiment is called the **sample space**, written $\Omega$ or $S$, and each of its members is called an **outcome** or a **sample point**. And an **event** is any subset of the sample space, and the event has occurred when one of its outcomes is the one that actually happens.

And this sounds like bookkeeping, and it is not, because the choice of sample space decides which questions are easy and which are impossible. And a fair coin and a biased coin have the same sample space and different probabilities, and a well-designed experiment has a sample space fine enough that the events of interest are single outcomes.

## The conditions a sample space must satisfy

And there are three conditions, and they are worth checking.

And the outcomes must be **mutually exclusive**, which means that if one occurs then no other can, and they must be **collectively exhaustive**, which means that one of them always does occur, and the **granularity** must be right, which means the sample space records exactly as much information as you need and no more.

And that last condition is the subtle one. And for a single coin toss the sample space is $\{H, T\}$, and for two coins it is $\{HH, HT, TH, TT\}$, with the order of the letters recording which coin did what. And if you do not care about the order then the sample space is $\{HH, HT, TT\}$, and the event "at least one head" is $\{HH, HT\}$ instead of $\{HH, HT, TH\}$.

### Worked calculation: writing the sample space

And a fair die is rolled once. And the sample space is $\{1, 2, 3, 4, 5, 6\}$, and it has six outcomes, and the events "the score is even" and "the score is more than 4" are $E = \{2, 4, 6\}$ and $F = \{5, 6\}$.

And a coin is tossed three times. And the sample space has $2^3 = 8$ outcomes, written $HHH, HHT, HTH, HTT, THH, THT, TTH, TTT$, and the event "exactly two heads" is $\{HHT, HTH, THH\}$.

## Probability as a measure

And probability assigns a number to each event, and the rules are these. And $P(\emptyset) = 0$, the impossible event has probability zero. And $P(\Omega) = 1$, the certain event has probability one. And $P(A) \cup B) = P(A) + P(B)$ when $A$ and $B$ are **mutually exclusive**, which means they cannot both happen, so there is no double counting.

And when the outcomes in the sample space are equally likely, the probability of an event is simply the number of outcomes in it divided by the total number of outcomes:

$$
P(A) = \frac{\text{number of outcomes in } A}{\text{total number of outcomes}}
$$

### Worked calculation: counting outcomes

And a fair die is rolled once and we want the probability of an even score. And there are 3 even outcomes out of 6, so $P = \frac{3}{6} = \frac{1}{2}$.

And two fair dice are rolled and we want the sum to be 7. And the sample space has 36 outcomes, and the ones that give 7 are $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$, which is 6 of them, so $P = \frac{6}{36} = \frac{1}{6}$.

## The complement

And one of the most useful rules in the whole subject is the **complement rule**:

$$
P(A^c) = 1 - P(A)
$$

And $A^c$ is the event that $A$ does not happen, and the rule is almost always faster than counting the complement directly.

### Worked calculation: using the complement

And a fair die is rolled twice and we want the probability that the sum is not 7. And the probability of a sum of 7 is $\frac{1}{6}$ from above, so the probability of not 7 is $1 - \frac{1}{6} = \frac{5}{6}$.

And a factory makes 1000 components and 2% are defective. And the probability that a randomly chosen component is good is $1 - 0.02 = 0.98$.

## Venn diagrams

And events are often drawn as regions. And in a **Venn diagram** the circles overlap where the events overlap, and the overlap region is the **intersection** $A \cap B$. And the region inside one circle but outside the other is the **difference** $A \setminus B$. And the whole rectangle is the sample space.

And the Venn diagram earns its place because it makes the three cases of the addition rule obvious. And when the events do not overlap, the addition is just addition. And when they do overlap, you must subtract the overlap once, because the outcomes in the intersection were counted twice.

## Types of event

And a few names make the language sharper. And an event that cannot occur under any circumstances is the **impossible event**, with probability zero, and one that always occurs is the **certain event**, with probability one. And two events are **mutually exclusive** if they cannot both happen, and they are **exhaustive** if together they cover the entire sample space.

And when you ask for "at least one of A or B" you have written an **inclusive or**, which allows both to happen, and when you ask for "exactly one of A or B" you have written an **exclusive or**, which does not. And the addition rule with the overlap subtracted is the inclusive or, and the exclusive or is the same formula with the intersection removed rather than corrected.

## Events and set notation

And set notation is a convenient shorthand, and it is worth being able to read it. And $A \cup B$ is the union, the outcomes in at least one of them, and $A \cap B$ is the intersection, the outcomes in both, and $A^c$ is the complement. And $A \setminus B$ is the set difference, the outcomes in $A$ but not in $B$, and that is the event "A happens and B does not".

## The formal foundation

And the rules above are the **axioms of probability**, and they were set out by the Russian mathematician Andrey Kolmogorov in 1933, and they are the foundation on which everything else in the subject rests. And the sample space, the collection of events, and the probability measure together are called a **probability space**.

And the reason the axioms matter is that they are few. And you can build any sensible model of chance on them, and if a proposed rule breaks one of them then it cannot be a probability.

And a set of apparently fair bets can be arranged so that each one in turn gains you money and yet playing them all loses you money, and the resolution is that the infinite limit hides an assumption about how much money you have to begin with.

## Your turn

**What is the sample space for two fair coins tossed together?** It is $\{HH, HT, TH, TT\}$, four outcomes.

**A fair die is rolled. What is the probability of getting a number greater than 4?** Two outcomes out of six, so $\frac{2}{6} = \frac{1}{3}$.

**Why must the outcomes in a sample space be mutually exclusive?** Because if two could occur at the same time the counting would be ambiguous, and the probability of the union would no longer be the sum of the probabilities.

**What is the probability that a fair coin lands heads three times in a row?** The sample space has 8 outcomes and only one of them is HHH, so $\frac{1}{8}$.

**A component is 98% reliable. What is the probability that it fails?** The complement rule gives $1 - 0.98 = 0.02$, so 2 in every 100.

## What to take away

The sample space is the list of everything that can happen, and an event is a subset of it, and the probability of an event is its share of the outcomes when they are equally likely. And the three axioms, that the impossible is zero, the certain is one, and mutually exclusive events add, are the whole foundation. And the complement rule, $P(A^c) = 1 - P(A)$, saves more time than any other single idea in the subject.
