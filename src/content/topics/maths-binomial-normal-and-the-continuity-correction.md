---
title: "Binomial, Normal and the Continuity Correction"
level: 5
subject: maths
unit: "K"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Complete problems that mix both distributions: from one item to a thousand, from exact counts to a bell, and back from a probability to a limit."
---
A factory makes screws. The length of one screw follows a bell curve. Whether it is accepted is a yes or no. The number of rejected screws in a box is a count. One problem has passed through a normal distribution, a probability and a binomial, and if the box is large, it returns to a bell. Knowing which model you are in at each moment is the skill this lesson trains.

## Which distribution is it?

| Question | Model |
| --- | --- |
| How much does it measure, weigh, last? | continuous, often $N(\mu, \sigma)$ |
| How many of $n$ do it? | count, $B(n, p)$ |
| How many of $n$, with $n$ large? | $B(n, p)$, replaced by $N\left(np, \sqrt{npq}\right)$ |

The replacement is reasonable when $np \geq 5$ and $nq \geq 5$, where $q = 1 - p$.

We will use this part of the table of $P(Z \leq z)$:

| $z$ | 0.5 | 0.67 | 1 | 1.25 | 1.28 | 1.5 | 1.645 | 1.96 | 2 | 2.33 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| area | 0.6915 | 0.7486 | 0.8413 | 0.8944 | 0.8997 | 0.9332 | 0.95 | 0.975 | 0.9772 | 0.9901 |

## Problem 1. From a bell to a count

*The life of a battery follows $N(500, 40)$ hours. A device uses 6 independent batteries. What is the probability that at least 5 of them last more than 460 hours?*

**One battery.** $z = \frac{460 - 500}{40} = -1$, and $P(X > 460) = P(Z > -1) = 0.8413$.

**Six batteries.** Now count: $Y \sim B(6, 0.8413)$.

$$
P(Y \geq 5) = 6 \times 0.8413^5 \times 0.1587 + 0.8413^6 = 0.4013 + 0.3546 = 0.756
$$

The answer of the first model is the $p$ of the second.

## Problem 2. The continuity correction

*A medicine cures 80% of patients. It is given to 225. What is the probability that it cures (a) at least 190, (b) exactly 180, (c) fewer than 171?*

$np = 180$, $nq = 45$, both large. $\sigma = \sqrt{225 \times 0.8 \times 0.2} = 6$. So $Y \approx N(180, 6)$.

A whole number $k$ occupies the space from $k - 0.5$ to $k + 0.5$. Write which whole numbers are included and then move half a unit outward:

- **(a)** 190, 191, … begins at 189.5: $z = \frac{9.5}{6} = 1.58$. $P = 1 - 0.9429 = 0.057$.
- **(b)** From 179.5 to 180.5: $z = \pm 0.083$. $P = 2 \times 0.5332 - 1 = 0.066$.
- **(c)** …, 169, 170 ends at 170.5: $z = \frac{-9.5}{6} = -1.58$. $P = 0.057$.

Without the correction, (b) would be zero, which makes no sense for a count.

| The text says | Whole numbers | With the correction |
| --- | --- | --- |
| at least $k$ | $k, k + 1, \ldots$ | $X \geq k - 0.5$ |
| more than $k$ | $k + 1, \ldots$ | $X \geq k + 0.5$ |
| at most $k$ | $\ldots, k$ | $X \leq k + 0.5$ |
| fewer than $k$ | $\ldots, k - 1$ | $X \leq k - 0.5$ |

## Problem 3. A limit from a probability

*The time to finish a test follows $N(70, 12)$ minutes. How much time must be given so that 90% finish?*

You know the area, 0.90, and look for $z$. In the table it is 1.28. So $x = 70 + 1.28 \times 12 = 85.4$ minutes.

*And between which two times does the central half finish?* 25% remain on each side, so the upper limit has an area of 0.75 to its left, with $z = 0.67$. The times are $70 \pm 0.67 \times 12$, from 62.0 to 78.0 minutes. They are the quartiles.

## Problem 4. An unknown parameter

*The mass of some apples follows $N(\mu, 15)$ grams. 6.68% weigh more than 200 g. Find $\mu$, and the fraction that weighs between 160 and 190 g.*

$P(Z > z) = 0.0668$ gives $z = 1.5$. $200 = \mu + 1.5 \times 15$, so $\mu = 177.5$ g. For the interval, $z_1 = \frac{-17.5}{15} = -1.17$ and $z_2 = \frac{12.5}{15} = 0.83$: $0.7967 - 0.1210 = 0.676$.

## Problem 5. How many should you prepare?

*A hotel knows that 10% of the people who book don't come. It has 200 rooms and accepts 215 bookings. What is the probability that somebody has no room? How many bookings could it accept so that this probability is only 1%?*

$Y \sim B(215, 0.9)$: $\mu = 193.5$ and $\sigma = \sqrt{19.35} = 4.40$. There is trouble if $Y \geq 201$: $z = \frac{200.5 - 193.5}{4.40} = 1.59$. $P = 0.056$.

For 1%, $z = 2.33$. With $n$ bookings: $200.5 = 0.9n + 2.33\sqrt{0.09n}$. Let $t = \sqrt{n}$: $0.9t^2 + 0.699t - 200.5 = 0$, so $t = 14.54$ and $n = 211.6$. It can accept 211 bookings.

## Your turn

**How do you know whether to use a normal or a binomial distribution?** A measurement that can take any value calls for a normal, and a count of successes in a fixed number of trials calls for a binomial.

**Which value do you use for "more than 40" when you replace a binomial with a normal?** The first whole number included is 41, which begins at 40.5. So you calculate $P(X \geq 40.5)$.

**When can you replace a binomial with a normal distribution?** When $np$ and $n(1 - p)$ are both at least 5, so that the shape is close enough to a symmetric bell.

**In a problem with two models, what links them?** The probability you obtain for one item with the first model becomes the $p$ of the count in the second.

**What do you look for in the table when you know the probability?** You look for the area among the values inside the table and read the $z$ that corresponds to it. Then $x = \mu + z\sigma$.

## What to take away

Ask first whether the quantity is measured or counted. The probability of one item becomes the $p$ of a count. With many trials, use a normal distribution with mean $np$ and deviation $\sqrt{npq}$, and widen each whole number by half a unit. To find a limit, go from the area to $z$ and from $z$ to $x$. For an unknown parameter, write the equation that $z$ gives you.
