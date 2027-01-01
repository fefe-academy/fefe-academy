---
title: "Two Variables: Scatter Plots and Correlation"
level: 3
subject: maths
unit: "J"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Do tall people have big feet? Plot one against the other, and a cloud of dots shows you how closely two things are connected, and what that does not prove."
---
In towns with more fire trucks, more buildings burn down. Should we sell the fire trucks? Children with bigger feet can read better. Should we stretch their feet? Both of these are true, by the way. You can measure it. And both conclusions are nonsense. So there's something you need to know about two things that go up together, before you read the next headline.

## A cloud of dots

For each person, you have a **pair**: height and shoe size, say. Each pair becomes one dot. The whole picture's called a **scatter plot**.

![Four small scatter plots. In the first, the dots rise closely along a line, in the second they fall, in the third they are spread without any direction, and in the fourth they follow a curve.](/figures/fourclouds.svg)

- The dots rise: **positive** correlation. More of one goes with more of the other.
- The dots fall: **negative** correlation.
- The narrower the cloud, the **stronger** it is.
- No direction: no correlation.

**Example 1.** Temperature and ice cream: positive. Temperature and hot chocolate: negative. Shoe size and grade in maths: none. Side and area of a square: not a cloud at all, but a curve. There, one number fixes the other completely. That's a **function**, and not just a correlation.

## How strong?

Draw a cross through the **centroid** $(\bar x, \bar y)$. It makes four fields. Dots at the top right and the bottom left speak for "positive". The other two fields speak for "negative". The **covariance** adds all that up:

$$
\sigma_{xy} = \frac{\sum x_i y_i}{N} - \bar x \cdot \bar y
$$

![A scatter plot with a dashed cross through the centroid. The top right and bottom left fields are marked plus, the other two are marked minus.](/figures/fourfields.svg)

It depends on the units, though. In millimeters, it's larger than in meters. So divide it by both standard deviations. The **correlation coefficient**:

$$
r = \frac{\sigma_{xy}}{\sigma_x \cdot \sigma_y} \qquad -1 \le r \le 1
$$

| $r$ | Meaning |
| --- | --- |
| 1 or −1 | all the dots on one line |
| about 0.9 | strong |
| about 0.5 | weak, but visible |
| about 0 | no line in it |

**Example 2.** Five students, hours of practice $x$ and points $y$:

| $x$ | $y$ | $x^2$ | $y^2$ | $xy$ |
| --- | --- | --- | --- | --- |
| 1 | 3 | 1 | 9 | 3 |
| 2 | 5 | 4 | 25 | 10 |
| 4 | 6 | 16 | 36 | 24 |
| 6 | 9 | 36 | 81 | 54 |
| 7 | 7 | 49 | 49 | 49 |
| **20** | **30** | **106** | **200** | **140** |

$\bar x = 4$, $\bar y = 6$. $\sigma_x = \sqrt{\frac{106}{5} - 16} = 2.28$. $\sigma_y = \sqrt{40 - 36} = 2$. $\sigma_{xy} = 28 - 24 = 4$. $r = \frac{4}{2.28 \cdot 2} = 0.88$. Strong and positive.

**Example 3.** What happens to $r$ if you count the hours in minutes? Nothing. $\sigma_{xy}$ and $\sigma_x$ both become 60 times as large. So $r$ has no unit.

**Example 4.** $r = 0$ doesn't mean "no connection". Take $(-2, 4)$, $(-1, 1)$, $(0, 0)$, $(1, 1)$, $(2, 4)$: $\sum xy = 0$ and $\bar x = 0$, so $r = 0$. But all of them lie on $y = x^2$! $r$ only notices straight lines. That's why you should **always draw it first**.

**Example 5.** One single dot can fool $r$. Four points at the corners of a small square have $r = 0$. Add one far away, at $(20, 20)$, and $r$ jumps to nearly 1. With the corners $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$: $r = 0.996$. So look at the picture, not only at the number.

## Together isn't because

If $x$ and $y$ are correlated, there are **four** possible reasons:
1. $x$ causes $y$. Rain makes the streets wet.
2. $y$ causes $x$. More police in places with more crime: the crime came first.
3. Something **third** causes both.
4. Pure chance.

**Example 6.** The fire trucks: big towns have more trucks, and more fires, too. The third thing's the size of the town. And the feet? It's the **age**. A ten-year-old has bigger feet than a five-year-old, and reads better.

**Example 7.** Ice cream sales and people who drown go up together. Is ice cream dangerous? No, it's summer. This example's famous, and for good reason: it looks like medical science, and it's only the weather.

**Example 8.** Between 1999 and 2009, the number of people who drowned in swimming pools in the USA went up and down almost like the number of films with a certain actor, Nicolas Cage. That's chance. If you compare thousands of lists, some pairs will fit beautifully.

How can you ever prove a cause, then? With an **experiment**. You take two groups at random, and you change just one thing. That's how medicines are tested. If you only watch, you'll have to be careful with the word "because".

## Your turn

**What does a falling cloud of dots mean?** Negative correlation: more of one goes with less of the other.

**Between which values does $r$ lie?** Between $-1$ and 1.

**$r = 0$. Does that mean there's no connection at all?** No. There's no straight-line connection, but there could be a curve.

**What changes in $r$ if you measure in centimeters instead of meters?** Nothing. It has no unit.

**Two things are strongly correlated. Does one cause the other?** Not necessarily. A third thing or pure chance may be behind it.

## What to take away

Draw the cloud first, then calculate r. Near 1 or −1, the dots hug a line. But correlation only says that two things go together, never why.
