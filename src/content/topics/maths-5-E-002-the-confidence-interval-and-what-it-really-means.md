---
title: "The Confidence Interval and What It Really Means"
level: 5
subject: maths
unit: "E"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A range of plausible values instead of one number. And what it means is subtler than most people think, and getting it right is the point."
---
And when you estimate a mean from a sample, you should not report the estimate alone, because the estimate is never exact. And what you report instead is an interval, and the interval is the honest form of the answer.

And a **confidence interval** is a range of values that is calculated from the sample and that contains the true value with a stated degree of confidence. And the degree of confidence is called the **confidence level**, and 95% is the usual choice.

## Building the interval

And for a large enough sample the confidence interval for a population mean is:

$$
\bar{x} \pm z \frac{s}{\sqrt{n}}
$$

And $z$ is the number you get from the standard normal distribution for your confidence level. And for 95% confidence $z = 1.96$, and for 99% confidence $z = 2.58$, and for 90% confidence $z = 1.645$.

And the quantity $z\frac{s}{\sqrt{n}}$ is called the **margin of error**, and it is the half-width of the interval.

### Worked calculation: a confidence interval

And you want the mean height of 64 students, and the sample mean is 168 cm and the sample standard deviation is 8 cm.

And the standard error is $\frac{8}{\sqrt{64}} = \frac{8}{8} = 1$ cm, and the margin of error at 95% confidence is $1.96 \times 1 = 1.96$ cm.

And so the confidence interval is $168 \pm 1.96$, which is from 166.0 cm to 170.0 cm.

And the check is sensible. And a sample of 64 students pins the mean down to about 2 cm, and a sample of 6400 would pin it down to about 0.2 cm.

## What the confidence level really means

And here is the part that most people get wrong, and it is worth being precise about.

And a 95% confidence interval does **not** mean there is a 95% chance that the true mean lies in this particular interval. And the interval you have computed is already fixed, and it either contains the true value or it does not.

And what 95% confidence means is this: **if you repeated the whole sampling procedure many times and computed an interval each time, about 95% of those intervals would contain the true value.**

And it is a statement about the procedure, not about this one interval. And that is why the method is called a confidence procedure and why the interval itself is best written as "we are 95% confident that the true mean lies between 166 and 170 cm".

### Worked calculation: seeing the long-run meaning

And you take 100 samples of 64 students and compute a 95% interval for each one. And the true mean is 168 cm. And if the method is right, about 95 of those 100 intervals will contain 168 and about 5 will miss it entirely.

And the 5 that miss are not failures of the method. And they are the price of being wrong 5% of the time, and that is the trade you have accepted by choosing 95% rather than 99.9%.

## Changing the confidence level

And there is a trade-off, and it is worth seeing it in numbers.

And with the sample above, a 90% interval has margin of error $1.645 \times 1 = 1.65$ cm, and a 99% interval has margin of error $2.58 \times 1 = 2.58$ cm. And so a higher confidence level gives a wider interval, and a narrower one requires more data.

### Worked calculation: the width trade-off

And you want a margin of error of 1 cm on a quantity with standard deviation 8 cm. And the sample size needed for 95% confidence is $n = \left(\frac{1.96 \times 8}{1}\right)^2 = 246$, and for 99% it is $\left(\frac{2.58 \times 8}{1}\right)^2 = 426$.

And so going from 95% to 99% confidence nearly doubles the number of measurements you need, which is why 95% is the default.

## The interpretation, one more time

And it is worth saying the wrong interpretation out loud, because hearing it is the best way to recognize it.

And the wrong version goes like this: "there is a 95% probability that the true mean is between 166 and 170 cm." And that is not what the method delivers, and there is a reason.

And the reason is that the method is a rule for making intervals, and the rule has a long-run behavior. And the particular interval in front of you is one draw from that rule, and it either contains the true value or it does not, and there is no probability about that once the interval is fixed.

And this distinction is not pedantry. And it matters because the wrong version encourages you to update your belief about a particular interval after the fact, which the method does not license, and the right version tells you what you can actually rely on: that the procedure is right 95% of the time.

## Intervals for other quantities

And the same idea works for other things, and the formula changes a little.

And a confidence interval for a **proportion** is $\hat{p} \pm z\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$, and it uses the same margin-of-error structure with a different standard error.

### Worked calculation: an interval for a proportion

And in a survey of 400 people, 236 say they would accept a treatment. And the proportion is $\frac{236}{400} = 0.59$, and the standard error is $\sqrt{\frac{0.59 \times 0.41}{400}} = \sqrt{0.000605} = 0.0246$, and the margin of error is $1.96 \times 0.0246 = 0.048$.

And so the 95% confidence interval for the true proportion is from 0.542 to 0.638, and you can report that as "between 54% and 64% of people would accept the treatment".

And the proportion of a binomial has mean $p$ and variance $\frac{p(1-p)}{n}$, and that is the same formula appearing again.

## When the sample is small

And the formula above assumes a large sample. And for small samples the $z$ value is replaced by a value from Student's **t-distribution**, which has fatter tails, and the number of degrees of freedom is $n - 1$.

And the t-value depends on both the confidence level and the sample size, and for $n = 10$ and 95% confidence the t-value is 2.26 rather than 1.96, and the interval is correspondingly wider.

## Where the sciences need this

And in medicine a clinical trial reports a confidence interval for the difference between treatments, and whether that interval excludes zero is what decides whether the treatment worked.

And in physics the uncertainty attached to a measured quantity is usually a standard error, and reporting a value without one is considered incomplete.

And in chemistry a calibration curve gives an uncertainty band, and a concentration read off the curve carries that uncertainty with it.

And in ecology the confidence interval on an estimated population size tells you how much the estimate could be off, and that interval is usually wider than people expect, because mark and recapture is a noisy method.

## Your turn

**A sample of 100 has a mean of 50 and a standard deviation of 10. What is the 95% confidence interval for the population mean?** The standard error is $\frac{10}{\sqrt{100}} = 1$, so the interval is $50 \pm 1.96$, which is 48.04 to 51.96.

**What does a 95% confidence level actually mean?** That if the whole sampling procedure were repeated many times, about 95% of the resulting intervals would contain the true value.

**How would you make the interval narrower?** By taking a larger sample, or by accepting a lower confidence level, or by reducing the spread of the measurements.

**What is the margin of error for a 99% confidence interval with a standard error of 2?** It is $2.58 \times 2 = 5.16$.

**Why is a wider interval the price of higher confidence?** Because a higher confidence level requires capturing a larger share of the probability distribution, and the tails of the normal curve hold the extra probability.

## What to take away

A confidence interval is the estimate plus or minus a margin of error, and the margin of error is a multiple of the standard error. And the confidence level is a long-run property of the method, not a probability about one interval. And a higher confidence level means a wider interval and more data, and that trade-off is the whole design decision.
