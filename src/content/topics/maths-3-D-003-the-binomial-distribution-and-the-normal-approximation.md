---
title: "The Binomial Distribution and the Normal Approximation"
level: 3
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "When an experiment is a sequence of yes-or-no trials, the number of successes has a distribution with a name and a formula. For large numbers of trials, a smooth bell curve takes over."
---
What is a binomial distribution? It tells you how likely each number of
successes is when you repeat the same yes-or-no trial a fixed number of
times. A trial with only two possible outcomes, usually called a success
and a failure, is a **Bernoulli trial**. If you carry out $n$ of them,
independent of each other and each with the same probability of success
$p$, then the number of successes has a **binomial distribution**,
written $X \sim B(n, p)$.

It is one of the most used distributions in the sciences, because so
many experiments have this shape. A coin lands heads or tails, an item
passes inspection or fails it, a photon is detected or missed, and a
patient recovers after an operation or does not.

The trials have to be independent. That fails when you sample **without
replacement** from a small population, because each draw changes what is
left for the next one. When the population is much larger than the
sample, the change is tiny and the binomial is still a good
approximation. When it is not, the right model is the **hypergeometric
distribution**, which counts successes in a sample drawn without
replacement.

If you take 20 items from a batch of 200 in which 10% are defective, the
binomial gives almost the right answer. It makes the spread about 5% too
large, because it treats the draws as independent when they are not
quite.

## What is the probability of exactly k successes?

The probability of getting exactly $k$ successes in $n$ trials is:

$$
P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}
$$

Each of the three parts has a meaning. $\binom{n}{k}$, read as "n choose
k", counts the ways to choose which $k$ of the $n$ trials are the
successes, without regard to order. $p^k$ is the probability that those
$k$ trials succeed, and $(1-p)^{n-k}$ is the probability that the other
$n - k$ fail.

### How do you calculate a binomial probability?

A fair coin is tossed 5 times, and you want the probability of exactly 3
heads. Here $n = 5$, $k = 3$ and $p = 0.5$, and $\binom{5}{3} = 10$, so:

$$
P(X = 3) = 10 \times (0.5)^3 \times (0.5)^2 = 10 \times 0.125 \times 0.25 = 0.3125
$$

You can also count it directly. There are 10 ways to arrange 3 heads in
5 tosses, each of them has probability $\frac{1}{32}$, and 10 divided by
32 is 0.3125.

## What are the mean and the variance?

The mean and the variance of a binomial distribution have very simple
formulas:

$$
E(X) = np, \qquad \text{Var}(X) = np(1 - p)
$$

The mean makes sense, because if every trial succeeds with probability
$p$, you expect about $np$ successes in $n$ trials. The standard
deviation is the square root of the variance, $\sqrt{np(1-p)}$.

### How can the mean and the standard deviation warn you of a problem?

A factory makes items with a 4% defect rate, and it makes 500 items a
day. The expected number of defects is $500 \times 0.04 = 20$, and the
standard deviation is
$\sqrt{500 \times 0.04 \times 0.96} = \sqrt{19.2} = 4.4$. A day with 20
defects is entirely ordinary. A day with 40 defects is more than four
standard deviations away, so something has probably gone wrong.

## What is the normal approximation?

When $n$ is large, the binomial distribution is very close to the smooth
bell curve of the **normal distribution**, and using the curve instead
of the exact formula saves a great deal of arithmetic.

A normal curve is described by two numbers, its **mean** $\mu$ and its
**standard deviation** $\sigma$. To approximate a binomial, you give the
curve the same two numbers, $\mu = np$ and $\sigma = \sqrt{np(1-p)}$. A
common rule of thumb says that the approximation is good when $np$ and
$n(1-p)$ are both at least 10, so check that first.

The normal curve is symmetric about its mean. About 68% of its area lies
within one standard deviation of the mean, about 95% within two, and
about 99.7% within three. This is the **68-95-99.7 rule**, and it is
worth memorizing, because it lets you estimate a probability without any
tables.

### How do you calculate using a normal approximation?

A coin is tossed 100 times, and you want the probability of between 45
and 55 heads. The mean is $100 \times 0.5 = 50$ and the standard
deviation is $\sqrt{100 \times 0.5 \times 0.5} = 5$. The range from 45
to 55 is one standard deviation on either side of the mean, so the
68-95-99.7 rule gives a first estimate of about 68%. The exact answer is
closer to 73%, and the continuity correction at the end of this lesson
accounts for the difference.

## Where does the normal curve come from?

The normal curve first appeared as the limit of a counting problem. In
1733 Abraham de Moivre showed that the binomial probabilities for a very
large number of tosses follow a single smooth curve.

For a mean $\mu$ and a standard deviation $\sigma$, the curve is:

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x - \mu)^2}{2\sigma^2}\right)
$$

The value of $f(x)$ is a **density**, which means a probability per unit
of $x$. To get the probability of a range, you take the area under the
curve over that range. The total area is 1.

The **standard normal distribution** is the special case with $\mu = 0$
and $\sigma = 1$, and its density is $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$.
You can turn any normal distribution into the standard one by
calculating $z = \frac{x - \mu}{\sigma}$, which says how many standard
deviations $x$ is from the mean. That is why a single table of the
standard normal distribution is enough for all of them.

### How do you standardize a value?

A measurement is normally distributed with mean 250 and standard
deviation 5, and you want the probability that a reading is above 260.
The standardized value is $z = \frac{260 - 250}{5} = 2$. By the
68-95-99.7 rule about 5% of the area lies more than two standard
deviations from the mean, half of it on each side, so the answer is
about 2.5%. A normal table gives the more precise value of 2.3%.

## What is the continuity correction?

The binomial distribution has a separate bar at every whole number, and
the normal curve is smooth. When you use the curve to find the
probability of "at least 45 heads", you start at 44.5, halfway between
44 and 45, so that the whole of the bar at 45 is included. That
adjustment is the **continuity correction**. In the coin example it
means going from 44.5 to 55.5, which is 1.1 standard deviations on each
side of the mean. The normal curve then gives 73%, the same as the exact
answer.

## Your turn

**A fair coin is tossed 4 times. What is the probability of exactly 2 heads?** The binomial coefficient $\binom{4}{2} = 6$, so the probability is $6 \times (0.5)^4 = 6/16 = 0.375$.

**What is the probability of 0 successes in 5 trials with success
probability 0.2?** All five trials have to fail, so it is
$(0.8)^5 = 0.328$.

**A medicine works for 70% of patients, and 100 patients take it. How
many do you expect it to help?** You expect $100 \times 0.7 = 70$, with
a standard deviation of $\sqrt{100 \times 0.7 \times 0.3} = 4.6$.

**Why should $np$ be at least 10 before you use the normal
approximation?** Because when you expect only a few successes, the
distribution is lopsided, and a symmetric bell curve describes it badly.

**What does the 68-95-99.7 rule say?** About 68% of the area of a normal curve lies within one standard deviation of the mean, 95% within two, and 99.7% within three.

## What to take away

A binomial distribution counts the successes in a fixed number of
independent trials with the same probability of success. Its formula
multiplies the number of ways to arrange the successes by the
probability of one arrangement. Its mean is $np$ and its standard
deviation is $\sqrt{np(1-p)}$. For large $n$ the normal curve takes
over. The 68-95-99.7 rule gives you quick estimates from it, and the
continuity correction makes them more accurate.
