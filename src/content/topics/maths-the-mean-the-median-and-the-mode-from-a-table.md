---
title: "The Mean, the Median and the Mode from a Table"
level: 2
subject: maths
unit: "L"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Three ways to say what is typical. Work them out from tables and classes, and learn which one to trust when a millionaire walks into the room."
---
Ten people are sitting in a small café. On average, each of them earns \$30,000 a year. The door opens, and a billionaire walks in who earns a billion. On average, everybody in the café now earns about 91 million dollars a year. Congratulations! Nobody's got a cent more in their pocket. That's the trouble with averages. They aren't wrong, but you've got to know which one you're dealing with.

## Three kinds of middle

- The **mean** $\bar{x}$: add everything, divide by how many there are. It's what each would get if you shared equally.
- The **median** $M$: sort everything, and take the one in the middle. Half are below, and half are above.
- The **mode**: the value that occurs most often.

## From a table

If a value occurs $f$ times, you don't have to write it down $f$ times. Multiply:

$$
\bar{x} = \frac{\sum x_i f_i}{N}
$$

**Example 1.** 25 families and their children:

| $x$ | $f$ | $x \cdot f$ | $F$ |
| --- | --- | --- | --- |
| 0 | 4 | 0 | 4 |
| 1 | 7 | 7 | 11 |
| 2 | 9 | 18 | 20 |
| 3 | 4 | 12 | 24 |
| 4 | 1 | 4 | 25 |
| | **25** | **41** | |

Mean: $\frac{41}{25} = 1.64$ children. Nobody has 1.64 children, but it's still useful: 1,000 families would have about 1,640.

The mistake that everybody makes at least once: dividing by 5, because there are five rows. You divide by the number of **families**.

Median: with 25 values, the middle one's the 13th. Look at $F$: up to 1 there are 11, up to 2 there are 20. So the 13th is a 2. Mode: 2, with the highest $f$.

If $N$ is even, take the mean of the two in the middle. With 40 values, those are the 20th and the 21st.

## With classes

You don't know the exact values any more, so the **midpoint** stands for everyone.

**Example 2.** Heights of 40 students:

| Class | Midpoint $x$ | $f$ | $x \cdot f$ | $F$ |
| --- | --- | --- | --- | --- |
| [150, 160) | 155 | 12 | 1,860 | 12 |
| [160, 170) | 165 | 20 | 3,300 | 32 |
| [170, 180) | 175 | 7 | 1,225 | 39 |
| [180, 190) | 185 | 1 | 185 | 40 |

Mean: $\frac{6570}{40} = 164.25$ cm. It's an estimate, but a good one. The **modal class** is $[160, 170)$. The **median class** is the one where you pass the 20th value, here $[160, 170)$ as well.

You can get even closer to the median. We need the 20th value. 12 are already below 160. So we need 8 of the 20 in this class: $160 + \frac{8}{20} \cdot 10 = 164$ cm. That's a straight line between the borders, as if everybody were spread evenly.

![A histogram with classes of 10 centimeters. A vertical line at 164 divides the area into two equal halves.](/figures/medianhist.svg)

On a histogram, the median divides the **area** into two halves. The mean is the point where you could **balance** it on one finger.

## Which one tells the truth?

**Example 3.** Salaries in a small company: 1,500, 1,500, 1,600, 1,700, 1,800, 1,900 and the boss with 11,000. Mean: $\frac{21000}{7} = 3000$. Median: 1,700. Mode: 1,500. The boss says: "On average, people earn 3,000 here!" It's correct, and six out of seven earn less than that.

| | Good | Bad |
| --- | --- | --- |
| Mean | uses every value, good for calculating | one outlier pulls it away |
| Median | outliers don't bother it | ignores how far away the others are |
| Mode | works for colors and brands, too | may jump around, or there may be several |

With salaries, house prices and waiting times, look at the median. If the mean's a lot bigger than the median, there's a long tail to the right.

## Weighted means

**Example 4.** A test counts 50%, homework 20% and a project 30%. Grades: 6, 9 and 8. $\frac{6 \cdot 50 + 9 \cdot 20 + 8 \cdot 30}{100} = 7.2$. It's the same formula. The weights take the place of the frequencies.

**Example 5.** A class with 20 students has a mean of 6.5, and another with 30 has 7. Together? Not 6.75. $\frac{20 \cdot 6.5 + 30 \cdot 7}{50} = 6.8$. The bigger class counts more.

**Example 6.** After four tests, your mean's 7. What do you need in the fifth to get up to 7.5? You need $5 \cdot 7.5 = 37.5$ points in all, and you've got 28. So 9.5. Good luck!

## Your turn

**How do you get the mean from a frequency table?** Multiply each value by its frequency, add everything up, and divide by the total number.

**What's the median of 3, 8, 4, 9, 4?** 4. Sort them first: 3, 4, 4, 8, 9.

**Which value stands for a class?** Its midpoint.

**One value's far larger than the others. Which average hardly changes?** The median.

**10 people have a mean of 5 and 30 people a mean of 9. What's the mean of all?** 8.

## What to take away

Mean: sum of x · f divided by N. Median: the value in the middle, found with the cumulative frequency. Mode: the most frequent. With classes, use the midpoints. Outliers pull the mean, and the median doesn't care.
