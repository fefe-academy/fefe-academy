---
title: "The Confidence Interval and What It Really Means"
level: 5
subject: maths
unit: "L"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A confidence interval gives you a range of plausible values instead of a single number. What the 95% means is subtler than most people think."
---
What should you report when you estimate a mean from a sample, and why?
You should report a range of values together with your best estimate. A
sample almost never gives you the exact answer, and the range tells your
readers how far off you might be.

A **confidence interval** is a range of values, calculated from a
sample, that is meant to contain the true value. The **confidence
level** says how often the method succeeds, and 95% is the usual choice.

## How do you build the interval?

For a large enough sample the confidence interval for a population mean is:

$$
\bar{x} \pm z \frac{s}{\sqrt{n}}
$$

The number $z$ comes from the standard normal distribution and depends
on your confidence level. It is $1.645$ for 90%, $1.96$ for 95% and
$2.58$ for 99%.

The quantity $z\frac{s}{\sqrt{n}}$ is called the **margin of error**,
and it is half the width of the interval.

### How do you calculate a confidence interval?

You want to know the mean height of the adults in a town. You measure 64
of them, chosen at random, and find a sample mean of 168 cm and a sample
standard deviation of 8 cm.

The standard error is $\frac{8}{\sqrt{64}} = 1$ cm, so the margin of
error at 95% confidence is $1.96 \times 1 = 1.96$ cm.

The confidence interval is $168 \pm 1.96$ cm, which runs from 166.0 cm
to 170.0 cm.

With 64 people you know the mean to within about 2 cm. With 6,400 you
would know it to within about 0.2 cm, because 100 times as many
measurements make the error 10 times smaller.

## What does the confidence level really mean?

It is tempting to say that there is a 95% chance that the true mean lies
in this particular interval, and that is **not** what it means. The
interval you have calculated is fixed, and it either contains the true
value or it does not.

What 95% confidence means is this: **if you repeated the whole sampling
procedure many times and calculated an interval each time, about 95% of
those intervals would contain the true value.**

The 95% describes the method, and the method is what you can rely on.
That is why people write "we are 95% confident that the true mean lies
between 166 and 170 cm".

### How can you see the long-run meaning?

Suppose the true mean is 168 cm. You take 100 samples of 64 people and
calculate a 95% interval from each one. About 95 of the 100 intervals
will contain 168 cm, and about 5 will miss it.

The 5 that miss do not mean that anyone made a mistake. A 95% method is
wrong about 5% of the time, and you accepted that when you chose 95%
instead of 99.9%.

## What happens when you change the confidence level?

There is a trade-off between confidence and precision.

With the sample above, a 90% interval has a margin of error of
$1.645 \times 1 = 1.65$ cm, and a 99% interval has one of
$2.58 \times 1 = 2.58$ cm. A higher confidence level gives a wider
interval. If you want high confidence and a narrow interval at the same
time, you need more data.

### How many more measurements does higher confidence take?

You want a margin of error of 1 cm on a quantity with a standard
deviation of 8 cm. For 95% confidence you need
$n = \left(\frac{1.96 \times 8}{1}\right)^2$, about 246 measurements.
For 99% confidence you need $\left(\frac{2.58 \times 8}{1}\right)^2$,
about 426.

Going from 95% to 99% therefore takes about three quarters more
measurements. The usual choice of 95% is only a convention. It goes back
to the statistician Ronald Fisher, who suggested 1 in 20 as a convenient
limit in the 1920s.

## What is the wrong way to interpret the interval?

It helps to look closely at the wrong version, because it sounds so
natural.

The wrong version is "there is a 95% probability that the true mean is
between 166 and 170 cm".

The method is a rule for making intervals, and the 95% says how often
the rule works in the long run. Once you have one interval in front of
you, nothing about it is random anymore. The true mean is a fixed
number, even though you do not know it, and it is either inside the
interval or outside it.

If you do want a probability for the true value itself, you need
**Bayesian statistics**, which starts from a prior probability and
updates it with the data.

## How do you make intervals for other quantities?

The same idea works for other quantities. Only the standard error
changes.

The confidence interval for a **proportion** is
$\hat{p} \pm z\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$. Here $\hat{p}$ is
the proportion in the sample, and the square root is its standard error.

### How do you calculate an interval for a proportion?

In a survey of 400 people, 236 say that they would accept a treatment.
The proportion is $\frac{236}{400} = 0.59$, and its standard error is
$\sqrt{\frac{0.59 \times 0.41}{400}} = \sqrt{0.000605} = 0.0246$. The
margin of error is $1.96 \times 0.0246 = 0.048$.

The 95% confidence interval runs from 0.542 to 0.638. You could report
it as "about 59% of people would accept the treatment, with a margin of
error of 5 percentage points".

The square root comes from the binomial distribution. In $n$ independent
trials the proportion of successes has mean $p$ and variance
$\frac{p(1-p)}{n}$.

## What happens when the sample is small?

The formulas above assume a large sample. With a small one you replace
$z$ with a value from Student's **t-distribution**, which has fatter
tails. The value depends on the number of **degrees of freedom**, which
is $n - 1$ here.

For $n = 10$ and 95% confidence the value is 2.26 instead of 1.96, so
the interval is about 15% wider.

## Where do the sciences need this?

In medicine, a clinical trial reports a confidence interval for the
difference between two treatments. If the interval does not contain
zero, the difference is unlikely to be the work of chance alone. You
also have to look at how large the difference is, because a real
improvement can still be too small to matter to a patient.

In physics, a measured value comes with its uncertainty, which is often
one standard error. A value without one is considered incomplete.

In chemistry, a calibration line has an uncertainty, and every
concentration that you read off the line carries that uncertainty with
it.

In ecology, an estimate of a wild population from marked animals often
has a very wide interval, because it depends on how many of the marked
ones happen to be caught again.

## Your turn

**A sample of 100 has a mean of 50 and a standard deviation of 10. What
is the 95% confidence interval for the population mean?** The standard
error is $\frac{10}{\sqrt{100}} = 1$, so the interval is $50 \pm 1.96$,
which runs from 48.04 to 51.96.

**What does a 95% confidence level actually mean?** If you repeated the
whole sampling procedure many times, about 95% of the resulting
intervals would contain the true value.

**How can you make a confidence interval narrower?** You can take a
larger sample, reduce the spread of the measurements, or accept a lower
confidence level.

**What is the margin of error for a 99% confidence interval with a
standard error of 2?** You multiply the standard error by the value for
99%, which gives $2.58 \times 2 = 5.16$.

**Why does a higher confidence level give a wider interval?** Because an
interval that has to be right more often must reach further out into the
tails of the normal curve.

## What to take away

A confidence interval is the estimate plus or minus a margin of error,
and the margin of error is a multiple of the standard error. The
confidence level tells you how often the method works in the long run,
and it does not give you a probability for one particular interval. For
the same data, higher confidence means a wider interval, and the way to
have both high confidence and a narrow interval is to collect more data.
