---
title: "Analyzing Results and Reaching a Conclusion"
level: 3
subject: biology
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The step from numbers to meaning is where most scientific mistakes are made, and it is a step that can be done well if you know what the numbers are allowed to say."
---
And a table of numbers is not a conclusion, and the gap between the two is where most of the bad science in the world happens.

And the reason it is hard is that the temptation to over-read a result is strongest exactly when you have worked hardest to get it, and a good analysis is one that survives being told the disappointing answer.

## Start with the uncertainty

And the first thing to compute is not the difference between the groups but the spread within them, because a difference smaller than the noise is not a difference.

And the most useful summary is the mean, which is the sum of the values divided by the number of values, and alongside it goes the standard deviation, which measures how far the individual values scatter around that mean.

And a more honest approach for a small sample is the standard error of the mean, which is the standard deviation divided by the square root of the number of measurements, and it answers the question of how precisely you know the mean.

And a useful rule of thumb in biology is that the variation between replicate samples of the same treatment is often smaller than the variation between treatments, and if that is not true, the experiment has not separated the treatments cleanly.

## Significance and what it does not mean

And the statistical test compares the observed difference with the difference you would expect by chance, and the p-value is the probability of getting a difference at least this large if there were in fact no real effect.

And the conventional threshold is p less than 0.05, which means a 5% false positive rate, and some fields demand p less than 0.01 or p less than 0.001.

And the famous warning is that p less than 0.05 does not mean the result is likely to be true, and it does not mean the effect is important, and it does not mean it will replicate.

And a p-value of 0.04 is not meaningfully different from a p-value of 0.06, and the number is a threshold applied to a continuous quantity.

And the deeper problem is that with enough repetitions almost anything becomes significant, and a study with 20 comparisons and a 5% threshold will produce at least one result that looks significant by chance alone, and the probability of that is $1 - 0.95^{20}$, which is 64%.

## The base rate problem

And there is a second, subtler trap, and it is the one that catches medical screening hardest.

And the test is excellent, with a false positive rate of 5%, and the condition is rare, affecting 1 in 1,000 people, and the test is 100% sensitive, so every person with the condition tests positive.

And the question is what a positive result means, and the answer is not 95% and not even 50%, and it is about 2%.

And the reason is that the true cases are rare, so most positives are false positives, and this is what Bayes' theorem is for, and the posterior probability is the prior probability multiplied by the likelihood ratio.

And the general lesson is that the same test behaves differently in different populations, and a screening program that works where the condition is common can be nearly useless where it is rare, and the threshold has to be chosen with the base rate in mind.

## From numbers to claim

And a conclusion has three parts, and they are worth separating deliberately.

And the first is the measurement, and that is a number with an uncertainty attached. And the second is the inference, and that is what you think the number means. And the third is the scope, and that is what you are claiming it applies to.

And a good conclusion names all three, and says what would change it.

And the words that do damage are the ones that overreach, and a result supports a claim, it is consistent with a claim, and it suggests a claim, and it is the strongest single piece of evidence for a claim, and each of those is weaker than the one before.

### Worked calculation

And the arithmetic of screening is worth doing by hand, because the result is counter-intuitive enough to be worth the trouble.

And take a population of 10,000 people, and a condition that affects 1 in 1,000 of them, so there are 10 cases. And take a test that is 100% sensitive, so all 10 cases test positive, and a test with a 5% false positive rate, so 5% of the 9,990 healthy people test positive too.

And the number of false positives is

$$
0.05 \times 9{,}990 = 499.5 \approx 500
$$

And so the total number of positive results is 10 real plus about 500 false, which is about 510, and the probability that a positive result is a real case is therefore

$$
\frac{10}{510} \approx 0.0196 \approx 2\%
$$

And the reason is that the true cases are so rare that the false positives swamp them, and the same calculation for a condition affecting 1 in 100 people would give a very different answer, because then there are 100 cases against about 495 false positives, and the probability jumps to about 17%.

And that is the whole lesson of the base rate, and it is why the same test has to be used with different thresholds in different populations.

## Your turn

**Why do you report the standard error rather than only the standard deviation?** Because the standard deviation describes the spread of the individual measurements, while the standard error describes the precision of the mean, and what you want to know is usually how well you know the average.

**A treatment gives 12.1 cm and the control gives 9.4 cm, each with a standard deviation of 2.8 cm over 10 plants. Is the difference convincing?** Not on that information alone, because the standard error of each mean is 2.8 divided by the square root of 10, which is 0.89 cm, and the difference of 2.7 cm is about 2.2 combined standard errors, which is suggestive but needs a proper test and a check that the two spreads are comparable.

**Why does a p-value of 0.04 not mean the result is 96% likely to be true?** Because the p-value is the probability of seeing data this extreme if the null hypothesis were true, not the probability that the null hypothesis is false, and the two are different quantities that are easy to confuse.

**A screening test has a 5% false positive rate and the condition affects 1 in 1,000 people. Out of 10,000 people screened, about how many will test positive?** The condition affects 10 people and all 10 will test positive, and of the remaining 9,990 people 5% will test false positive, which is 499.5, so about 510 positives of which 10 are real, which is about 2%.

**What is the difference between "supports" and "proves" in a scientific conclusion?** Supports means the evidence is consistent with the claim and weighs in its favor, and proves means no other explanation is possible, and science almost never earns the second word, because an alternative explanation that has not been excluded yet always remains available.

## What to take away

The analysis starts with the spread, not with the difference, and the mean alone tells you nothing about whether two groups are actually different.

And significance is a statement about the data, not about the claim, and a threshold like 0.05 is a convention that shifts with the number of comparisons, and a significant result can still be trivial or irreproducible.

And the base rate decides what a positive result means, and no result can be read properly without it, because the same test performs completely differently in a common condition and a rare one.

And a conclusion should separate the measurement from the inference from the scope, and it should say what would change it.
