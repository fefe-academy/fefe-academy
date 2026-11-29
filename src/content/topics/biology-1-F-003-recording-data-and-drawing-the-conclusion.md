---
title: "Recording Data and Drawing the Conclusion"
level: 1
subject: biology
unit: "F"
order: 3
status: "available"
video: null
duration: null
cover: "Raw numbers are not results. Here is how to turn them into something honest, and how to write the paragraph that follows."
---
And a page of numbers in a lab notebook is not a finding, and the gap between the two is where most of the craft of science lives. And the gap has three steps, and they are recording properly, analyzing honestly, and concluding carefully.

## Recording: what goes on the page

And good recording has three properties.

And it is **complete**, and that means everything, including the tube that cracked and the sample you forgot to label. And a gap in the record is a gap in the evidence, and you cannot go back and fill it in.

And it is **precise**, and you record the measurement to the resolution of the instrument and no further. And if your balance reads to the nearest 0.1 gram, then 12.300 grams is false precision, and 12.3 grams is honest, and if a measurement is uncertain you write the uncertainty with it.

And it is **unambiguous**, and that means units on every number, and a date on every page, and a label on every sample, and a note of who took the reading.

And here is the practical convention. And **raw data** means the numbers you actually measured, and they go in the record, and they never get edited or tidied up. And you never delete an outlier because it is inconvenient, and if you exclude a data point you record why, in the notebook, on the day.

And then there are **processed data**, which are the derived numbers, and these live in a table or a spreadsheet that always keeps the raw data alongside.

## The mean and the spread

And the two numbers you need from a set of repeats are the **mean** and the **spread**, and quoting one without the other is the most common statistical sin in school science.

### Worked calculation: a mean and a range

And here is a set of five measurements of the height of a plant, in centimeters: 12.4, 13.1, 11.8, 12.9, 12.6.

And the mean is the sum divided by the count:

$$
\bar{x} = \frac{12.4 + 13.1 + 11.8 + 12.9 + 12.6}{5} = \frac{62.8}{5} = 12.56 \,\text{cm}
$$

And the range is the largest minus the smallest:

$$
\text{range} = 13.1 - 11.8 = 1.3 \,\text{cm}
$$

And so the result is 12.6 centimeters, give or take 1.3.

And that "give or take" matters, and it is what tells you whether the difference between two groups is real. And if one group has a mean of 12.56 and another has a mean of 12.7, and the ranges are both about 1.3, then that difference is noise, and you should say so.

And the range is a crude measure of spread, and it depends entirely on the extremes, and a single strange reading inflates it. And the **standard deviation** is the better measure, and it is the root of the mean of the squared deviations from the mean.

And for the same five measurements, the deviations from the mean of 12.56 are $-0.16$, $+0.54$, $-0.76$, $+0.34$, $+0.04$, and the squared deviations are 0.0256, 0.2916, 0.5776, 0.1156 and 0.0016, and the sum is 1.012, and dividing by 5 gives 0.2024, and the square root of that is about 0.45.

$$
s = \sqrt{\frac{1.012}{5}} \approx 0.45 \,\text{cm}
$$

And so the result reads: mean 12.56 centimeters, standard deviation 0.45.

And in a school report, the mean and the range are enough, and the standard deviation earns its keep as soon as you are comparing two groups.

## Presenting the data

And a **table** is for the numbers and a **graph** is for the pattern, and using each for the wrong job is common.

And a table has a title, a header row with units, and no unnecessary decoration, and the numbers are aligned so they can be compared down the column rather than across the row.

And for graphs, the rule is that the independent variable goes on the horizontal axis and the dependent variable on the vertical, and both axes are labeled with units, and the scale starts at zero for a bar chart.

And the choice of chart depends on the data. And a **line graph** shows a continuous relationship or a change over time. And a **scatter plot** shows the relationship between two measured variables, and it is the right chart for showing whether the independent variable actually produced the effect. And a **bar chart** shows categories, and it is for comparing discrete groups, and a **pie chart** shows parts of a whole.

And for a scatter plot, add a **line of best fit**, and it must be drawn by eye with a ruler, and it must go through the middle of the data rather than near the top or the bottom. And then the **gradient** of that line gives you the rate, and that is usually the number the hypothesis was about.

### Worked calculation: getting a rate from a graph

And suppose you measure the volume of oxygen produced by a plant in a light-and-water cycle, and you get these points.

| Time (s) | Volume of oxygen (cm³) |
| --- | --- |
| 0 | 0.0 |
| 20 | 1.2 |
| 40 | 2.5 |
| 60 | 3.6 |
| 80 | 5.0 |
| 100 | 6.1 |

And the rate is the gradient of the line, and you take two well-separated points **on the best-fit line**, not necessarily two of the data points, because that reduces the effect of reading error.

And taking the points (0, 0.0) and (100, 6.1):

$$
\text{gradient} = \frac{\Delta y}{\Delta x} = \frac{6.1 - 0.0}{100 - 0} = 0.061 \,\text{cm}^3\text{/s}
$$

And so the rate of oxygen production is about 0.061 cubic centimeters per second.

And there is a check worth doing. And if you take a different pair, the points (20, 1.2) and (80, 5.0), the gradient is $(5.0 - 1.2)/(80 - 20) = 3.8/60 = 0.063$, and the two agree to within about 3 percent, which is what you would expect from a straight-line trend with reading error.

And always put units on the gradient, and always say which two points you used.

## Drawing the conclusion

And this is the part where careful people go wrong, and the reason is that they are trying to say what they hoped to say.

And the conclusion has three parts, and they have to be in this order.

And the first is **what you found**, and it restates the result with the uncertainty attached, and it does not include any explanation.

And the second is **what it means**, and here you compare against the hypothesis, and you say clearly whether the result supported it, contradicted it, or was inconclusive. And "inconclusive" is a legitimate and honest conclusion, and it happens when the effect was smaller than your experiment could detect.

And the third is **what you would do next**, and it follows from the limitation you identified, and it names the specific thing that would fix it.

And the sentence that people are tempted to write, and should not, is "this proves that fertilizer makes plants grow." And what you can honestly write is: "In this experiment, mean height in the fertilized group was 16.8 cm against 14.2 cm in the control group, a difference of 2.6 cm which is larger than the spread within either group. This supports the hypothesis that the fertilizer increases growth in this species under these conditions, but a single classroom trial with 10 plants per group cannot be generalized to other species or conditions."

And that is longer and it is weaker and it is true, and it is also far more useful than the strong claim, because it tells the next person exactly what is still unknown.

## Your turn

**A: measurements of 5.1, 4.8, 5.4, 5.2. What is the mean and the range?** The mean is 20.5 divided by 4, which is 5.125, and the range is 5.4 minus 4.8, which is 0.6.

**A: why should raw data never be edited?** Because the record is the evidence, and altering it destroys the ability to check the analysis, and a gap that is filled in later cannot be distinguished from a gap that was faked.

**A: a best-fit line goes through (0, 0) and (50, 4.0). What is the gradient?** 4.0 divided by 50, which is 0.08 per unit.

**A: what goes on the vertical axis of a graph?** The dependent variable, the one you measured as the outcome.

**A: your hypothesis said the fertilizer would add 3 cm and you measured a difference of 0.4 cm with a range of 2 cm in each group. What is the honest conclusion?** That the experiment was inconclusive, because the difference is smaller than the variation within the groups, and a larger sample or a more sensitive measurement would be needed.

**A: what is the difference between a bar chart and a scatter plot?** A bar chart compares categories, and a scatter plot shows the relationship between two measured variables, one point per subject.

## What to take away

Raw data is the record and it is never edited, and the result you report is a mean with its spread attached. And tables show the numbers and graphs show the pattern, and a line of best fit turns a scatter plot into a rate you can calculate. And a conclusion states what you found, then what it means against the hypothesis, then what you would do next, and it is allowed to say the result was inconclusive.
