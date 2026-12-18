---
title: "Compound Events: Sequences and Dependence"
level: 4
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Some events happen in stages and some stages depend on each other. And the difference decides whether you multiply probabilities or add them."
---
And a **compound event** is any event made of two or more simpler events happening together or in sequence, and getting the probability right means being careful about one thing. And it is whether the stages are independent of each other or whether what happens at one stage changes the chances at the next.

And this is the single distinction that separates the right answer from the plausible one, and the two mistakes it generates are the two most common errors in applied probability.

## Independent and dependent

And two events are **independent** when the probability of one is unaffected by whether the other happens, and **dependent** otherwise. And the test is not something you argue about, it is something you check.

And a fair coin and a fair die are independent because the die cannot see the coin. And two draws from a bag without replacement are dependent because the first draw changes what is in the bag.

### Worked calculation: the same question, two ways

And a bag holds 4 red and 6 blue counters, and two are drawn at random without replacement. And we want the probability of drawing one of each.

And the first way is the addition rule over the two orders. And $P(\text{red then blue}) = \frac{4}{10} \times \frac{6}{9} = 0.267$, and $P(\text{blue then red}) = \frac{6}{10} \times \frac{4}{9} = 0.267$, and adding gives $0.533$.

And the second way is to use combinations. And there are $\binom{10}{2} = 45$ pairs of counters and $\binom{4}{1}\binom{6}{1} = 24$ ways to pick one of each, and $24/45 = 0.533$. And the two agree, and that is the check.

And the mistake would be to write $\frac{4}{10} \times \frac{6}{10} = 0.24$, which treats the draws as independent when they are not.

## The general rule for a sequence

And for a sequence of stages $A$, $B$, $C$, the multiplication rule is:

$$
P(A \cap B \cap C) = P(A) \times P(B \mid A) \times P(C \mid A \cap B)
$$

And when the stages are independent every conditional probability collapses to the plain one, and the product of the individual probabilities is the answer. And when they are dependent you must work out the conditional probability at each step.

## Events that are not independent

And sometimes the dependence goes the other way, and the first event changes the probability of the second by a mechanism you can write down. And a shelf has three good batteries and one faulty one, and you take two at random. And the probability the second is good depends on what the first was.

### Worked calculation: without replacement, done properly

And a bag holds 3 good and 1 faulty battery. And you want the probability that both of the two you take are good. And the first draw is good with probability $\frac{3}{4}$, and then, given that, the second is good with probability $\frac{2}{3}$, and the product is $\frac{3}{4} \times \frac{2}{3} = \frac{1}{2}$.

And the wrong answer, treating the draws as independent, would be $\left(\frac{3}{4}\right)^2 = 0.5625$, and it is too big, because the chance of a good second draw is worse after a good first draw than the average.

## The laws of the alternatives

And there are two laws for "at least one" that save a lot of work.

And the **addition rule** says $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, and the **multiplication rule for the complement** says:

$$
P(\text{at least one}) = 1 - P(\text{none})
$$

And the second is often much easier, and it is the standard technique for reliability questions.

### Worked calculation: reliability

And a system has two components in series, and the first works 90% of the time and the second 95% of the time, and the system works only if both work. And the probability that the system fails is the probability that at least one fails, and the probability that neither fails is $0.9 \times 0.95 = 0.855$ if the two failures are independent. And so the probability the system works is 85.5%.

And if the components are in parallel, so the system works if either one works, then the probability it fails is $0.1 \times 0.05 = 0.005$, and the system works 99.5% of the time. And the comparison is the whole point: series systems are limited by their weakest part and parallel systems by their best.

## Conditional probability in reverse

And there is a third kind of compound question, the one where you are given the outcome and asked about the cause. And that is the subject of the next unit, because it needs the total probability theorem and Bayes' theorem.

## Where this is used

And reliability engineering is built on this. And a car with an engine and a transmission in series is only as reliable as the worse of the two, and a car with two braking circuits in parallel is far safer, and the design of aircraft systems is a long argument about which arrangement to use where.

And in medicine the chance of a false positive and a false negative combine into the overall accuracy of a test, and the same arithmetic decides whether a screening program is worth running.

And in chemistry the chance that a chain reaction proceeds is the product of the chances at each step, and a chain of 10 steps each 90% likely has an overall probability of $0.9^{10} = 0.35$.

And in genetics the chance of an offspring having a particular combination of alleles is a product of independent probabilities, one for each parent.

And in epidemiology the compound event that matters is usually a chain of transmissions, and the probability of an outbreak is the product of the probabilities at each link, and that product becomes very small very fast, which is why the containment of an outbreak depends so much on breaking a single link.

## Your turn

**A bag holds 5 red and 5 white counters. Two are drawn without replacement. What is the probability of one of each?** It is $\frac{5}{10} \times \frac{5}{9} + \frac{5}{10} \times \frac{5}{9} = 0.556$.

**A machine has two independent parts, each working 80% of the time. What is the probability that at least one works?** One minus the probability that neither works, which is $1 - 0.2 \times 0.2 = 0.96$.

**Why is drawing two counters from a bag without replacement dependent?** Because the first counter changes the contents, so the odds for the second are not the odds for the first.

**Three independent steps each succeed with probability 0.9. What is the probability that all three succeed?** It is $0.9^3 = 0.729$.

**Which arrangement is more reliable, two 90% components in series or in parallel?** In parallel, because the system fails only if both fail, which is $0.1 \times 0.1 = 0.01$, so it works 99% of the time.

## What to take away

A compound event is a sequence or a combination of simpler events, and the multiplication rule always involves conditional probabilities. And the stages are independent when knowing one tells you nothing about the other, and dependent when the first changes the second. And the complement trick, one minus the probability of none, is usually the fastest route to an "at least one" answer.
