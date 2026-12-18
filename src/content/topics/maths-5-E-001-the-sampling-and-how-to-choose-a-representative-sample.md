---
title: "The Sampling and How to Choose a Representative Sample"
level: 5
subject: maths
unit: "E"
order: 1
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "You cannot measure everybody, so you measure some. How you pick that some determines whether the answer means anything."
---
How can sampling tell you about a whole population? Most of the numbers reported about the world come from a **sample** rather than a complete census: a poll of a thousand people tells you something about a hundred million, and the whole of statistics is about how to make that leap honestly.

The leap has two halves, and they are the **sampling method** and the **sample size**. A beautiful sample of the wrong size gives you a wrong answer, and a big sample of the wrong kind gives you a wrong answer too.

## What are the population and the sample?

The **population** is the whole group you want to know about, and the **sample** is the group you actually measured. The **parameter** is the number about the population, like its mean, and the **statistic** is the number you computed from the sample, and the whole of inference is about how well the statistic estimates the parameter.

A **census** measures everyone, and it is the most accurate thing available and it is often too expensive or too slow, and that is why sampling exists.

## What are the different ways of sampling?

There are several **sampling methods**, and they differ in one crucial respect: whether the members of the sample were chosen in a way that could have produced a biased result.

**Simple random sampling** means every member of the population had an equal chance of being chosen, and that is the gold standard. It can be done with a lottery, or with a computer, or with a random number generator.

**Systematic sampling** means taking every $k$th member from a list, and it is easy and it is dangerous, because if the list has a hidden periodic structure the sample inherits it.

**Stratified sampling** means dividing the population into groups and sampling from each group in proportion, and it is the method to use when the population has distinct subpopulations that would otherwise be underrepresented.

**Cluster sampling** means dividing the population into groups and sampling whole groups, and it is cheaper but less precise.

**Voluntary response sampling**, where people choose whether to respond, is the one that is almost always biased, and that is why opinion polls are the most unreliable numbers in the news.

### How do you calculate stratified sampling?

A school has 600 students, of whom 480 are in the sciences and 120 in the arts, and it wants a sample of 100. The proportional allocation gives $\frac{480}{600} \times 100 = 80$ from the sciences and $\frac{120}{600} \times 100 = 20$ from the arts.

That guarantees the sample has the same mix as the population, and if you sampled at random instead you might get 70 and 30, and then the average score of the sample would be biased toward whichever group is larger.

## What are the sources of bias?

**Bias** is a systematic error that does not average away as the sample grows, and it is far more dangerous than random error.

The sources are worth listing. **Selection bias** happens when the method of choosing favors some members. **Non-response bias** happens when the people who do not respond differ from the people who do. **Response bias** happens when people answer inaccurately, which happens with questions about income, drug use and politics. **Measurement bias** happens when the instrument is calibrated wrong.

The important thing about bias is that a bigger sample does not fix it. A thousand biased answers are exactly as wrong as ten.

### How do you calculate non-response bias?

A survey of 1000 people on their weekly hours of sleep finds an average of 6.2 hours, and then a follow-up of the 100 who did not reply finds that they sleep 8.1 hours on average. If the non-responders are included the true average is closer to $\frac{900 \times 6.2 + 100 \times 8.1}{1000} = 6.39$ hours, and the survey as it stands is understating by nearly a fifth of an hour.

## How large should the sample be?

The size is governed by how precise you want to be and how much the population varies, and the two enter through the **standard error**.

The standard error of the sample mean is:

$$
\text{SE}(\bar{x}) = \frac{s}{\sqrt{n}}
$$

Where $s$ is the sample standard deviation and $n$ is the sample size. The important consequence is that the error falls as the **square root** of the sample size, and so to halve the error you need four times as many samples.

### How do you work out the sample size needed?

You want the standard error of a mean to be 0.5 hours, and the population standard deviation is about 1.5 hours. The standard error is $\frac{1.5}{\sqrt{n}}$, and setting that to 0.5 gives $\sqrt{n} = 3$, so $n = 9$. That is a surprisingly small number, and it is a sign of how hard it is to estimate a mean accurately.

If you wanted the error to be 0.25 hours then $n = 36$.

## Where do the sciences need this?

In medicine every drug trial is a sampling problem, and the sample size is decided before the trial starts by a power calculation.

In ecology the population of a species is estimated by **mark and recapture**, and that is a sampling method with a correction for the animals that were never caught.

In quality control the samples come off a production line at regular intervals, which is systematic sampling, and the interval has to be chosen so that the sampling does not lock onto the period of the machine.

In astronomy the same problem appears with observing stars, and the standard answer is to randomize the order of the observations rather than to observe them in a neat sequence.

## Your turn

**A researcher wants the number of hours a student spends studying to be estimated to within 0.2 hours, and the standard deviation is 1.2 hours. How large a sample is needed?** The standard error is $\frac{1.2}{\sqrt{n}} = 0.2$, so $\sqrt{n} = 6$ and $n = 36$.

**Why is voluntary response sampling unreliable?** Because the people who choose to answer differ systematically from those who do not, and that difference does not average out with a larger sample.

**A population has 70% under 30 years old. In a stratified sample of 200, how many of that group are included?** It is $\frac{70}{100} \times 200 = 140$.

**What is the standard error of a sample mean?** It is $\frac{s}{\sqrt{n}}$, the standard deviation of the sample divided by the square root of the sample size.

**Why does doubling the sample size only reduce the error by about 30%?** Because the error falls as one over the square root of $n$, and $\sqrt{2}$ is about 1.41.

## What to take away

A sample is a subset of the population and the statistic estimates the parameter, and the sampling method decides whether the estimate is honest. Bias is a systematic error that a larger sample does not fix, and it comes from selection, non-response, response and measurement. The standard error falls as one over the square root of the sample size, which is why large samples are expensive.
