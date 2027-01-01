---
title: "Linear and Quadratic Inequalities"
level: 3
subject: maths
unit: "B"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "An inequality has whole ranges of solutions. Factor, mark the critical points on a line, and test the sign in each interval."
---
A ball is thrown up from a balcony, and its height in meters is $h = 6 + 13t - 5t^2$. During what time is it above 12 meters? The answer isn't a number. It is a stretch of time, with a beginning and an end. You find such stretches with inequalities.

## How do you solve a linear inequality?

As you solve an equation, with one difference. When you multiply or divide both sides by a **negative** number, the sign turns around.

$$
\frac{x - 1}{2} - \frac{2x + 1}{3} \geq 1 \quad \Rightarrow \quad 3(x - 1) - 2(2x + 1) \geq 6 \quad \Rightarrow \quad -x - 5 \geq 6
$$

$$
-x \geq 11 \quad \Rightarrow \quad x \leq -11
$$

The solution is the interval $(-\infty, -11]$. The bracket includes the end, and the parenthesis leaves it out.

Why does the sign turn? Take $2 < 5$ and multiply by $-1$. You get $-2$ and $-5$, and now the first is the larger one. A change of sign reflects the number line and reverses the order.

## How do you solve a quadratic inequality?

**The method of signs** works for all of them. Solve $x^2 - 2x - 8 > 0$.

1. Move everything to one side, so that the other is zero.
2. Find the roots. Here they are $-2$ and 4, so the expression is $(x + 2)(x - 4)$.
3. Mark them on a number line. They cut it into three intervals.
4. Find the sign in each one, by testing any number inside.

| | $(-\infty, -2)$ | $(-2, 4)$ | $(4, \infty)$ |
| --- | --- | --- | --- |
| test value | $-3$ | 0 | 5 |
| $(x + 2)(x - 4)$ | $+7$ | $-8$ | $+7$ |

You want a positive result, so the solution is $(-\infty, -2) \cup (4, \infty)$. The symbol $\cup$ means "together with".

Why is one test enough? A polynomial can change its sign only by passing through zero, and there are no zeros inside an interval.

### Can you see it on the graph?

The parabola $y = x^2 - 2x - 8$ opens upward and crosses the axis at $-2$ and 4. It is above the axis outside the roots and below it between them. If you can sketch the parabola in your head, you don't need the table.

### What if there are no roots?

Then the sign never changes. $x^2 + x + 1$ has a discriminant of $-3$ and is positive for $x = 0$, so it is positive for every $x$. The inequality $x^2 + x + 1 > 0$ is true for all real numbers, and $x^2 + x + 1 < 0$ has no solution.

A double root is another special case. $(x - 3)^2 \leq 0$ has only one solution, $x = 3$, while $(x - 3)^2 > 0$ is true for every number except 3.

## What about higher degrees and fractions?

The same table works with any number of factors. For $\dfrac{x + 1}{x - 2} \geq 0$, mark the zero of the top, $-1$, and the zero of the bottom, 2.

| | $(-\infty, -1)$ | $(-1, 2)$ | $(2, \infty)$ |
| --- | --- | --- | --- |
| $x + 1$ | $-$ | $+$ | $+$ |
| $x - 2$ | $-$ | $-$ | $+$ |
| quotient | $+$ | $-$ | $+$ |

The solution is $(-\infty, -1] \cup (2, \infty)$. The end $-1$ is included, because there the fraction is zero. The end 2 never is, because the fraction doesn't exist there.

### Why can't you multiply by $x - 2$?

Because you don't know its sign. For $x > 2$ the inequality would stay the same, and for $x < 2$ it would turn around. If you want to get rid of a denominator you must separate the two cases. It is safer to bring everything to one side as a single fraction. To solve $\frac{3}{x - 2} > 1$, write $\frac{3 - (x - 2)}{x - 2} = \frac{5 - x}{x - 2} > 0$, and the table gives (2, 5).

## When is the ball above 12 meters?

$$
6 + 13t - 5t^2 > 12 \quad \Rightarrow \quad -5t^2 + 13t - 6 > 0 \quad \Rightarrow \quad 5t^2 - 13t + 6 < 0
$$

The roots are $t = \frac{13 \pm \sqrt{169 - 120}}{10}$, which are 0.6 and 2. The parabola $5t^2 - 13t + 6$ opens upward, so it is negative between them. The ball is above 12 m from 0.6 s to 2 s, for 1.4 seconds.

## Your turn

**When does the sign of an inequality turn around?** When you multiply or divide both sides by a negative number. Adding or subtracting never changes it.

**For which $x$ is $x^2 < 9$?** For $-3 < x < 3$. Writing only $x < 3$ is a common mistake, because $-5$ is less than 3 and its square is 25.

**Why do you test a single value in each interval?** The expression can change its sign only where it is zero or doesn't exist, and those points are the ends of the intervals. Inside, the sign is always the same.

**What is the solution of $x^2 + 4 < 0$?** There is none. A square is never negative, so $x^2 + 4$ is at least 4 for every real number.

**In $\frac{x - 5}{x} \leq 0$, which ends belong to the solution?** The number 5 does, because the fraction is zero there. The number 0 doesn't, because it makes the denominator zero. The solution is $(0, 5]$.

## What to take away

Solve a linear inequality like an equation, and turn the sign when you multiply or divide by a negative number. For the others, bring everything to one side, factor, mark the zeros of every factor on a line and test each interval. Never multiply by an expression whose sign you don't know, and always leave out the zeros of a denominator.
