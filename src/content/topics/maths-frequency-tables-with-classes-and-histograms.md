---
title: "Frequency Tables with Classes, and Histograms"
level: 2
subject: maths
unit: "L"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Turn a heap of numbers into a table and a picture. Choose classes, count, draw a histogram, and see what its shape tells you."
---
Forty students ran 1,000 meters, and here are their times: 4:12, 5:31, 3:58, 4:47, … Forty numbers, one after the other. Was that a fast class or a slow one? Were there two groups? You can stare at this list as long as you like. It won't tell you. Numbers in a heap are silent. Sort them into drawers, and they begin to talk.

## The four columns

For each value, you write down

- the **absolute frequency** $f$: how often it occurs,
- the **relative frequency** $h = \frac{f}{N}$: its share, as a decimal or in percent,
- the **cumulative frequency** $F$: how many up to here,
- the **cumulative relative frequency** $H = \frac{F}{N}$.

**Example 1.** 25 families were asked how many children they have.

| Children | $f$ | $h$ | $F$ | $H$ |
| --- | --- | --- | --- | --- |
| 0 | 4 | 16% | 4 | 16% |
| 1 | 7 | 28% | 11 | 44% |
| 2 | 9 | 36% | 20 | 80% |
| 3 | 4 | 16% | 24 | 96% |
| 4 | 1 | 4% | 25 | 100% |

Three checks: the $f$ add up to $N$, the $h$ add up to 100%, and the last $F$ is $N$.

With the last columns, you can answer questions right away. How many families have at most 2 children? 20, so 80%. How many have at least 2? $25 - 11 = 14$.

## When there are too many values

With heights, every single number may be different. So you make **classes**, drawers for a whole range of values.

1. Find the smallest and the largest value. The difference is the **range**.
2. Decide on the number of classes. A rule of thumb is $\sqrt{N}$, so mostly between 5 and 10.
3. Choose a nice width, such as 5 or 10, the same for all.
4. Say who owns the borders: $[150, 155)$ means that 150 belongs to it and 155 doesn't.

**Example 2.** 40 students have heights from 148 to 181 cm. The range is 33, and $\sqrt{40} \approx 6.3$, so about 6 or 7 classes. Width 5, starting at 145 or 150. Let's take from 145 to 185, 8 classes, because the borders are nicer.

| Height (cm) | Midpoint | $f$ | $F$ |
| --- | --- | --- | --- |
| [145, 150) | 147.5 | 1 | 1 |
| [150, 155) | 152.5 | 4 | 5 |
| [155, 160) | 157.5 | 7 | 12 |
| [160, 165) | 162.5 | 11 | 23 |
| [165, 170) | 167.5 | 9 | 32 |
| [170, 175) | 172.5 | 5 | 37 |
| [175, 180) | 177.5 | 2 | 39 |
| [180, 185) | 182.5 | 1 | 40 |

The **midpoint** stands for everybody in the class when you calculate something later. You lose a bit of accuracy, and you win a lot of overview.

## The histogram

![A histogram of the heights of 40 students. Eight touching bars from 145 to 185 centimeters, the highest at 160 to 165 with 11 students. A line joins the middles of the tops.](/figures/heighthist.svg)

A **histogram** has bars that **touch**, because one class ends where the next one begins. In a bar chart for eye colors, there are gaps, because between blue and brown there isn't anything.

Connect the middles of the tops, and you get the **frequency polygon**. It's handy for comparing two groups in one picture.

What can you read from the shape?

- **Like a bell:** many in the middle and few at the ends, as with heights.
- **Long tail to the right:** most are small, and a few are very large, such as incomes or how long phone calls last.
- **Two humps:** there are probably two groups mixed together, such as adults and children.

**Example 3.** If you choose the classes too wide, you don't see anything any more. With only two classes, $[145, 165)$ and $[165, 185)$, there'd be 23 and 17. With a width of 1 cm, you'd have a comb with gaps. Try two or three widths before you believe a picture.

## Classes of different widths

If a class is twice as wide, it's easier to get into. Then the **height** of the bar isn't allowed to be the frequency. It's the frequency divided by the width, the **density**. In a histogram, the **area** shows how many there are.

**Example 4.** Age of visitors: $[0, 10)$: 20 people, $[10, 20)$: 30, $[20, 60)$: 80. If you drew a bar with a height of 80, it'd look as if nearly everyone were an adult. Correct heights: 2, 3 and 2 people per year of age.

## Cheating with pictures

Look at the axis first. If it doesn't start at zero, a tiny difference looks like a skyscraper. If somebody draws money bags twice as high, they also get twice as wide, and so they look four times as big. And a pie chart in 3D makes the slice in front look larger. If a picture surprises you, read the numbers.

## Your turn

**What's the relative frequency of a value that occurs 6 times among 40?** 15%.

**What does a cumulative frequency of 23 mean?** 23 values are in this class or in one before it.

**Why do the bars of a histogram touch?** The variable's continuous, so one class begins exactly where the last one ends.

**About how many classes do you take for 100 values?** About 10, the square root of 100.

**What could two humps in a histogram mean?** That two different groups have been mixed together.

## What to take away

Sort data into a table: how often, what share, and how many up to here. With many values, use 5 to 10 equal classes and their midpoints. In a histogram, the bars touch and the area counts. The shape tells the story.
