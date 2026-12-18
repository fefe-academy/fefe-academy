---
title: "The Non-Linear Equations and the Inequalities"
level: 4
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "An inequality is a statement about a whole region rather than a single point, and solving one means finding where a graph lies above or below a line."
---
And solving an equation means finding the inputs where two sides are equal, and solving an inequality means finding the inputs where one side is bigger than the other. And that sounds like a small difference in wording and it is a large difference in the mathematics, because an equation gives you isolated points and an inequality gives you whole stretches of the number line.

And the good news is that inequalities are solved with the same algebra you already know, with one extra rule and one extra step.

## The rule that flips the sign

And the extra rule is this. And when you multiply or divide an inequality by a negative number, you must **reverse** the direction of the inequality.

And so $x > 3$ stays $x > 3$ when you add 5 to both sides, and it becomes $x < -2$ when you multiply by $-1$, because $-x > -3$ is the same statement as $x < 3$.

### Worked calculation: solving an inequality

And you want to solve $3x - 7 < 11$. And adding 7 to both sides gives $3x < 18$, and dividing by 3, which is positive, keeps the direction, and you get $x < 6$.

And now try $3x - 7 > 11$ with a negative multiplier. And writing it as $-7 - 3x < -11$, and multiplying by $-1$ reverses both signs, giving $7 + 3x > 11$, and then $3x > 4$ and $x > \frac{4}{3} = 1.33$.

## The interval notation

And the answer to an inequality is a set, and there are two ways to write it. And $x < 6$ is written in **interval notation** as $(-\infty, 6)$, and the bracket tells you whether the end is included: a square bracket means included, a round one means not, and infinity always gets a round bracket because you cannot reach it.

And $2 \le x \le 5$ is written $[2, 5]$, and $x > 3$ is written $(3, \infty)$, and $x \ne 4$ is written as all reals except 4, which is $(-\infty, 4) \cup (4, \infty)$.

## Solving with a sign chart

And when the expression has the unknown on both sides, or when there is more than one term, the method is to bring everything to one side, find where the expression is zero, and then test the intervals between those points.

### Worked calculation: a quadratic inequality

And you want to solve $x^2 - 5x + 6 > 0$. And factor it as $(x - 2)(x - 3) > 0$, and the expression is zero at $x = 2$ and $x = 3$. And between them the two factors have opposite signs and the product is negative, and outside them the factors have the same sign and the product is positive.

And so the solution is $x < 2$ or $x > 3$, which in interval notation is $(-\infty, 2) \cup (3, \infty)$.

And the sign chart is the tool that makes this routine. And you find the zeros, you write them in order, you test one point in each interval, and you write the sign above.

## The sign chart in detail

And the sign chart is worth spelling out, because it turns a fiddly question into a table you can read.

And you write the expression with its zeros marked on a number line, and you test one point in each interval, and you write the sign of the expression in that interval above the line. And a rational expression has more than one zero, and the zeros of the numerator make the expression zero and the zeros of the denominator make it undefined, and both go on the chart.

### Worked calculation: a rational inequality

And you want to solve $\frac{x - 1}{x + 3} > 0$. And the zeros are at $x = 1$, where the expression is zero, and at $x = -3$, where it is undefined. And the intervals are $(-\infty, -3)$, $(-3, 1)$ and $(1, \infty)$. And testing $x = -4$ gives $\frac{-5}{-1} = 5$, which is positive. And testing $x = 0$ gives $\frac{-1}{3}$, which is negative. And testing $x = 2$ gives $\frac{1}{5}$, which is positive.

And so the solution is $(-\infty, -3) \cup (1, \infty)$, and note that $x = 1$ is excluded because the expression is zero there and zero is not greater than zero.

## Inequalities in two variables

And an inequality in two variables describes a **region** of the plane rather than a line, and the boundary is the line where the expression is equal to zero.

And $y > 2x + 1$ is the region above the line $y = 2x + 1$, and $x^2 + y^2 < 25$ is the inside of the circle of radius 5.

### Worked calculation: the region of a system

And you want the region where $y \ge x + 2$ and $y \le 6$. And the first is the region above the line $y = x + 2$ and the second is the region below the horizontal line $y = 6$. And they overlap in a triangle, and the corner is where the two lines meet, and $x + 2 = 6$ gives $x = 4$, so the corner is at $(4, 6)$. And the other corners are where the line $y = x + 2$ meets the $x$-axis, which is at $(-2, 0)$, and the origin.

And the region matters because it is the **feasible region** of a linear programming problem, and the best answer is always at a corner of it.

## Inequalities in the sciences

And an inequality is often a physical statement rather than an algebraic one. And the condition for a body to tip over is that the line of action of its weight must fall inside its base, and that is an inequality about distances.

And in chemistry a solution is saturated when the concentration equals a maximum, and unsaturated means an inequality, and supersaturated means it has been pushed past the boundary and will crystallize when disturbed.

And in physics the conditions for a body to be in equilibrium are inequalities and equalities together, because a force balance is an equality while the condition for tipping rather than sliding is an inequality about where the line of action falls.

And the half-life of a radioactive sample is also an inequality statement. And "half the sample has decayed after one half-life" is an equality, and "more than half has decayed after any time greater than one half-life" is the inequality that follows from it.

And in statistics the confidence interval is exactly this shape, a statement that the true value lies in a range, and the whole machinery of the subject is about making that range as narrow as the data allows.

And in statistics an interval is a statement of the form "the true value lies between these two numbers", and finding that interval is one of the main jobs of the subject.

## Your turn

**Solve $-2x + 5 > 11$.** Subtracting 5 gives $-2x > 6$, and dividing by $-2$ reverses the sign, so $x < -3$.

**Solve $3(x - 1) \le 9$.** Dividing by 3 gives $x - 1 \le 3$, so $x \le 4$, which is the interval $(-\infty, 4]$.

**Solve $x^2 - 1 < 0$.** The expression is zero at $x = 1$ and $x = -1$, and it is negative between them, so the solution is $-1 < x < 1$.

**Why must you reverse the inequality when dividing by a negative number?** Because negative numbers are ordered the opposite way round, so $6 > 2$ becomes $-6 < -2$.

**What region does $x + y < 4$ describe?** The half of the plane below the line $x + y = 4$, not including the line itself.

## What to take away

An inequality is solved with the same algebra as an equation, except that dividing by a negative number reverses the direction of the sign. And the answer is a set, written in interval notation with brackets showing whether the ends are included. And in two variables an inequality describes a region, and the corners of that region are where the linear programming answers live.
