---
title: "The Addition and the Multiplication Rules"
level: 3
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two rules do most of the work in probability: add when you want at least one of two things, and multiply when you want both."
---
And there are two rules that between them answer most probability questions, and the whole trick is telling which one you need. And the **addition rule** is for "at least one of these", and the **multiplication rule** is for "both of these", and choosing wrongly between them is the single most common error in the subject.

## The addition rule

And for two events $A$ and $B$, the addition rule in its general form is:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

And the correction term matters whenever the events overlap. And when they are mutually exclusive the intersection has probability zero and the rule collapses to the simple $P(A) + P(B)$.

### Worked calculation: adding two events

And a card is drawn at random from a standard deck of 52. And we want the probability that it is a heart or a king. And there are 13 hearts and 4 kings, but the king of hearts is counted twice, so the overlap has 1 card in it. And so:

$$
P = \frac{13}{52} + \frac{4}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}
$$

And the answer is about 0.31, and the naive answer of 17 over 52 would be too big.

## The multiplication rule

And for two events the multiplication rule is:

$$
P(A \cap B) = P(A \mid B) P(B)
$$

And $P(A \mid B)$ is the **conditional probability** of $A$ given that $B$ has happened, and the rule says that the probability of both happening is the probability of $B$ times the probability of $A$ within that reduced situation.

And when $A$ and $B$ are **independent**, which means that knowing $B$ happened tells you nothing about $A$, then $P(A \mid B) = P(A)$ and the rule simplifies to:

$$
P(A \cap B) = P(A) P(B)
$$

### Worked calculation: independent events

And a fair die is rolled twice and we want both scores to be 6. And the rolls are independent, so the probability is $\frac{1}{6} \times \frac{1}{6} = \frac{1}{36}$.

And a bag has 5 red and 3 blue counters and two are drawn at random **without replacement**. And here the events are not independent, because after the first draw the bag has changed. And if the first was red then the chance the second is blue is 3 out of 7, and if the first was blue then the chance the second is red is 5 out of 7. And so:

$$
P(\text{one of each}) = \frac{5}{8} \times \frac{3}{7} + \frac{3}{8} \times \frac{5}{7} = \frac{15 + 15}{56} = \frac{30}{56} = \frac{15}{28}
$$

And the answer is about 0.54.

## Conditional probability

And the conditional probability $P(A \mid B)$ is defined by the proportion of $B$'s outcomes that are also in $A$:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

And that is worth reading carefully, because it is a ratio of two probabilities and not a probability itself, and it is only defined when $P(B) > 0$.

### Worked calculation: conditional probability from a table

And a class of 30 students is tested and 18 study science and 12 do not, and 15 of the science students and 6 of the others pass. And we want the probability that a student who passes studied science.

And the number who pass is $15 + 6 = 21$, and of those 21, 15 studied science, so the conditional probability is $\frac{15}{21} = \frac{5}{7} \approx 0.71$.

And the other direction, the probability that a science student passes, is $\frac{15}{18} = 0.83$. And the two are different numbers, and swapping them is the classic mistake, and they would only be equal if passing and studying were independent.

## Tree diagrams

And when a problem involves several stages, a **tree diagram** keeps the picture straight. And each branch is labeled with a conditional probability, and the probability of a route is the product along it, and the probability of the whole event is the sum over the routes that produce it.

### Worked calculation: a tree

And a factory has two machines. And the first machine is 90% reliable, and if the first passes then the second is 95% reliable, but if the first fails the second is only 50% reliable because it is given a damaged part. And we want the probability that a component passes both.

And the route through a good first machine has probability $0.9 \times 0.95 = 0.855$. And the route through a bad first machine has probability $0.1 \times 0.50 = 0.05$. And adding them gives $0.855 + 0.05 = 0.905$, so about 90.5% of components pass, which is better than the naive $0.9 \times 0.95 = 0.855$ and worse than $0.9$ alone.

## Independence is a statement about information

And it is worth being clear about what independence means, because it is not the same as being unrelated. And two events are independent when the probability of one is the same whatever you know about the other, and that is a statement about **information**, not about physical connection.

And two events can be independent without having anything to do with each other in the physical world. And a fair coin and a fair die are independent because the die knows nothing about the coin. And a person's height and their taste in music are independent in the mathematical sense if knowing one tells you nothing about the other, which is a claim you would test with data rather than assume.

### Worked calculation: testing independence

And in a class of 40 students, 20 study French and 20 study German, and 12 study both. And if the two were independent then the number studying both would be $\frac{20 \times 20}{40} = 10$, because $P(\text{French}) \times P(\text{German}) = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$, and a quarter of 40 is 10. And the observed number is 12, not 10, so the events are not independent, and students who study French are somewhat more likely to study German.

## Which rule do I use

And the test is the wording of the question. And "at least one", "or", "either" all ask for the addition rule. And "both", "and", "exactly" all ask for the multiplication rule.

And when the events overlap, the addition rule needs the overlap subtracted, and the overlap is itself a multiplication, so the two rules are used together more often than not.

And there is a third case that needs care, and it is the one where the question says "or" but means exactly one of the two. And the number of ways to get exactly one of two events in $n$ trials is $\binom{n}{1}p(1-p)^{n-1}$, and that shows up constantly in quality control, where you are looking for a run of exactly one defect rather than at least one.

And the safest habit is to write the event down as a set before you compute anything, because the set tells you which rule applies and it exposes the mistakes that come from reading the wording too quickly.

## Your turn

**Two fair dice are rolled. What is the probability that the sum is 3 or 7?** The sums of 3 are 2 outcomes and of 7 are 6 outcomes, and they do not overlap, so the probability is 8 over 36, which is 2 over 9.

**A fair coin is tossed four times. What is the probability of four heads?** The sample space has 16 outcomes and one of them is HHHH, so the probability is $\frac{1}{16}$.

**A bag has 4 red and 6 blue counters and one is drawn. What is $P(\text{red} \mid \text{not blue})$?** Every counter that is not blue is red, so the probability is 1.

**Why is $P(A \mid B)$ not the same as $P(B \mid A)$?** Because they are probabilities of different things, and they are equal only when the events are independent.

**A light bulb survives 1000 hours with probability 0.9, and independently another identical bulb survives with probability 0.8. What is the probability that both survive?** Independence gives $0.9 \times 0.8 = 0.72$.

## What to take away

The addition rule gives the probability of at least one of two events, with a subtraction for any overlap. And the multiplication rule gives the probability of both, using a conditional probability that becomes the plain probability when the events are independent. And the fastest way to keep track of a multi-stage problem is a tree diagram, where the routes are multiplied and then added.
