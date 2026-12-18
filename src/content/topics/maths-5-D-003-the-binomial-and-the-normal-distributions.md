---
title: "The Binomial and the Normal Distributions"
level: 5
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Two distributions that between them cover most of what you will ever measure. One of them is a counting formula and the other is a curve."
---
What are the two most important distributions in statistics, and how are they connected? They are the **binomial**, which counts successes in a fixed number of trials, and the **normal**, which describes a continuous quantity that clusters around a mean; they are connected because for large numbers of trials the binomial becomes very nearly normal.

Knowing both is what lets you answer the two questions that statistics exists to answer: how likely is this result, and how much of the spread can I account for.

## What is the binomial distribution in full?

If $X$ counts the successes in $n$ independent trials each with success probability $p$, then $X \sim B(n, p)$ and the probability of exactly $k$ successes is:

$$
P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}
$$

The three factors are the number of ways to arrange the successes, the probability of one such arrangement, and the probability of the remaining failures.

The distribution has a mean and a variance that can be written down without computing anything:

$$
E(X) = np, \qquad \text{Var}(X) = np(1 - p)
$$

There is a third quantity, the **skewness**, which is $\frac{1 - 2p}{\sqrt{np(1-p)}}$, and it says which way the distribution leans. A binomial is skewed left when $p$ is above 0.5 and right when it is below, and it becomes symmetric as $n$ grows.

### How do you work a binomial calculation?

A fair coin is tossed 10 times and you want the probability of 6 or 7 heads. $\binom{10}{6} = 210$ and $\binom{10}{7} = 120$, and each arrangement has probability $(0.5)^{10} = 0.000977$, so $P = (210 + 120) \times 0.000977 = 0.322$.

The mean is $10 \times 0.5 = 5$ and the standard deviation is $\sqrt{10 \times 0.5 \times 0.5} = 1.58$, so 6 and 7 heads is a little above the mean.

## What is the normal distribution?

The **normal distribution** is a continuous distribution with the density:

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\left(-\frac{(x - \mu)^2}{2\sigma^2}\right)
$$

It is symmetric about its mean $\mu$, and $\sigma$ is the standard deviation, and the total area under the curve is 1.

The **standard normal** is the special case with $\mu = 0$ and $\sigma = 1$, and its density is $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$. Every normal distribution is turned into the standard one by the substitution $z = \frac{x - \mu}{\sigma}$, and that is why there is only one table of normal probabilities in existence.

The proportions you need are the ones the **68-95-99.7 rule** gives: about 68% of the area within one standard deviation of the mean, about 95% within two, and about 99.7% within three.

### How do you standardize a normal value?

A measurement is normally distributed with mean 250 and standard deviation 5. You want the probability of a reading above 260. $z = \frac{260 - 250}{5} = 2$, and by the 68-95-99.7 rule, about 2.3% of the area lies beyond two standard deviations, and the standard normal table gives 0.0228.

## What is the continuity correction?

The two distributions do not mix without a little care, because the binomial is made of spikes at whole numbers and the normal is smooth.

When you approximate a binomial probability with the normal curve you must move the boundary to the nearest gap between the spikes. That adjustment is the **continuity correction**, and it makes the approximation noticeably better.

### How do results differ with and without the correction?

You want $P(X \le 6)$ for a binomial with $n = 10$ and $p = 0.5$. The exact answer, from the binomial formula, is the sum of the first seven terms, which is $\frac{1 + 10 + 45 + 120 + 210 + 252 + 210}{1024} = \frac{848}{1024} = 0.828$.

The normal approximation without the correction uses $z = \frac{6 - 5}{1.58} = 0.63$, and the area below that is 0.736. That is badly wrong, and the reason is that the binomial has probability only at the whole numbers while the normal curve is smooth, so asking about 6.0 asks about a point where the curve has no spike.

With the continuity correction you ask for $P(X \le 6.5)$, which is $z = \frac{6.5 - 5}{1.58} = 0.95$, and the area below that is 0.829. The exact answer was 0.828, so the corrected approximation is right to three decimal places while the uncorrected one was wrong by nearly a tenth.

The rule of thumb is that $np$ and $n(1-p)$ should both be at least 10, and here they are 5 and 5, so this example sits below the threshold and the correction is doing most of the work. On a larger example the correction and the threshold together make the approximation reliable.

## When should you use which distribution?

The choice comes down to the nature of the data.

A **binomial** is right when you have a fixed number of trials and a yes-or-no outcome on each, and the natural examples are quality control counts, numbers of successes in trials, and the number of defects in a batch.

A **normal** is right when you have a continuous measurement that results from many small independent influences added together, and that is why the height of a population, the measurement error of an instrument, and the distribution of a measurement around its true value are all approximately normal.

The central limit theorem is the statement that makes the second one true: the sum of many independent quantities, whatever their individual shapes, becomes approximately normal.

### How do you calculate with the central limit theorem?

You measure a mass five times and get 20.1, 19.8, 20.3, 20.0 and 19.9 g. The sample mean is $\frac{99.1}{5} = 19.82$ g, and the sample standard deviation is about 0.21 g. The mean of five measurements is more tightly clustered around the true value than any single measurement is, and its standard deviation is $\frac{0.21}{\sqrt{5}} = 0.094$ g, and that is the central limit theorem at work.

## Where do the sciences need this?

In physics the Gaussian is the distribution of random errors in a measurement, and it is the reason that the best estimate of a quantity is the mean of many measurements.

In chemistry the spread of the results of a titration is approximately normal, and a measurement is often reported as two significant figures with an uncertainty.

In biology the normal distribution is the model for the size of a population of a species with many small independent influences on each individual, and it is why the normal curve appears in the comparison of two populations.

## Your turn

**What are the mean and the standard deviation of a binomial with $n = 20$ and $p = 0.3$?** The mean is 6 and the standard deviation is $\sqrt{20 \times 0.3 \times 0.7} = 2.05$.

**Why is the continuity correction needed when approximating a binomial with a normal?** Because the binomial has probability only at whole numbers while the normal is continuous, so the boundary must be moved to the nearest gap between the spikes.

**A normal distribution has mean 100 and standard deviation 15. What is the standardized value of 118?** It is $z = \frac{118 - 100}{15} = 1.2$.

**What does the central limit theorem say?** That the sum of many independent quantities becomes approximately normally distributed whatever their individual shapes, and that is why the mean of repeated measurements is so well behaved.

**When is a binomial the wrong model?** When sampling is without replacement from a small population, because then the draws are not independent and the hypergeometric distribution is the right one.

## What to take away

The binomial counts successes in a fixed number of independent trials with mean $np$ and variance $np(1-p)$, and the normal describes a continuous quantity with mean $\mu$ and standard deviation $\sigma$. The normal approximation to the binomial needs both $np$ and $n(1-p)$ at least 10 and a continuity correction. The central limit theorem is why the normal distribution turns up wherever many small influences are added together.
