---
title: "Average Rate of Change and a First Derivative"
level: 3
subject: maths
unit: "I"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "How fast is something changing right now? Start with an average between two moments, let them come together, and you have met the derivative."
---
A car covers 150 km in two hours. Its average speed is 75 km/h, but that number doesn't tell you what the speedometer showed when it passed the school. A police radar measures the speed at an instant. How can there be a speed at an instant, when no time passes and no distance is covered? The answer took two thousand years to find, and it fits on this page.

## What is the average rate of change?

Between two inputs $a$ and $b$, a function changes by $f(b) - f(a)$. Divide by the length of the interval, and you know how much it changes for each unit of $x$:

$$
\text{ARC} = \frac{f(b) - f(a)}{b - a}
$$

On the graph it is the slope of the line through the two points, called a **secant**. If the function is a straight line, the rate is the same everywhere. If it is a curve, it depends on the interval.

A plant measures 3 cm on day 2 and 15 cm on day 8. It has grown at an average of $\frac{12}{6} = 2$ cm per day. It may have grown 3 cm on some days and nothing on others.

A positive rate means that the function has gone up from $a$ to $b$, and a negative one that it has gone down. A rate of zero means only that it ends where it started. Someone who walks to the store and returns home has an average velocity of zero.

## How do you get from an average to an instant?

A stone falls, and the distance in meters after $t$ seconds is $s(t) = 5t^2$, a rounded formula for a fall. How fast is it moving at $t = 2$ s? Take shorter and shorter intervals that start at 2:

| Interval | Distance (m) | Time (s) | Average speed (m/s) |
| --- | --- | --- | --- |
| 2 to 3 | 25 | 1 | 25 |
| 2 to 2.1 | 2.05 | 0.1 | 20.5 |
| 2 to 2.01 | 0.2005 | 0.01 | 20.05 |
| 2 to 2.001 | 0.020005 | 0.001 | 20.005 |

The averages approach 20 m/s. That number is the **instantaneous rate of change**, the speed at $t = 2$ s.

### Can you do it without a table?

Call the length of the interval $h$ and do the algebra once:

$$
\frac{s(2 + h) - s(2)}{h} = \frac{5(4 + 4h + h^2) - 20}{h} = \frac{20h + 5h^2}{h} = 20 + 5h
$$

Now let $h$ shrink. The result approaches exactly 20. You never have to divide by zero, because the $h$ cancels before you make it small.

## What is the derivative?

The value those averages approach is the **derivative** of $f$ at $a$, written $f'(a)$ and read "f prime of a":

$$
f'(a) = \lim_{h \to 0}\frac{f(a + h) - f(a)}{h}
$$

The symbol $\lim$ means "the value it approaches". On the graph, the second point slides along the curve toward the first, and the secant turns until it only touches the curve. That line is the **tangent**, and the derivative is its slope.

![A curve with a secant line through two of its points and the tangent line at the first point. As the second point approaches the first, the secant becomes the tangent.](/figures/secant-tangent.svg)

### Can you find it for every point at once?

Leave $x$ as a letter. For $f(x) = x^2$:

$$
\frac{(x + h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h \quad \rightarrow \quad 2x
$$

So $f'(x) = 2x$. At $x = 3$ the slope of the parabola is 6, at $x = 0$ it is 0, and at $x = -1$ it is $-2$. One small calculation gives the slope at every point.

If you repeat it with $x^3$ you get $3x^2$, and with $x^4$ you get $4x^3$. A pattern appears: $f(x) = x^n$ has $f'(x) = nx^{n-1}$. A constant doesn't change, so its derivative is 0. The derivative of a straight line is its slope.

## What does the derivative tell you about a graph?

- Where $f'$ is positive, the function increases.
- Where $f'$ is negative, it decreases.
- Where $f'$ is zero, the tangent is horizontal. That happens at the tops and the bottoms.

A ball thrown up has a height of $h(t) = 20t - 5t^2$. Its velocity is $h'(t) = 20 - 10t$. It is zero at $t = 2$ s, and that is when the ball is at its highest point, 20 m up. You could find that before with the vertex of the parabola. The derivative does the same job for any curve.

### How do you write the tangent line?

You have a point and a slope. For $f(x) = x^2$ at $x = 3$, the point is (3, 9) and the slope is 6: $y - 9 = 6(x - 3)$, or $y = 6x - 9$.

## Your turn

**What does the average rate of change mean on a graph?** It is the slope of the secant, the straight line through the two points of the curve at the ends of the interval.

**A function has an average rate of change of zero between 1 and 5. Is it constant there?** Not necessarily. It only means that $f(1) = f(5)$. In between it may have gone up and come back down.

**Why do we cancel $h$ before making it small?** If $h$ were zero from the start, the quotient would be $\frac{0}{0}$, which means nothing. After canceling, the expression shows which value it approaches.

**What is the slope of $f(x) = x^2$ at $x = 5$?** Its derivative is $2x$, so the slope there is 10.

**What happens to the derivative at the top of a smooth hill in the graph?** It is zero, since the tangent is horizontal there. Before the top it is positive and after it negative.

## What to take away

The average rate of change divides the change of a function by the length of the interval, and it is the slope of a secant. When the interval shrinks to a point, the secant becomes the tangent, and its slope is the derivative. For $x^n$ it is $nx^{n-1}$. The sign of the derivative tells you whether the function goes up or down, and it is zero at the tops and bottoms.
