---
title: "The Total Probability Theorem and Bayes' Theorem"
level: 5
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Given the evidence, what is the chance of the cause? The answer turns out to need one extra piece of arithmetic, which is the whole point."
---
What is the chance that someone is actually ill after a positive test? Probability was invented to answer this question, and the simple rules cannot reach it on their own; the answer is the reverse of what the test tells you: you have a test that gives a positive result, and you want to know that chance.

The difficulty is that the conditional probability you want, $P(\text{ill} \mid \text{positive})$, is not the one the test tells you, which is $P(\text{positive} \mid \text{ill})$. Reversing that is what Bayes' theorem is for.

## What is the total probability theorem?

Before you can reverse anything you need to gather the pieces, and the **law of total probability** does that.

If $B_1, B_2, \ldots, B_n$ are mutually exclusive and collectively exhaustive, then for any event $A$:

$$
P(A) = \sum_{i=1}^{n} P(A \mid B_i)P(B_i)
$$

In words: the probability of $A$ is the weighted average of the probability of $A$ in each of the cases, weighted by how likely each case is.

### How do you calculate the total probability?

A disease affects 1 in 1000 people. 90% of healthy people test negative, and 95% of sick people test positive. We want the overall chance of a positive test.

The two cases are "sick" and "not sick", so:

$$
P(\text{positive}) = P(\text{positive} \mid \text{sick})P(\text{sick}) + P(\text{positive} \mid \text{healthy})P(\text{healthy})
$$
$$
= 0.95 \times 0.001 + 0.10 \times 0.999 = 0.00095 + 0.0999 = 0.101
$$

About 10.1% of the population tests positive, and that number is not the same as either of the two conditional probabilities, and it is the one that a public health calculation needs.

## What is Bayes' theorem?

Now you can reverse. Bayes' theorem is:

$$
P(A \mid B) = \frac{P(B \mid A)P(A)}{P(B)}
$$

It follows directly from the two ways of computing $P(A \cap B)$, and it says that a **prior probability**, multiplied by a **likelihood**, divided by the **evidence**, gives a **posterior probability**.

### How does the medical test calculation work?

With the numbers above, we want $P(\text{sick} \mid \text{positive})$.

$$
P(\text{sick} \mid \text{positive}) = \frac{P(\text{positive} \mid \text{sick})P(\text{sick})}{P(\text{positive})} = \frac{0.95 \times 0.001}{0.101} = \frac{0.00095}{0.101} = 0.0094
$$

The chance that someone who tests positive is actually sick is about 0.94%. That is astonishing, and it is correct, and it is not a mistake in the arithmetic.

The reason is that the disease is so rare. There are 1000 people, and about 1 is sick and tests positive, and about 100 of the 999 healthy people also test positive, because the false positive rate of 10% applies to a very large group. Of the 101 positive results, only 1 is a true positive.

### How does the same test perform in another population?

Now suppose the same test is used where the disease affects 1 in 10 people. $P(\text{positive}) = 0.95 \times 0.1 + 0.10 \times 0.9 = 0.095 + 0.09 = 0.185$, and:

$$
P(\text{sick} \mid \text{positive}) = \frac{0.95 \times 0.1}{0.185} = \frac{0.095}{0.185} = 0.514
$$

The same test, with the same sensitivity and the same false positive rate, now means something quite different, and the only thing that changed is how common the disease is.

That is the **base rate fallacy**, and it is one of the most consequential mistakes made with statistics, and it is why a test that is 95% accurate is not 95% accurate in the sense people take it to mean.

## What is a partition of the sample space?

The total probability theorem is really about a **partition** of the sample space, and that is a general idea worth having.

Any set of mutually exclusive events that together cover the whole sample space will do. For each of them you can ask for the probability of your event, and the weighted average of those answers is the answer you started with. The reason this works is that you have divided the sample space into pieces and then put them back together.

The two-step structure of Bayes' theorem is then obvious. The first step, the total probability theorem, finds $P(B)$ by summing over the cases. The second step, Bayes' theorem, uses that denominator to reverse the direction of the conditional probability.

### How do you reverse with the total probability theorem?

You want $P(\text{ill} \mid \text{positive})$ and you have the pieces. $P(\text{positive}) = 0.101$ from the total probability theorem, and $P(\text{positive} \mid \text{ill})P(\text{ill}) = 0.00095$, and dividing gives $0.00095/0.101 = 0.0094$.

It is worth writing it out as the two steps it really is, because that is the form that generalizes when there are more than two cases.

## What is Bayes' theorem in odds form?

There is a form of the theorem that is used more in practice, and it comes from dividing the posterior odds by the prior odds:

$$
\frac{P(A \mid B)}{P(\neg A \mid B)} = \frac{P(A)}{P(\neg A)} \times \frac{P(B \mid A)}{P(B \mid \neg A)}
$$

In the language of odds, that says **prior odds times the Bayes factor gives posterior odds**, and the Bayes factor is the ratio of the two likelihoods.

### How do you calculate odds in a worked example?

With the rare disease, the prior odds of being sick are $0.001 : 0.999$, which is 1 to 999. The Bayes factor is $\frac{0.95}{0.10} = 9.5$, and so the posterior odds are 9.5 to 999, which is about 1 to 105, and that is a probability of about 0.0094, which matches the answer above.

## Where do the sciences need this?

In medicine this is the whole of evidence-based diagnosis, and the false positive rate of a test has to be considered alongside the prevalence of the disease.

In chemistry the same structure appears when you are trying to decide which of two possible reactions occurred, and the prior probabilities come from the concentrations.

In geology the interpretation of a seismic signal depends on how common each type of event is, and the Bayes factor is how much more likely the signal is under one hypothesis than the other.

In machine learning, the whole of Bayesian inference is this theorem applied to the parameters of a model rather than to a disease.

In astronomy the same arithmetic decides whether a signal in the data is a real object or a noise fluctuation, and the prior probability of a signal is the number of false positives you expect, and the likelihood is how much more likely a real signal would be.

## Your turn

**What is the total probability theorem?** It says that the probability of an event is the weighted average of its conditional probability in each of a set of mutually exclusive and exhaustive cases, weighted by the probability of each case.

**A test is 99% accurate and the disease affects 1 in 10,000. Roughly what is the chance that a positive result is a false positive?** Very high, because the false positives come from a group 10,000 times larger, and the answer is around 99%.

**What are the prior odds of an event with probability 0.25?** They are 0.25 to 0.75, which is 1 to 3.

**Why is the base rate fallacy committed so often?** Because people read a sensitivity of 95% as "95% of positive results are true positives", when it actually means "95% of sick people test positive".

**How does a Bayes factor of 1 change your beliefs?** It does not change them at all, because a factor of 1 leaves the prior odds unchanged.

## What to take away

The total probability theorem gathers the probability of an event from the probabilities in each case, and Bayes' theorem reverses a conditional probability using it. The result is that evidence updates a prior probability, and the size of the update depends on both how likely the evidence is under each hypothesis and how common each hypothesis is. The base rate fallacy is what happens when the prior is left out.
