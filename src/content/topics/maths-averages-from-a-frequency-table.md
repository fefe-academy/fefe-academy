---
title: "Averages from a Frequency Table"
level: 1
subject: maths
unit: "R"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "If 11 friends have one sibling, you don't have to write down the number 1 eleven times. Learn to find the mean, the median and the mode straight from a table or a bar chart."
---
To find the average, you add everything up and divide by how many there are. With five numbers, that's done in no time. But with 400? If you have the table, it's easy again, because it has already done most of the work. Where it says "3 siblings: 25 people", there are 25 threes in the heap. And nobody adds 25 threes one by one. You multiply.

## How do you find the mean from a table?

Multiply each value by its frequency, add these products, and divide by the number of all values.

$$
 \bar{x} = \frac{x_1 f_1 + x_2 f_2 + \ldots}{N} 
$$

It helps to add a column.

| Siblings $x$ | $f$ | $x \cdot f$ | Cumulative $F$ |
| --- | --- | --- | --- |
| 0 | 6 | 0 | 6 |
| 1 | 11 | 11 | 17 |
| 2 | 5 | 10 | 22 |
| 3 | 2 | 6 | 24 |
| 4 | 1 | 4 | 25 |
| **Total** | **25** | **31** | |

**Example 1.** $\bar{x} = 31 \div 25 = 1.24$ siblings. Of course nobody has 1.24 siblings. The mean tells you how many each would have if all the siblings were shared out evenly.

There are two popular mistakes. Dividing by 5, because the table has 5 rows: no, there are 25 people. And forgetting the zeros: those 6 people count, too, although they don't add anything.

## And the mode?

It's the value with the highest frequency. Here it's **1** sibling. Not 11! The 11 is only how often. In a bar chart, the mode is what's written under the highest bar.

## And the median?

It's the value in the **middle**, when all of them stand in a row by size. In the table, they're already sorted. So you only have to find the middle person.

- If $N$ is odd, it's number $\frac{N + 1}{2}$.
- If $N$ is even, there are two in the middle, number $\frac{N}{2}$ and the next one. Take their average.

**Example 2.** $N = 25$: person number 13. Look at the cumulative column. Up to 0 siblings, it's 6 people. Up to 1 sibling, it's 17. So number 13 is among those with **1**. The median's 1.

**Example 3.** Another group of 40: 0 pets: 8, 1 pet: 12, 2 pets: 9, 3 pets: 7, 4 pets: 4. Cumulative: 8, 20, 29, 36, 40. The middle ones are number 20 and 21. Number 20 has 1 pet, number 21 has 2. So the median is 1.5. Mean: $0 + 12 + 18 + 21 + 16 = 67$, and $67 \div 40 = 1.675$.

![Twenty-five people in a row, sorted by their number of siblings: 6 with zero, 11 with one, 5 with two, 2 with three and 1 with four. An arrow points to the thirteenth person, who has one sibling.](/figures/middleperson.svg)

## What if there are classes?

Then you don't know the exact values. Take the **middle of each class** instead, as if everyone in it stood there.

**Example 4.** Heights:

| Height (cm) | Middle | $f$ | Middle · $f$ |
| --- | --- | --- | --- |
| 145 to under 155 | 150 | 3 | 450 |
| 155 to under 165 | 160 | 10 | 1,600 |
| 165 to under 175 | 170 | 6 | 1,020 |
| 175 to under 185 | 180 | 1 | 180 |
| **Total** | | **20** | **3,250** |

$\bar{x} \approx 3{,}250 \div 20 = 162.5$ cm. That's an estimate. With the real numbers from the last lesson it's 161.95 cm. It's off by half a centimeter, and you've saved a lot of adding.

## What about weights?

The same idea works when some things simply **count more** than others.

**Example 5.** In a course, the final test counts 50%, the project 30% and homework 20%. Somebody has 6, 8 and 9 points out of 10. $0.5 \times 6 + 0.3 \times 8 + 0.2 \times 9 = 3 + 2.4 + 1.8 = 7.2$. The simple average would be 7.67. But the test weighs more, and it was the worst.

**Example 6.** *Two groups together.* Group A has 20 people with an average of 7, and group B has 30 people with an average of 6. Is the average of everyone 6.5? No: $\frac{20 \times 7 + 30 \times 6}{50} = \frac{320}{50} = 6.4$. The larger group pulls harder.

**Example 7.** *What do I need?* You've had four tests with an average of 6.5. What do you need on the fifth one to get an average of 7? All five together have to make $5 \times 7 = 35$ points. You have $4 \times 6.5 = 26$. So you need 9.

**Example 8.** *Finding a missing frequency.* The values 1, 2, 3 and 4 have the frequencies 5, 8, $f$ and 3, and the mean is 2.25. What's $f$? $\frac{5 + 16 + 3f + 12}{16 + f} = 2.25$. So $33 + 3f = 36 + 2.25f$, which gives $0.75f = 3$ and $f = 4$.

## Your turn

**How do you find the mean from a frequency table?** Multiply each value by its frequency, add the products and divide by the total number of values.

**By which number do you divide, the number of rows or the number of people?** By the number of people, which is the sum of all the frequencies.

**Where do you find the mode in a bar chart?** Under the highest bar. It's the value at the bottom, not the height of the bar.

**There are 60 values. Which ones are in the middle?** Number 30 and number 31. The median is the average of these two.

**Which value do you use for a class from 20 to under 30?** Its middle, 25. So the mean you get is an estimate.

## What to take away

In a table, each value counts as many times as its frequency says. So multiply, add and divide by the number of people. The mode has the highest frequency, and the median belongs to the person in the middle, whom you find with the cumulative column. For classes, use their middles.
