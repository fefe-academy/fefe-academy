---
title: "The Binomial and the Normal Distributions"
level: 5
subject: maths
unit: "K"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two distributions turn up again and again in statistics. One of them counts successes, and the other is the bell curve."
---
What are the two most important distributions in statistics, and how are
they connected? The **binomial** distribution counts the successes in a
fixed number of trials. The **normal** distribution describes a quantity
that varies smoothly around an average, and its graph is the famous bell
curve. They are connected because the binomial looks more and more like
the bell curve as the number of trials grows.

Together they help you answer a question that comes up all the time: how
surprising is this result?

## What is the binomial distribution?

Suppose $X$ counts the successes in $n$ independent trials, and each
trial succeeds with probability $p$. This is written $X \sim B(n, p)$,
and the probability of exactly $k$ successes is:

$$
P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}
$$

The first factor is the number of ways to choose which trials succeed.
The second is the probability that those $k$ trials all succeed, and the
third is the probability that the other $n - k$ all fail.

You can write down its mean and its variance right away:

$$
E(X) = np, \qquad \text{Var}(X) = np(1 - p)
$$

When $p$ is below 0.5 the distribution has a longer tail on the right,
and when $p$ is above 0.5 it has a longer tail on the left. This is
called **skewness**, and it is measured by
$\frac{1 - 2p}{\sqrt{np(1-p)}}$. The square root grows with $n$, so the
distribution becomes more and more symmetric as the number of trials
goes up.

### How do you calculate a binomial probability?

A fair coin is tossed 10 times, and you want the probability of 6 or 7
heads. There are $\binom{10}{6} = 210$ ways to get 6 heads and
$\binom{10}{7} = 120$ ways to get 7, and each of them has the
probability $(0.5)^{10} = \frac{1}{1{,}024}$. The answer is
$\frac{210 + 120}{1{,}024} = 0.322$.

The mean is $10 \times 0.5 = 5$ and the standard deviation is
$\sqrt{10 \times 0.5 \times 0.5} = 1.58$. So 6 heads is less than one
standard deviation above the mean, and 7 heads is a little more than
one.

## What is the normal distribution?

The **normal distribution** is a continuous distribution with this
density:

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\left(-\frac{(x - \mu)^2}{2\sigma^2}\right)
$$

The curve is symmetric around its mean $\mu$, the standard deviation
$\sigma$ sets its width, and the total area under it is 1.

The **standard normal** is the special case with $\mu = 0$ and
$\sigma = 1$, and its density is $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$. You
can turn any normal distribution into the standard one with
$z = \frac{x - \mu}{\sigma}$, which counts how many standard deviations
a value lies from the mean. That is why a single table of probabilities
works for all of them.

The **68-95-99.7 rule** gives you the proportions you need most often.
About 68% of the area lies within one standard deviation of the mean,
about 95% within two, and about 99.7% within three.

### How do you standardize a normal value?

A measurement is normally distributed with a mean of 250 and a standard
deviation of 5, and you want the probability of a reading above 260.
That is $z = \frac{260 - 250}{5} = 2$. By the 68-95-99.7 rule, about 5%
of the area lies more than two standard deviations from the mean, and
half of that, about 2.5%, is on the high side. The table gives the more
exact value $0.0228$.

## What is the continuity correction?

When you use the normal curve in place of a binomial, there is one
difference to allow for. The binomial puts all of its probability on
whole numbers, and the normal curve is smooth.

You can picture the probability of each whole number as a bar that
reaches half a unit to either side of it. To include the whole bar for
6, you have to go as far as 6.5. Moving the boundary by half a unit in
this way is called the **continuity correction**, and it makes the
approximation noticeably better.

### How much difference does the correction make?

You want $P(X \le 6)$ for a binomial with $n = 10$ and $p = 0.5$. The
exact answer is the sum of the first seven terms, which is
$\frac{1 + 10 + 45 + 120 + 210 + 252 + 210}{1{,}024} = \frac{848}{1{,}024} = 0.828$.

Without the correction, the normal curve gives
$z = \frac{6 - 5}{1.58} = 0.63$, and the area below that is $0.736$.
That is much too low, because it leaves out half of the bar for 6.

With the correction you go as far as 6.5. That gives
$z = \frac{6.5 - 5}{1.58} = 0.95$, and the area below it is $0.829$,
which is almost exactly right.

A common rule of thumb says that $np$ and $n(1-p)$ should both be at
least 10 before you trust the approximation. Here they are both only 5,
so the correction does most of the work. The more trials there are, the
less the correction matters.

## When should you use which distribution?

It depends on whether you are counting or measuring.

Use the **binomial** when there is a fixed number of independent trials,
each one either succeeds or fails, and the probability of success is the
same every time. The number of defective parts in a batch and the number
of seeds that sprout are typical examples.

Use the **normal** when a continuous quantity is the result of many
small, independent influences added together. The heights of adults of
the same sex and the random errors of an instrument are both close to
normal.

The **central limit theorem** explains why. If you add up many
independent quantities, the sum is approximately normal, whatever the
distribution of each one, as long as none of them dominates the rest.

### How much does averaging help?

You measure a mass five times and get 20.1, 19.8, 20.3, 20.0 and 19.9 g.
The mean is $\frac{100.1}{5} = 20.02$ g, and the sample standard
deviation is about 0.19 g. An average of five readings varies less than
a single reading does, and its standard deviation is
$\frac{0.19}{\sqrt{5}} = 0.086$ g. Dividing by the square root of the
number of readings works for any independent measurements. The central
limit theorem adds that an average of many readings is close to normal,
even when the single readings are not.

## Where do the sciences need this?

In physics, the random errors of a measurement are often close to
normal, and then the mean of many readings is the best estimate of the
true value.

In chemistry, the results of repeated titrations scatter roughly like a
normal curve, so you report their mean together with their standard
deviation.

In biology, a trait such as height is influenced by many genes and by
many small effects of the environment, so across a population it is
close to normal. That is why biologists can compare two populations
through their means and standard deviations.

## Your turn

**What are the mean and the standard deviation of a binomial with
$n = 20$ and $p = 0.3$?** The mean is $20 \times 0.3 = 6$, and the
standard deviation is $\sqrt{20 \times 0.3 \times 0.7} = 2.05$.

**Why is the continuity correction needed when approximating a binomial
with a normal?** Because the binomial has probability only at whole
numbers and the normal curve is smooth, so you move the boundary by half
a unit to include the whole bar.

**A normal distribution has mean 100 and standard deviation 15. What is
the standardized value of 118?** It is $z = \frac{118 - 100}{15} = 1.2$,
so 118 lies 1.2 standard deviations above the mean.

**What does the central limit theorem say?** The sum or the average of
many independent quantities is approximately normal, whatever the
distribution of each one, as long as none of them dominates the rest.

**When is a binomial the wrong model?** When you draw without
replacement from a small group, because each draw changes the chances
for the next one, so the trials are not independent.

## What to take away

The binomial counts the successes in a fixed number of independent
trials, with mean $np$ and variance $np(1-p)$. The normal describes a
continuous quantity with mean $\mu$ and standard deviation $\sigma$. You
can approximate a binomial with a normal curve when $np$ and $n(1-p)$
are both at least about 10, and the continuity correction makes it more
accurate. The central limit theorem is the reason that the normal curve
turns up wherever many small influences are added together.
