---
title: "Variance and Standard Deviation"
level: 2
subject: maths
unit: "L"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two classes with the same average can be worlds apart. Measure how far the values spread, step by step, and learn what one standard deviation means."
---
Two archers each shoot five arrows. The average of the first one's hits is exactly in the center. So is the average of the second one. Who's better? The first one's arrows are all within a hand's width of the middle. The second one's are spread all over: one far left, one far right, one in a tree. Left and right cancel out, and "on average", they hit the center. An average without spread is only half of the story.

## How far from the middle?

The simplest measure is the **range**: largest minus smallest. But it only looks at two values. One crazy arrow, and it says nothing about the other four.

So look at **every** value, and ask how far it is from the mean: $x - \bar{x}$, the **deviation**.

**Example 1.** Two students, five tests each:

- Ada: 6, 7, 7, 7, 8. Mean 7.
- Ben: 3, 10, 7, 5, 10. Mean 7.

Deviations: Ada $-1, 0, 0, 0, 1$. Ben $-4, 3, 0, -2, 3$. Add them, and you get 0 for both. That's always the case. The mean is the point where plus and minus balance each other. So simply adding doesn't help.

## Square, and the minus is gone

The **variance** is the mean of the squared deviations:

$$
\sigma^2 = \frac{\sum (x_i - \bar{x})^2 f_i}{N}
$$

Ada: $\frac{1 + 0 + 0 + 0 + 1}{5} = 0.4$. Ben: $\frac{16 + 9 + 0 + 4 + 9}{5} = 7.6$.

But the units have been squared as well: points squared, or square dollars, and nobody knows what that is. So take the root. That's the **standard deviation**:

$$
\sigma = \sqrt{\sigma^2}
$$

Ada: $\sigma \approx 0.63$. Ben: $\sigma \approx 2.76$. In words: Ada's results are typically about half a point away from 7, and Ben's nearly three. If you had to bet on the next test, whose result could you predict better?

![Two rows of dots with the same mean of 7. Ada's dots are close together, Ben's are spread from 3 to 10. A bracket shows one standard deviation on each side of the mean.](/figures/sametwo.svg)

## The shortcut

There's a formula that saves you all those differences:

$$
\sigma^2 = \frac{\sum x_i^2 f_i}{N} - \bar{x}^2
$$

"The mean of the squares minus the square of the mean."

**Example 2.** Ben: squares 9, 100, 49, 25, 100, together 283. $\frac{283}{5} - 49 = 56.6 - 49 = 7.6$. The same.

**Example 3.** From a table: the 25 families.

| $x$ | $f$ | $x f$ | $x^2 f$ |
| --- | --- | --- | --- |
| 0 | 4 | 0 | 0 |
| 1 | 7 | 7 | 7 |
| 2 | 9 | 18 | 36 |
| 3 | 4 | 12 | 36 |
| 4 | 1 | 4 | 16 |
| | 25 | 41 | 95 |

$\bar{x} = 1.64$, $\sigma^2 = \frac{95}{25} - 1.64^2 = 3.8 - 2.6896 = 1.1104$, $\sigma \approx 1.05$ children.

Careful: $x^2 f$ means that you square first and multiply after that. Only the $x$ is squared, not the $f$. And if your variance comes out negative, there's a mistake. Something squared can't be negative.

With classes, you do the same with the midpoints.

## What does one σ tell you?

If the data look like a bell, then

- about **68%** of the values are within one $\sigma$ of the mean,
- about **95%** within two,
- nearly all, 99.7%, within three.

**Example 4.** The heights of a group have the mean 170 cm and $\sigma = 6$ cm. So about 68% are between 164 and 176, and about 95% between 158 and 182. Somebody with 190 is more than three $\sigma$ away. That's really rare.

And what about other shapes? At least, it's never less than 75% within two $\sigma$, for any data in the world. A Russian mathematician named Chebyshev proved that.

## Shifting and stretching

**Example 5.** A teacher gives everybody one more point. The mean goes up by 1. And $\sigma$? It doesn't change, because everybody moves together and the distances stay the same. If she doubles all the points, $\sigma$ doubles, too, and the variance gets four times as large.

## Why not simply drop the minus?

You could take the deviations without their signs, and work out their mean. For Ben, that'd be $\frac{4 + 3 + 0 + 2 + 3}{5} = 2.4$. This exists, and it's called the **mean deviation**. It's perfectly reasonable. But squares have an advantage: they're much easier to calculate with, and the variances of independent things can simply be added. All the statistics that you'll ever meet later on is built on that. So everybody uses the squares, and your calculator has a key for it, mostly called $\sigma_n$ or $\sigma_x$. There's often a second key with $n - 1$. That one's for when your data is only a sample. For now, take the one with $n$.

## Your turn

**What's the sum of all the deviations from the mean?** Always zero.

**Why do you square the deviations?** So that plus and minus don't cancel, and large deviations count more.

**What's the standard deviation if the variance is 9?** 3, the root of it.

**All the values in a list are equal. What's σ?** Zero. Nothing is spread.

**The mean's 50 and σ is 4. Between which values do about 95% lie, if it's a bell?** Between 42 and 58, two σ on each side.

## What to take away

The variance is the mean of the squared distances from the mean, or "mean of the squares minus square of the mean". Its root is the standard deviation, with the same unit as the data. In a bell shape, 68% lie within one σ and 95% within two.
