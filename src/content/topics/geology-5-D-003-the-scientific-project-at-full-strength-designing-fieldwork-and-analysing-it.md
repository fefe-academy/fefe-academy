---
title: "The Scientific Project at Full Strength: Designing Fieldwork and Analysing It"
level: 5
subject: geology
unit: "D"
order: 3
status: "available"
video: null
duration: null
cover: "The last lesson is the whole method end to end, from a question that can be answered to a conclusion that can be defended."
---
This is the last lesson, and it is the one that ties everything together. And it is not a summary of the course. And it is the complete procedure, from the first question to the last sentence of the report, and it is designed to be used.

## Phase one: the question

And the first deliverable of a geological project is a question, and it has to meet four tests.

And it must be **answerable**, which means that some observation would settle it.

And it must be **falsifiable**, which means that some observation would count against it.

And it must be **bounded**, which means it says where and when and which property.

And it must be **feasible**, which means the budget, the time and the access will actually allow it to be answered.

And the most common failure is the unbounded question, and the most expensive failure is the infeasible one.

## Phase two: the design

And the design has three components, and the third is the one that is usually skipped.

And the **sampling design** says what will be observed, where, how many, and by what protocol. And the number of observations comes from the required precision.

And the **measurement protocol** says how each observation will be made, and it has to be precise enough that two different people would get the same answer, and it has to be written down before the fieldwork, not invented afterwards.

And the **analysis plan** says what the data will be compared against, and what would count as a result, and what would count as a null result. And writing that down in advance is what protects the analysis from being shaped by the result.

## Phase three: the fieldwork

And the fieldwork itself is a routine, and the routine is the point.

And every observation is recorded at the moment it is made, with the location, the time, the observer, the conditions and a reference to the photograph or the sample. And every sample is labeled in the field and cross-referenced to the notebook. And every day ends with a check that the day's records are complete, because a gap filled in from memory a week later is a guess.

And the safety rules are not optional, and they are not a formality either. And the ground is the hazard, and the rules about not working alone, about not going onto unstable ground, and about the weather are what make the fieldwork produce data rather than an accident.

## Phase four: the analysis

And the analysis is where the discipline is.

And the first step is **quality control**, and it means looking for the errors before looking for the answer. And it means checking the transcriptions, the instrument calibrations, the duplicates, the outliers and the blank samples, and it means deciding in advance whether an outlier is discarded or explained.

And the second step is the **descriptive statistics**: the number of observations, the mean, the standard deviation, the median, the range and the distribution.

And the third step is the **comparison** with the model or the prediction.

And the fourth step is the **uncertainty**, and it must include the measurement uncertainty, the sampling uncertainty and the model uncertainty, and they are not interchangeable.

### Worked calculation: the sample size for a given precision

And here is the calculation that connects the design to the fieldwork.

$$
n = \left(\frac{z\sigma}{E}\right)^2
$$

And $z$ is the number of standard deviations for the confidence level, $\sigma$ is the standard deviation of the population, and $E$ is the error that will be tolerated.

### Worked calculation

And suppose you are measuring the mean clast diameter in a conglomerate, and a pilot study of 12 clasts gives a standard deviation of 8 millimeters, and you want the mean to within 2 millimeters at 95 percent confidence, so $z = 1.96$.

And $n = (1.96 \times 8/2)^2 = (7.84)^2 = 61.5$, so 62 clasts.

And now the question that a good design answers: what if the tolerance is 1 millimeter? And $n = (1.96 \times 8/1)^2 = (15.68)^2 = 246$, so 246 clasts, which is four times the work for half the error.

And what if the pilot standard deviation had been 4 millimeters rather than 8? And $n = (1.96 \times 4/2)^2 = (3.92)^2 = 15.4$, so 16 clasts. And so the standard deviation from the pilot is the most influential number in the design, and it is the one most worth measuring well.

### Worked calculation: the standard error and the confidence interval

And the standard error of the mean is

$$
SE = \frac{\sigma}{\sqrt{n}}
$$

And with $\sigma = 8$ and $n = 62$, $SE = 8/\sqrt{62} = 8/7.874 = 1.02$ millimeters.

And the 95 percent confidence interval on the mean is then the mean plus or minus $1.96 \times SE$, which is the mean plus or minus 2.0 millimeters, as designed.

And the check is that the interval half-width must equal the tolerance $E$, because that is what the design was for. And $1.96 \times 1.02 = 2.0$. And the design and the result agree.

## Phase five: the report

And the report has one job, which is to let a reader check the work.

And the structure is standard. And the **abstract** states the question, the method, the result and the conclusion in a paragraph. And the **introduction** gives the question, the reason it matters and the state of knowledge. And the **methods** give enough detail that the work could be repeated.

And the **conclusion** states what was found, and it is the only place a claim should appear that has not already been supported by the results.

And the errors that recur are worth naming. And **over-generalization** from a local study to a regional or global claim. And **causal overreach**, asserting a mechanism that the data are consistent with but do not demonstrate. And **confusing absence of evidence with evidence of absence.** And **burying the uncertainty** in a footnote instead of the results.

And one more, and it is the most damaging. And **not reporting the null result**, which is the result that the hypothesis was wrong, and which is the one that makes the other results credible.

## Your turn

**A: what are the four tests a geological question must pass?** Answerable, falsifiable, bounded and feasible.

**A: why is the analysis plan written before the fieldwork?** Because it specifies in advance what would count as a result and what would count as a null, which is what stops the analysis from being shaped by the answer.

**A: calculate the sample size needed to estimate a mean to within 3 units when the standard deviation is 12 units and the confidence is 95 percent.** $n = (1.96 \times 12/3)^2 = (7.84)^2 = 61.5$, so 62.

**A: calculate the standard error of the mean for a standard deviation of 12 and a sample of 62.** $SE = 12/\sqrt{62} = 12/7.874 = 1.52$ units.

**A: why is reporting a null result important?** Because it is the result that the hypothesis was wrong, and it is what makes the positive results credible, and suppressing it is what destroys trust in the whole report.

## What to take away

The complete method runs in five phases: a question that is answerable, falsifiable, bounded and feasible; a design with a sampling design, a measurement protocol and an analysis plan written down in advance; fieldwork done to a routine with everything recorded at the moment it is observed; an analysis that starts with quality control and reports the uncertainty; and a report that lets a reader check every step. The sample size follows from the required precision, $n = (z\sigma/E)^2$, and the pilot standard deviation is the most influential number in the design. The standard error of the mean, $\sigma/\sqrt{n}$, is what the confidence interval is built from, and the design and the result have to agree. And the recurring errors are over-generalization, causal overreach, treating absence of evidence as evidence of absence, burying the uncertainty, and not reporting the null result, which is the one that makes the rest credible.
