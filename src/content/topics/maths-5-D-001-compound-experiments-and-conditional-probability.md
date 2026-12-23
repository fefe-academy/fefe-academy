---
title: "Compound Experiments and Conditional Probability"
level: 5
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "When one thing has already happened, the chances of the next one can change. Conditional probability is how you keep track of that."
---
What is a **compound experiment**, and why does it need its own
notation? It is an experiment with two or more stages, such as drawing
two marbles from a bag one after the other. What happens at the first
stage can change the chances at the second, so you need a way to write a
probability that depends on something that has already happened.

The tool is the **conditional probability**, which is written
$P(A \mid B)$ and read "the probability of $A$ given $B$".

## How is conditional probability defined?

It is defined as a ratio:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

The picture behind it is simple. Once you know that $B$ has happened,
only the outcomes in $B$ are still possible. The ones that also belong
to $A$ make up the overlap of the two, so the probability is the size of
the overlap divided by the size of $B$.

### How do you calculate with a shrinking sample space?

A bag holds 4 red and 6 blue marbles. You draw one and it is red, so 3
red and 6 blue ones are left, and the probability that the next one is
red is $\frac{3}{9} = \frac{1}{3}$. The formula agrees. The probability
of two reds is $\frac{4}{10} \times \frac{3}{9}$ and the probability of
a red first is $\frac{4}{10}$, so dividing one by the other leaves
$\frac{3}{9}$.

Before the first draw the probability of a red marble was
$\frac{4}{10}$, so knowing the first result has changed the answer.

## How does the multiplication rule work in general?

If you rearrange the definition, you get the multiplication rule in its
general form:

$$
P(A \cap B) = P(B) \times P(A \mid B)
$$

You can also start from $A$ and write it as $P(A) \times P(B \mid A)$.
When the events are **independent**, knowing $B$ tells you nothing about
$A$, so $P(A \mid B)$ is just $P(A)$ and the rule becomes
$P(A \cap B) = P(A)P(B)$.

## Does independence work in both directions?

It does. If knowing $B$ tells you nothing about $A$, then knowing $A$
tells you nothing about $B$. As long as both events have a probability
above zero, they are independent exactly when:

$$
P(A \mid B) = P(A) \quad \text{and} \quad P(B \mid A) = P(B)
$$

Each of these follows from the other, so in practice you only have to
check one of them. The quickest test is usually whether $P(A \cap B)$
equals $P(A)P(B)$.

### How do you test whether events are independent?

Of the 50 people in an office, 30 drink coffee, 20 drink tea and 12
drink both. That gives $P(C) = \frac{30}{50} = 0.6$,
$P(T) = \frac{20}{50} = 0.4$ and $P(C \cap T) = \frac{12}{50} = 0.24$.
The product $0.6 \times 0.4$ is also $0.24$, so in this office the two
are independent.

The conditional probability says the same thing.
$P(C \mid T) = \frac{0.24}{0.4} = 0.6$, which equals $P(C)$, so knowing
that someone drinks tea tells you nothing about whether they drink
coffee.

## How does the multiplication rule work for longer chains?

For three stages you multiply three probabilities, and each one is
conditional on everything that has happened before it:

$$
P(A \cap B \cap C) = P(A) \times P(B \mid A) \times P(C \mid A \cap B)
$$

This is called the **chain rule** of probability. In a real problem the
hard part is usually finding the conditional probability at each step.

### How do you calculate a chain of events?

A factory runs every part through two machines. The first one works
correctly 95% of the time. If it does, the second one works correctly
90% of the time. If the first one fails, the second is fed a damaged
part and works correctly only 40% of the time. The probability that both
work correctly is:

$$
P(\text{both work}) = P(\text{first works}) \times P(\text{second works} \mid \text{first works}) = 0.95 \times 0.90 = 0.855
$$

The second machine can also work after the first one has failed, with a
probability of $0.05 \times 0.40 = 0.02$. Adding the two gives
$0.855 + 0.02 = 0.875$, which is the probability that the second machine
works, whatever the first one did. The probability that at least one of
them works is $1 - 0.05 \times 0.60 = 0.97$.

The number 0.90 is the second machine's success rate *given that the
first one worked*. Its success rate overall is 0.875, so the two are not
the same.

## What does a tree diagram show?

A **tree diagram** shows every route at once. You label each branch with
its conditional probability. To get the probability of a route you
multiply along it, and to get the probability of an event you add up the
routes that lead to it.

### How do you read a tree diagram?

The tree for the two machines has four routes, with the probabilities
$0.95 \times 0.90 = 0.855$, $0.95 \times 0.10 = 0.095$,
$0.05 \times 0.40 = 0.02$ and $0.05 \times 0.60 = 0.03$. They add up to
1, which confirms that every possibility has been counted.

## How does conditioning change the sample space?

Intuition often goes wrong here, so it helps to spell out what
conditioning does.

When you condition on an event, that event becomes the whole sample
space, and everything outside it stops mattering. That is why
$P(A \mid B)$ is usually different from $P(A)$.

Comparing the two numbers tells you how the events are related. If
$P(A \mid B)$ is larger than $P(A)$, the events are **positively
associated**. If it is smaller, they are **negatively associated**, and
if the two are equal, the events are independent.

### What does a negative association look like?

100 people are asked how they travel to work in a normal week. 40 of
them cycle at least once, 60 drive at least once, and 20 do both. That
gives $P(\text{cycles}) = 0.4$, while
$P(\text{cycles} \mid \text{drives}) = \frac{20}{60} = 0.33$, which is
smaller.

In this group, the people who drive are less likely to cycle than a
person picked at random, so the two are negatively associated. If they
were independent, you would expect $100 \times 0.4 \times 0.6 = 24$
people to do both.

## Where is conditional probability used?

In medicine, the **sensitivity** of a test is the probability of a
positive result given that the person is ill, and its **specificity** is
the probability of a negative result given that the person is healthy.
Both of them are conditional probabilities.

In genetics, the chance that a child shows a trait depends on the genes
of both parents, and you work it out as a chain of conditional
probabilities.

In reliability engineering, a backup protects you only if it does not
fail together with the main part. If the same flood or power outage can
knock out both, the chance that the backup fails *given that the main
part has failed* is much higher than its ordinary failure rate, and the
backup is worth far less than it seems.

In geology, some kinds of rock produce a certain signal more often than
others. If you know the probability of the signal given each kind of
rock, you can work out which rock you are probably looking at.

## Your turn

**If $P(A) = 0.4$, $P(B) = 0.5$ and $P(A \cap B) = 0.1$, what is
$P(A \mid B)$?** It is the overlap divided by $P(B)$, which is
$\frac{0.1}{0.5} = 0.2$.

**Two dice are rolled and the first one shows a 5. What is the
probability that the second one shows a 6?** It is still $\frac{1}{6}$,
because the two rolls are independent and the first result changes
nothing.

**A bag holds 3 red and 5 blue marbles. You draw a blue one and do not
put it back. What is the probability that the next one is red?** There
are 7 marbles left and 3 of them are red, so it is $\frac{3}{7}$, about
0.43.

**Why does $P(A \mid B)$ need $P(B) > 0$?** Because the definition
divides by $P(B)$, and an event that never happens leaves you with
nothing to condition on.

**A chain has four links, and each one holds with probability 0.95,
independently of the others. What is the probability that the whole
chain holds?** All four have to hold, so it is $0.95^4 = 0.815$.

## What to take away

A conditional probability is the probability of one event given that
another has happened, and conditioning on an event makes it the whole
sample space. The general multiplication rule always contains a
conditional probability, and it turns into a plain product only when the
events are independent. A tree diagram is the clearest way to keep track
of an experiment with several stages.
