---
title: "The Scientific Project: Designing Fieldwork and Analyzing It"
level: 5
subject: geology
unit: "G"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Here is the whole method from end to end, from a question that can be answered to a conclusion that can be defended."
---
How do you run a scientific project from the first question to the
finished report? You choose a question that can be answered, decide in
advance what you will measure and how you will judge it, collect the
data by a fixed routine, analyze it with its uncertainty, and write it
up so that others can check it.

## What tests must the project question meet?

A project starts with a question, and the question has to pass four
tests.

It must be **answerable**, which means that some observation would settle it.

It must be **falsifiable**, which means that some observation would count against it.

It must be **bounded**, which means that it says where, when and which
property.

It must be **feasible**, which means that the budget, the time and the
access allow it to be answered.

The most common failure is a question without bounds. The most expensive
one is a question that is not feasible, because the money is spent
before anyone finds out.

## What components make up the design?

The design has three parts, and the third is the one that is most often
skipped.

The **sampling design** says what will be observed, where, how many
times and in what order. The number of observations comes from the
precision you need.

The **measurement protocol** says how each observation will be made,
step by step, so that different people work in the same way. They will
still differ a little, so some measurements are repeated by a second
person to show how much. The protocol is written before the fieldwork
starts.

The **analysis plan** says what the data will be compared with, what
would count as a result, and what would count as no effect. Writing it
down in advance keeps the answer from shaping the analysis.

## What happens during the fieldwork?

A routine, followed in the same way every day.

Every observation is recorded at the moment it is made, with the location, the time, the observer, the conditions and a reference to the photograph or the sample. Every sample is labeled in the field and cross-referenced to the notebook. Every day ends with a check that the day's records are complete, because a gap filled in from memory a week later is a guess.

The safety rules come first. Never work alone, stay off unstable ground,
watch the weather, and tell someone where you are going and when you
will be back.

## What steps does the analysis involve?

There are four, always in the same order.

The first is **quality control**, which means looking for errors before
looking for the answer. Check the copied numbers, the calibration of the
instruments, the repeated measurements and the blank samples, and follow
a rule set in advance for values that lie far from the rest.

The second is **descriptive statistics**: the number of observations,
the mean, the median, the standard deviation, the range and the shape of
the distribution.

The third is the **comparison** with the prediction or the model, as the
analysis plan laid it out.

The fourth is the **uncertainty**. It has several sources, which are the
measurement, the sampling and the model, and each one has to be
estimated separately.

### How does precision determine the sample size?

The number of observations needed to find a mean to within a given error
is

$$
n = \left(\frac{z\sigma}{E}\right)^2
$$

$z$ is the number of standard deviations for the confidence level, $\sigma$ is the standard deviation of the population, and $E$ is the error that will be tolerated.

### How many clasts do you need to measure?

Suppose you want the mean diameter of the clasts in a conglomerate to
within 2 millimeters, with 95 percent confidence, so $z = 1.96$. A pilot
study of 12 clasts gives a standard deviation of 8 millimeters.

$n = (1.96 \times 8/2)^2 = (7.84)^2 = 61.5$, so 62 clasts.

For a tolerance of 1 millimeter,
$n = (1.96 \times 8/1)^2 = (15.68)^2 = 246$ clasts, which is four times
the work for half the error.

If the pilot had given 4 millimeters, then
$n = (1.96 \times 4/2)^2 = (3.92)^2 = 15.4$, and 16 clasts would have
been enough. The result depends that strongly on the standard deviation,
and a value from only 12 clasts is uncertain. The true one could be 30
percent lower or 70 percent higher, so it is wise to measure more clasts
than the formula asks for.

### How do you calculate the standard error and the confidence interval?

The standard error of the mean is

$$
\text{SE} = \frac{\sigma}{\sqrt{n}}
$$

With $\sigma = 8$ and $n = 62$, $\text{SE} = 8/\sqrt{62} = 8/7.874 = 1.02$ millimeters.

The 95 percent confidence interval on the mean is then the mean plus or minus $1.96 \times \text{SE}$, which is the mean plus or minus 2.0 millimeters, as designed.

That agreement is built in, because both calculations use the standard
deviation from the pilot. The real check comes after the fieldwork, with
the standard deviation of all 62 clasts. If it turns out to be 10
millimeters, the interval is plus or minus
$1.96 \times \frac{10}{\sqrt{62}} = 2.5$ millimeters, and the report has
to say that the target was missed.

## What goes into the report?

The report has one job, to let a reader check the work.

Most reports follow the same order. The **abstract** gives the question,
the method, the result and the conclusion in one paragraph. The
**introduction** explains the question, why it matters and what is
already known. The **methods** give enough detail for someone else to
repeat the work. The **results** show what was measured, with its
uncertainty, and the **discussion** says what it means and how it could
be wrong.

The **conclusion** states what was found, and it claims nothing that the
results have not already supported. Ideas that go further belong in the
discussion, clearly labeled as ideas.

The same errors keep coming back. One is **overgeneralization**, from a
local study to a whole region or the whole planet. Another is **causal
overreach**, claiming a cause that the data allow but do not show. A
third is **taking absence of evidence for evidence of absence**, and a
fourth is **burying the uncertainty** in a footnote.

The last one is **leaving out a null result**, a result that shows no
clear effect. A null result does not prove that the idea was wrong,
because the study may have been too small to see the effect. Others
still need to know about it, or they will hear only about the studies
that found something.

## Your turn

**What are the four tests that a project question must pass?** It must
be answerable, falsifiable, bounded and feasible within the budget, the
time and the access.

**Why is the analysis plan written before the fieldwork?** Because it
fixes in advance what would count as a result and what would count as no
effect, so the answer cannot shape the analysis.

**How many observations do you need to find a mean to within 3 units,
with 95 percent confidence, when the standard deviation is 10 units?**
$n = (1.96 \times 10/3)^2 = (6.53)^2 = 42.7$, so 43 observations are
enough.

**What is the standard error of the mean for a standard deviation of 12
units and a sample of 64?** It is
$\frac{12}{\sqrt{64}} = \frac{12}{8} = 1.5$ units, so the 95 percent
interval is about plus or minus 2.9 units.

**Why should a null result be reported?** Because others will otherwise
hear only about the studies that found something. It tells them that no
clear effect was detected, even though it does not prove that there is
none.

## What to take away

A project runs in five stages. The question has to be answerable,
falsifiable, bounded and feasible. The design fixes the sampling, the
measurements and the analysis in advance. The fieldwork follows a
routine in which everything is recorded on the spot. The analysis starts
with quality control and ends with the uncertainty, and the report lets
a reader check every step. The number of observations follows from the
precision you need, $n = (z\sigma/E)^2$, and the standard error,
$\sigma/\sqrt{n}$, gives the confidence interval. When the real data
vary more than the pilot did, the interval is wider than planned, and
the report says so. The errors to avoid are overgeneralization, causal
overreach, taking absence of evidence for evidence of absence, burying
the uncertainty and leaving out null results.
