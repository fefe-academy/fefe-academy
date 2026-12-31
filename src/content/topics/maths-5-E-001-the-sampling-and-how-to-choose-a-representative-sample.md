---
title: "Sampling and How to Choose a Representative Sample"
level: 5
subject: maths
unit: "H"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "You usually cannot measure everybody, so you measure a few. How you choose them decides whether the answer means anything."
---
How can sampling tell you about a whole population? If you choose the
people or things you measure at random, a small group can stand in for a
huge one. A well-run poll of about a thousand people can tell you what a
hundred million think to within a few percentage points. It only works
if you choose the group carefully.

Two things matter, the **sampling method** and the **sample size**. A
sample that is too small gives you a vague answer, and a large sample
chosen in the wrong way gives you a wrong one.

## What are the population and the sample?

The **population** is the whole group you want to know about, and the
**sample** is the part of it that you actually measure. A **parameter**
is a number that describes the population, such as its mean. A
**statistic** is the matching number worked out from the sample.
Inference is about how close the statistic is likely to be to the
parameter.

A **census** measures everyone, so nothing depends on the luck of the
draw. It is often too expensive or too slow, though, and sometimes it is
impossible. If you test how long batteries last by running them flat,
you cannot test every battery and still sell them.

## What are the different ways of sampling?

There are several **sampling methods**, and the most important
difference between them is whether chance decides who gets into the
sample.

In **simple random sampling**, every member of the population has the
same chance of being chosen, and so does every possible group of the same size. A computer usually makes the draw.

In **systematic sampling**, you take every $k$th member from a list,
starting at a random point. It is easy to do. It goes wrong if the list
has a hidden pattern with the same spacing, because the sample then
picks up the pattern.

In **stratified sampling**, you divide the population into groups and
take a random sample from each one in proportion to its size. It is the
method to use when the groups are likely to differ from each other,
because it makes sure that every one of them is properly represented.

In **cluster sampling**, you divide the population into many small
groups, such as city blocks, choose some of the blocks at random, and
measure everyone in them. It is cheaper, and usually less precise,
because people who live close together tend to be alike.

In **voluntary response sampling**, people decide for themselves whether
to answer, as in an open poll on a news site. It is almost always
biased, because the people with the strongest opinions are the most
likely to reply. Professional opinion polls do not work like that. They
choose or weight their samples carefully, and they report a margin of
error.

### How do you divide up a stratified sample?

A company has 600 employees, 480 in its factories and 120 in its
offices, and it wants a sample of 100 people. In proportion, that is
$\frac{480}{600} \times 100 = 80$ people from the factories and
$\frac{120}{600} \times 100 = 20$ from the offices.

The sample then has exactly the same mix as the company. A simple random
sample of 100 would also be right on average, but by chance it might
contain 75 factory workers and 25 office workers. That is random error,
which evens out over many samples. Fixing the proportions removes it, so
the estimate is more precise.

## What are the sources of bias?

**Bias** is an error that pushes every sample in the same direction. It
does not shrink as the sample grows, and that makes it more dangerous
than random error.

**Selection bias** happens when the method of choosing favors some
members over others. **Non-response bias** happens when the people who
do not answer differ from the people who do. **Response bias** happens
when people give inaccurate answers, for example about income, drug use
or politics. **Measurement bias** happens when the instrument itself is
off, such as a scale that always reads 100 grams too much.

A bigger sample does not fix bias. A thousand biased answers cluster
tightly around the wrong value, so they look more convincing than ten,
and they are no closer to the truth.

### How much difference can missing answers make?

A survey asks 1,000 people how many hours they sleep each night. The 900
who reply average 6.2 hours. A follow-up reaches the other 100 and finds
that they average 8.1 hours. The average for everyone is
$\frac{900 \times 6.2 + 100 \times 8.1}{1{,}000} = 6.39$ hours, so the
first result was about 0.2 hours too low.

## How large should the sample be?

It depends on how precise you want to be and on how much the population
varies. Both of them enter through the **standard error**, which tells
you how far a sample mean typically lies from the true mean.

The standard error of the sample mean is:

$$
\text{SE}(\bar{x}) = \frac{s}{\sqrt{n}}
$$

Here $s$ is the standard deviation of the sample and $n$ is the sample
size. The error falls as the **square root** of the sample size, so to
halve it you need four times as many measurements.

### How do you work out the sample size needed?

You want to estimate the mean time that people spend watching television
each day, with a standard error of 0.5 hours. The standard deviation is
about 1.5 hours. The standard error is $\frac{1.5}{\sqrt{n}}$, and
setting it to 0.5 gives $\sqrt{n} = 3$, so $n = 9$. A rough estimate is
cheap.

A standard error of 0.25 hours takes $n = 36$, and a standard error of
0.05 hours takes $n = 900$. High precision is what costs a lot.

## Where do the sciences need this?

In medicine, every clinical trial studies a sample, and its size is
fixed before the trial starts. A **power calculation** makes sure that
the trial is large enough to detect an effect worth having.

In ecology, biologists estimate the size of a wild population by **mark
and recapture**. They catch some animals, mark them and let them go. If
a tenth of the animals in a second catch carry the mark, the first catch
was probably about a tenth of the whole population.

In quality control, parts are often taken from a production line at
regular intervals, which is systematic sampling. The interval must not
match the rhythm of the machine, or you might test parts from the same
mold every time.

In astronomy, observers often measure their targets in a random order.
If they always used the same order, a slow change in the sky or in the
instrument during the night could look like a real difference between
the stars.

## Your turn

**A measurement has a standard deviation of 1.2 hours. How large a
sample do you need for a standard error of 0.2 hours?** Setting
$\frac{1.2}{\sqrt{n}} = 0.2$ gives $\sqrt{n} = 6$, so you need a sample
of 36.

**Why is voluntary response sampling unreliable?** Because the people
who choose to answer usually differ from the people who do not, and a
larger sample does not remove that difference.

**In a population, 70% of the people are under 30. How many of them
belong in a stratified sample of 200?** The sample keeps the same
proportions, so it is $0.70 \times 200 = 140$ people.

**What is the standard error of a sample mean?** It is $\frac{s}{\sqrt{n}}$, the standard deviation of the sample divided by the square root of the sample size.

**Why does doubling the sample size only reduce the standard error by
about 30%?** Because the error is divided by $\sqrt{2}$, which is about
1.41, and that leaves about 71% of it.

## What to take away

A sample is a part of the population, and you use a statistic from the
sample to estimate a parameter of the whole. Choosing at random is what
makes the estimate fair. Bias pushes every sample in the same direction,
so a larger sample does not fix it. It can come from the way you choose,
from missing answers, from inaccurate answers or from the instrument.
The standard error falls as one over the square root of the sample size,
so high precision takes a lot of measurements.
