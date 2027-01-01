---
title: "The Sample Space and Its Events"
level: 3
subject: maths
unit: "L"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Every probability problem starts by listing what could possibly happen. Once you have that list, most of the work is done."
---
How do you start a probability problem? You start with a list of
everything that could possibly happen. That list is called the **sample
space**, written $\Omega$ or $S$, and each of its members is an
**outcome**. An **event** is any set of outcomes, and it has happened
when one of its outcomes is the one that comes up. **Probability** then
gives each event a number between 0 and 1 that says how likely it is.

The list matters more than it seems to, because a well-chosen one turns
many hard questions into counting. The list does not contain the
probabilities, though. A fair coin and a biased coin have the same
sample space, heads and tails, and different probabilities.

## What makes a good sample space?

A sample space has to meet two conditions, and it helps if it meets a
third.

The outcomes must be **mutually exclusive**, which means that no two of
them can happen at once. They must be **collectively exhaustive**, which
means that one of them always happens. If you want to find probabilities
by counting, they should also be equally likely, so record enough detail
to make them so.

For a single coin toss the sample space is $\{H, T\}$. For two coins it
is $\{\mathrm{HH}, \mathrm{HT}, \mathrm{TH}, \mathrm{TT}\}$, where the position of each letter shows which
coin it belongs to. Those four outcomes are equally likely, so the
chance of at least one head is $\frac{3}{4}$. You could also ignore the
order and list only two heads, one of each, and two tails. That is still
a valid sample space, but one of each can happen in two ways, so its
outcomes are not equally likely. Counting them would give you
$\frac{2}{3}$ for at least one head, which is wrong.

### How do you write the sample space?

A fair die is rolled once. The sample space is $\{1, 2, 3, 4, 5, 6\}$.
The event "the score is even" is $E = \{2, 4, 6\}$, and the event "the
score is more than 4" is $F = \{5, 6\}$.

A coin is tossed three times. The sample space has $2^3 = 8$ outcomes:
HHH, HHT, HTH, HTT, THH, THT, TTH, TTT. The event "exactly two heads"
is $\{\mathrm{HHT}, \mathrm{HTH}, \mathrm{THH}\}$.

## How does probability assign numbers to events?

Probability gives each event a number, and the numbers follow a few
rules. No probability is less than 0. The impossible event, which
contains no outcomes, has $P(\emptyset) = 0$, and the certain event,
which contains all of them, has $P(\Omega) = 1$. When $A$ and $B$ are
**mutually exclusive**, which means that they cannot both happen, their
probabilities add: $P(A \cup B) = P(A) + P(B)$.

When all the outcomes in the sample space are equally likely, the
probability of an event is the number of outcomes in it divided by the
total number of outcomes:

$$
P(A) = \frac{\text{number of outcomes in } A}{\text{total number of outcomes}}
$$

### How do you count outcomes to find probability?

A fair die is rolled once, and you want the probability of an even
score. There are 3 even outcomes out of 6, so
$P = \frac{3}{6} = \frac{1}{2}$.

Two fair dice are rolled, and you want the sum to be 7. The sample space
has 36 outcomes. The ones that give 7 are
$(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$, which is 6 of them, so
$P = \frac{6}{36} = \frac{1}{6}$.

## What is the complement rule?

One of the most useful rules in the whole subject is the **complement rule**:

$$
P(A^c) = 1 - P(A)
$$

Here $A^c$ is the event that $A$ does not happen. The rule helps
whenever the opposite of what you want is easier to count.

### How do you use the complement rule?

A fair die is rolled twice, and you want the probability that the sum is
not 7. The probability of a sum of 7 is $\frac{1}{6}$, as you saw above,
so the probability of any other sum is $1 - \frac{1}{6} = \frac{5}{6}$.

A factory makes 1,000 components, and 2% of them are defective. The
probability that a randomly chosen component is good is
$1 - 0.02 = 0.98$.

## How do Venn diagrams show events?

Events are often drawn as regions. In a **Venn diagram** each event is a
circle inside a rectangle, and the rectangle is the whole sample space.
The circles overlap where the events do, and the overlap is the
**intersection** $A \cap B$. The part of one circle that lies outside
the other is the **difference** $A \setminus B$.

The diagram shows you how to add probabilities. When two events do not
overlap, you just add them. When they do, you have to subtract the
overlap once, because its outcomes have been counted twice:
$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

## What types of event are there?

A few names make the language sharper. An event that can never happen is
the **impossible event**, and one that always happens is the **certain
event**. Two events are **mutually exclusive** if they cannot both
happen, and they are **exhaustive** if together they cover the whole
sample space. An event and its complement are both.

When you ask for "at least one of $A$ or $B$", you are using an
**inclusive or**, which allows both to happen. When you ask for "exactly
one of $A$ or $B$", you are using an **exclusive or**, which does not.
For the inclusive or you subtract the overlap once. For the exclusive or
you subtract it twice, $P(A) + P(B) - 2P(A \cap B)$, because the
outcomes in the overlap should not be counted at all.

## How do you write events in set notation?

Set notation is a convenient shorthand. $A \cup B$ is the **union**, the
outcomes that are in at least one of the two events. $A \cap B$ is the
**intersection**, the outcomes that are in both. $A^c$ is the
**complement**, the outcomes that are not in $A$. $A \setminus B$ is the
**difference**, the outcomes that are in $A$ but not in $B$, which is
the event that $A$ happens and $B$ does not.

## What are the axioms of probability?

All of these rules rest on three **axioms**, which the Russian
mathematician Andrey Kolmogorov set out in 1933. Every probability is at
least 0. The probability of the whole sample space is 1. The
probabilities of mutually exclusive events add, even for an endless list
of them. Everything else follows from these three, including
$P(\emptyset) = 0$ and the complement rule. The sample space, its events
and their probabilities together are called a **probability space**.

Three short rules are enough to build any model of chance, and they also
help you catch a bad one.

Suppose a forecast gives tomorrow a 50% chance of sun, a 50% chance of
cloud and a 10% chance of rain, and says that exactly one of the three
will happen. The numbers add up to 110%, so they cannot all be right.

## Your turn

**What is the sample space for two fair coins tossed together?** It is
$\{\mathrm{HH}, \mathrm{HT}, \mathrm{TH}, \mathrm{TT}\}$, which has four equally likely outcomes.

**A fair die is rolled. What is the probability of getting a number
greater than 4?** Only 5 and 6 are greater than 4, so it is
$\frac{2}{6} = \frac{1}{3}$.

**Why must the outcomes in a sample space be mutually exclusive?**
Because if two of them could happen at once, adding their probabilities
would count some results twice.

**What is the probability that a fair coin lands heads three times in a
row?** There are 8 equally likely outcomes and only one of them is
HHH, so it is $\frac{1}{8}$.

**A component works 98% of the time. What is the probability that it
fails?** The complement rule gives $1 - 0.98 = 0.02$, which is 2 times
in every 100.

## What to take away

The sample space is the list of everything that can happen, and an event
is a set of outcomes from that list. When the outcomes are equally
likely, the probability of an event is its share of them. The three
axioms say that probabilities are never negative, that the whole sample
space has probability 1, and that the probabilities of mutually
exclusive events add. The complement rule, $P(A^c) = 1 - P(A)$, follows
from them and often saves a lot of counting.
