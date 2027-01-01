---
title: "Regression and Prediction"
level: 4
subject: maths
unit: "K"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Fit a line through a cloud of points, measure how good it is, and learn when a prediction can be trusted and when it can't."
---
An ice cream shop writes down the temperature and its sales every day. The points don't lie on a line, but they clearly rise together. If tomorrow's forecast is 30 °C, how much ice cream should they make? A **regression line** turns the cloud of points into an answer, and a second number says how far you can trust it.

## Which quantities do you need?

Take five days, with the temperature $x$ in °C and the sales $y$ in kilograms. Add three columns:

| $x$ | $y$ | $x^2$ | $y^2$ | $xy$ |
| --- | --- | --- | --- | --- |
| 18 | 20 | 324 | 400 | 360 |
| 20 | 26 | 400 | 676 | 520 |
| 24 | 30 | 576 | 900 | 720 |
| 26 | 38 | 676 | 1,444 | 988 |
| 32 | 46 | 1,024 | 2,116 | 1,472 |
| **120** | **160** | **3,000** | **5,536** | **4,060** |

From the totals, with $n = 5$:

- Means: $\bar{x} = 24$ and $\bar{y} = 32$.
- Variances: $\sigma_x^2 = \frac{3{,}000}{5} - 24^2 = 24$ and $\sigma_y^2 = \frac{5{,}536}{5} - 32^2 = 83.2$.
- Covariance: $\sigma_{xy} = \frac{4{,}060}{5} - 24 \times 32 = 44$.

The **covariance** is positive, so both tend to be above their means on the same days. Its size depends on the units, so by itself it doesn't say how strong the link is.

## How strong is the relation?

Divide the covariance by the two standard deviations. The result has no units and always lies between $-1$ and 1. It is the **correlation coefficient**:

$$
r = \frac{\sigma_{xy}}{\sigma_x\sigma_y} = \frac{44}{4.899 \times 9.121} = 0.985
$$

Near 1 or $-1$, the points almost form a line. Near 0, there is no **linear** relation, though there might be a curved one.

## How do you find the line?

The best line is the one that makes the sum of the squares of the vertical errors as small as possible. It passes through $(\bar{x}, \bar{y})$ and has the slope $\dfrac{\sigma_{xy}}{\sigma_x^2}$:

$$
y - \bar{y} = \frac{\sigma_{xy}}{\sigma_x^2}(x - \bar{x})
$$

$$
y - 32 = \frac{44}{24}(x - 24) \quad \Rightarrow \quad y = 1.83x - 12
$$

**What the slope means:** for each extra degree they sell 1.83 kg more. **The prediction:** at 30 °C, $1.83 \times 30 - 12 = 43$ kg.

![Five points of temperature and ice cream sales with the regression line through them, which passes through the mean point (24, 32).](/figures/regression.svg)

### What if you want to predict the temperature from the sales?

You need the other line, of $x$ on $y$, with the slope $\dfrac{\sigma_{xy}}{\sigma_y^2}$: $x - 24 = \frac{44}{83.2}(y - 32)$. If you solved the first equation for $x$ you would get a slightly different line, because it minimizes the errors in $y$ and not those in $x$. The two cross at the mean point. The closer $r$ is to $\pm 1$, the closer they are to each other.

## How much can you trust a prediction?

Look at three things.

**The square of $r$.** $r^2 = 0.97$ is the **coefficient of determination**. It says that 97% of the variation in the sales is explained by the temperature. The remaining 3% comes from everything else, such as weekends and rain.

**The range of the data.** You measured between 18 and 32 °C. A prediction for 30 °C is an **interpolation**, and it is reasonable. For 0 °C the line gives $-12$ kg, which is absurd. Predicting outside the range is an **extrapolation**, and it assumes that nothing changes where nobody has looked.

**The number of points.** With five days, a good $r$ could be luck.

### Does a strong correlation prove a cause?

It doesn't. On hot days people eat more ice cream, and more people drown. The two are correlated, but ice cream doesn't drown anyone. The heat causes both. A **hidden variable** is only one possibility. The cause may run the other way, or it may be chance. To prove a cause you need an experiment in which you change one thing and keep the rest fixed.

### Is a number enough without a drawing?

Never. In 1973 the statistician Francis Anscombe published four sets of data with practically the same means, variances, correlation and regression line. One is a normal cloud, one a perfect curve, one a perfect line with a single wrong point, and one a vertical column with a lonely point far away. Only the graphs show the difference. Plot first, and calculate afterward.

## Your turn

**What does a negative covariance mean?** When one variable is above its mean, the other tends to be below, so the cloud of points goes down from left to right.

**Why do we divide the covariance by the standard deviations?** The covariance depends on the units. The division removes them and gives a number between $-1$ and 1 that you can compare between different data.

**Through which point does every regression line pass?** Through the point of the means, $(\bar{x}, \bar{y})$.

**What is the danger of extrapolation?** The relation may be different outside the range you measured, and the data give no warning about it.

**If $r = 0$, are the two variables unrelated?** Not necessarily. There is no linear relation, but the points could follow a clear curve, such as a parabola.

## What to take away

The regression line passes through the point of the means with the slope $\sigma_{xy}/\sigma_x^2$, and it predicts $y$ from $x$. The coefficient $r$ measures how close the points are to a line, and $r^2$ how much of the variation the line explains. Trust predictions inside the range of the data and distrust those outside. Draw the points first, and never take a correlation for a cause.
