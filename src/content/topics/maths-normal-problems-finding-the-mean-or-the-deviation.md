---
title: "Normal Problems: Finding the Mean or the Deviation"
level: 5
subject: maths
unit: "K"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Use the table backward to find a limit, a mean or a standard deviation. Learn to set up one or two equations from percentages."
---
The coffee machine at the station should put 200 milliliters into the cup. It can't do that exactly, nobody can. If you set it to 200, half of the customers get too little and complain. If you set it to 230, no one complains, but the boss does. So what should it be set to, so that only one customer in a hundred gets too little? In this question, you know the percentage, and you're looking for the mean. You have to read the table from the inside out.

## Forward, once more

$$
Z = \frac{X - \mu}\sigma
$$

says how many standard deviations $X$ is away from the mean. The table gives $P(Z \le z)$.

**Example 1.** $N(200, 8)$ in ml. Less than 190: $z = -1.25$: $1 - 0.8944 = 0.1056$. Between 195 and 210: $z = -0.625$ and $1.25$: $0.8944 - 0.2660 = 0.628$. A cup holds 220: it overflows with $z = 2.5$: 0.6%.

## Backward: from a percentage to a limit

Look for the probability **inside** the table, and read $z$ at the edge. Then

$$
x = \mu + z\,\sigma
$$

| Below it lies | $z$ |
| --- | --- |
| 90% | 1.28 |
| 95% | 1.645 |
| 97.5% | 1.96 |
| 99% | 2.33 |
| 99.5% | 2.575 |
| 10% | $-1.28$ |

For probabilities under 50%, take the mirror image, with a minus.

**Example 2.** Heights $N(172, 7)$ cm. How high must a door be so that 99% can walk through without ducking? $172 + 2.33\cdot7 = 188.3$ cm. Real doors are 2 m high: $z = 4$.

**Example 3.** The best 10% of a test get a prize. $N(62, 12)$: $62 + 1.28\cdot12 = 77.4$: from 78 points on. The worst 5% have to repeat it: $62 - 1.645\cdot12 = 42.3$.

![A normal distribution table. An arrow starts at a probability inside the table and points to the edges, where z is read.](/figures/insidetable.svg)

**Example 4.** A **symmetric** interval with 80% in the middle: on each side, there are 10%: $z = \pm1.28$. A beginner's mistake is to look up 0.80. Draw the bell and color the area, and you'll see that it's 0.90 on the left of the upper limit.

## Finding the mean

**Example 5.** The coffee machine: $\sigma = 8$, and only 1% may get less than 200. $\frac{200 - \mu}8 = -2.33$: $\mu = 200 + 18.6 = 218.6$ ml. The minus sign's important: 200 lies on the **left** of the mean.

That's nearly 10% more coffee than promised. A better machine with $\sigma = 2$ would need only 204.7. You can calculate how soon it pays off. So precision is money.

## Finding the deviation

**Example 6.** Screws should be $N(50, \sigma)$ mm long, and 95% should be between 49.8 and 50.2. $\frac{0.2}\sigma = 1.96$: $\sigma = 0.102$ mm.

## Both unknown

**Example 7.** 10% of the runners take less than 42 minutes, 20% take more than 55. $\frac{42 - \mu}\sigma = -1.28$, $\frac{55 - \mu}\sigma = 0.84$.

$$
\mu - 1.28\sigma = 42, \qquad \mu + 0.84\sigma = 55
$$

Subtract: $2.12\sigma = 13$: $\sigma = 6.13$, $\mu = 49.8$ min. Two percentages, two equations, two unknowns.

Before you solve, check the signs with a drawing: is the limit on the left or on the right of the middle? 42 has to get a negative $z$, since only 10% are below it.

![A bell curve with two limits: the left tail with ten percent and the right tail with twenty percent are colored. The distances to the middle are marked in units of sigma.](/figures/bothsides.svg)

**Example 8.** Of the apples, 30% weigh over 180 g and 30% less than 150 g. By symmetry, $\mu = 165$, without any table. $\frac{15}\sigma = 0.524$: $\sigma = 28.6$ g.

## Combined with others

**Example 9.** From the coffee machine with $\mu = 210$ and $\sigma = 8$: $P(X < 200) = P(Z < -1.25) = 0.1056$. Five friends buy a cup each. At least one gets too little? $1 - 0.8944^5 = 0.428$. First the normal distribution gives you $p$, and then it's binomial.

**Example 10.** Batteries: type A $N(40, 4)$ hours, type B $N(42, 10)$. You need 35 hours for sure. A: $z = -1.25$: 89.4%. B: $z = -0.7$: 75.8%. So A is the better choice, although B lasts longer on average. If you need 45 hours, A: 10.6%, B: 38.2%. Then it's B.

**Example 11.** Two measurements are added: if $X$ and $Y$ are normal and independent, then $X + Y$ is normal with $\mu_1 + \mu_2$ and $\sqrt{\sigma_1^2 + \sigma_2^2}$. A bolt with $N(9.9, 0.03)$ and a hole with $N(10.0, 0.04)$: the gap's $N(0.1, 0.05)$. It doesn't fit if the gap's negative: $z = -2$: 2.3%. The variances add even for the **difference**.

**Example 12.** Conditional: of the people taller than 180 cm ($N(172, 7)$), what part is over 190? $P(X > 190) = P(Z > 2.57) = 0.0051$; $P(X > 180) = P(Z > 1.14) = 0.127$: 4%. Each further step upward gets rarer and rarer.

## The steps

1. Write down what you know as $P(X < \dots) = \dots$.
2. Turn it into "less than", if necessary with $1 - \dots$.
3. Read $z$ from inside the table, with its sign.
4. $\frac{x - \mu}\sigma = z$, and solve for what's missing.
5. Is it plausible? A standard deviation has to be positive.

## Your turn

**How do you find the limit below which 95% lie?** $x = \mu + 1.645 \sigma$.

**What's $z$ if only 1% lie below?** $-2.33$.

**You want the middle 90%. Which value do you look up?** 0.95, since 5% are left over on each side: $z = 1.645$.

**How many pieces of information do you need to find $\mu$ and $\sigma$?** Two percentages with their limits.

**25% are below 40 and 25% above 60. What's $\mu$?** 50, by symmetry.

## What to take away

Read the table from the inside: percentage to z, then z times sigma from the mean. Watch the sign, and use two equations for two unknowns.
