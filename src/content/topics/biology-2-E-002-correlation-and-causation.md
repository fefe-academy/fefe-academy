---
title: "Correlation and Causation"
level: 2
subject: biology
unit: "E"
order: 2
status: "available"
video: null
duration: null
cover: "Two things moving together is not the same as one causing the other. The statistics of association and the ways it lies to you."
---
And there is a famous story, probably apocryphal, about a hospital that noticed that patients who arrived by ambulance died more often than patients who walked in, and concluded that the ambulance was killing people.

And it is funny, and it is also the whole subject of this lesson.

## What a correlation says

And a **correlation** is a statistical relationship between two variables, and it says that they vary together, and it does not say why. And the standard measure is the **Pearson correlation coefficient**, $r$, and it runs from **-1** to **+1**, and zero means no linear relationship at all. And the calculation. And the formula is:

$$
r = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}}
$$

And what it does is measure how tightly the points cluster around a straight line, and the sign tells you the direction and the size tells you the tightness.

### Worked calculation: r from a small data set

And here is a set of measurements, and it is small enough to do by hand.

| Plant | Height (cm) | Leaf count |
| --- | --- | --- |
| 1 | 12 | 4 |
| 2 | 15 | 5 |
| 3 | 18 | 6 |
| 4 | 21 | 7 |
| 5 | 24 | 8 |

And the means are $\bar{x} = 18$ and $\bar{y} = 6$.

And the deviations from the mean are:

| Plant | $x - \bar{x}$ | $y - \bar{y}$ | product | $(x-\bar{x})^2$ | $(y-\bar{y})^2$ |
| --- | --- | --- | --- | --- | --- |
| 1 | -6 | -2 | 12 | 36 | 4 |
| 2 | -3 | -1 | 3 | 9 | 1 |
| 3 | 0 | 0 | 0 | 0 | 0 |
| 4 | 3 | 1 | 3 | 9 | 1 |
| 5 | 6 | 2 | 12 | 36 | 4 |
| **Sum** | | | **30** | **90** | **10** |

And so:

$$
r = \frac{30}{\sqrt{90 \times 10}} = \frac{30}{\sqrt{900}} = \frac{30}{30} = 1.00
$$

And a perfect positive correlation, and every point lies exactly on the line, which you can check, because the leaf count is exactly two thirds of the height.

And now a second set where the relationship is real but weaker, and the same table with the last plant changed so that its leaf count is 6 instead of 8.

And then the deviations are -6, -3, 0, 3, 6 for x and -2, -1, 0, 1, 0 for y, and the products are 12, 3, 0, 3, 0, summing to 18, and the squares are 36, 9, 0, 9, 36 for x and 4, 1, 0, 1, 0 for y, so:

$$
r = \frac{18}{\sqrt{90 \times 6}} = \frac{18}{\sqrt{540}} = \frac{18}{23.2} = 0.78
$$

And so the same underlying relationship, with one point moved, has fallen from 1.00 to 0.78. And $r^2$, and this is the number people quote and often misuse. And $r^2$ is the **coefficient of determination**, and in a simple linear regression it is the fraction of the variation in $y$ that is accounted for by the linear relationship with $x$. And so an $r$ of 0.78 gives an $r^2$ of 0.61, and 61 percent of the variation in leaf count is accounted for by height. And the crucial warning. And $r^2$ is only the fraction explained by a **linear** relationship, and two variables can be perfectly related by a curve and still have an $r$ near zero, and that is why the pear-shaped data set in the classic example has an $r$ of zero despite being unmistakably linked.

## The three ways a correlation lies

And and the first is the **confounder**, and it is the most common. And there is a third variable that causes both of the ones you are looking at.

And the classic example is **ice cream and drowning**. And ice cream sales correlate with drownings, and the reason is that both are driven by hot weather, and the heat is the confounder. And nobody sensible thinks eating ice cream causes drowning. And the second is **reverse causation**. And the correlation is real and the direction is backwards, and the classic case is the "crown prince of Denmark" study, in which a striking finding was that a large head circumference in Danish male infants predicted a later marriage, and the explanation was that tall, handsome men with big heads were more likely to marry Danish women, and those women would give birth to sons with big heads, and so the head size was inherited from the mother and was associated with the father's marriage by that route. And the third is **coincidence**, and with a large enough number of variables, spurious correlations appear everywhere. And there are famous examples, like the strong correlation between the number of unmarried women over 40 in a country and the consumption of margarine, and between the number of physicians and the divorce rate, and these are real correlations in the data and complete nonsense as causal claims.

## How to tell

And and there are checks.

And **temporality** is the one that is not negotiable. And the cause has to come before the effect, and a correlation with no time ordering cannot establish causation.

And **dose-response** is a strong clue, and if more of the exposure produces more of the effect, that is harder to explain away.

And **consistency** helps, and if the relationship shows up in different populations, in different places and at different times, it is more likely to be real.

And **biological plausibility** matters, and a mechanism makes a causal claim credible, and that is why the discovery that Helicobacter pylori causes stomach ulcers was a breakthrough, because there was a plausible mechanism. And the gold standard. And the **randomized controlled trial** is the design that settles it, because randomization balances confounders between the groups by chance, and if the trial is well run and adequately large, a difference between the groups can only be caused by the intervention. And when a trial is impossible. And you cannot randomly assign people to smoke, or to be exposed to a toxin, or to have a particular disease, and so for many questions about causes of harm the evidence has to come from observational studies, and that is where the confounding problem bites hardest. And **Mendelian randomization** is a clever modern answer to some of this. And if a gene is associated with a risk factor for sure, and the gene is not associated with the outcome except through that risk factor, then the gene can be used as a natural experiment, because the randomization happened at fertilization.

## The base rate problem

And and there is one more way data misleads that deserves its own section, and it is the one that breaks screening tests.

And imagine a disease that affects 1 in 10,000 people, and a test that is 99 percent accurate, meaning it catches 99 percent of cases and gives a false positive in 1 percent of healthy people.

And a million people are tested, and 100 of them have the disease, and 99 of those test positive, and 1 tests negative. And 999,900 people do not have the disease, and 1 percent of them, which is 9,999 people, test positive anyway.

And so out of the positives, the number who actually have the disease is:

$$
\frac{99}{99 + 9{,}999} = \frac{99}{10{,}098} = 0.0098 \approx 1\%
$$

And and so a test that is 99 percent accurate tells you almost nothing when you get a positive result, and the reason is the **base rate**, which is the prevalence in the population you tested.

And this is why the same test behaves differently in a high-risk group and a low-risk group, and why screening programs are designed around the prevalence in the population being screened.

## Your turn

**A: what does a Pearson correlation of -0.85 mean?** It means a strong negative linear relationship, so one variable tends to go up as the other goes down, and it says nothing about why.

**A: ice cream sales and drownings correlate strongly. What is the confounder?** Hot weather, which drives both ice cream sales and swimming, and so it produces the correlation without causing either.

**A: what is the difference between a correlation and a cause?** A correlation is a statistical relationship between two variables, and a cause is a mechanism that produces the relationship, and the second has to be established separately.

**A: a test is 99 percent sensitive and 99 percent specific, and the disease affects 1 in 1,000 people. Out of 1,000 people tested, how many are true positives?** 1 person has the disease and tests positive, and about 10 of the 999 healthy people also test positive, so about 11 positives of which 1 is real.

**A: why is $r^2$ better to quote than $r$?** Because it is on a scale from 0 to 1 and it directly gives the fraction of the variation in one variable that the linear relationship accounts for.

**A: what is the one thing a correlation must have before causation can even be considered?** Time order, with the cause coming before the effect.

## What to take away

A correlation of $r$ measures how tightly two variables vary together linearly, and $r^2$ gives the fraction of the variation that the linear relationship accounts for. And a correlation can be produced by a confounder, by reversed causation, or by coincidence, and the base rate problem shows that even a very accurate test can tell you almost nothing when the condition is rare. And the checks are time order, dose-response, consistency and plausibility, and the only design that settles it is the randomized controlled trial.
