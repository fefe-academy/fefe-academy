---
title: "What Probability Means"
level: 1
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Probability is a number between 0 and 1 that says how likely an event is, and it can be worked out exactly. Here is how to calculate it and how to read it."
---

It is going to rain tomorrow. How likely is that? The honest answer is a number between 0 and 1, and the whole of the subject of probability is about producing such numbers and knowing what they mean. The word that matters most in that sentence is *likely*, because probability is about long runs rather than about single events.

What does probability mean when we say it is going to rain tomorrow and ask how likely that is? The honest answer is a number between 0 and 1, and the whole of the subject of probability is about producing such numbers and knowing what they mean. The word that matters most in that sentence is *likely*, because probability is about long runs rather than about single events.

## What are the three ingredients?

The first ingredient is the **sample space**, which is the set of all the possible outcomes of the thing you are studying. For a fair die it is the six faces, and for a coin it is the two sides, and for a pack of cards it is the 52 cards.

The second ingredient is an **event**, which is a subset of the sample space, that is, some collection of outcomes you care about. "Rolling a 6" is an event, and "rolling an even number" is an event, and "rolling a number greater than 4" is an event.

The third ingredient is the assumption that makes counting work. When all the outcomes in the sample space are **equally likely**, then the probability of an event is simply the number of outcomes in the event divided by the total number of outcomes.

$$
P(A) = \frac{\text{number of outcomes in } A}{\text{total number of outcomes}}
$$

That is all the arithmetic there is at this level. Everything else is bookkeeping about what counts as an outcome.

### How do you calculate die and coin probabilities?

You roll a fair die and spin a fair coin, and you want the probability of an even number and a head. The sample space has 6 times 2, that is, 12 equally likely outcomes. The favorable ones are (2, H), (4, H) and (6, H), three of them. The probability is 3 out of 12, which is 1 out of 4, which is 0.25.

$$
P = \frac{3}{12} = \frac{1}{4} = 0.25
$$

## What is the range of a probability?

A probability is always a number between 0 and 1, and 0 means impossible and 1 means certain. This is not a convention, it follows from the definition, because the number of favorable outcomes can never be less than zero or more than the total.

This is worth pausing on, because it is one of the few places where a mathematical answer and a practical answer come apart. A probability of 1 does not mean the event is certain, only that it is so likely that the alternatives are negligible. On a continuous scale, like the exact mass of a particular coin, the probability of any exact value is zero, and yet the coin certainly has a mass. That subtlety becomes important the moment you work with continuous quantities.

## How do you add probabilities?

The first rule combines events. The **addition rule** says that for two events that cannot both happen, the probability of either is the sum of the probabilities.

$$
P(A \cup B) = P(A) + P(B) \quad \text{when } A \text{ and } B \text{ are mutually exclusive}
$$

### How do you calculate probabilities for a die?

You roll a die and want the probability of an even number or a number greater than 4. You cannot get both a 4 and an even number greater than 4 at once, because the only even number greater than 4 is 6, and that is a single outcome, so the events are mutually exclusive.

The even numbers are 2, 4, 6, which is 3 outcomes, and the numbers greater than 4 are 5 and 6, which is 2 outcomes, and 6 appears in both lists but the events still cannot happen together. The probability is 3 over 6 plus 2 over 6, which is 5 over 6.

$$
P = \frac{3}{6} + \frac{2}{6} = \frac{5}{6} \approx 0.83
$$

When the events can both happen, you have to be careful, because adding then double-counts the overlap. The corrected rule subtracts the overlap, and that is worth knowing now even though it will not bite until you meet compound events.

## How do you multiply probabilities?

The second rule is the **multiplication rule**, and it applies when one event happening changes the chances of the other. If the second event's probability is $P(B \mid A)$ once the first has occurred, then

$$
P(A \cap B) = P(A) \times P(B \mid A)
$$

### How do you calculate two draws without replacement?

A bag holds 3 red and 5 blue counters, and you draw two without putting the first back. The probability of red on the first draw is 3 over 8. If the first was red, then 2 reds and 5 blues remain, so 7 counters in total, and the probability of red on the second is 2 over 7. The probability of two reds is 3 over 8 times 2 over 7, which is 6 over 56, which is 3 over 28.

$$
P = \frac{3}{8} \times \frac{2}{7} = \frac{6}{56} = \frac{3}{28} \approx 0.107
$$

Notice that the second fraction is not 3 over 8, and if you had used that you would have got 0.14 instead of 0.107, and the reason is that the first draw removed one red counter from the bag. This is the detail that separates a correct answer from a plausible one.

## What is the complement rule?

There is one more piece of arithmetic that is worth having early, because it is the one you will actually use most often. The **complement** of an event $A$ is everything in the sample space that is not in $A$, and the probability of the complement is just one minus the probability of the event.

$$
P(A^c) = 1 - P(A)
$$

### How do you calculate using the complement?

You roll a die and want the probability of not rolling a 6. Calculating it directly is easy, since there are 5 favorable outcomes out of 6. The complement route is even quicker: the probability of rolling a 6 is 1 over 6, so the probability of not rolling a 6 is 1 minus 1 over 6, which is 5 over 6. The complement route wins when the event you want is complicated and the one you want to avoid is simple.

## What does a probability really predict in long runs?

Here is the idea that ties this whole lesson together, and it is the reason probability is a science and not a way of guessing. A probability does not predict a single event at all. A probability of 0.25 for heads on a coin does not mean the next toss will be heads, and it does not mean it will be tails either, and anyone who says they can tell you which is coming is confusing a single result with the long run.

What probability does predict is the **frequency** in the long run. If you toss a fair coin a thousand times, about 250 of the results will be heads, and the closer you get to a thousand the closer the actual fraction gets to the predicted one. This is called the **law of large numbers**.

The practical consequence is that short-term results say very little. A gambler who has lost five times in a row has not changed the odds of the next one at all.

## Your turn

**A bag holds 4 red and 6 blue counters. What is the probability of drawing a red one?** Four favorable outcomes out of ten, so 0.4.

**Two fair coins are tossed. What is the probability of two heads?** There are 4 equally likely outcomes and 1 is two heads, so the probability is 0.25.

**What is the probability of an event that is certain?** One, since every outcome in the sample space is in the event.

**You roll a die. What is the probability of an even number or a number greater than 4?** Five out of six, since the favorable outcomes are 2, 4, 5 and 6.

**Why is the probability of two reds from a bag of 3 red and 5 blue not 9 out of 64?** Because the draws are not independent, since removing the first counter changes what is left for the second, and the correct product is 3 over 8 times 2 over 7.

## What to take away

Probability is a number between 0 and 1, and when all outcomes are equally likely it is the count of favorable outcomes divided by the count of all outcomes. Mutually exclusive events add their probabilities. When one event changes the chances of another, you multiply, using the changed probability for the second factor rather than the original.
