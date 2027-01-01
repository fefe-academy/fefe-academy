---
title: "Quartiles, Percentiles and Box Plots from Grouped Data"
level: 3
subject: maths
unit: "J"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Your baby is on the 90th percentile. What does that mean, and how do you find such a number when the data are packed into classes?"
---
A nurse measures a baby, looks at a chart with curved lines, and says: "75th percentile." The father's proud. He thinks that his daughter's reached 75% of something. But it means that if you lined up 100 babies of her age from the shortest to the tallest, she'd be number 75. So 75 of them are shorter and 25 are taller. Not a grade, just a place in a line.

## Places in the line

- The **median** cuts the line into halves.
- The **quartiles** $Q_1$, $Q_2$, $Q_3$ cut it into quarters. $Q_2$ is the median.
- The **percentiles** $P_1$ to $P_{99}$ cut it into a hundred parts. $P_{25} = Q_1$, $P_{50} = Me$, $P_{75} = Q_3$.

**Example 1.** 11 values: 2, 3, 3, 5, 6, **7**, 8, 8, 9, 12, 15. Median: the 6th, 7. $Q_1$ is the median of the five below: 3. $Q_3$: 9. So half of all the values are between 3 and 9.

**Example 2.** With a table of single values, use the **cumulative frequency**, which adds up everybody so far. 40 families, number of children: 0 (9), 1 (13), 2 (12), 3 (4), 4 (2). Cumulative: 9, 22, 34, 38, 40. $Q_1$: 25% of 40 is 10. The 10th family's in the group with 1. Median: 20 and 21, still 1. $Q_3$: 30, so 2. And $P_{90}$: 36, so 3.

## Packed into classes

**Example 3.** The time that 80 students need to get to school:

| Minutes | $f_i$ | Cumulative $F_i$ | % |
| --- | --- | --- | --- |
| 0–10 | 12 | 12 | 15 |
| 10–20 | 28 | 40 | 50 |
| 20–30 | 22 | 62 | 77.5 |
| 30–40 | 14 | 76 | 95 |
| 40–50 | 4 | 80 | 100 |

Nobody knows the exact times any longer. So we **assume** that the students in a class are spread out evenly. Then you get a **cumulative polygon**: points at the **upper end** of each class, joined by straight lines.

![The cumulative percentage over the travel time. The points are joined by straight lines. Dashed lines go from 25, 50 and 75 percent across to the curve and down to the quartiles.](/figures/cumulpoly.svg)

Go across at 50%, hit the curve, go down: the median's 20. And $Q_1$?

**Example 4.** 25% of 80 is the 20th student. In the first class, there are 12, so you need 8 more out of the 28 in the class from 10 to 20. That's $\frac{8}{28}$ of its width:

$$
Q_1 = 10 + \frac{8}{28} \cdot 10 = 12.9 \text{ min}
$$

In general:

$$
P_k = L + \frac{\frac{k}{100}N - F_{before}}{f} \cdot w
$$

$L$ is the lower end of the class, $w$ its width, $f$ its own frequency, and $F_{before}$ everybody up to there. Don't learn it by heart. It's only similar triangles: what fraction of this class do I still need?

**Example 5.** $Q_3$: the 60th. $F_{before} = 40$, so 20 of 22: $20 + \frac{20}{22} \cdot 10 = 29.1$. And $P_{90}$: the 72nd. 10 of 14: $30 + 7.1 = 37.1$ min.

**Example 6.** Backward: on which percentile is somebody who needs 25 minutes? That's half of the class from 20 to 30, so $40 + 11 = 51$ students, $\frac{51}{80} = 64\%$. The 64th percentile.

## The box plot

Five numbers in one picture: the minimum, $Q_1$, the median, $Q_3$, the maximum.

![A box plot of the travel times from 0 to 50 minutes. The box goes from 12.9 to 29.1 with the median line at 20.](/figures/boxschool.svg)

- The **box** holds the middle half. Its length's the **interquartile range** $IQR = Q_3 - Q_1$.
- The **whiskers** reach out to the ends.
- A short part means that the values are crowded there. In each of the four parts, there are equally **many** values, a quarter.

**Example 7.** $IQR = 29.1 - 12.9 = 16.2$ min. The right whisker's longer than the left one: a few students live very far away. We call that skewed to the right.

**Example 8.** When's a value **unusual**? If it's more than $1.5 \cdot IQR$ outside of the box. Here: $29.1 + 24.3 = 53.4$. So a student who needs 70 minutes would be an **outlier**. He gets a single dot, and the whisker ends at the last normal value.

**Example 9.** Two classes write the same quiz. A: 3, 5, 6, 7, 9 (the five numbers). B: 1, 5, 7, 8, 10. B has the higher median. In both of them, a quarter's at 5 or below. In B, the top quarter reaches from 8 to 10, and in A, from 7 to 9. But B has the weakest student, too. Draw box plots **one under the other**, on the same scale, and you can see all of this in three seconds.

One warning: a box plot hides things. Whether there's one hill or two in the data, it won't tell you. For that, you need a histogram.

## Your turn

**What does the 80th percentile mean?** 80% of the values lie below it, and 20% above.

**Where do you draw the points of a cumulative polygon?** At the upper end of each class.

**How many of the values are inside the box of a box plot?** Half of them, the middle 50%.

**$Q_1 = 10$ and $Q_3 = 18$. From which value on is something an outlier?** Above $18 + 1.5 \cdot 8 = 30$, or below $-2$.

**One part of the box is very short. What does that mean?** The values are crowded there. It still holds a quarter of all.

## What to take away

Percentiles are places in a line. With classes, find the class, then the fraction of it you still need. Five numbers make a box plot, and everything beyond 1.5 box lengths is unusual.
