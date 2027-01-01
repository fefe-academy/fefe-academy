---
title: "Scatter Plots, Covariance and Correlation"
level: 4
subject: maths
unit: "K"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Do tall people have big feet? Turn a cloud of points into one number between −1 and 1, and learn what it says and what it will never say."
---
On days on which a lot of ice cream is sold, more people drown. It's true, and the numbers are very clear. So should we forbid ice cream? You're laughing, because you know right away what's behind it: on hot days, people eat ice cream, and they go swimming. But with other headlines, nobody laughs. "People who drink coffee live longer." There, you need the same suspicion, and a tool that says how strong the connection really is.

## A cloud of points

Two values for each person: height and shoe size, for example. Each pair's a point, and all of them together are a **scatter plot**.

![Four scatter plots: a strong rising cloud, a weak rising one, a falling one, and one without any direction.](/figures/cloudkinds.svg)

Look first: does the cloud rise or fall? Is it narrow or wide? Is it straight or bent? Are there any outliers?

## The covariance

Put a cross through the **centroid** $(\bar x, \bar y)$. Points at the top right and at the bottom left say "both go in the same direction". The other two corners say the opposite.

$$
s_{xy} = \frac{\sum(x_i - \bar x)(y_i - \bar y)}{n} = \frac{\sum x_iy_i}{n} - \bar x\bar y
$$

Plus times plus and minus times minus are positive. So a rising cloud has a positive covariance.

**Example 1.** Hours of studying and points in a test:

| $x$ | 1 | 2 | 4 | 5 | 8 |
| --- | --- | --- | --- | --- | --- |
| $y$ | 3 | 5 | 6 | 8 | 8 |

$\bar x = 4$, $\bar y = 6$. $\sum xy = 3 + 10 + 24 + 40 + 64 = 141$. $s_{xy} = \frac{141}{5} - 24 = 4.2$.

Is 4.2 a lot? You can't tell. In minutes instead of hours, it would be 252. The covariance depends on the units.

## The correlation coefficient

Divide by both standard deviations:

$$
r = \frac{s_{xy}}{s_x \cdot s_y} \qquad -1 \le r \le 1
$$

**Example 2.** $s_x^2 = \frac{1 + 4 + 16 + 25 + 64}{5} - 16 = 6$, $s_x = 2.45$. $s_y^2 = \frac{9 + 25 + 36 + 64 + 64}{5} - 36 = 3.6$, $s_y = 1.90$. $r = \frac{4.2}{2.45 \cdot 1.90} = 0.90$. A strong connection.

| $\lvert r\rvert$ | Connection |
| --- | --- |
| 1 | all the points on a straight line |
| 0.8 to 1 | strong |
| 0.5 to 0.8 | medium |
| under 0.3 | weak or none |

$r$ has no unit. In minutes, inches or dollars, it stays 0.90. That's what it was invented for.

**Example 3.** $r = -0.95$ is just as strong as $0.95$. The sign only gives the direction.

**Why can't it be larger than 1?** Look at the values as vectors, $\vec u = (x_i - \bar x)$ and $\vec v = (y_i - \bar y)$. Then $r = \frac{\vec u \cdot \vec v}{|\vec u||\vec v|}$: that's the **cosine of the angle** between them! The dot product's turned up in statistics, and a cosine is never larger than 1.

## What $r$ doesn't see

**Example 4.** $(-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4)$: $y = x^2$ exactly. $\bar x = 0$, $\sum xy = -8 - 1 + 0 + 1 + 8 = 0$. So $r = 0$. A perfect connection, and $r$ doesn't notice. It only knows **straight** lines.

![Two clouds with the same correlation coefficient: one is a real rising cloud, and the other is a shapeless one with a single outlier far away.](/figures/samecorr.svg)

**Example 5.** One single outlier is enough. Take 10 points without any direction, all between 0 and 1, and add $(10, 10)$. Suddenly, $r$ is about 0.99. So always **draw** first, and only then calculate. In 1973, Francis Anscombe published four sets of data with the same means, the same deviations and the same $r = 0.816$. Drawn, one is a cloud, one a curve, one a line with an outlier, and one a wall.

## Correlation isn't causation

If $x$ and $y$ go together, there can be five reasons:
1. $x$ causes $y$.
2. $y$ causes $x$.
3. A third thing causes both: the heat, for ice cream and drowning.
4. They affect each other.
5. Chance.

**Example 6.** The more firefighters come to a fire, the greater the damage. Should they stay at home? No. The size of the fire causes both.

**Example 7.** In the countries of Europe, more storks go together with more births. Large countries have more of both. In 2000, somebody really calculated it: $r = 0.62$.

How can you find out what the cause is? With an **experiment**: leave it to chance who gets the medicine and who doesn't. Then, no third thing can be hiding behind it.

**Example 8.** With a calculator: enter the pairs, and it gives you $\bar x$, $s_x$, $\bar y$, $s_y$ and $r$. But it's going to give you an $r$ for shoe size and telephone numbers, too. Asking whether the question makes sense is your job.

## Your turn

**What does a positive covariance mean?** Large values of $x$ tend to come with large values of $y$.

**Why isn't the covariance enough?** Because it depends on the units.

**Between which values is $r$?** Between $-1$ and 1.

**$r = 0$. Is there no connection?** No straight one. There can still be a curved one.

**$r = 0.9$ between $x$ and $y$. Does $x$ cause $y$?** Not necessarily. Something else could cause both.

## What to take away

Draw the cloud, find the covariance, and divide it by both standard deviations. r says how close the points are to a straight line and in which direction, but it never says why.
