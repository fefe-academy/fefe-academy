---
title: "The Charts That Show Two Variables at Once"
level: 2
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "A scatter plot puts two measurements against each other and shows you at a glance whether they move together. Here is how to read one and how to build one."
---

How can a chart show whether two quantities move together? Measure the height of twenty people and their weight, and put each person on a chart as a single point, with their height along the bottom and their weight up the side. You will see something immediately, and that something is the whole reason the chart exists: whether the two quantities move together.

This lesson is about the **scatter plot**, about the measure of how strongly two variables are linked, and about the line you draw through the points.

## What is a scatter plot?

A **scatter plot** is a graph where each observation is a single point, with the two variables on the two axes. It is the natural chart whenever you have a pair of measurements for each observation.

The shape of the cloud of points tells you the relationship. If the points run from lower left to upper right, the two variables **increase together**, and that is a **positive correlation**. If they run from upper left to lower right, one increases as the other decreases, and that is a **negative correlation**. If the points are a shapeless cloud, the variables are **uncorrelated**, which means no linear relationship, and not that there is no relationship at all.

### How do you read a scatter plot?

You plot the height in centimeters against the mass in kilograms for 20 adults, and the points form a band rising from the lower left to the upper right. The variables increase together, so the correlation is positive. The correlation is strong, because the points lie close to a single straight line rather than scattered widely around it.

## What is the correlation coefficient?

The **Pearson correlation coefficient**, usually written $r$, puts a number on the strength and direction of a linear relationship. It runs from minus 1 to plus 1. $r = 1$ means a perfect positive straight line, and $r = -1$ means a perfect negative one, and $r = 0$ means no linear relationship at all.

The formula, in its most transparent form, is

$$
r = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}}
$$

The numerator says how much the two variables move together, and the denominator normalizes it so the result always lands between minus 1 and 1.

### How do you calculate a correlation coefficient?

You have three measurements of $x$ and $y$: $(1, 2)$, $(2, 4)$ and $(3, 6)$. The means are $\bar{x} = 2$ and $\bar{y} = 4$. The deviations of $x$ are $-1, 0, 1$ and of $y$ are $-2, 0, 2$, so the products are 2, 0 and 2, which sum to 4. The sum of the squared $x$ deviations is 2, and of the squared $y$ deviations is 8. $r = 4/\sqrt{16} = 4/4 = 1$, which is right, because these points lie exactly on a straight line.

$$
r = \frac{4}{\sqrt{2 \times 8}} = \frac{4}{4} = 1
$$

## What is the line of best fit?

A scatter plot often has a line drawn through it, the **line of best fit**, and the point of it is to summarize the relationship with one number pair and to let you predict.

The method of **least squares** picks the line that minimizes the sum of the squares of the vertical distances between the points and the line. Squaring is used so that points above the line and points below it both push the line toward themselves.

The slope of the best-fit line has a plain meaning. If the line has a slope of 0.4, then one extra unit of $x$ goes with about 0.4 more units of $y$, on average across the whole set.

### How do you use the line to predict?

The best-fit line for the height and mass data is $m = 0.5h - 20$, where $h$ is the height in centimeters and $m$ the mass in kilograms. You want the predicted mass for a person 175 cm tall. You put 175 in: half of 175 is 87.5, and 87.5 minus 20 is 67.5, so about 68 kg.

$$
m = 0.5(175) - 20 = 87.5 - 20 = 67.5 \text{ kg}
$$

## Does correlation imply causation?

The single most important warning in statistics is this. **Correlation does not imply causation**. Two variables can move together for reasons that have nothing to do with one causing the other.

There are three classic ways this happens. A **confounding variable** can affect both, so the relationship is not the one you think. **Coincidence** makes any two large enough data sets show a relationship. **Reverse causation** means the arrow points the other way, or both ways.

### How do you work through a confounding variable?

You find that ice cream sales and drowning deaths correlate strongly. Ice cream does not cause drowning. The confounding variable is the **temperature**: hot weather makes people buy ice cream and also makes people swim more, and swimming more causes drownings. The correlation between ice cream and drownings is entirely a correlation with the hot weather.

## How should you read charts critically?

There are two more charts that show two variables at once, and both need the same skepticism. A **time series** on a graph shows two quantities against time, and a **dual-axis chart** puts two different scales on the same plot, and that last one is dangerously easy to misuse, because you can move the second axis until the two curves do whatever you wanted them to do.

The general rule is the one from the very first data lesson. The axes must be labeled with quantities and units, the scales must be stated, and the zero points must be visible, because a chart is an argument made out of ink.

## Your turn

**What does a scatter plot with points falling from upper left to lower right show?** A negative correlation, where one variable increases as the other decreases.

**What does $r = 0$ mean?** That there is no linear relationship between the variables. It does not rule out a curved one.

**Why does the method of least squares square the residuals?** So that points above the line and points below it both pull the line toward themselves rather than canceling.

**A study finds that people who drink more coffee report more happiness. What is one plausible confounding variable?** Sleep quality, income, or social activity: any of these might affect both coffee consumption and reported happiness.

**Why is a dual-axis chart risky?** Because the position of the second axis can be chosen freely, so the picture can be made to show almost any relationship.

## What to take away

A scatter plot shows two variables at once, and the shape of the cloud gives the direction and strength of the relationship, with $r$ from minus 1 to plus 1 putting a number on it. A line of best fit summarizes the relationship and lets you predict, but a prediction outside the range of the data is an extrapolation and a risky one. Correlation is never by itself evidence of cause.
