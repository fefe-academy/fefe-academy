---
title: "The Spread of the Data: Dispersion and the Range"
level: 2
subject: maths
unit: "E"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two sets of data can share the same average and still be nothing alike. This lesson is about measuring how spread out a set of numbers really is."
---

What distinguishes two classes with the same average? Their spread does: two classes both average 65 percent on a test, yet one had every score between 60 and 70 and the other had half of them at 95 and half at 35; their averages are identical and the classes are completely different.

What distinguishes them is not the average but the **spread**. This lesson is about the three ways to measure it, and about what each one is good for.

## Why does the spread of data matter?

A summary that gives you the center of a set of data and nothing else is half a summary. The spread tells you how much the individual values differ from each other, and that changes what the average means.

A low spread means the average describes every member of the set reasonably well. A high spread means the average describes the set but describes hardly any individual member of it. When you are deciding whether a measurement is reliable, or whether a process is under control, or whether one group really did better than another, the spread is often the more informative of the two numbers.

## What is the range?

The simplest measure of spread is the **range**, which is the largest value minus the smallest. It takes one line of arithmetic and it uses only the two extreme values.

### How do you calculate the range?

The ten measurements are 12, 15, 14, 13, 19, 16, 15, 14, 13, 21. The largest is 21 and the smallest is 12, so the range is 21 minus 12, which is 9.

$$
\text{range} = 21 - 12 = 9
$$

The range has one great virtue and one great weakness. The virtue is that it is quick and it is completely transparent. The weakness is that it depends only on two values, so a single outlier changes it completely, and the rest of the data might say nothing about it at all.

## What is the variance?

The **variance** is the measure that uses every value. The idea is to measure how far each value is from the mean, square those distances (so that values above and below the mean do not cancel), and average the results.

$$
\sigma^2 = \frac{1}{N}\sum_{i=1}^{N}(x_i - \mu)^2
$$

Here $N$ is the number of values, $x_i$ is each value in turn, and $\mu$ is the mean of the set. The result has units of the original quantity squared.

### How do you calculate population variance?

Take the ten measurements from before: 12, 15, 14, 13, 19, 16, 15, 14, 13, 21. The mean is the total, which is 152, divided by 10, which is 15.2. Now the deviations from the mean are: 12 minus 15.2 is minus 3.2, 15 minus 15.2 is minus 0.2, 14 minus 15.2 is minus 1.2, 13 minus 15.2 is minus 2.2, 19 minus 15.2 is 3.8, 16 minus 15.2 is 0.8, then minus 0.2, minus 1.2, minus 2.2 and 5.8.

The squares of those are 10.24, 0.04, 1.44, 4.84, 14.44, 0.64, 0.04, 1.44, 4.84 and 33.64. They add up to 71.6, and dividing by 10 gives a variance of 7.16.

$$
\sigma^2 = \frac{71.6}{10} = 7.16
$$

The reason for squaring is worth spelling out. Without it, the deviations above the mean and below it would cancel, because they sum to zero by definition, and you would get a variance of zero for every set.

## What is the standard deviation?

The variance has awkward units, because squaring a length in meters gives square meters. It is customary to take the square root, and that gives the **standard deviation**, which is in the same units as the data.

$$
\sigma = \sqrt{\sigma^2}
$$

For the ten measurements, the standard deviation is the square root of 7.16, which is about 2.68.

A standard deviation has a very useful interpretation. For a set of measurements, it is the typical distance of a value from the mean. A spread of 2.68 means that most of the readings lie within a couple of units of the mean.

## What is the sample variance?

There is a subtlety, and it matters every time you work with experimental data. The formula above computes the **population variance**, and it is right when you have every member of the population. When you have a **sample** drawn from a larger population, the formula divides by $N - 1$ instead of $N$, giving the **sample variance**.

$$
s^2 = \frac{1}{N-1}\sum_{i=1}^{N}(x_i - \bar{x})^2
$$

The reason is subtle but real. The sample mean is not the population mean, and the deviations from the sample mean are on average smaller than the deviations from the true mean, and dividing by $N$ would therefore underestimate the population variance. Dividing by $N-1$ corrects for that bias, and it is why you should almost always use the $N-1$ version with real data.

### How do you calculate sample variance?

For the same ten measurements, the sample variance is 71.6 divided by 9, which is 7.96, and the sample standard deviation is the square root of that, about 2.82.

$$
s^2 = \frac{71.6}{9} = 7.96, \qquad s = \sqrt{7.96} \approx 2.82
$$

## What is the interquartile range?

There is one more measure, and it is the one that survives outliers best. The **quartiles** are the values that divide the sorted data into four equal groups. The lower quartile is the median of the lower half and the upper quartile is the median of the upper half. The **interquartile range** is the difference between them, and it covers the middle half of the data.

### How do you calculate the interquartile range?

The ten sorted measurements are 12, 13, 13, 14, 14, 15, 15, 16, 19, 21. The lower half is 12, 13, 13, 14, 14 and its median is 13, and the upper half is 15, 15, 16, 19, 21 and its median is 16. The interquartile range is 16 minus 13, which is 3.

$$
\text{IQR} = Q_3 - Q_1 = 16 - 13 = 3
$$

## How do you choose a measure of spread?

Which measure do you use? The rule of thumb is this. The **standard deviation** is the right choice when the data is roughly symmetric and you want a measure that uses all the information and combines cleanly with other standard deviations. The **interquartile range** is the right choice when the data is skewed or has outliers, because a single extreme value cannot move it. The **range** is the right choice when you want a quick sense of the total spread and the data is clean.

## Your turn

**Why is the variance calculated with squares?** Because the deviations above and below the mean sum to zero, so squaring is what stops them from canceling.

**A set of five values has a mean of 10 and a population variance of 4. What is its standard deviation?** Two, because the standard deviation is the square root of the variance.

**Why divide by $N-1$ for a sample?** Because the sample mean already fits the data more closely than the population mean, so dividing by $N$ would underestimate the population variance.

**A data set has a range of 40 and an interquartile range of 6. What does that tell you?** That the extremes are far from the middle, so the data is probably skewed or contains outliers.

**Which measure of spread would you use for the heights of a class, and why?** The standard deviation, because the heights are roughly symmetric and you want every measurement counted.

## What to take away

The range is quick but uses only the extremes, the variance and standard deviation use every value, and the interquartile range survives outliers. The variance is the average squared deviation from the mean and the standard deviation is its square root, in the original units. For a sample rather than a whole population you divide by $N-1$, which corrects a real bias.
