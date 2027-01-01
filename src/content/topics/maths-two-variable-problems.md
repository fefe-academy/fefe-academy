---
title: "Two-Variable Problems"
level: 4
subject: maths
unit: "K"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "From raw data to a prediction, with judgment: complete problems with tables, regression lines and the questions that the calculator never asks."
---
A detective finds a footprint at the scene, 29 cm long. At the police station, there's a table with the feet and the heights of 200 people. "The culprit's around 1.80 m tall," says the lab, "give or take 5 cm." Nobody's seen this person. And still, with one line through a cloud of points, you know something about them. How good is the guess? And when would it be nonsense? That's what we're going to practice here.

## Everything in one table

$$
y - \bar y = \frac{s_{xy}}{s_x^2}(x - \bar x) \qquad\qquad r^2 = \frac{s_{xy}^2}{s_x^2 \cdot s_y^2}
$$

The regression line always goes through the centroid. And $r^2$ says what part of the ups and downs of $y$ can be explained by $x$.

**Example 1.** Foot length $x$ (cm) and height $y$ (cm) of five people:

| $x$ | $y$ | $x^2$ | $y^2$ | $xy$ |
| --- | --- | --- | --- | --- |
| 23 | 160 | 529 | 25,600 | 3,680 |
| 25 | 168 | 625 | 28,224 | 4,200 |
| 26 | 172 | 676 | 29,584 | 4,472 |
| 27 | 175 | 729 | 30,625 | 4,725 |
| 29 | 185 | 841 | 34,225 | 5,365 |
| **130** | **860** | **3,400** | **148,258** | **22,442** |

- $\bar x = 26$, $\bar y = 172$
- $s_x^2 = 680 - 676 = 4$, $s_y^2 = 29651.6 - 29584 = 67.6$
- $s_{xy} = 4488.4 - 4472 = 16.4$
- $r = \frac{16.4}{\sqrt{4 \cdot 67.6}} = 0.997$
- Line: $y = 172 + 4.1(x - 26) = 4.1x + 65.4$

![Five points for foot length and height with the regression line, which is used to read off the height for a foot of 28 centimeters.](/figures/footheight.svg)

**Example 2.** What's the height for a foot of 28 cm? $4.1 \cdot 28 + 65.4 = 180.2$ cm. And for a foot of 15 cm? 126.9. There, be careful: no adult in the table had such a foot. Somebody with a 15 cm foot is a small child, and is under a meter tall. Outside the range of the data, the line's only a guess.

## Backward needs the other line

**Example 3.** Somebody's 180 cm tall. How long are their feet? You may **not** simply solve the line for $x$. For predicting $x$ from $y$, there's a line of its own: $x - 26 = \frac{16.4}{67.6}(y - 172)$: $x = 26 + 0.2426 \cdot 8 = 27.94$ cm. Here, $r$ is nearly 1, so both lines nearly agree. With $r = 0.5$, they'd be very different.

**Example 4.** The two slopes are $b = \frac{s_{xy}}{s_x^2}$ and $b' = \frac{s_{xy}}{s_y^2}$, and $b \cdot b' = r^2$: $4.1 \cdot 0.2426 = 0.9947$. So from two regression lines, you get $r$ at once, with the sign of the slopes.

**Example 5.** $y = -0.8x + 20$ and $x = -0.5y + 16$: $r^2 = 0.4$, $r = -0.63$. They meet at the centroid: $x = -0.5(-0.8x + 20) + 16 = 0.4x + 6$: $x = 10$, $y = 12$.

## Is it worth it?

**Example 6.** $r = 0.6$ sounds good. But $r^2 = 0.36$: only 36% of the ups and downs in $y$ are explained. The other 64% come from something else. For one single person, this prediction isn't worth much, though it may be fine for averages.

| $r$ | $r^2$ |
| --- | --- |
| 0.99 | 98% |
| 0.9 | 81% |
| 0.7 | 49% |
| 0.5 | 25% |
| 0.3 | 9% |

## Tables with two entries

When many people have the same pair, you count them:

| $x$: siblings \ $y$: pets | 0 | 1 | 2 | total |
| --- | --- | --- | --- | --- |
| 0 | 6 | 3 | 1 | 10 |
| 1 | 4 | 5 | 3 | 12 |
| 2 | 1 | 3 | 4 | 8 |
| total | 11 | 11 | 8 | 30 |

**Example 7.** $\bar x = \frac{12 + 16}{30} = 0.933$, $\bar y = \frac{11 + 16}{30} = 0.9$. $\sum xy = 1 \cdot 1 \cdot 5 + 1 \cdot 2 \cdot 3 + 2 \cdot 1 \cdot 3 + 2 \cdot 2 \cdot 4 = 33$. $s_{xy} = 1.1 - 0.84 = 0.26$: positive, but weak: $s_x = 0.772$, $s_y = 0.790$, $r = 0.43$.

**Example 8.** From the edges, you get the **marginal** distributions. And a **conditional** one: among those with 2 siblings, $\frac 48 = 50\%$ have two pets, and among those without, 10%. If these percentages were the same everywhere, then $x$ and $y$ would be **independent**.

## Not everything is straight

**Example 9.** Bacteria: $(0, 100), (1, 210), (2, 390), (3, 820)$. With the line: $r = 0.96$, not bad. But with $\ln y$: 4.605, 5.347, 5.966, 6.709: $r = 0.999$. So $\ln y = 0.693x + 4.617$, which means $y = 101 \cdot 2.00^x$. They double every hour. Whoever looks at the plot first sees the bend.

## Questions to ask at the end

Is the number inside the range of the data? Is $r^2$ high enough for what I'm planning? Did I draw it, and was the cloud straight? Is there an outlier that's pulling the line? And could there be a third thing behind it? No calculator has ever asked one of these questions, and they're worth more than the third decimal.

## Your turn

**Through which point does the regression line always go?** Through the centroid $(\bar x, \bar y)$.

**$r = 0.8$. What part of the variation is explained?** 64%.

**Why is it dangerous to predict outside the range?** Because nobody knows whether the line goes on like that.

**Which line do you need to estimate $x$ from $y$?** The regression line of $x$ on $y$, with $s_y^2$ in the denominator.

**What do you do before calculating $r$?** Draw the scatter plot.

## What to take away

Set up the table, find the centroid, the covariance, r and the line. Predict only inside the range, judge with r², and for the way back, use the other line.
