---
title: "The Charts That Show Two Variables at Once"
level: 2
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A scatter plot puts two measurements against each other and shows you at a glance whether they move together. Here is how to read one and how to build one."
---

How can a chart show whether two quantities move together? Put one
quantity on each axis and draw one point for every observation. Measure
the height and the weight of twenty people, for example, and draw a
point for each person, with the height along the bottom and the weight
up the side. If taller people tend to be heavier, the points climb from
left to right, and you can see it at a glance.

This lesson is about the **scatter plot**, about the measure of how strongly two variables are linked, and about the line you draw through the points.

## What is a scatter plot?

A **scatter plot** is a graph where each observation is a single point,
with one variable on each axis. It is the natural chart whenever you
have two measurements for each observation.

The shape of the cloud of points tells you the relationship. If the
points run from lower left to upper right, the two variables **increase
together**, and that is a **positive correlation**. If they run from
upper left to lower right, one goes down as the other goes up, and that
is a **negative correlation**. If the points form a shapeless cloud, the
variables are **uncorrelated**. Correlation only looks for a straight
line, so points that follow a U-shaped curve can be uncorrelated too,
even though the two variables are clearly related.

### How do you read a scatter plot?

You plot the height in centimeters against the mass in kilograms for 20
adults, and the points form a band that rises from the lower left to the
upper right. The variables increase together, so the correlation is
positive. It is far from perfect, because two people of the same height
can have very different masses, so the band is wide.

## What is the correlation coefficient?

The **Pearson correlation coefficient**, usually written $r$, puts a
number on the strength and direction of a linear relationship. It runs
from $-1$ to $1$. A value of $r = 1$ means that the points lie exactly
on a rising straight line, $r = -1$ means that they lie exactly on a
falling one, and $r = 0$ means that there is no linear relationship at
all.

The formula is

$$
r = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}}
$$

The numerator says how much the two variables move together, and the
denominator scales it so that the result always lies between $-1$ and
$1$.

### How do you calculate a correlation coefficient?

You have three pairs of measurements of $x$ and $y$: $(1, 2)$, $(2, 4)$
and $(3, 6)$. The means are $\bar{x} = 2$ and $\bar{y} = 4$. The
deviations of $x$ are $-1, 0, 1$ and those of $y$ are $-2, 0, 2$, so the
products are 2, 0 and 2, which add up to 4. The squared deviations add
up to 2 for $x$ and to 8 for $y$. The result is $r = 1$, as it should
be, because these three points lie exactly on a rising straight line.

$$
r = \frac{4}{\sqrt{2 \times 8}} = \frac{4}{4} = 1
$$

## What is the line of best fit?

A scatter plot often has a line drawn through it, the **line of best
fit**. It sums up the relationship with two numbers, a slope and an
intercept, and it lets you predict one variable from the other.

The method of **least squares** picks the line that makes the sum of the
squares of the vertical distances between the points and the line as
small as possible. Because the distances are squared, the points above
the line and the points below it cannot cancel each other out, and each
of them pulls the line toward itself.

The slope of the best-fit line has a plain meaning. If the line has a slope of 0.4, then one extra unit of $x$ goes with about 0.4 more units of $y$, on average across the whole set.

### How do you use the line to predict?

Suppose the line of best fit for the height and mass data is
$m = 0.5h - 20$, where $h$ is the height in centimeters and $m$ is the
mass in kilograms. You want to predict the mass of a person who is 175
cm tall. Half of 175 is 87.5, and 87.5 minus 20 is 67.5, so the
prediction is about 68 kg.

$$
m = 0.5(175) - 20 = 87.5 - 20 = 67.5 \text{ kg}
$$

The line can only be trusted inside the range of heights that you
measured. For a height of 40 cm it predicts a mass of zero, which makes
no sense. Predicting outside the range of the data is called
**extrapolation**, and it is risky.

## Does correlation imply causation?

Two variables can move together without one of them causing the other.
The short way to say it is that **correlation does not imply
causation**, and no warning in statistics is more useful.

There are three classic ways this happens. A **confounding variable**
can affect both of the others. With **reverse causation**, the cause and
the effect are the other way around from what you assumed.
**Coincidence** can also produce a correlation, above all when the
sample is small, or when someone searches through hundreds of pairs of
variables until two of them happen to match.

### How do you work through a confounding variable?

You find that ice cream sales and drownings rise and fall together. Ice
cream does not make anyone drown. The confounding variable is the
**temperature**. In hot weather people buy more ice cream, and in hot
weather more people go swimming, so both numbers go up at the same time.

## How should you read charts critically?

Two more charts can show two variables at once, and both need care. A
**time series** shows how a quantity changes over time, and you can draw
two of them on the same graph to compare them. A **dual-axis chart**
gives each of the two curves its own scale. That makes it easy to
misuse, because by stretching or shifting the second scale you can make
the two curves seem to agree or disagree.

The rules from the first lesson on data still hold. Label the axes with
their quantities and units, and make the scales easy to read. A bar
chart has to start at zero, because the length of a bar stands for its
value. A scatter plot or a line graph can start somewhere else, as long
as the scale is labeled.

## Your turn

**What does a scatter plot show when its points fall from upper left to
lower right?** It shows a negative correlation, where one variable goes
down as the other goes up.

**What does a correlation coefficient of $r = 0$ tell you?** It tells
you that there is no linear relationship between the variables. It does
not rule out a curved one.

**Why does the method of least squares square the distances?** So that
points above the line and points below it cannot cancel each other out,
and each of them pulls the line toward itself.

**A study finds that people who drink more coffee report more happiness.
What is one plausible confounding variable?** Social life is one. People
who meet friends often may drink more coffee and also feel happier,
without either one causing the other.

**Why is a dual-axis chart risky?** Because the second scale can be
chosen freely, so the two curves can be made to show almost any
relationship.

## What to take away

A scatter plot shows two variables at once, and the shape of the cloud
gives the direction and the strength of the relationship. The
coefficient $r$ puts a number on it, from $-1$ to $1$. A line of best
fit sums up the relationship and lets you predict, as long as you stay
inside the range of the data. A correlation on its own never proves that
one thing causes the other.
