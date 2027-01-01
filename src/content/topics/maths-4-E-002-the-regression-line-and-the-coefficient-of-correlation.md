---
title: "The Regression Line and the Correlation Coefficient"
level: 4
subject: maths
unit: "K"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A number and a line summarize the relationship between two measurements. The number says how strong it is, and the line says where the trend goes."
---
How strong is the relationship between two measurements, and which line
describes it best? The **correlation coefficient** answers the first
question with a single number between $-1$ and $1$. The **regression
line** answers the second one, and it lets you predict one measurement
from the other.

You need both. The correlation says nothing about where the line lies,
and the line says nothing about how closely the points follow it.

## Why do you draw the scatter plot first?

Before any arithmetic you draw the **scatter plot**, with one point
$(x_i, y_i)$ for each subject. Its shape tells you most of what you need
to know. A narrow band that slopes upward means a strong positive
relationship, and one that slopes downward means a negative one. A round
blob means no linear relationship at all. If the band is curved, a
straight line is the wrong model.

## What is the coefficient of correlation?

The **Pearson correlation coefficient** $r$ measures the strength and direction of the linear relationship, and it is the covariance divided by the two standard deviations:

$$
r = \frac{\text{cov}(X, Y)}{s_x s_y}
$$

The units cancel, so $r$ has none, and it always lies between $-1$ and
$1$. A value of $r = 1$ means that the points lie exactly on a line that
slopes upward, $r = -1$ means that they lie exactly on a line that
slopes downward, and $r = 0$ means that there is no linear relationship.

### How do you calculate the correlation coefficient?

You have four measurements, with $x = 1, 2, 3, 4$ and $y = 2, 4, 5, 7$. The means are $\bar{x} = 2.5$ and $\bar{y} = 4.5$.

The deviations of $x$ are $-1.5, -0.5, 0.5, 1.5$, and those of $y$ are
$-2.5, -0.5, 0.5, 2.5$. Their products are $3.75, 0.25, 0.25, 3.75$,
which add up to 8, so the covariance is $\frac{8}{4} = 2$.

The squared deviations of $x$ add up to $2.25 + 0.25 + 0.25 + 2.25 = 5$,
and those of $y$ add up to $6.25 + 0.25 + 0.25 + 6.25 = 13$. The two
standard deviations are $\sqrt{5/4} = 1.118$ and $\sqrt{13/4} = 1.803$,
so $r = \frac{2}{1.118 \times 1.803} = 0.992$.

That is a very strong positive relationship. The four points lie almost
exactly on a straight line.

## What is the regression line?

The line of best fit is the one that makes the sum of the squared
vertical distances from the points to the line as small as possible,
which is why it is called the **least squares** line. It is written:

$$
\hat{y} = a + bx
$$

The slope is $b = r\frac{s_y}{s_x}$ and the intercept is
$a = \bar{y} - b\bar{x}$. The hat on the $y$ shows that this is a
**predicted** value and not an observed one.

### How do you calculate the regression line?

With the same four measurements, $b = 0.992 \times \frac{1.803}{1.118} = 0.992 \times 1.613 = 1.60$, and $a = 4.5 - 1.60 \times 2.5 = 4.5 - 4.00 = 0.50$.

The line is $\hat{y} = 0.50 + 1.60x$. At $x = 3.5$, which lies inside
the range of the data, it predicts $0.50 + 1.60 \times 3.5 = 6.1$.

## What does the line tell you about the data?

In plain words, the slope says how much $y$ changes, on average, for
each extra unit of $x$. The intercept says what $y$ would be when $x$ is
zero. That point is often outside the data, so do not read too much into
it.

You could also make the horizontal distances as small as possible
instead of the vertical ones. That gives a different line, unless the
points already lie exactly on a straight line. The vertical version is
the one to use when $y$ is the variable you want to predict.

### How do you compare the line with the data?

For $x = 1, 2, 3, 4$ the line $\hat{y} = 0.50 + 1.60x$ predicts
$2.1, 3.7, 5.3$ and $6.9$, and the observed values are $2, 4, 5$ and
$7$. The differences, called **residuals**, are $-0.1, 0.3, -0.3$ and
$0.1$. They add up to zero, as they always do for a least squares line.

## What is the coefficient of determination?

$r^2$ is the share of the variation in $y$ that the line accounts for.
Here $r^2 = \frac{2^2}{1.25 \times 3.25} = 0.985$, so the line accounts
for 98.5% of the variation in $y$, and only 1.5% is left over.

Reports often quote this number as "r squared". It says how well the
line fits the data, and it says nothing about whether $x$ causes $y$.

## What are the dangers?

There are two classic ways to misuse all of this.

The first is **extrapolation**, which means using the line outside the
range of the data it came from. A line fitted to temperatures from 10 to
30 degrees tells you nothing reliable about 100 degrees.

The second is to read a correlation as a cause. Two quantities can be
strongly correlated because one causes the other, because a third thing
causes both, or by pure coincidence. A common cause is easy to overlook.
In the classic example, ice cream sales and drownings rise together,
because hot weather increases both.

## Where is this used?

In physics, a regression line often gives you a constant. The slope of a
graph of force against extension is the spring constant, and the slope
of a graph of voltage against current is the resistance. Sometimes you
have to transform the data first. The temperature of a cooling cup of
coffee follows a curve, but the logarithm of its difference from the
room temperature falls along a straight line, and the slope tells you
how fast it cools.

In chemistry, the Beer-Lambert law says that the absorbance of a
solution, a measure of how much light it takes in, is proportional to its concentration. You measure a few known
concentrations, fit a line, and use the line to read off an unknown one.

In biology, a straight line is often the wrong model. The growth rate of
a plant rises with temperature, reaches a peak and falls again, so you
have to fit a curve to find the best temperature. A high correlation can
mislead you in another way. Two thermometers can have a correlation of
nearly 1 while one of them always reads two degrees too high, so to
check whether they agree you look at the differences between their
readings.

The usual calculations assume that the errors in $y$ are independent of
each other and about the same size everywhere. If the spread grows with
$x$, you can still find the line, but the uncertainties attached to it
are not reliable.

## Your turn

**What does $r = 0$ tell you about two variables?** There is no linear
relationship between them, but there might still be a curved one, so you
have to look at the scatter plot.

**What is $r^2$ for a correlation of $-0.8$, and what does it mean?** It
is 0.64, so the line accounts for 64% of the variation in $y$.

**Why should you look at the scatter plot before you calculate $r$?**
Because a strong curved relationship can give a correlation near zero,
and only the plot shows you that a straight line is the wrong model.

**A graph of force against extension has a slope of 45 N/m. What is the
spring constant?** It is 45 N/m, because the spring constant is the
slope of the graph of force against extension.

**Why does a strong correlation between two quantities not prove that
one causes the other?** Because a third variable might cause both, and
the correlation alone cannot tell you which it is.

## What to take away

The correlation coefficient $r$ measures the strength and the direction
of a linear relationship, and it always lies between $-1$ and $1$. The
regression line is the least squares line, with a slope of
$r\frac{s_y}{s_x}$, and $r^2$ is the share of the variation that it
accounts for. Always draw the scatter plot first, use the line only
inside the range of the data, and never read a correlation as proof of a
cause.
