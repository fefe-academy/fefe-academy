---
title: "Lines and Linear Models"
level: 3
subject: maths
unit: "H"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Find the line behind a pair of numbers, understand what its slope and its start mean in real life, and learn how far you may trust it."
---
Crickets chirp faster when it's warm. Somebody sat on a porch one summer and counted: at 13 °C, 80 chirps a minute, and at 24 °C, 168. So now you know how warm it is if you hear 120 chirps, and all you need is a watch. With two measurements, you've got a straight line, and with a line, you can answer questions that nobody's measured.

## From two points to a formula

A **linear model** has the form $y = mx + n$.

- The **slope** $m$ says how much $y$ changes when $x$ goes up by 1. Its unit's "$y$ per $x$".
- The **intercept** $n$ is the value at $x = 0$. It's the start, or the fixed part.

**Example 1.** The crickets. $(13, 80)$ and $(24, 168)$: $m = \frac{88}{11} = 8$ chirps per degree. $80 = 8 \cdot 13 + n$, so $n = -24$. $C = 8T - 24$. For 120 chirps: $8T = 144$, $T = 18$ °C.

What does $-24$ mean? At 0 °C, there'd be minus 24 chirps. That's nonsense, of course. At 3 °C, the model gives zero, and below that, the crickets are silent. So every model has a **domain** where it makes sense, and you have to say it.

![The number of chirps per minute over the temperature. Two measured points lie on a straight line, which is solid between 5 and 35 degrees and dashed outside.](/figures/cricketline.svg)

**Example 2.** A plumber asks 45 for coming and 38 per hour. $P = 38h + 45$. Slope: the price of an hour. Intercept: what you pay before he's even taken off his jacket.

**Example 3.** A candle's 24 cm long, and after 3 hours, it's 19.5 cm. $m = \frac{-4.5}{3} = -1.5$ cm per hour. $L = 24 - 1.5t$. It's gone when $L = 0$: after 16 hours. A negative slope means that something's going down.

## Is it really linear?

With a table, check the **differences**. For equal steps in $x$, a line has equal steps in $y$.

| $x$ | 0 | 2 | 4 | 6 |
| --- | --- | --- | --- | --- |
| $f$ | 7 | 10 | 13 | 16 |
| $g$ | 7 | 9 | 13 | 19 |

**Example 4.** $f$ goes up by 3 each time: a line with $m = \frac 32$. $g$ goes up by 2, then 4, then 6: not a line.

Between two measurements, a line's usually a good guess. That's called **interpolation**. Outside of them, it's called **extrapolation**, and it gets more and more dangerous.

**Example 5.** A town had 12,400 people in 2000 and 15,100 in 2020. In 2008? $m = 135$ per year, so $12400 + 8 \cdot 135 = 13480$. Quite believable. In 2100? 25,900. Maybe. In the year 1900, it gives $-1{,}100$ people. That's how you notice that you've gone too far.

## Two models meet

**Example 6.** Two phone plans: 15 a month plus 0.05 per minute, or 24 a month plus 0.02. When's the second one better? $15 + 0.05x = 24 + 0.02x$, $x = 300$. Under 300 minutes, take the first. Where two lines cross, the better choice changes.

**Example 7.** A store sells a game for 40 and finds 500 buyers a week. At 46, there are only 410. If the demand's linear, then $m = \frac{-90}{6} = -15$, and $q = 1100 - 15p$. Nobody buys at $p = 73.3$. The income's $p \cdot q = 1100p - 15p^2$. It's a parabola now! It's highest at $p = 36.67$. So the game was already too expensive.

## Put together from pieces

**Example 8.** Taxes work with linear pieces. Say the first 10,000 are free, then you pay 20% up to 30,000, and 30% on everything above that. On 40,000, you don't pay 30% of 40,000! You pay $0.2 \cdot 20000 + 0.3 \cdot 10000 = 7000$. So a raise never makes you poorer, whatever your uncle says. Only the part above the border's taxed at the higher rate.

**Example 9.** Two quantities are **proportional** if the line goes through the origin, $n = 0$. Then twice as much $x$ gives twice as much $y$. With the plumber, two hours don't cost twice as much as one: 121 and 83. So linear isn't the same as proportional. Check the zero first.

**Example 10.** What if you have more than two points, and they aren't exactly on a line? Real measurements never are. Three weeks of a diet: 84.0 kg, 83.1 kg, 82.6 kg, 81.7 kg. From the first to the last, it's $-2.3$ kg in 3 weeks, or $-0.77$ a week. But the line through just two points throws all the others away. It's better to lay a ruler so that the points are spread evenly on both sides of it. Later, you'll learn how a computer finds the best line of all.

And what does such a model say about next summer? After 52 weeks, this person would weigh 44 kg, and after two years, nearly nothing. Nobody would believe that. But with stock prices, temperatures or the number of users of an app, people draw lines like this every day, and they put them in the newspaper.

## Your turn

**What does the slope of a linear model tell you?** How much $y$ changes when $x$ goes up by 1.

**A tank has 200 L and loses 8 L a minute. What's the formula?** $V = 200 - 8t$.

**How do you see in a table whether a function's linear?** Equal steps in $x$ give equal steps in $y$.

**Why is extrapolation dangerous?** Because outside the measured values, nobody knows if the line still fits.

**Is $y = 3x + 2$ a proportion?** No. It doesn't go through the origin.

## What to take away

Two points give the slope and the start. Say what both mean, give the domain where the model makes sense, and be careful outside the measured values.
