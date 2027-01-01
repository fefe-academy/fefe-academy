---
title: "Parameters of a Distribution: Center and Spread"
level: 3
subject: maths
unit: "J"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two classes with the same average can be completely different. Learn to sum up a whole list of data with two numbers, and to say how unusual a single value is."
---
Two archers shoot five arrows each. The first one scores 7, 7, 8, 7, 6. The second one scores 10, 4, 10, 1, 10. Both have an average of exactly 7. Which one would you rather have on your team? And which one would you rather have standing next to you with a bow? The average can't answer that. You need a second number, one that says how far the values are scattered.

## The center

- The **mean** $\bar x = \frac{\sum x_i f_i}{N}$: the balance point of the data. ($\sum$ means "add up everything of this kind".)
- The **median** $Me$: half of the values are below it, half above.
- The **mode** $Mo$: the one that comes most often.

**Example 1.** Salaries in a small company: 1,800, 1,900, 2,000, 2,100 and the boss with 12,200. Mean: 4,000. Median: 2,000. Nobody earns anything close to 4,000. One single value pulls the mean up, but it doesn't bother the median. So if there are extreme values, the median tells you more.

## The spread

How far is each value from the mean? If you add up all these distances with their signs, you always get zero. So **square** them first. The mean of the squares is the **variance**, and its root's the **standard deviation**:

$$
\sigma^2 = \frac{\sum (x_i - \bar x)^2 f_i}{N} = \frac{\sum x_i^2 f_i}{N} - \bar x^2 \qquad \sigma = \sqrt{\sigma^2}
$$

The second form's much faster: the mean of the squares minus the square of the mean.

**Example 2.** First archer: squares 49, 49, 64, 49, 36, together 247. $\frac{247}{5} - 49 = 0.4$, $\sigma = 0.63$. Second archer: 317. $\frac{317}{5} - 49 = 14.4$, $\sigma = 3.79$. So now it's clear who should be on your team.

![Two dot plots with the same mean at 7. The dots of the first archer are close together, and those of the second one are spread far apart.](/figures/twoarchers.svg)

Why the root at the end? The variance is in "points squared". The root brings it back to points.

## With a table

**Example 3.** Goals in 20 soccer games:

| $x_i$ | $f_i$ | $x_i f_i$ | $x_i^2 f_i$ |
| --- | --- | --- | --- |
| 0 | 3 | 0 | 0 |
| 1 | 6 | 6 | 6 |
| 2 | 5 | 10 | 20 |
| 3 | 4 | 12 | 36 |
| 4 | 2 | 8 | 32 |
| total | 20 | 36 | 94 |

$\bar x = \frac{36}{20} = 1.8$. $\sigma^2 = \frac{94}{20} - 1.8^2 = 1.46$, $\sigma = 1.21$ goals. The fourth column isn't the square of the third! It's $x$ squared, times $f$. This is where most mistakes happen.

**Example 4.** With **classes**, such as heights from 150 to 160, take the middle of each class, 155, for everybody in it. You lose a little accuracy, but it's good enough.

| Height | middle | $f_i$ |
| --- | --- | --- |
| 150–160 | 155 | 8 |
| 160–170 | 165 | 14 |
| 170–180 | 175 | 6 |
| 180–190 | 185 | 2 |

$\bar x = \frac{4970}{30} = 165.7$, $\sigma = 8.5$ cm.

## What does sigma tell you?

For many data sets with a hill in the middle, about 68% of the values lie between $\bar x - \sigma$ and $\bar x + \sigma$, and about 95% within $2\sigma$.

**Example 5.** The goals again: $1.8 \pm 1.21$ goes from 0.59 to 3.01. So that's the games with 1, 2 or 3 goals: 15 of 20, or 75%. Not far from 68.

**Comparing** spreads: a deviation of 5 kg is a lot for dogs, but nothing for elephants. So divide by the mean. The **coefficient of variation** is $CV = \frac{\sigma}{\bar x}$.

**Example 6.** Mice: mean 20 g, $\sigma$ 3 g: 15%. Elephants: mean 5,000 kg, $\sigma$ 400 kg: 8%. The elephants are more alike, although 400 kg sounds like so much more.

**Standardizing** a single value: $z = \frac{x - \bar x}{\sigma}$. It says how many deviations you're above or below the mean.

**Example 7.** In French, you've got 7, with a class mean of 6 and $\sigma = 2$. In biology, you've got 6, with a mean of 4.5 and $\sigma = 1$. $z = 0.5$ and $z = 1.5$. So compared with the others, biology was the better one, even though the grade's lower.

## What happens if everything changes?

**Example 8.** Everybody in the company gets 100 more. The mean goes up by 100, and $\sigma$ doesn't change, since everybody moves together. If everybody gets 10% more, both the mean and $\sigma$ are multiplied by 1.1. So a percentage makes the differences bigger.

**Example 9.** A class of 20 has a mean of 6, and a class of 30 has one of 7. Both together? Not 6.5! $\frac{120 + 210}{50} = 6.6$. The bigger class counts for more. That's a **weighted mean**.

## Your turn

**What does the standard deviation measure?** How far the values typically lie from the mean.

**What's the fast formula for the variance?** The mean of the squares minus the square of the mean.

**Which one suffers from a single extreme value, the mean or the median?** The mean. The median hardly changes.

**All the values go up by 10. What happens to $\sigma$?** Nothing. The distances between the values stay the same.

**What does $z = -2$ mean?** The value lies two standard deviations below the mean.

## What to take away

One number for the center, one for the spread. Mean and standard deviation belong together, and with z = (x − mean)/σ, you can compare values from different worlds.
