---
title: "The Binomial Distribution and the Normal Approximation"
level: 3
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "When an experiment is a sequence of yes-or-no trials, the number of successes has a distribution with a name and a formula. And for large numbers of trials, a smooth bell curve takes over."
---
And a **Bernoulli trial** is a single experiment with only two possible outcomes, usually called a success and a failure, with the success having probability $p$. And a **Bernoulli process** is a sequence of such trials that are independent of each other and have the same $p$ every time. And the number of successes in $n$ trials then has a **binomial distribution**, written $X \sim B(n, p)$.

And this is one of the most used distributions in the sciences, because so many experiments are exactly of this shape. And a coin toss, a blood test, a manufacturing item passing inspection, a photon being detected, a patient recovering after an operation.

And the binomial model assumes the trials are independent, and that is exactly what fails when you sample **without replacement** from a small population, because each draw changes the population for the next one. And when the population is much larger than the sample then the change is negligible and the binomial is still a good approximation, and when it is not, the right model is the **hypergeometric distribution**, which counts successes in a sample drawn without replacement.

And sampling 20 of 200 items from a production line where 10% are defective gives a slightly different answer from the binomial, and the binomial overstates the spread because it pretends the draws are more independent than they are.

## The probability of exactly k successes

And the probability of getting exactly $k$ successes in $n$ trials is:

$$
P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}
$$

And the three parts of the formula each have a meaning. And $\binom{n}{k}$ counts the ways to choose which $k$ of the $n$ trials are the successes. And $p^k$ is the probability of those $k$ successes happening. And $(1-p)^{n-k}$ is the probability of the other $n - k$ trials failing. And the binomial coefficient is often written "n choose k" and is the number of ways of picking $k$ objects from $n$ without regard to order.

### Worked calculation: a binomial probability

And a fair coin is tossed 5 times and we want the probability of exactly 3 heads. And $n = 5$, $k = 3$ and $p = 0.5$, and $\binom{5}{3} = 10$, so:

$$
P(X = 3) = 10 \times (0.5)^3 \times (0.5)^2 = 10 \times 0.125 \times 0.25 = 0.3125
$$

And the three parts of the formula say it plainly: there are 10 ways to arrange 3 heads in 5 tosses, and each particular arrangement has probability $\frac{1}{32}$, and 10 over 32 is 0.3125.

## The mean and the variance

And the binomial distribution has a mean and a variance that you can write down without any calculation:

$$
E(X) = np, \qquad \text{Var}(X) = np(1 - p)
$$

And the mean $np$ makes sense, because if every trial succeeds with probability $p$ then over $n$ trials you expect about $np$ successes. And the standard deviation is $\sqrt{np(1-p)}$.

### Worked calculation: the mean as a prediction

And a factory makes items with a 4% defect rate and a day's output is 500 items. And the expected number of defects is $500 \times 0.04 = 20$, and the standard deviation is $\sqrt{500 \times 0.04 \times 0.96} = \sqrt{19.2} = 4.4$. And so a day with 20 defects is entirely ordinary, and a day with 40 defects would be more than four standard deviations away and worth investigating.

## The normal approximation

And when $n$ is large the binomial distribution is very nearly the smooth **normal distribution**, the bell curve, and using the bell curve instead of the exact formula saves a great deal of arithmetic.

And the normal curve is described by two numbers, its **mean** $\mu$ and its **standard deviation** $\sigma$, and the binomial matches them exactly: $\mu = np$ and $\sigma = \sqrt{np(1-p)}$. And the approximation is good when both $np$ and $n(1-p)$ are at least 10, and that is the rule of thumb you should apply before you use it.

And the normal curve is symmetric about its mean, and about 68% of its area lies within one standard deviation, about 95% within two, and about 99.7% within three. And those three numbers are the **68-95-99.7 rule**, and they are worth memorizing because they let you estimate a probability without any tables at all.

### Worked calculation: a normal approximation

And a coin is tossed 100 times and we want the probability of between 45 and 55 heads. And the mean is $100 \times 0.5 = 50$ and the standard deviation is $\sqrt{100 \times 0.5 \times 0.5} = 5$. And the range from 45 to 55 is one standard deviation on either side of the mean, and the 68-95-99.7 rule says about 68% of the mass lies there.

## The normal curve itself

And it is worth saying what the normal distribution actually is, because it is defined by a formula that comes out of a differential equation rather than out of a counting argument.

And the probability density function of the normal curve with mean $\mu$ and standard deviation $\sigma$ is:

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x - \mu)^2}{2\sigma^2}\right)
$$

And a density is not a probability, it is a probability per unit of $x$, and the probability of a range is the area under the curve over that range, and the total area is 1.

And the **standard normal distribution** is the special case with $\mu = 0$ and $\sigma = 1$, and its density is $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$, where $z$ is the standardized value $z = \frac{x - \mu}{\sigma}$. And every normal distribution can be turned into the standard one by that substitution, and that is why there is only ever one table of normal probabilities in existence.

### Worked calculation: standardizing

And a measurement is normally distributed with mean 250 and standard deviation 5, and you want the probability that a reading is above 260. And the standardized value is $z = \frac{260 - 250}{5} = 2$, and the probability above 2 standard deviations is about 2.3%, by the 68-95-99.7 rule.

## The continuity correction

And there is one subtlety that catches people out. And the binomial distribution is made of separate spikes at whole numbers, and the normal is a smooth curve, and so when you want the probability of "at least 45 heads" using the normal you must ask for "at least 44.5 heads" instead, because 45 is a whole number and the boundary has to be moved to the nearest gap between the spikes. And that adjustment is the **continuity correction**, and skipping it makes the answer slightly wrong.

## Your turn

**A fair coin is tossed 4 times. What is the probability of exactly 2 heads?** The binomial coefficient $\binom{4}{2} = 6$, so the probability is $6 \times (0.5)^4 = 6/16 = 0.375$.

**What is the probability of exactly 0 successes in 5 trials with success probability 0.2?** It is $(0.8)^5 = 0.328$, since the binomial coefficient for choosing nothing is 1.

**A medicine works for 70% of patients and 100 patients take it. What is the expected number helped?** It is $100 \times 0.7 = 70$, and the standard deviation is $\sqrt{100 \times 0.7 \times 0.3} = 4.6$.

**Why does the binomial distribution need $np \ge 10$ before the normal approximation is safe?** Because when the expected successes are few the distribution is very lopsided and the bell shape of the normal is a poor description of it.

**What does the 68-95-99.7 rule say?** About 68% of the area of a normal curve lies within one standard deviation of the mean, 95% within two, and 99.7% within three.

## What to take away

A binomial distribution counts successes in a fixed number of independent trials with the same success probability, and its formula is the number of ways to arrange the successes times the probability of one arrangement. And its mean is $np$ and its standard deviation is $\sqrt{np(1-p)}$. And for large $n$ the bell curve takes over, with the 68-95-99.7 rule giving quick estimates and the continuity correction making them accurate.
