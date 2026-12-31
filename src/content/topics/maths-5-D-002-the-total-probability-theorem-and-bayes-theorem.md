---
title: "The Total Probability Theorem and Bayes' Theorem"
level: 5
subject: maths
unit: "G"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A test comes back positive. What is the chance that the person is really ill? Bayes' theorem answers that, and the answer is often a surprise."
---
What is the chance that someone is actually ill after a positive test?
The test itself tells you something else. It tells you how likely a
positive result is for someone who is ill, and you want the reverse, how
likely someone is to be ill given a positive result. **Bayes' theorem**
turns one into the other. It is named after Thomas Bayes, whose essay on
this kind of question was published in 1763, after his death.

The two probabilities are easy to mix up. The one you want is
$P(\text{ill} \mid \text{positive})$, and the one that describes the
test is $P(\text{positive} \mid \text{ill})$. They can be very
different, because the first one also depends on how common the illness
is.

## What is the total probability theorem?

Before you can reverse anything, you need the overall probability of the
evidence. The **total probability theorem**, also called the law of
total probability, gives you that.

Suppose that the events $B_1, B_2, \ldots, B_n$ cannot happen together
and that one of them always happens. Then for any event $A$:

$$
P(A) = \sum_{i=1}^{n} P(A \mid B_i)P(B_i)
$$

In words, the probability of $A$ is the average of its probabilities in
the separate cases, weighted by how likely each case is.

### How do you calculate the total probability?

A disease affects 1 in 1,000 people. A test comes back positive for 95%
of the people who have it and negative for 90% of the people who do not.
You want the overall chance of a positive result.

There are two cases, sick and healthy, so:

$$
P(\text{positive}) = P(\text{positive} \mid \text{sick})P(\text{sick}) + P(\text{positive} \mid \text{healthy})P(\text{healthy})
$$
$$
= 0.95 \times 0.001 + 0.10 \times 0.999 = 0.00095 + 0.0999 = 0.101
$$

About 10.1% of people test positive. That is the number a hospital needs
when it plans how many follow-up tests there will be.

## What is Bayes' theorem?

Now you can reverse the condition. Bayes' theorem is:

$$
P(A \mid B) = \frac{P(B \mid A)P(A)}{P(B)}
$$

It follows from the multiplication rule, because $P(A \cap B)$ can be
written as $P(A \mid B)P(B)$ and also as $P(B \mid A)P(A)$. In the
formula, $P(A)$ is called the **prior probability**, $P(B \mid A)$ is
the **likelihood** and $P(B)$ is the probability of the **evidence**.
The result, $P(A \mid B)$, is the **posterior probability**.

### How does the medical test calculation work?

With the numbers above:

$$
P(\text{sick} \mid \text{positive}) = \frac{P(\text{positive} \mid \text{sick})P(\text{sick})}{P(\text{positive})} = \frac{0.95 \times 0.001}{0.101} = \frac{0.00095}{0.101} = 0.0094
$$

The chance that someone with a positive result is actually sick is only
about 0.94%. That surprises almost everyone, and the arithmetic is
right.

The reason is that the disease is so rare. Picture 1,000 people. About 1
of them is sick and tests positive. Of the 999 healthy ones, 10% test
positive as well, which is about 100 people. Out of roughly 101 positive
results, only 1 comes from someone who is sick.

### What if the disease is more common?

Suppose the same test is used where the disease affects 1 in 10 people.
Then
$P(\text{positive}) = 0.95 \times 0.1 + 0.10 \times 0.9 = 0.095 + 0.09 = 0.185$,
and:

$$
P(\text{sick} \mid \text{positive}) = \frac{0.95 \times 0.1}{0.185} = \frac{0.095}{0.185} = 0.514
$$

The test is exactly the same, and now a positive result means a better
than even chance of being ill. The only thing that has changed is how
common the disease is.

Forgetting how common the disease is leads to the **base rate fallacy**.
A test that detects 95% of the people who are ill does not mean that 95%
of the people who test positive are ill, and even experienced doctors
have mixed the two up.

## What is a partition of the sample space?

The cases in the total probability theorem form a **partition** of the
sample space. That means that they do not overlap and that together they
cover everything.

Any partition will do, with as many pieces as you like. You find the
probability of your event in each piece, multiply it by the probability
of the piece, and add up the results.

Bayes' theorem then takes two steps. First, the total probability
theorem gives you $P(B)$ by adding up the cases. Then you divide the
part that comes from the case you are interested in by that total.

### How do you reverse a probability with three cases?

Three machines make 50%, 30% and 20% of the parts in a factory, and 1%,
2% and 3% of their parts are defective. The probability that a part is
defective is
$0.5 \times 0.01 + 0.3 \times 0.02 + 0.2 \times 0.03 = 0.005 + 0.006 + 0.006 = 0.017$.

If you find a defective part, the probability that it came from the
third machine is $\frac{0.006}{0.017} = 0.35$. That machine makes only
20% of all the parts and about 35% of the defective ones.

## What is Bayes' theorem in odds form?

There is another form of the theorem that is often quicker to use. You
write Bayes' theorem once for $A$ and once for "not $A$", which is
written $\neg A$, and you divide the first by the second. $P(B)$
cancels, and you get:

$$
\frac{P(A \mid B)}{P(\neg A \mid B)} = \frac{P(A)}{P(\neg A)} \times \frac{P(B \mid A)}{P(B \mid \neg A)}
$$

The left side is the **posterior odds**, and the first factor on the
right is the **prior odds**. The second factor, the ratio of the two
likelihoods, is called the **Bayes factor**. To update your odds, you
multiply them by the Bayes factor.

### How do you use the odds form?

With the rare disease, the prior odds of being sick are $0.001 : 0.999$,
which is 1 to 999. The Bayes factor is $\frac{0.95}{0.10} = 9.5$, so the
posterior odds are 9.5 to 999, or about 1 to 105. That is a probability
of $\frac{1}{106} = 0.0094$, the same answer as before.

## Where do the sciences need this?

In medicine, a doctor starts from how likely the illness is for this
patient, and the test result moves that probability up or down. For a
rare disease, a positive result is usually followed by a second and
different test.

In chemistry, when a measurement fits two possible products, you also
have to ask how likely each of them was to form in the first place.

In geology, a seismic signal can come from an earthquake, a quarry blast
or passing traffic. How common each of them is in the area gives you the
prior odds, and the Bayes factor tells you how much better the signal
fits one explanation than another.

In machine learning, Bayesian methods apply the same theorem to the
parameters of a model, and every new piece of data changes how likely
the different values are.

In astronomy, the same arithmetic helps to decide whether a tiny dip in
a star's light is a planet or just noise. When real planets are rare
among the stars being watched, even a low rate of false alarms can
produce more false signals than real ones.

## Your turn

**What does the total probability theorem say?** The probability of an
event is the average of its probabilities in a set of cases that do not
overlap and cover everything, weighted by how likely each case is.

**A test is right 99% of the time for sick and healthy people alike, and
the disease affects 1 in 10,000. What share of the positive results are
false?** About 99%. Out of a million people, 99 of the 100 who are sick
test positive, and so do about 10,000 of the healthy ones.

**What are the odds of an event with a probability of 0.25?** They are
0.25 to 0.75, which is the same as 1 to 3.

**Why do people fall for the base rate fallacy so easily?** Because "95%
of sick people test positive" sounds like "95% of people who test
positive are sick", and those are two different statements.

**What does a Bayes factor of 1 do to your estimate?** It changes
nothing, because multiplying the prior odds by 1 leaves them as they
were. The evidence fits both explanations equally well.

## What to take away

The total probability theorem gives you the overall probability of an
event by averaging over the possible cases. Bayes' theorem uses it to
reverse a conditional probability, so you can go from the evidence back
to the cause. How far the evidence moves you depends on how well it fits
each explanation, and where you end up also depends on how common each
explanation was to begin with. Forgetting that second part is the base
rate fallacy.
