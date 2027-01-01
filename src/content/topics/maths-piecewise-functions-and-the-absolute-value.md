---
title: "Piecewise Functions and the Absolute Value"
level: 3
subject: maths
unit: "H"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Some rules change along the way: parking fees, taxes, speed limits. Learn to read, draw and write functions made of pieces, starting with the absolute value."
---
A parking lot charges 2 dollars for the first hour or less, and then 3 cents for every extra minute. No single formula covers both cases, but the price is still perfectly defined. You only need to say which rule applies and when. Such a function is called a **piecewise function**.

## How do you read a piecewise function?

Each line gives a formula and the inputs for which it is valid.

$$
f(x) = \begin{cases} x + 4 & \text{if } x < -1 \\ x^2 & \text{if } -1 \leq x \leq 2 \\ 5 & \text{if } x > 2 \end{cases}
$$

To evaluate it, look first at the condition and then use the formula. $f(-3)$ belongs to the first line, so it is $-3 + 4 = 1$. $f(-1)$ belongs to the second, because that is where the equal sign is, so it is 1. $f(10) = 5$. Using all three formulas for the same input is a mistake, since exactly one applies.

## How do you draw it?

Draw each formula in its own strip and erase the rest. At each border, calculate the value that each piece reaches.

- At $x = -1$ the first piece arrives at 3 and the second starts at 1. The graph **jumps**. Draw an open circle at $(-1, 3)$, which doesn't belong to the graph, and a filled one at $(-1, 1)$.
- At $x = 2$ the second piece ends at 4 and the third starts at 5. It jumps again, with a filled circle at $(2, 4)$ and an open one at $(2, 5)$.

![A graph made of three pieces: a rising line up to an open circle at (-1, 3), a parabola from (-1, 1) to (2, 4), and a horizontal line at height 5.](/figures/piecewise.svg)

When both pieces arrive at the same height, the graph can be drawn without lifting the pencil, and the function is **continuous** there.

### How do you make the pieces fit?

Find $k$ so that $g(x) = \begin{cases} 2x + k & x \leq 3 \\ x^2 - 1 & x > 3 \end{cases}$ has no jump. At $x = 3$ the pieces reach $6 + k$ and 8. They are equal if $k = 2$.

## Why is the absolute value a piecewise function?

$|x|$ is the distance from $x$ to zero. Positive numbers stay as they are, and negative ones change their sign:

$$
|x| = \begin{cases} x & \text{if } x \geq 0 \\ -x & \text{if } x < 0 \end{cases}
$$

The $-x$ in the second line surprises people, but if $x = -7$ then $-x = 7$, which is positive. The graph is a V with its corner at the origin.

### How do you draw the absolute value of any function?

Draw the function without the bars, and reflect upward everything below the x-axis. For $|x^2 - 4|$, the part of the parabola between $-2$ and 2 turns over, and the graph looks like a W with rounded bends.

To write it in pieces, find where the content changes its sign:

$$
|x^2 - 4| = \begin{cases} x^2 - 4 & x \leq -2 \ \text{ or } \ x \geq 2 \\ -x^2 + 4 & -2 < x < 2 \end{cases}
$$

## How do you solve equations and inequalities with absolute values?

Think of distances. $|x - 5| = 3$ asks which numbers are 3 units away from 5. They are 2 and 8. In general, an equation $|A| = k$ with $k > 0$ splits in two: $A = k$ or $A = -k$.

- $|x - 5| < 3$: closer than 3 to the number 5, so $2 < x < 8$.
- $|x - 5| > 3$: farther than 3, so $x < 2$ or $x > 8$.

This is how tolerances are written. A piston of 80 mm with a tolerance of 0.05 mm satisfies $|d - 80| \leq 0.05$.

If there is an $x$ outside the bars, check at the end. $|x - 1| = 2x$ gives $x - 1 = 2x$, with $x = -1$, and $x - 1 = -2x$, with $x = \frac{1}{3}$. An absolute value can't equal $-2$, so only $\frac{1}{3}$ is valid.

## How do you write the rule for a real case?

For the parking lot, let $t$ be the minutes and $P$ the price in dollars:

$$
P(t) = \begin{cases} 2 & 0 < t \leq 60 \\ 2 + 0.03(t - 60) & t > 60 \end{cases}
$$

Look at the $t - 60$. Only the **extra** minutes are charged at the second rate. Writing $2 + 0.03t$ would charge the first hour twice. Two hours cost $2 + 0.03 \times 60 = 3.80$ dollars.

Taxes by brackets work in the same way. If you earn more and reach a higher bracket, only the part above the border pays the higher rate. People who fear that a raise will leave them with less money have confused the two formulas.

## Your turn

**How do you evaluate a piecewise function at a given input?** First find the condition that the input satisfies, and then use only the formula of that line.

**What does an open circle on a graph mean?** It means that the curve approaches that point but the point doesn't belong to the graph. The true value is somewhere else.

**For which $x$ is $|x| = -x$?** For every $x$ that is zero or negative. The opposite of a negative number is positive, which is just what the absolute value gives.

**What numbers satisfy $|x + 2| \leq 6$?** The numbers at a distance of 6 or less from $-2$, which go from $-8$ to 4.

**How do you know if a piecewise function is continuous at a border?** Calculate the value that each piece reaches at that border. If they are equal, there is no jump and the function is continuous there.

## What to take away

A piecewise function uses a different formula in each part of its domain, so check the condition before you calculate. At the borders, compare the heights of the two pieces to see whether the graph jumps. The absolute value is the best-known example: find where its content changes sign, and turn the negative part over. As a distance, it turns tolerances into short inequalities.
