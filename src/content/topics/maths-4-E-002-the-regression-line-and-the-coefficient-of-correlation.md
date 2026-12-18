---
title: "The Regression Line and the Coefficient of Correlation"
level: 4
subject: maths
unit: "E"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two numbers summarize a relationship between two measurements. And one of them says how strong it is, and the other says where the trend goes."
---
And when you have two measurements for each of many subjects, you want to know two things. And you want to know how strong the relationship is, and you want to know the line that best describes the trend so that you can predict one from the other. And the two numbers that answer those questions are the coefficient of correlation and the regression line.

And the difference between them matters. And the correlation says nothing about where the line sits, and the regression line says nothing about how tight the cloud is, and you need both.

## The scatter plot first

And before any arithmetic you draw the **scatter plot**, the points $(x_i, y_i)$ for each subject. And the shape tells you most of what you need to know. And a cloud that slopes upward and is tightly packed means a strong positive relationship, and a cloud that slopes downward means a negative one, and a round blob means no linear relationship at all. And a curve in the cloud means a straight line is the wrong model.

## The coefficient of correlation

And the **Pearson correlation coefficient** $r$ measures the strength and direction of the linear relationship, and it is the covariance divided by the two standard deviations:

$$
r = \frac{\text{cov}(X, Y)}{s_x s_y}
$$

And because it is a ratio with the units canceled, $r$ has no units, and it always lies between $-1$ and $1$. And $r = 1$ is a perfect straight line sloping upward, $r = -1$ is a perfect straight line sloping downward, and $r = 0$ means no linear relationship.

### Worked calculation: the correlation coefficient

And you have four measurements, with $x = 1, 2, 3, 4$ and $y = 2, 4, 5, 7$. And the means are $\bar{x} = 2.5$ and $\bar{y} = 4.5$.

And the deviations of $x$ are $-1.5, -0.5, 0.5, 1.5$ and of $y$ are $-2.5, -0.5, 0.5, 2.5$, and the products are $3.75, 0.25, 0.25, 3.75$, and the sum is 8, so the covariance is $8/4 = 2$.

And the sum of the squared deviations of $x$ is $2.25 + 0.25 + 0.25 + 2.25 = 5$, and of $y$ it is $6.25 + 0.25 + 0.25 + 6.25 = 13$. And so $r = \frac{2}{\sqrt{5/4}\sqrt{13/4}} = \frac{2}{1.118 \times 1.803} = \frac{2}{2.016} = 0.992$.

And that is a very strong positive relationship, and the four points lie almost exactly on the line $y = 1.6x + 0.5$.

## The regression line

And the line of best fit is the one that minimizes the sum of the squared vertical distances from the points to the line, and that is the **least squares** line. And it is written:

$$
\hat{y} = a + bx
$$

And the slope is $b = r\frac{s_y}{s_x}$ and the intercept is $a = \bar{y} - b\bar{x}$. And the hat on the $y$ matters, because it says this is a **predicted** value and not an observed one.

### Worked calculation: the regression line

And with the same four measurements, $b = 0.992 \times \frac{1.803}{1.118} = 0.992 \times 1.613 = 1.60$, and $a = 4.5 - 1.60 \times 2.5 = 4.5 - 4.00 = 0.50$.

And so the line is $\hat{y} = 0.50 + 1.60x$, and the prediction at $x = 5$ is $0.50 + 8.00 = 8.5$.

## The line in the raw data

And the regression line is worth describing in plain words before the formulas. And the slope says how many units of $y$ you get for each unit of $x$, and the intercept says what $y$ is when $x$ is zero, which is often outside the data and should not be over-interpreted.

And there is also a version that minimizes the horizontal distances instead of the vertical ones, and it is not the same line unless the two variables have the same standard deviation. And the vertical version is the one that is used, because $y$ is the variable you want to predict.

### Worked calculation: the line and the data

And with the four measurements, the line $\hat{y} = 0.50 + 1.60x$ predicts $2.1, 3.7, 5.3$ and $6.9$ for $x = 1, 2, 3, 4$, and the observed values are $2, 4, 5$ and $7$, and the residuals are $-0.1, 0.3, -0.3$ and $0.1$, and they add to zero, which they must.

## The coefficient of determination

And $r^2$ is the proportion of the variation in $y$ that the linear model accounts for. And here $r^2 = 0.992^2 = 0.984$, so 98.4% of the variation in $y$ is explained by the linear relationship with $x$, and only 1.6% is left over.

And this is the number to quote, because "r squared" is the proportion of the variance explained, and that is a statement about the model.

## The dangers

And there are two classic ways to misuse all of this.

And the first is **extrapolation**, which is using the line to predict outside the range of the data you fitted it to. And a line fitted to temperatures from 10 to 30 degrees tells you nothing reliable about 100 degrees.

And the second is that correlation is not causation. And two quantities can be strongly correlated because one causes the other, or because a third thing causes both, or by pure coincidence. And the third case is the dangerous one, and the classic example is that ice cream sales and drownings rise together because summer causes both.

## Where this is used

And in physics the regression line is how you get a calibration constant. And the slope of a graph of stretching against force is the spring constant, and the slope of a graph of current against voltage is the resistance, and the slope of a cooling curve is the decay constant.

And in chemistry the Beer-Lambert law is a linear relationship between absorbance and concentration, and the calibration graph gives the constant.

And in biology the regression of growth rate against temperature gives the optimum, and a correlation between two measurements of many samples is how a calibration is validated.

And the whole machinery of least squares is built on the assumption that the errors in the response are independent, spread evenly around the true value, and of roughly constant size. And when that assumption fails, and the spread grows with the size of $x$, the ordinary least squares line is still computable but the standard errors attached to it are not trustworthy.

## Your turn

**What does $r = 0$ tell you?** That there is no linear relationship between the variables, but there might still be a curved one, so you must look at the scatter plot.

**What is $r^2$ for a correlation of $-0.8$?** It is 0.64, so 64% of the variation in one variable is explained by the linear relationship with the other.

**Why must you check the scatter plot before computing $r$?** Because a strong curved relationship can give a correlation near zero, and the plot is what tells you the model is wrong.

**A graph of force against extension has a gradient of 45 N/m. What is the spring constant?** It is 45 N/m, because the spring constant is the gradient of the force against extension graph.

**Why is a strong correlation between two quantities not evidence that one causes the other?** Because a third variable might cause both, and the data alone cannot tell the difference.

## What to take away

The coefficient of correlation measures the strength and direction of a linear relationship and always lies between $-1$ and $1$, and it says nothing about where the line sits. And the regression line is the least squares line, with slope $r\frac{s_y}{s_x}$, and $r^2$ is the proportion of the variation it explains. And you always draw the scatter plot first, and you never read a correlation as a cause.
