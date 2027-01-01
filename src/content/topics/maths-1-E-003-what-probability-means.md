---
title: "What Probability Means"
level: 1
subject: maths
unit: "S"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Probability is a number between 0 and 1 that says how likely an event is, and it can be worked out exactly. Here is how to calculate it and how to read it."
---

What does it mean to say that it will probably rain tomorrow?
Probability turns "probably" into a number between 0 and 1, where 0
means that something cannot happen and 1 means that it is certain. A
forecast of 0.7 says that on days like this one, it rains about 7 times
out of 10.

## What are the three ingredients?

The first ingredient is the **sample space**, the set of all the
possible outcomes. For a die it is the six faces, for a coin it is the
two sides, and for a deck of cards it is the 52 cards.

The second ingredient is an **event**, which is any collection of
outcomes that you care about. "Rolling a 6" is an event, and so are
"rolling an even number" and "rolling a number greater than 4".

The third ingredient is an assumption that makes counting work. When all
the outcomes in the sample space are **equally likely**, the probability
of an event is the number of outcomes in the event divided by the total
number of outcomes.

$$
P(A) = \frac{\text{number of outcomes in } A}{\text{total number of outcomes}}
$$

The arithmetic is easy. The care goes into listing the outcomes
correctly.

### How do you calculate a probability with a die and a coin?

You roll a fair die and toss a fair coin, and you want the probability
of an even number together with heads. There are 6 times 2, or 12,
equally likely outcomes. Three of them fit: (2, H), (4, H) and (6, H).
The probability is 3 out of 12, which is 0.25.

$$
P = \frac{3}{12} = \frac{1}{4} = 0.25
$$

## What is the range of a probability?

A probability is always a number between 0 and 1, because the number of
outcomes in an event can never be less than zero or more than the total.
A probability of 0 means that the event cannot happen, and a probability
of 1 means that it is certain.

There is one subtlety, and you meet it when a quantity can take
infinitely many values. The probability that a coin has one particular
exact mass is 0, and yet it does have some mass. With a finite list of
equally likely outcomes this never happens, and 0 really does mean
impossible.

## How do you add probabilities?

The **addition rule** is for "this or that". Two events that cannot both
happen are called **mutually exclusive**, and the probability that one
or the other happens is the sum of their probabilities. The symbol
$A \cup B$ means that $A$ or $B$ happens.

$$
P(A \cup B) = P(A) + P(B) \quad \text{when } A \text{ and } B \text{ are mutually exclusive}
$$

### How do you add probabilities for a die?

You roll a die and want the probability of an even number or a 5. The
two cannot happen together, so you add them:
$\frac{3}{6} + \frac{1}{6} = \frac{4}{6}$. Now suppose you want an even
number or a number greater than 4. The even numbers are 2, 4 and 6, and
the numbers greater than 4 are 5 and 6. The 6 is in both lists, so these
two events are not mutually exclusive.

If you simply added $\frac{3}{6}$ and $\frac{2}{6}$, you would count the
6 twice. The favorable outcomes are 2, 4, 5 and 6, so the right answer
is 4 out of 6. You get it by subtracting the overlap once.

$$
P = \frac{3}{6} + \frac{2}{6} - \frac{1}{6} = \frac{4}{6} \approx 0.67
$$

In symbols the full rule is $P(A \cup B) = P(A) + P(B) - P(A \cap B)$,
where $A \cap B$ means that both events happen. When the events are
mutually exclusive, the last term is zero.

## How do you multiply probabilities?

The **multiplication rule** is for "this and that". Write $P(B \mid A)$
for the probability of $B$ once $A$ has happened. For any two events,

$$
P(A \cap B) = P(A) \times P(B \mid A)
$$

If the first event makes no difference to the second, the two are called
**independent**, and $P(B \mid A)$ is simply $P(B)$. Two tosses of a
coin are independent. Two draws from a bag are not, unless you put the
first one back.

### How do you calculate two draws without replacement?

A bag holds 3 red and 5 blue marbles, and you draw two without putting
the first one back. The probability that the first is red is 3 out of 8.
If it is, the bag now holds 2 red and 5 blue marbles, so the probability
that the second is red is 2 out of 7.

$$
P = \frac{3}{8} \times \frac{2}{7} = \frac{6}{56} = \frac{3}{28} \approx 0.107
$$

If you had used 3 out of 8 for both draws, you would have gotten 0.14
instead of 0.107. The difference comes from the red marble that is no
longer in the bag.

## What is the complement rule?

The **complement** of an event $A$ is everything in the sample space
that is not in $A$. Exactly one of the two must happen, so the
probability of the complement is one minus the probability of the event.

$$
P(A^c) = 1 - P(A)
$$

### How do you calculate using the complement?

You roll a die twice and want the probability of at least one 6.
Counting the ways directly is slow. The complement is "no 6 at all",
which has a probability of
$\frac{5}{6} \times \frac{5}{6} = \frac{25}{36}$. The probability of at
least one 6 is therefore $1 - \frac{25}{36} = \frac{11}{36}$, or about
0.31. The complement is the quick route whenever the event you want is
complicated and its opposite is simple.

## What does a probability predict in the long run?

A probability of 0.5 for heads describes the next toss of a coin, but it
cannot tell you which side will come up. What you can check is the long
run.

If you toss a fair coin a thousand times, you can expect about 500
heads. The exact number varies from one run to the next, but as the
number of tosses grows, the fraction of heads tends to settle closer to
0.5. This is called the **law of large numbers**.

Short runs say very little. If a fair coin has come up heads five times
in a row, the probability of heads on the next toss is still 0.5,
because the coin has no memory.

## Your turn

**A bag holds 4 red and 6 blue marbles. What is the probability of
drawing a red one?** It is 0.4, because 4 of the 10 equally likely
outcomes are red.

**Two fair coins are tossed. What is the probability of two heads?** It
is 0.25, because there are 4 equally likely outcomes and only one of
them is two heads.

**What is the probability of an event that is certain to happen?** It is
1, because every outcome in the sample space belongs to the event.

**You roll a die. What is the probability of an odd number or a number
less than 4?** It is 4 out of 6, or two thirds, because the favorable
outcomes are 1, 2, 3 and 5. The 1 and the 3 fit both descriptions and
count only once.

**You draw two marbles from a bag of 3 red and 5 blue without putting
the first one back. Why is the probability of two reds not
$\frac{3}{8} \times \frac{3}{8}$?** Because removing a red marble
changes what is left for the second draw. The correct product is
$\frac{3}{8} \times \frac{2}{7}$.

## What to take away

Probability is a number between 0 and 1. When all the outcomes are
equally likely, it is the number of favorable outcomes divided by the
number of all outcomes. For "this or that" you add the probabilities and
subtract the overlap, which is zero when the events are mutually
exclusive. For "this and that" you multiply, using the probability of
the second event once the first has happened. The probability that
something does not happen is one minus the probability that it does.
Over many repetitions, the fraction of times that an event happens
settles near its probability.
