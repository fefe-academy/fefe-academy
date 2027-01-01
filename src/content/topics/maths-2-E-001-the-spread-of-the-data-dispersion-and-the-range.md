---
title: "The Spread of the Data: Dispersion and the Range"
level: 2
subject: maths
unit: "L"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two sets of data can share the same average and still be nothing alike. This lesson is about measuring how spread out a set of numbers really is."
---

What can make two sets of data with the same average so different? Their
**spread** can, which is how far the values lie from each other. Two
buses are both 10 minutes late on average. One is always between 8 and
12 minutes late, and the other is on time half of the time and 20
minutes late the other half. The averages are identical, and yet you
would plan your morning around those two buses very differently.

The spread is also called the **dispersion** of the data. This lesson is
about four ways to measure it, the range, the variance, the standard
deviation and the interquartile range, and about what each one is good
for.

## Why does the spread of data matter?

The average of a set of data tells you where its center is. The spread
tells you how much the individual values differ from each other, and
that changes what the average means.

When the spread is low, the average is a good description of nearly
every value in the set. When it is high, hardly any single value looks
like the average. If you want to know whether a measurement is reliable,
whether a machine is working steadily, or whether one group really did
better than another, the spread often tells you more than the average
does.

## What is the range?

The simplest measure of spread is the **range**, which is the largest
value minus the smallest. It takes one line of arithmetic.

### How do you calculate the range?

Take ten measurements: 12, 15, 14, 13, 19, 16, 15, 14, 13 and 21. The
largest is 21 and the smallest is 12, so the range is 21 minus 12, which
is 9.

$$
\text{range} = 21 - 12 = 9
$$

The range is quick, and anyone can check it. Its weakness is that it
depends on only two values, so a single outlier can change it completely
while the rest of the data stays where it was.

## What is the variance?

The **variance** uses every value. You measure how far each value is
from the mean, square those distances so that the values above the mean
and below it do not cancel, and average the squares.

$$
\sigma^2 = \frac{1}{N}\sum_{i=1}^{N}(x_i - \mu)^2
$$

Here $N$ is the number of values, $x_i$ is each value in turn, and $\mu$
is the mean of the set. The units of the variance are the square of the
units of the data.

### How do you calculate population variance?

Take the ten measurements from before: 12, 15, 14, 13, 19, 16, 15, 14,
13 and 21. They add up to 152, so the mean is 15.2. The deviations from
the mean are $-3.2$, $-0.2$, $-1.2$, $-2.2$, $3.8$, $0.8$, $-0.2$,
$-1.2$, $-2.2$ and $5.8$.

The squares of those are 10.24, 0.04, 1.44, 4.84, 14.44, 0.64, 0.04, 1.44, 4.84 and 33.64. They add up to 71.6, and dividing by 10 gives a variance of 7.16.

$$
\sigma^2 = \frac{71.6}{10} = 7.16
$$

Without the squaring you would learn nothing. The deviations above the
mean and below it always add up to zero, because of the way the mean is
defined, so their average would be zero for every set of data.

## What is the standard deviation?

The variance has awkward units, because squaring a length in meters
gives square meters. For that reason people usually take its square
root. The result is the **standard deviation**, and it is in the same
units as the data.

$$
\sigma = \sqrt{\sigma^2}
$$

For the ten measurements, the standard deviation is the square root of 7.16, which is about 2.68.

The standard deviation is roughly the typical distance of a value from
the mean. In this set, seven of the ten readings lie within 2.68 of the
mean, between 12.5 and 17.9. The other three are 12, 19 and 21.

## What is the sample variance?

The formula above gives the **population variance**, and it is right
when your data contains every member of the population. When your data
is a **sample** drawn from a larger population, you divide by $N - 1$
instead of $N$, which gives the **sample variance**.

$$
s^2 = \frac{1}{N-1}\sum_{i=1}^{N}(x_i - \bar{x})^2
$$

The reason is that the sample mean is calculated from the sample itself,
so it sits closer to those values than the true mean of the population
does. The squared deviations come out too small on average, and dividing
by $N$ would underestimate the population variance. Dividing by $N - 1$
corrects that bias, so it is the version to use for a sample. The more
values you have, the less difference it makes.

### How do you calculate sample variance?

For the same ten measurements, the sample variance is 71.6 divided by 9, which is 7.96, and the sample standard deviation is the square root of that, about 2.82.

$$
s^2 = \frac{71.6}{9} = 7.96, \qquad s = \sqrt{7.96} \approx 2.82
$$

## What is the interquartile range?

The last measure is the one that outliers disturb the least. The
**quartiles** are the values that divide the sorted data into four equal
groups. The lower quartile is the median of the lower half, and the
upper quartile is the median of the upper half. The **interquartile
range** is the difference between them, and it covers the middle half of
the data.

### How do you calculate the interquartile range?

The ten sorted measurements are 12, 13, 13, 14, 14, 15, 15, 16, 19, 21. The lower half is 12, 13, 13, 14, 14 and its median is 13, and the upper half is 15, 15, 16, 19, 21 and its median is 16. The interquartile range is 16 minus 13, which is 3.

$$
\text{IQR} = Q_3 - Q_1 = 16 - 13 = 3
$$

## How do you choose a measure of spread?

It depends on the data. The **standard deviation** suits data that is
roughly symmetric, because it uses every value. It also follows a simple
rule when you add quantities that are independent of each other: their
variances add, so standard deviations of 3 and 4 combine to give
$\sqrt{3^2 + 4^2} = 5$. The **interquartile range** suits data that is
skewed or has outliers, because a single extreme value cannot move it
much. The **range** is enough when the data is clean and you only want a
quick sense of the total spread.

## Your turn

**Why is the variance calculated with squares?** Because the deviations
above and below the mean always add up to zero, and squaring stops them
from canceling.

**A set of five values has a mean of 10 and a population variance of 4.
What is its standard deviation?** It is 2, because the standard
deviation is the square root of the variance.

**Why do you divide by $N-1$ for a sample?** Because the sample mean
fits the sample more closely than the population mean does, so dividing
by $N$ would underestimate the population variance.

**A data set has a range of 40 and an interquartile range of 6. What
does that tell you?** The extremes are far from the middle half, so the
data is probably skewed or contains outliers.

**Which measure of spread would you use for the heights of a thousand
adults, and why?** The standard deviation, because heights are roughly
symmetric around the mean and it uses every measurement.

## What to take away

The range is quick but depends only on the two extremes. The variance is
the average squared deviation from the mean, and the standard deviation
is its square root, in the units of the data. The interquartile range
covers the middle half and hardly reacts to outliers. For a sample you
divide by $N-1$ instead of $N$, which corrects a bias.
