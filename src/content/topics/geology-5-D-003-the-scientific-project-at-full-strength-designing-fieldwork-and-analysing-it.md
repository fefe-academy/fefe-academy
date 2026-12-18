---
title: "The Scientific Project: Designing Fieldwork and Analyzing It"
level: 5
subject: geology
unit: "D"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "The last lesson is the whole method end to end, from a question that can be answered to a conclusion that can be defended."
---
What does this last lesson do? It ties everything together, and it is not a summary of the course. It is the complete procedure, from the first question to the last sentence of the report, and it is designed to be used.

## What tests must the project question meet?

The first deliverable of a geological project is a question, and it has to meet four tests.

It must be **answerable**, which means that some observation would settle it.

It must be **falsifiable**, which means that some observation would count against it.

It must be **bounded**, which means it says where and when and which property.

It must be **feasible**, which means the budget, the time and the access will actually allow it to be answered.

The most common failure is the unbounded question, and the most expensive failure is the infeasible one.

## What components make up the design?

The design has three components, and the third is the one that is usually skipped.

The **sampling design** says what will be observed, where, how many, and by what protocol. The number of observations comes from the required precision.

The **measurement protocol** says how each observation will be made, and it has to be precise enough that two different people would get the same answer, and it has to be written down before the fieldwork, not invented afterwards.

The **analysis plan** says what the data will be compared against, and what would count as a result, and what would count as a null result. Writing that down in advance is what protects the analysis from being shaped by the result.

## What does the fieldwork phase involve?

The fieldwork itself is a routine, and the routine is the point.

Every observation is recorded at the moment it is made, with the location, the time, the observer, the conditions and a reference to the photograph or the sample. Every sample is labeled in the field and cross-referenced to the notebook. Every day ends with a check that the day's records are complete, because a gap filled in from memory a week later is a guess.

The safety rules are not optional, and they are not a formality either. The ground is the hazard, and the rules about not working alone, about not going onto unstable ground, and about the weather are what make the fieldwork produce data rather than an accident.

## What steps does the analysis involve?

The analysis is where the discipline is.

The first step is **quality control**, and it means looking for the errors before looking for the answer. It means checking the transcriptions, the instrument calibrations, the duplicates, the outliers and the blank samples, and it means deciding in advance whether an outlier is discarded or explained.

The second step is the **descriptive statistics**: the number of observations, the mean, the standard deviation, the median, the range and the distribution.

The third step is the **comparison** with the model or the prediction.

The fourth step is the **uncertainty**, and it must include the measurement uncertainty, the sampling uncertainty and the model uncertainty, and they are not interchangeable.

### How does precision determine the sample size?

Here is the calculation that connects the design to the fieldwork.

$$
n = \left(\frac{z\sigma}{E}\right)^2
$$

$z$ is the number of standard deviations for the confidence level, $\sigma$ is the standard deviation of the population, and $E$ is the error that will be tolerated.

### How do you work through the sample size calculation?

Suppose you are measuring the mean clast diameter in a conglomerate, and a pilot study of 12 clasts gives a standard deviation of 8 millimeters, and you want the mean to within 2 millimeters at 95 percent confidence, so $z = 1.96$.

$n = (1.96 \times 8/2)^2 = (7.84)^2 = 61.5$, so 62 clasts.

Now the question that a good design answers: what if the tolerance is 1 millimeter? $n = (1.96 \times 8/1)^2 = (15.68)^2 = 246$, so 246 clasts, which is four times the work for half the error.

What if the pilot standard deviation had been 4 millimeters rather than 8? $n = (1.96 \times 4/2)^2 = (3.92)^2 = 15.4$, so 16 clasts. The standard deviation from the pilot is the most influential number in the design, and it is the one most worth measuring well.

### How are standard error and confidence interval calculated?

The standard error of the mean is

$$
SE = \frac{\sigma}{\sqrt{n}}
$$

With $\sigma = 8$ and $n = 62$, $SE = 8/\sqrt{62} = 8/7.874 = 1.02$ millimeters.

The 95 percent confidence interval on the mean is then the mean plus or minus $1.96 \times SE$, which is the mean plus or minus 2.0 millimeters, as designed.

The check is that the interval half-width must equal the tolerance $E$, because that is what the design was for. $1.96 \times 1.02 = 2.0$. The design and the result agree.

## What does the report phase involve?

The report has one job, which is to let a reader check the work.

The structure is standard. The **abstract** states the question, the method, the result and the conclusion in a paragraph. The **introduction** gives the question, the reason it matters and the state of knowledge. The **methods** give enough detail that the work could be repeated.

The **conclusion** states what was found, and it is the only place a claim should appear that has not already been supported by the results.

The errors that recur are worth naming. **Over-generalization** from a local study to a regional or global claim. **Causal overreach**, asserting a mechanism that the data are consistent with but do not demonstrate. **Confusing absence of evidence with evidence of absence.** **Burying the uncertainty** in a footnote instead of the results.

One more, and it is the most damaging. **Not reporting the null result**, which is the result that the hypothesis was wrong, and which is the one that makes the other results credible.

## Your turn

**What are the four tests a geological question must pass?** Answerable, falsifiable, bounded and feasible.

**Why is the analysis plan written before the fieldwork?** Because it specifies in advance what would count as a result and what would count as a null, which is what stops the analysis from being shaped by the answer.

**Calculate the sample size needed to estimate a mean to within 3 units when the standard deviation is 12 units and the confidence is 95 percent?** $n = (1.96 \times 12/3)^2 = (7.84)^2 = 61.5$, so 62.

**Calculate the standard error of the mean for a standard deviation of 12 and a sample of 62?** $SE = 12/\sqrt{62} = 12/7.874 = 1.52$ units.

**Why is reporting a null result important?** Because it is the result that the hypothesis was wrong, and it is what makes the positive results credible, and suppressing it is what destroys trust in the whole report.

## What to take away

The complete method runs in five phases: a question that is answerable, falsifiable, bounded and feasible; a design with a sampling design, a measurement protocol and an analysis plan written down in advance; fieldwork done to a routine with everything recorded at the moment it is observed; an analysis that starts with quality control and reports the uncertainty; and a report that lets a reader check every step. The sample size follows from the required precision, $n = (z\sigma/E)^2$, and the pilot standard deviation is the most influential number in the design. The standard error of the mean, $\sigma/\sqrt{n}$, is what the confidence interval is built from, and the design and the result have to agree. The recurring errors are over-generalization, causal overreach, treating absence of evidence as evidence of absence, burying the uncertainty, and not reporting the null result, which is the one that makes the rest credible.
