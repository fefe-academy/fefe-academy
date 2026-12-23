---
title: "Recording Data and Drawing the Conclusion"
level: 1
subject: biology
unit: "F"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Raw numbers are not results. Here is how to turn them into something honest, and how to write the paragraph that follows."
---
How does a page of numbers become a finding? It takes three steps:
recording properly, analyzing honestly and concluding carefully. Most of
the craft of science lives in them.

## What should go on the recording page?

Good recording has three properties.

It is **complete**, and that means everything, including the tube that cracked and the sample you forgot to label. A gap in the record is a gap in the evidence, and you cannot go back and fill it in.

It is **precise**, which means you record the measurement to the
resolution of the instrument and no further. If your balance reads to
the nearest 0.1 gram, then 12.300 grams is false precision and 12.3
grams is honest. If a measurement is uncertain, you write the
uncertainty with it.

It is **unambiguous**, which means units on every number, a date on
every page, a label on every sample, and a note of who took the reading.

Here is the practical convention. **Raw data** means the numbers you actually measured. They go in the record, and they never get edited or tidied up. You never delete an outlier because it is inconvenient, and if you exclude a data point you record why, in the notebook, on the day.

Then there are **processed data**, which are the derived numbers, and these live in a table or a spreadsheet that always keeps the raw data alongside.

## What are the mean and the spread?

The two numbers you need from a set of repeats are the **mean** and the
**spread**, and quoting one without the other is one of the most common
mistakes in reporting data.

### How do you calculate a mean and a range?

The mean is the sum divided by the count:

$$
\bar{x} = \frac{12.4 + 13.1 + 11.8 + 12.9 + 12.6}{5} = \frac{62.8}{5} = 12.56 \,\text{cm}
$$

The range is the largest minus the smallest:

$$
\text{range} = 13.1 - 11.8 = 1.3 \,\text{cm}
$$

The result is a mean of 12.6 centimeters with a range of 1.3
centimeters, from 11.8 to 13.1.

The range helps you judge whether the difference between two groups is
real. If one group has a mean of 12.56 and another has a mean of 12.7,
and the ranges are both about 1.3, then the difference is too small to
tell apart from the spread, and you should say so.

The range is a crude measure of spread, because it depends entirely on
the two extremes, and a single strange reading inflates it. The
**standard deviation** uses every reading. To find it, you square each
reading's distance from the mean, add up the squares, divide by one less
than the number of readings, and take the square root.

For the same five measurements, the deviations from the mean of 12.56
are $-0.16$, $+0.54$, $-0.76$, $+0.34$ and $+0.04$. Their squares are
0.0256, 0.2916, 0.5776, 0.1156 and 0.0016, and those add up to 1.012.
Dividing by 4 gives 0.253, and the square root of that is about 0.50.

$$
s = \sqrt{\frac{1.012}{4}} \approx 0.50 \,\text{cm}
$$

The result reads: mean 12.56 centimeters, standard deviation 0.50.

For a quick look at one set of readings, the mean and the range are
enough. The standard deviation earns its keep as soon as you are
comparing two groups.

## How should I present the data?

A **table** is for the numbers and a **graph** is for the pattern, and using each for the wrong job is common.

A table has a title, a header row with units, and no unnecessary decoration. The numbers are aligned so they can be compared down the column.

For graphs, the rule is that the independent variable goes on the horizontal axis and the dependent variable on the vertical. Both axes are labeled with units, and the scale of a bar chart starts at zero.

The choice of chart depends on the data. A **line graph** shows a
continuous relationship or a change over time. A **scatter plot** shows
whether two measured variables are related. Whether one of them caused
the other depends on how the experiment was controlled. A **bar chart**
compares separate groups, and a **pie chart** shows the parts of a
whole.

For a scatter plot, add a **line of best fit** if the points follow a
straight trend. You can draw it by eye with a ruler, with about as many
points above it as below, or let a spreadsheet calculate it. Points that
bend need a smooth curve. The **slope** of a straight line gives you
the rate, and that is usually the number the hypothesis was about.

### How do you get a rate from a graph?

Suppose you put a water plant such as pondweed under a lamp, collect the
oxygen it gives off, and get these readings.

| Time (min) | Volume of oxygen (cm³) |
| --- | --- |
| 0 | 0.0 |
| 20 | 1.2 |
| 40 | 2.5 |
| 60 | 3.6 |
| 80 | 5.0 |
| 100 | 6.1 |

The rate is the slope of the line. Read two well-separated points
**off the best-fit line**, because the line averages out the small
errors in the separate readings.

Here the line of best fit starts at (0, 0.0) and passes through (100,
6.1):

$$
\text{slope} = \frac{\Delta y}{\Delta x} = \frac{6.1 - 0.0}{100 - 0} = 0.061 \,\text{cm}^3\text{/min}
$$

The rate of oxygen production is about 0.061 cubic centimeters per
minute.

There is a check worth doing. Two of the readings, (20, 1.2) and (80,
5.0), give a slope of $(5.0 - 1.2)/(80 - 20) = 3.8/60 = 0.063$. That
is within about 4 percent of the line, which is what you would expect
from a straight trend with small reading errors.

Always put units on the slope, and always say which two points you used.

## How should I draw a conclusion?

This is the part where careful people go wrong, because it is tempting
to say what you hoped to say.

The conclusion has three parts, and they have to be in this order.

The first is **what you found**. It restates the result with the uncertainty attached and leaves out any explanation.

The second is **what it means**. Here you compare against the hypothesis and say clearly whether the result supported it, contradicted it, or was inconclusive. "Inconclusive" is a legitimate and honest conclusion, and it happens when the effect was smaller than your experiment could detect.

The third is **what you would do next**. It follows from the limitation you identified, and it names the specific thing that would fix it.

The sentence that people are tempted to write, and should not, is "this
proves that fertilizer makes plants grow." What you can honestly write
is: "In this experiment, mean height in the fertilized group was 16.8 cm
against 14.2 cm in the control group, a difference of 2.6 cm which is
larger than the spread within either group. This supports the hypothesis
that the fertilizer increases growth in this species under these
conditions, but a single trial with 10 plants per group cannot be
generalized to other species or conditions."

That is longer and more cautious, and it is far more useful than the
strong claim, because it tells the next person exactly what is still
unknown.

## Your turn

**What are the mean and the range of 5.1, 4.8, 5.4 and 5.2?** The mean
is 20.5 divided by 4, which is 5.125, and the range is 5.4 minus 4.8,
which is 0.6.

**Why should raw data never be edited?** Because the record is the
evidence. Once it has been altered nobody can check the analysis, and an
honest correction looks the same as a fake.

**A best-fit line goes through (0, 0) and (50, 4.0). What is the
slope?** 4.0 divided by 50, which is 0.08 vertical units for every
horizontal unit.

**What goes on the vertical axis of a graph?** The dependent variable, the one you measured as the outcome.

**What is the difference between a bar chart and a scatter plot?** A bar chart compares categories, and a scatter plot shows the relationship between two measured variables, one point per subject.

## What to take away

Raw data is the record and it is never edited, and the result you report is a mean with its spread attached. Tables show the numbers and graphs show the pattern, and a line of best fit turns a scatter plot into a rate you can calculate. A conclusion states what you found, then what it means against the hypothesis, then what you would do next, and it is allowed to say the result was inconclusive.
