---
title: "The Normal Distribution and Its Table"
level: 4
subject: maths
unit: "L"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Heights, errors and test scores follow the same bell curve. Change to standard units, read one table, and answer questions about all of them."
---
Measure the height of a thousand people and draw a histogram. You'll see a bell: many near the middle, fewer and fewer toward the ends. Measure the errors of a thermometer or the mass of a thousand loaves of bread and you'll see it again. When a quantity is the sum of many small independent effects, its values pile up in the shape of the **normal distribution**.

## What does the curve tell you?

A normal distribution is described by its mean $\mu$ and its standard deviation $\sigma$, and we write $X \sim N(\mu, \sigma)$. The curve is symmetric around $\mu$, and $\sigma$ decides whether it is narrow or wide.

For a continuous quantity, probability is an **area under the curve**. The total area is 1. The probability of an exact value, such as a height of 170.000… cm, is zero, so $P(X < a)$ and $P(X \leq a)$ are the same.

Three areas are worth knowing:

| Interval | Area |
| --- | --- |
| $\mu \pm \sigma$ | 68.3% |
| $\mu \pm 2\sigma$ | 95.4% |
| $\mu \pm 3\sigma$ | 99.7% |

![A bell curve with the areas within one, two and three standard deviations of the mean: 68.3, 95.4 and 99.7 percent.](/figures/normal-areas.svg)

## How can one table serve for all of them?

Measure how many standard deviations a value lies from its mean:

$$
Z = \frac{X - \mu}{\sigma}
$$

This is called **standardizing**. The variable $Z$ always follows $N(0, 1)$, and the table gives $P(Z \leq z)$, the area to the left of $z$. Here is a part of it:

| $z$ | 0.00 | 0.50 | 1.00 | 1.25 | 1.50 | 1.645 | 1.96 | 2.00 | 2.50 | 3.00 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P(Z \leq z)$ | 0.5000 | 0.6915 | 0.8413 | 0.8944 | 0.9332 | 0.9500 | 0.9750 | 0.9772 | 0.9938 | 0.9987 |

## How do you find the areas that aren't in the table?

The table gives only the left side of positive numbers. Draw the bell each time, shade what you want, and use the symmetry and the total of 1.

- **To the right:** $P(Z > 1.5) = 1 - 0.9332 = 0.0668$.
- **A negative number:** $P(Z \leq -1) = P(Z \geq 1) = 1 - 0.8413 = 0.1587$.
- **Between two values:** the area up to the larger minus the area up to the smaller. $P(-1 \leq Z \leq 2) = 0.9772 - 0.1587 = 0.8185$.
- **Symmetric around zero:** $P(-1.5 \leq Z \leq 1.5) = 2 \times 0.9332 - 1 = 0.8664$.

## How do you solve a complete problem?

The mass of the loaves of a bakery follows $N(500, 12)$, in grams.

**What fraction weighs less than 485 g?** $z = \frac{485 - 500}{12} = -1.25$, so $P = 1 - 0.8944 = 0.1056$. That is 10.6%.

**What fraction weighs between 494 and 518 g?** $z_1 = -0.5$ and $z_2 = 1.5$: $0.9332 - (1 - 0.6915) = 0.6247$, or 62.5%.

**In a batch of 800, how many weigh more than 524 g?** $z = 2$: $P = 0.0228$, and $800 \times 0.0228 = 18$ loaves.

### How do you go from an area back to a value?

The bakery wants to know the mass that 95% of its loaves exceed. Now you know the area and look for the value. 95% must lie to the right, so 5% lies to the left, and $z$ is negative. In the table, 0.95 corresponds to 1.645, so $z = -1.645$. Undo the standardization:

$$
x = \mu + z\sigma = 500 - 1.645 \times 12 = 480.3 \text{ g}
$$

### What if the mean or the deviation is unknown?

Each probability gives one equation. A machine fills bottles with $\sigma = 4$ mL. To what mean should you set it so that only 2.5% hold less than 330 mL? 2.5% on the left means $z = -1.96$. So $330 = \mu - 1.96 \times 4$, and $\mu = 337.8$ mL.

## How does it replace the binomial?

For large $n$, the bars of a binomial follow a bell with the same mean and deviation, $\mu = np$ and $\sigma = \sqrt{np(1-p)}$. The approximation is good if $np$ and $n(1-p)$ are both at least 5.

There is one detail. The binomial takes whole values and the bell is continuous, so each bar occupies from half a unit before to half a unit after. This is the **continuity correction**.

Toss a coin 100 times. What is the probability of 60 heads or more? $\mu = 50$, $\sigma = 5$. The bar of 60 starts at 59.5: $z = \frac{59.5 - 50}{5} = 1.9$, and $P = 1 - 0.9713 = 0.0287$. The exact value is 0.0284. A sum of 41 terms has become one line.

## Your turn

**What does $z = -2$ mean for a value?** That it lies two standard deviations below the mean.

**If $P(Z \leq 1.2) = 0.8849$, what is $P(Z > 1.2)$?** The whole area is 1, so it is $1 - 0.8849 = 0.1151$.

**Why is the probability of an exact value zero in a normal distribution?** Probability is the area under the curve over an interval, and a single value has no width.

**About what percentage of the values lie within two standard deviations of the mean?** About 95%, and only 5% lie outside, half of it at each end.

**What is the continuity correction for?** To replace the bars of a binomial with a continuous curve. Each whole number is widened by half a unit on each side.

## What to take away

In a normal distribution, probability is area under a symmetric bell. Turn every value into $Z = (X - \mu)/\sigma$, draw the area you want, and get it from the table with symmetry and the total of 1. To go from a probability back to a value, find $z$ in the table and use $x = \mu + z\sigma$. With many trials a binomial can be replaced by a bell with the same mean and deviation.
