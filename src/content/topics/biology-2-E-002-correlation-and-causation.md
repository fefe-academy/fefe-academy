---
title: "Correlation and Causation"
level: 2
subject: biology
unit: "E"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two things moving together is not the same as one causing the other. The statistics of association and the ways it lies to you."
---
Does correlation mean causation? It does not, because two
things can move together for other reasons. A famous story, probably invented, tells of a hospital that noticed that patients who arrived by ambulance
died more often than patients who walked in, and concluded that the
ambulances were killing people.

The missing piece is easy to see here, because people who come by
ambulance are sicker to begin with. This lesson is about finding the
missing piece when it is harder to see.

## What does a correlation tell us?

A **correlation** is a statistical relationship between two variables.
It says that they vary together, and it does not say why. The standard
measure is the **Pearson correlation coefficient**, $r$, which runs from
**−1** to **+1**, and zero means no linear relationship at all. The
formula is:

$$
r = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}}
$$

It measures how tightly the points cluster around a straight line. The
sign tells you the direction, and the size tells you how close the
points are to the line.

### How is r calculated from a small data set?

| Plant | Height (cm) | Leaf count |
| --- | --- | --- |
| 1 | 12 | 4 |
| 2 | 15 | 5 |
| 3 | 18 | 6 |
| 4 | 21 | 7 |
| 5 | 24 | 8 |

The means are $\bar{x} = 18$ and $\bar{y} = 6$.

The deviations from the mean are:

| Plant | $x - \bar{x}$ | $y - \bar{y}$ | Product | $(x-\bar{x})^2$ | $(y-\bar{y})^2$ |
| --- | --- | --- | --- | --- | --- |
| 1 | −6 | −2 | 12 | 36 | 4 |
| 2 | −3 | −1 | 3 | 9 | 1 |
| 3 | 0 | 0 | 0 | 0 | 0 |
| 4 | 3 | 1 | 3 | 9 | 1 |
| 5 | 6 | 2 | 12 | 36 | 4 |
| **Sum** | | | **30** | **90** | **10** |

$$
r = \frac{30}{\sqrt{90 \times 10}} = \frac{30}{\sqrt{900}} = \frac{30}{30} = 1.00
$$

That is a perfect positive correlation. Every point lies exactly on a
line, which you can check, because the leaf count is exactly one third
of the height.

Now take a second set where the relationship is weaker. It is the same
table with the last plant changed, so that its leaf count is 6 instead
of 8.

The mean leaf count is now 5.6. The deviations are −6, −3, 0, 3 and 6
for $x$ and −1.6, −0.6, 0.4, 1.4 and 0.4 for $y$. The products are 9.6,
1.8, 0, 4.2 and 2.4, which add up to 18. The squares of the $x$
deviations still add up to 90, and those of the $y$ deviations add up to
5.2, so:

$$
r = \frac{18}{\sqrt{90 \times 5.2}} = \frac{18}{\sqrt{468}} = \frac{18}{21.6} = 0.83
$$

One point has moved, and $r$ has fallen from 1.00 to 0.83.

People often quote $r^2$ as well, and it is easy to misuse. It is called
the **coefficient of determination**, and in a simple linear regression
it is the fraction of the variation in $y$ that the linear relationship
with $x$ accounts for. An $r$ of 0.83 gives an $r^2$ of 0.69, so 69
percent of the variation in leaf count is accounted for by height.

Both numbers describe only a **linear** relationship. Take $y = x^2$ for
values of $x$ from −3 to 3. The points form a U, $y$ depends completely
on $x$, and $r$ is zero. It is always worth plotting the points before
trusting the number.

## What are three ways a correlation lies?

The first is the **confounder**, and it is the most common. There is a third variable that causes both of the ones you are looking at.

The classic example is **ice cream and drowning**. Ice cream sales
correlate with drownings, and the reason is that hot weather drives
both. The heat is the confounder.

The second is **reverse causation**, where the relationship is real and
the direction is backward. Studies have found that people who stopped
smoking a short while ago die more often than people who carry on.
Stopping does not harm them. Many of them stopped because they were
already ill.

The third is **coincidence**. If you compare enough variables, some will
match by luck. From 2000 to 2009, the divorce rate in Maine followed the
amount of margarine eaten per person in the United States with an $r$ of
about 0.99, and nobody thinks that one caused the other.

## How can you tell if a correlation is causal?

There are several checks.

**Temporality** always has to hold. The cause has to come before the
effect, so a correlation with no time order cannot establish causation.

**Dose-response** is a strong clue, and if more of the exposure produces more of the effect, that is harder to explain away.

**Consistency** helps, and if the relationship shows up in different populations, in different places and at different times, it is more likely to be real.

**Biological plausibility** helps, because a known mechanism makes a
causal claim easier to believe. It can also mislead. For years doctors
resisted the idea that bacteria cause stomach ulcers, because it seemed
that nothing could live in stomach acid. Barry Marshall and Robin Warren
found *Helicobacter pylori* living there, and antibiotics cured the
ulcers.

The strongest design is the **randomized controlled trial**. Assigning
people to groups by chance balances the confounders, the known ones and
the unknown ones. If the trial is well run and large, a clear difference
between the groups most likely comes from the treatment. Luck can still
produce a difference, so results are reported with a measure of
uncertainty, and good trials are repeated.

Sometimes a trial is impossible. You cannot randomly assign people to
smoke or to be exposed to a toxin, so for many questions about causes of
harm the evidence has to come from observational studies, where
confounding is hardest to rule out.

**Mendelian randomization** is a clever way around part of this. Each
person receives gene variants at random at fertilization. If a variant
raises some risk factor and affects the outcome in no other way, it
works like a natural experiment. People with more C-reactive protein in
their blood have more heart attacks, for example. Gene variants that
raise the protein throughout life do not raise the risk, so the protein
is a sign of trouble and not the cause of it.

## What is the base rate problem?

Data can also mislead in another way, and this one matters most for
screening tests.

Imagine a disease that affects 1 in 10,000 people, and a test that is 99 percent accurate, meaning it catches 99 percent of cases and gives a false positive in 1 percent of healthy people.

Suppose a million people are tested. Of those, 100 have the disease, and 99 of them test positive while 1 tests negative. The other 999,900 people do not have the disease, and 1 percent of them, which is 9,999 people, test positive anyway.

Out of the positives, the number who actually have the disease is:

$$
\frac{99}{99 + 9{,}999} = \frac{99}{10{,}098} = 0.0098 \approx 1\%
$$

Only about 1 percent of the people with a positive result have the
disease, even though the test is 99 percent accurate. The reason is the
**base rate**, which is how common the disease is in the population you
tested.

This is why the same test behaves differently in a high-risk group and a low-risk group, and why screening programs are designed around the prevalence in the population being screened.

## Your turn

**What does a Pearson correlation of −0.85 mean?** It means a strong
negative linear relationship, so one variable tends to go up as the
other goes down, and it says nothing about why.

**Ice cream sales and drownings correlate strongly. What is the confounder?** Hot weather, which drives both ice cream sales and swimming. The two rise together although neither one causes the other.

**What is the difference between a correlation and a cause?** A correlation is a statistical relationship between two variables. A cause is a mechanism that produces the relationship, and it has to be established separately.

**A test is 99 percent sensitive and 99 percent specific, and a disease
affects 1 in 1,000 people. If 1,000 people are tested, how many of the
positive results are real?** About 1 out of 11. One person has the
disease and tests positive, and about 10 of the 999 healthy people also
test positive.

**What does $r^2$ tell you that $r$ does not say directly?** The
fraction of the variation in one variable that the linear relationship
accounts for. An $r$ of −0.85 gives an $r^2$ of 0.72, or 72 percent. The
sign is lost, so you still need $r$ to know the direction.

## What to take away

The correlation coefficient $r$ measures how tightly two variables
follow a straight line together, and $r^2$ gives the fraction of the
variation that the line accounts for. A correlation can come from a
confounder, from reversed causation or from coincidence. The base rate
problem shows that a positive result from a very accurate test can still
be wrong most of the time when the condition is rare. The checks are
time order, dose-response, consistency and plausibility, and the
strongest design is the randomized controlled trial.
