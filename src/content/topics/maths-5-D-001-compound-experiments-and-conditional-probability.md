---
title: "Compound Experiments and Conditional Probability"
level: 5
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two experiments in a row, where the first changes the odds on the second. And the machinery for that is the whole reason probability has a notation."
---
And a **compound experiment** is one made of two or more stages, and the notation of probability was invented for exactly this situation. And the reason is that the events in the later stages are not the same events as in the earlier ones, and you need to say which version of an event you mean.

And the tool is the **conditional probability**, $P(A \mid B)$, the probability of $A$ given that $B$ has already happened.

## The definition and where it comes from

And conditional probability is defined by a ratio:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

And the picture behind it is simple. And when you know $B$ has happened, the sample space shrinks to $B$, and the outcomes in $A$ are the part of $B$ that is also in $A$. And so the probability is that part divided by the whole of $B$.

### Worked calculation: the shrinking sample space

And a bag holds 4 red and 6 blue counters, and you draw one and it is red. And now the bag has 3 red and 6 blue left. And the probability that the next one is red is $\frac{3}{9} = \frac{1}{3}$, and that is exactly what the formula gives, because $P(\text{red}) = \frac{4}{10}$, $P(\text{red and red}) = \frac{4}{10} \times \frac{3}{9}$, and dividing gives $\frac{3}{9}$.

And the conditioning is not a technicality. And it changes the numbers, and the amount it changes them is the whole content of the subject.

## The multiplication rule, properly

And conditional probability gives the multiplication rule in its general form:

$$
P(A \cap B) = P(B) \times P(A \mid B)
$$

And the order of the two factors is a matter of convention and the condition is what matters. And when the events are **independent**, meaning that knowing $B$ tells you nothing about $A$, the conditional probability collapses to the plain one and the rule becomes $P(A \cap B) = P(A)P(B)$.

## Independence in both directions

And independence is symmetric, and it is worth writing out what it means in probability language. And two events $A$ and $B$ are independent exactly when:

$$
P(A \mid B) = P(A) \quad \text{and} \quad P(B \mid A) = P(B)
$$

And the second follows from the first when $P(A)$ and $P(B)$ are both nonzero, and it is worth checking both because the asymmetry of the notation hides the symmetry of the idea.

### Worked calculation: testing independence

And in a class of 50, 30 study French and 20 study German, and 12 study both. And $P(F) = \frac{30}{50} = 0.6$ and $P(G) = \frac{20}{50} = 0.4$ and $P(F \cap G) = \frac{12}{50} = 0.24$. And $P(F)P(G) = 0.6 \times 0.4 = 0.24$, which is exactly the joint probability, and so the two are independent.

And the check that surprises people: the conditional probability $P(F \mid G) = \frac{0.24}{0.4} = 0.6$ equals $P(F)$, which is what independence means.

## The chain rule and longer chains

And for three or more stages the multiplication rule chains:

$$
P(A \cap B \cap C) = P(A) \times P(B \mid A) \times P(C \mid A \cap B)
$$

And in the sciences this is how a compound probability with a physical chain gets computed, and the conditional probability at each step is where the physics enters.

### Worked calculation: a chain of events

And a factory has two machines in series. And the first works 95% of the time, and if the first works the second works 90% of the time, and if the first fails the second works only 40% of the time because it is fed a damaged part. And the probability that a component passes both is:

$$
P(\text{both pass}) = P(\text{first passes}) \times P(\text{second passes} \mid \text{first passes}) = 0.95 \times 0.90 = 0.855
$$

And that $0.855$ is the answer to the question that was asked: a component has passed both machines when the first passed and the second passed. And the second branch, where the first fails and the second somehow still works, contributes $0.05 \times 0.40 = 0.02$ to a different and less useful question, which is whether the part is accepted by at least one machine, and that comes to $0.855 + 0.02 = 0.875$.

And the point of the conditional probability here is that $0.90$ is not the second machine's pass rate, it is its pass rate *given that the first worked*, and the two are different numbers.

## The tree diagram

And a **tree diagram** keeps the whole structure visible. And each branch is labeled with a conditional probability, and the probability of a route is the product along it, and the probability of the event is the sum over the routes that produce it.

### Worked calculation: reading a tree

And the tree for the two-machine problem has four leaves, with probabilities $0.95 \times 0.90 = 0.855$, $0.95 \times 0.10 = 0.095$, $0.05 \times 0.40 = 0.02$ and $0.05 \times 0.60 = 0.03$. And they add to 1.00, which is the check that every branch has been counted and that the tree is well formed.

## Conditioning changes the sample space

And it is worth being concrete about what conditioning does, because the intuition that it sometimes fails to match.

And when you condition on an event, the sample space for the conditional calculation is the conditioning event itself, and everything outside it becomes irrelevant. And that is why $P(A \mid B)$ is generally different from $P(A)$, and why the size of the difference is the surprise factor.

And a useful diagnostic is to compute the conditional probability both ways. And when $P(A \mid B)$ is much bigger than $P(A)$ then $A$ and $B$ are positively associated, and when it is much smaller they are negatively associated, and when they are equal they are independent.

### Worked calculation: two ways, two answers

And in a class of 100, 40 study physics and 60 study chemistry, and 20 study both. And $P(\text{physics}) = 0.4$, and $P(\text{physics} \mid \text{chemistry}) = \frac{20}{60} = 0.33$, which is smaller than 0.4.

And so students who study chemistry are less likely to study physics than a random student is, and the two subjects are negatively associated, and the number 20 is what tells you that.

## Where this is used

And in medicine the sensitivity and specificity of a test are conditional probabilities, and combining a test result with the base rate of a disease is exactly this machinery.

And in genetics the probability of an offspring's phenotype from its parents' genotypes is a chain of conditional probabilities.

And in reliability engineering the whole point of a redundant system is that the failure of one component changes the probability of the others, and the conditional probability is what captures that.

And in geology the same structure appears when you are trying to work out which of two rock types produced a signal, because the reliability of the instrument depends on the rock it was looking at.

## Your turn

**$P(A) = 0.4$, $P(B) = 0.5$ and $P(A \cap B) = 0.1$. What is $P(A \mid B)$?** It is $\frac{0.1}{0.5} = 0.2$.

**Two dice are rolled. What is the probability that the second is a 6 given that the first was a 5?** The rolls are independent, so it is $\frac{1}{6}$, and the conditioning changes nothing.

**A bag holds 3 red and 5 blue counters. Two are drawn without replacement. What is the probability the second is red given the first was blue?** There are 9 counters left and 3 red ones, so it is $\frac{3}{9} = \frac{1}{3}$.

**Why does $P(A \mid B)$ need $P(B) > 0$?** Because you divide by $P(B)$, and an event that never happens leaves you with no information to condition on.

**A chain has three links, and each works independently with probability 0.9. What is the probability that the whole chain works?** It is $0.9^3 = 0.729$.

## What to take away

Conditional probability is the probability of one event given another, and it is a ratio that shrinks the sample space to the conditioning event. And the multiplication rule in its general form always involves a conditional probability, and it simplifies to a plain product only when the events are independent. And a tree diagram is the clearest way to keep a multi-stage experiment straight.
