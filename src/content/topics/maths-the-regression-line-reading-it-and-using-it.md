---
title: "The Regression Line: Reading It and Using It"
level: 3
subject: maths
unit: "J"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Out of all the lines through a cloud of dots, one fits best. Learn to find it, to predict with it, and to tell how far you can trust the prediction."
---
At a crime scene, there's a footprint in the mud, 29 cm long. The thief's gone, but the inspector says: "We're looking for somebody about 1.80 m tall." How does she know? She doesn't know it for sure. She's got a list with the feet and the heights of thousands of people, and a line through all those dots. The line turns a foot into a height, with a little "about" in front.

## The best line

Lay a line through the cloud. At each dot, measure the **vertical** distance between the dot and the line. That's the error, the **residual**. The best line makes the **sum of the squares** of all the residuals as small as possible.

![Five dots and the best line through them. From each dot, a short vertical line goes to the line, and the centroid is marked on it.](/figures/leastsquares.svg)

It always goes through the centroid $(\bar x, \bar y)$, and its slope is

$$
b = \frac{\sigma_{xy}}{\sigma_x^2} \qquad y - \bar y = b(x - \bar x)
$$

**Example 1.** The practice hours from before: $\bar x = 4$, $\bar y = 6$, $\sigma_{xy} = 4$, $\sigma_x^2 = 5.2$. $b = 0.769$. $y = 6 + 0.769(x - 4) = 0.769x + 2.92$. So one more hour of practice goes with about 0.8 more points. And somebody who hasn't practiced at all can expect 2.9.

**Example 2.** What can a student with 5 hours expect? $0.769 \cdot 5 + 2.92 = 6.8$ points.

**Example 3.** The residual for the student with 6 hours and 9 points: the line says 7.54, so it's $+1.46$. He's better than expected. All the residuals together add up to zero.

## How good is it?

$r^2$ tells you what part of the ups and downs in $y$ the line can **explain**. In Example 1, $r^2 = 0.77$. So 77% of the differences in points go with the hours, and 23% come from something else: talent, sleep, luck.

| | Prediction |
| --- | --- |
| $r$ close to ±1, $x$ inside the data | good |
| $r$ close to ±1, $x$ just outside | careful |
| $r$ close to ±1, $x$ far outside | don't |
| $r$ close to 0 | useless, whatever $x$ is |

**Example 4.** Practice for 20 hours? The line says 18.3 points. But there are only 10. Outside of the data, the line doesn't know anything.

**Example 5.** A baby's 50 cm at birth, 60 at three months and 67 at six months. The line says: 2.8 cm per month. By the age of thirty, that'd be more than 10 meters. The line was fine, and the person using it wasn't.

## The other way around

**Example 6.** You know the points and want the hours. Can you just solve the equation for $x$? Better not. That line was made to have small errors in $y$. To predict $x$ from $y$, there's a **second** line:

$$
x - \bar x = \frac{\sigma_{xy}}{\sigma_y^2}(y - \bar y)
$$

Here: $x = 4 + 1(y - 6) = y - 2$. For 8 points: 6 hours. From the first line, you'd get 6.6. Both lines cross at the centroid. The more the cloud looks like a line, the closer together they are, and for $r = \pm 1$, they're the same.

![A cloud of dots with both regression lines crossing at the centroid. One is a little steeper than the other.](/figures/tworegress.svg)

**Example 7.** Multiply the two slopes, and you get $r^2$: $0.769 \cdot 1 = 0.769$. A nice little check.

## Back to the average

**Example 8.** Very tall fathers have tall sons, but on average, not **as** tall. Francis Galton noticed it in the 1880s, with 928 grown children and their parents. He called it "regression", going back, and that's where the strange name comes from. It happens whenever $r$ is less than 1. The best student in one test is usually a bit worse in the next one. She hasn't become lazy. The first time, she was good **and** lucky, and luck doesn't come to you on command.

**Example 9.** A trainer praises the best and shouts at the worst. Next day, the best ones are worse, and the worst ones better. "You see? Shouting works, and praise doesn't!" No. Both only went back toward the average, and they'd have done it without him. Lots of people believe in useless treatments for the same reason: you take the pill on your worst day, and after the worst day, there usually comes a better one.

And the inspector? She'd never say "He's 1.80 m tall." She says "about", and she means: most likely between 1.72 and 1.88. A good prediction always comes with its own doubt. If somebody gives you only a number, ask how wide the cloud was.

## Your turn

**Which point does every regression line go through?** The centroid $(\bar x, \bar y)$.

**What's the formula for the slope?** $b = \frac{\sigma_{xy}}{\sigma_x^2}$.

**What does $r^2 = 0.64$ mean?** The line explains 64% of the variation in $y$.

**Why shouldn't you predict far outside the data?** Because nobody knows whether the line still holds out there.

**How are $b$ and $r$ connected by their sign?** They always have the same sign, the one of the covariance.

## What to take away

The best line goes through the centroid with slope σxy/σx². Predict inside the data, say how strong r is, and never read more out of the line than you put in.
