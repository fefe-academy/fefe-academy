---
title: "Analyzing Results and Reaching a Conclusion"
level: 3
subject: biology
unit: "H"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The step from numbers to meaning is where many scientific mistakes are made, and it can be done well if you know what the numbers are allowed to say."
---
How do you get from results to a conclusion? You look at how much the
numbers vary, test whether the difference could be chance, and then
claim only what the evidence supports. A table of numbers is not a
conclusion, and a lot of bad science happens in the gap between the two.

It is hard because the temptation to read too much into a result is
strongest when you have worked hardest to get it. A good analysis is one
you would accept even if the answer were disappointing.

## Why should you start with the uncertainty?

Look first at the spread within the groups, because a difference between
them means little until you know how much the values vary on their own.
A real difference can be hidden by that variation, and then only more
replicates will reveal it.

The most useful summary is the mean, which is the sum of the values divided by the number of values, and alongside it goes the standard deviation, which measures how far the individual values scatter around that mean.

The standard error of the mean answers a different question: how
precisely you know the mean. It is the standard deviation divided by the
square root of the number of measurements. It is always the smaller of
the two, so say which one you are reporting, because a standard error on
its own can make the data look less variable than they are.

If the values within a group vary as much as the groups differ from each
other, the likeliest reading is that the treatment had little or no
effect that this experiment could detect. A statistical test makes that
comparison precise.

## What does significance mean and not mean?

The statistical test compares the observed difference with the difference you would expect by chance, and the p-value is the probability of getting a difference at least this large if there were in fact no real effect.

The conventional threshold is p less than 0.05. It means that when there
is no real effect, about 1 test in 20 will still pass. Some fields
demand p less than 0.01 or p less than 0.001.

A p-value below 0.05 doesn't tell you that the result is likely to be
true, that the effect is important, or that it will replicate.

A p-value of 0.04 is not meaningfully different from a p-value of 0.06.
The p-value varies smoothly, and 0.05 is a line that people have drawn
across it.

A deeper problem is that if you make enough comparisons, something will
probably look significant. In a study that makes 20 independent
comparisons where nothing real is going on, the chance that at least one
passes the 5% threshold is $1 - 0.95^{20}$, which is 64%.

## What is the base rate problem?

There is a second, subtler trap, and it is the one that catches medical screening hardest.

Imagine a test that catches every person who has a condition and wrongly
flags only 5% of the people who don't. The condition is rare, affecting
1 in 1,000 people.

If your result comes back positive, how likely is it that you have the
condition? The usual guess is 95%. The answer is about 2%.

The true cases are so rare that most of the positives are false. Bayes'
theorem is the tool for this. The odds after the test equal the odds
before it multiplied by the likelihood ratio, which is how many times
more often the test is positive in people with the condition than in
people without it. Here the odds start at 1 to 999 and the ratio is 100%
divided by 5%, which is 20. They end at 20 to 999, about 1 to 50.

The same positive result is worth different amounts in different
populations. A screening program that works well where the condition is
common can mislead where it is rare, so a positive result is usually
followed by a second, different test.

## How do you turn numbers into a claim?

A conclusion has three parts, and it helps to keep them apart.

The first is the measurement, a number with an uncertainty attached. The
second is the inference, what you think the number means. The third is
the scope, what you are claiming it applies to.

A good conclusion names all three, and says what would change it.

The words that do damage are the ones that overreach. From strongest to
weakest, the evidence can strongly support a claim, support it, suggest
it, or be consistent with it. "Proves" is stronger than any of these,
and an experiment almost never earns it.

### How do you calculate the screening arithmetic by hand?

The result is surprising enough to be worth checking by hand.

Take a population of 10,000 people and a condition that affects 1 in
1,000 of them, so there are 10 cases. The test is 100% sensitive, so all
10 cases test positive. It has a 5% false positive rate, so 5% of the
9,990 healthy people test positive too.

The number of false positives is

$$
0.05 \times 9{,}990 = 499.5 \approx 500
$$

The total number of positive results is 10 real plus about 500 false, which is about 510, and the probability that a positive result is a real case is therefore

$$
\frac{10}{510} \approx 0.0196 \approx 2\%
$$

The true cases are so rare that the false positives swamp them. For a
condition that affects 1 in 100 people, there would be 100 cases against
about 495 false positives, and the probability jumps to about 17%.

The test is the same in both cases, and only the base rate has changed.

## Your turn

**What does the standard error tell you that the standard deviation
doesn't?** The standard deviation describes how far the individual
measurements spread. The standard error describes how precisely you know
their mean, so it is the one to use when you compare averages.

**A treatment gives 12.1 cm and the control gives 9.4 cm, each with a
standard deviation of 2.8 cm over 10 plants. Is the difference
convincing?** Only partly. The standard error of each mean is 2.8
divided by the square root of 10, which is 0.89 cm, and the standard
error of the difference is about 1.25 cm. The difference of 2.7 cm is
about 2.2 of those, which just passes the usual 5% threshold. A result
that close to the line deserves to be repeated, with more plants.

**Why does a p-value of 0.04 not mean the result is 96% likely to be
true?** The p-value is the probability of seeing a difference at least
this large if there were no real effect. The probability that the effect
is real is a different quantity, and it also depends on how likely the
effect was before the experiment.

**A screening test catches every case and has a 5% false positive rate,
and the condition affects 1 in 1,000 people. Out of 10,000 people
screened, about how many will test positive?** The condition affects 10
people, and all 10 test positive. Of the remaining 9,990 people, 5% test
positive by mistake, which is about 500. That makes about 510 positives,
of which only 10, about 2%, are real cases.

**What is the difference between "supports" and "proves" in a scientific
conclusion?** "Supports" means that the evidence weighs in favor of the
claim. "Proves" means that no other explanation is possible. Science
almost never earns the second word, because there may always be an
explanation that nobody has ruled out yet.

## What to take away

The analysis starts with the spread of the values, because the means
alone can't tell you whether two groups really differ.

A p-value is a statement about the data and not about the claim. The
0.05 threshold is a convention that has to be made stricter when there
are many comparisons, and a significant result can still be trivial or
fail to replicate.

The meaning of a positive result depends on the base rate. The same test
can be convincing for a common condition and nearly worthless for a rare
one.

A conclusion should keep the measurement, the inference and the scope
apart, and it should say what would change it.
