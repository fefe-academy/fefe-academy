---
title: "The Addition and the Multiplication Rules"
level: 3
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Two rules do most of the work in probability: add when you want at least one of two things, and multiply when you want both."
---
Which probability rule should you use? Use the **addition rule** when
you want at least one of two things to happen, and the **multiplication
rule** when you want both. Between them they answer most probability
questions, and each one needs some care. The addition rule has to allow
for any overlap, and the multiplication rule has to allow for one event
changing the chances of the other.

## What is the addition rule?

For two events $A$ and $B$, the addition rule in its general form is:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

The last term matters whenever the events overlap. When they are
mutually exclusive they never happen together, the last term is zero,
and the rule becomes $P(A) + P(B)$.

### How do you add the probabilities of two events?

A card is drawn at random from a standard deck of 52, and you want the
probability that it is a heart or a king. There are 13 hearts and 4
kings. The king of hearts is in both groups, so the overlap is 1 card.

$$
P = \frac{13}{52} + \frac{4}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}
$$

The answer is about 0.31. Without the correction you would get
$\frac{17}{52}$, which is too large, because it counts the king of
hearts twice.

## What is the multiplication rule?

For two events the multiplication rule is:

$$
P(A \cap B) = P(A \mid B) P(B)
$$

$P(A \mid B)$ is the **conditional probability** of $A$ given that $B$
has happened. The rule says that the probability of both is the
probability of $B$ times the probability of $A$ once $B$ has happened.

When $A$ and $B$ are **independent**, knowing that $B$ happened tells
you nothing about $A$. Then $P(A \mid B) = P(A)$, and the rule becomes
simpler:

$$
P(A \cap B) = P(A) P(B)
$$

### How do you calculate probabilities for independent events?

A fair die is rolled twice, and you want both scores to be 6. The rolls
are independent, so the probability is
$\frac{1}{6} \times \frac{1}{6} = \frac{1}{36}$.

A bag has 5 red and 3 blue marbles, and two are drawn at random
**without replacement**. You want one of each color. The draws are not
independent, because the first one changes what is left in the bag. If
the first marble is red, the chance that the second is blue is 3 out of 7.
If the first is blue, the chance that the second is red is 5 out of 7.

$$
P(\text{one of each}) = \frac{5}{8} \times \frac{3}{7} + \frac{3}{8} \times \frac{5}{7} = \frac{15 + 15}{56} = \frac{30}{56} = \frac{15}{28}
$$

The answer is about 0.54.

## What is conditional probability?

The conditional probability $P(A \mid B)$ is the share of $B$ that also
belongs to $A$:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

It is a probability like any other. It lies between 0 and 1 and follows
all the same rules, with $B$ taking the place of the whole sample space.
It is only defined when $P(B) > 0$.

### How do you calculate conditional probability from a table?

A gardener plants 30 bulbs, 18 in the sun and 12 in the shade. In
spring, 15 of the bulbs in the sun and 6 of those in the shade flower.
If you pick one of the flowers at random, what is the probability that
it grew in the sun?

There are $15 + 6 = 21$ flowers, and 15 of them grew in the sun, so the
conditional probability is $\frac{15}{21} = \frac{5}{7} \approx 0.71$.

The other direction, the probability that a bulb in the sun flowers, is
$\frac{15}{18} \approx 0.83$. Both fractions have the same top, the 15
bulbs that were in the sun and flowered, but one divides by all the
flowers and the other by all the bulbs in the sun. Swapping the two is a
classic mistake. They would be equal only if those two groups were the
same size.

## What is a tree diagram used for?

When a problem has several stages, a **tree diagram** keeps them in
order. Each branch is labeled with a conditional probability. The
probability of a route is the product of the branches along it, and the
probability of an event is the sum of all the routes that lead to it.

### How do you calculate probability with a tree?

A part goes through two machines. The first machine does its job 90% of
the time. When it does, the second machine succeeds 95% of the time.
When it does not, the second machine receives a damaged part and
succeeds only 50% of the time. What is the probability that both
machines succeed, and what is the probability that the second one does?

There is one route on which both succeed, and its probability is
$0.9 \times 0.95 = 0.855$. The second machine can also succeed after the
first has failed, and that route has probability
$0.1 \times 0.50 = 0.05$. Both machines therefore succeed on 85.5% of
the parts, and the second machine succeeds on $0.855 + 0.05 = 0.905$, or
90.5%.

## What does independence mean?

Two events are **independent** when the probability of one stays the
same whatever you know about the other. That is a statement about
**information**. A coin and a die are independent, because knowing how
the coin landed tells you nothing about the die.

You cannot always tell just by thinking about it. A person's height and
their taste in music sound unrelated, but you would have to check with
data before calling them independent, because both could depend on the
person's age.

### How do you test for independence?

In an office of 40 people, 20 speak French, 20 speak German, and 12
speak both. If the two were independent, the number who speak both would
be about 10, because $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$, and
a quarter of 40 is 10. The actual number is 12, so in this office the
two are not independent. Of the 20 people who speak French, 12 also
speak German, and of the other 20 only 8 do.

## How does the wording tell you which rule to use?

The phrase "at least one", and the words "or" and "either", usually
point to the addition rule. The words "both" and "and" point to the
multiplication rule. The phrase "exactly one" needs both rules.

The two rules often work together. When the events overlap, the addition
rule needs the probability of the overlap, and you find that with the
multiplication rule.

Take "exactly one" as an example. Either $A$ happens without $B$, or $B$
happens without $A$, so you multiply along each of those two routes and
add the results. Suppose two machines are independent of each other and
each is out of order on 10% of days. The chance that exactly one of them
is out of order is $0.1 \times 0.9 + 0.9 \times 0.1 = 0.18$.

The safest habit is to write the event down as a list of outcomes or
routes before you calculate anything. The list shows you which rule
applies, and it catches the mistakes that come from reading the question
too quickly.

## Your turn

**Two fair dice are rolled. What is the probability that the sum is 3 or
7?** A sum of 3 has 2 outcomes and a sum of 7 has 6, and they do not
overlap, so the probability is $\frac{8}{36} = \frac{2}{9}$.

**A fair coin is tossed four times. What is the probability of four
heads?** The sample space has 16 equally likely outcomes and only one of
them is HHHH, so the probability is $\frac{1}{16}$.

**A bag has 4 red and 6 blue marbles, and one is drawn. What is
$P(\text{red} \mid \text{not blue})$?** It is 1, because every marble in
the bag that is not blue is red.

**Why is $P(A \mid B)$ not the same as $P(B \mid A)$?** Because the
first divides the overlap by $P(B)$ and the second divides it by $P(A)$.
If there is an overlap, they are equal only when $P(A) = P(B)$.

**One light bulb lasts 1,000 hours with probability 0.9, and a cheaper
one lasts that long with probability 0.8. If they are independent, what
is the probability that both do?** You multiply the two probabilities,
which gives $0.9 \times 0.8 = 0.72$.

## What to take away

The addition rule gives the probability of at least one of two events,
and you subtract any overlap once. The multiplication rule gives the
probability of both, using a conditional probability that becomes the
ordinary one when the events are independent. In a problem with several
stages, a tree diagram keeps track of everything: you multiply along
each route and add the routes you want.
