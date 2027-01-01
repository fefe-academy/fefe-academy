---
title: "Quartiles and Box Plots"
level: 2
subject: maths
unit: "G"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three numbers cut your data into quarters, and a simple drawing shows the center, the spread and the odd values at a glance."
---
Two buses take you to work. Over a month, both have a mean time of 30 minutes. The first one takes between 28 and 33 minutes on almost every day. The second takes 22 minutes on some days and 50 on others. The mean hides the thing you care about, which is how much you can trust the bus. **Quartiles** bring it back.

## What are quartiles?

Put the data in order and cut the list into four parts with the same number of values. The three cuts are the quartiles.

- $Q_1$, the first quartile, has a quarter of the data below it.
- $Q_2$ is the middle, the median.
- $Q_3$, the third quartile, has three quarters of the data below it.

Half of all the data lies between $Q_1$ and $Q_3$. The width of that central half is the **interquartile range**:

$$
\text{IQR} = Q_3 - Q_1
$$

### How do you find them?

First find the median. Then take the median of the lower half and the median of the upper half. Here are the times of 11 trips, in minutes and already in order:

$$
22, \ 24, \ 25, \ 27, \ 28, \ \mathbf{30}, \ 31, \ 33, \ 36, \ 38, \ 50
$$

The sixth value, 30, is the median. The lower half is 22, 24, 25, 27, 28, and its middle is 25. The upper half is 31, 33, 36, 38, 50, and its middle is 36. So $Q_1 = 25$, $Q_3 = 36$ and the IQR is 11 minutes.

If the number of data is even, the list splits into two exact halves, and the median is the average of the two central values. Some calculators and computers use slightly different rules, so don't worry if a program gives you 24.5 or 26 instead of 25.

## How do you draw a box plot?

You need five numbers: the smallest value, $Q_1$, the median, $Q_3$ and the largest value. Draw a number line and place the box above it.

1. Draw a box from $Q_1$ to $Q_3$.
2. Draw a line across the box at the median.
3. Draw a **whisker** from each end of the box to the smallest and to the largest value.

![A box plot of eleven travel times. The box goes from 25 to 36 with the median at 30, the left whisker reaches 22 and the right one reaches 50.](/figures/box-plot.svg)

Each of the four pieces, the two whiskers and the two parts of the box, contains a quarter of the data. That surprises people. A long piece doesn't hold more data. It means that the same amount is more spread out.

## How do you decide that a value is an outlier?

In the list, 50 minutes looks out of place. There is a common rule for calling something an **outlier**: it lies more than 1.5 times the IQR beyond the box. Here

$$
Q_3 + 1.5 \times \text{IQR} = 36 + 16.5 = 52.5 \qquad Q_1 - 1.5 \times \text{IQR} = 25 - 16.5 = 8.5
$$

These limits are the **fences**. The value 50 is inside them, so by this rule it isn't an outlier, even though it is the longest trip. If it had been 55, the whisker would end at 38, the last value inside the fence, and 55 would be drawn as a separate dot.

An outlier isn't necessarily a mistake. Maybe the bus broke down that day. Find out what happened before you throw a value away.

## How do you read a box plot?

Look at four things in this order.

1. **The center.** Where is the median?
2. **The spread.** How wide is the box, and how long are the whiskers?
3. **The symmetry.** If the median is close to the left side of the box and the right whisker is long, the data have a tail of large values.
4. **The outliers.**

Two box plots on the same axis are the quickest way to compare two groups. Suppose that one class has a median of 6.5 on a test with a box from 6 to 7, and another has a median of 7 with a box from 4 to 9. The second class has a slightly better center, but its students are much more unequal.

### What can't you see in a box plot?

You can't see how many data there are, or whether they form two separate groups inside the box. For that you need a histogram.

## What do percentiles add?

Percentiles use the same idea with a hundred parts. The 90th percentile is the value that leaves 90% of the data below it. If a baby is at the 60th percentile for length, 60% of babies of that age are shorter. The quartiles are the percentiles 25, 50 and 75.

To find a percentile in a frequency table, add up the frequencies until you reach the percentage you want. With 200 people, the 90th percentile is where the running total passes 180.

## Your turn

**What fraction of the data lies between $Q_1$ and $Q_3$?** Half of it. A quarter lies below $Q_1$, another quarter lies above $Q_3$, and the central half is in the box.

**Find the quartiles of 3, 5, 6, 8, 10, 12, 15, 21.** The median is $\frac{8 + 10}{2} = 9$. The lower half, 3, 5, 6, 8, has a median of 5.5, and the upper half, 10, 12, 15, 21, has a median of 13.5.

**If the right part of the box is much longer than the left, does it contain more data?** Both parts contain a quarter of the data. The longer one tells you that its values are more spread out.

**Why is the interquartile range often better than the range?** The range depends only on the two extreme values, so a single strange one can change it completely. The interquartile range looks at the central half and ignores the extremes.

**What does it mean to be at the 85th percentile of a test?** It means that 85% of the people got a lower result. It says nothing directly about how many questions were right.

## What to take away

The quartiles cut ordered data into four equal groups, and the interquartile range is the width of the central half. A box plot draws the smallest value, the three quartiles and the largest value, so each of its four pieces holds a quarter of the data. Values more than 1.5 interquartile ranges beyond the box are possible outliers, and they deserve a question before they are removed.
