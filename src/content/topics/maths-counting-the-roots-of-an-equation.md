---
title: "Counting the Roots of an Equation"
level: 5
subject: maths
unit: "D"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "You often can't solve an equation, but you can say exactly how many solutions it has. Combine Bolzano, Rolle and the sign of the derivative into one clean argument."
---
$x^5 - 5x + 1 = 0$. There's no formula for it, and in 1824, a 22-year-old Norwegian named Abel proved that there never will be one. And yet you can say with complete certainty that it has exactly three solutions, and even between which whole numbers they are. It's like knowing how many people are in a house without going in. You only have to watch the doors.

## The argument in two halves

- **At least:** Bolzano. Find two places where the continuous function $f$ has different signs.
- **At most:** the derivative. Between two zeros of $f$, there's always a zero of $f'$ (Rolle). So if $f'$ has $n$ zeros, $f$ has **at most** $n + 1$.

Or simpler: on a piece where $f'$ keeps its sign, $f$ can only have one zero.

**Example 1.** $x^3 + 2x - 5 = 0$. $f' = 3x^2 + 2 > 0$: it always rises, so there's at most one. $f(1) = -2$, $f(2) = 7$: at least one. So exactly one, in $(1, 2)$.

**Example 2.** $f(x) = x^5 - 5x + 1$. $f' = 5(x^4 - 1) = 0$ at $x = \pm1$. So at most three.

| $x$ | $-\infty$ | $-1$ | $1$ | $+\infty$ |
| --- | --- | --- | --- | --- |
| $f$ | $-\infty$ | $5$ | $-3$ | $+\infty$ |

Minus, plus, minus, plus: three changes of sign, three solutions. With a few more values: in $(-2, -1)$, $(0, 1)$ and $(1, 2)$.

![A curve with one hill above the axis and one valley below it. It crosses the axis three times, once in each piece where it only rises or only falls.](/figures/rootcount.svg)

That's the general recipe: **calculate the heights of the hills and valleys, and count how often the sign changes.** In between, the function only goes up or only goes down, so there can't be any surprises.

## With a parameter

**Example 3.** How many solutions does $x^3 - 3x = k$ have? Draw $g(x) = x^3 - 3x$ with its maximum 2 at $-1$ and its minimum $-2$ at 1. Then move a horizontal line up and down.

| $k$ | Solutions |
| --- | --- |
| $k > 2$ or $k < -2$ | 1 |
| $k = 2$ or $k = -2$ | 2 |
| $-2 < k < 2$ | 3 |

**Put the parameter by itself** on one side whenever you can. Then the curve stands still and only a line moves.

![The curve x cubed minus 3x with several horizontal lines. Lines above the hill or below the valley meet it once, lines in between meet it three times.](/figures/slidelevel.svg)

**Example 4.** How many solutions does $e^x = kx$ have? Divide by $x$: $k = \frac{e^x}x = h(x)$. $h' = \frac{e^x(x - 1)}{x^2}$: minimum $e$ at $x = 1$ on the right side; on the left, $h$ runs from 0 down to $-\infty$. So: $k < 0$: 1. $0 \le k < e$: none. $k = e$: 1. $k > e$: 2. And $y = ex$ is the tangent from the origin. Everything fits together.

**Example 5.** $\ln x = kx$: $k = \frac{\ln x}x$, maximum $\frac1e$ at $e$. $k \le 0$: 1. $0 < k < \frac1e$: 2. $k = \frac1e$: 1. $k > \frac1e$: 0.

## Not only zeros: where the curves meet

**Example 6.** How often do $y = \cos x$ and $y = x^2$ meet? $f(x) = x^2 - \cos x$ is even. For $x > 0$: $f' = 2x + \sin x$, which is positive on $(0, \pi)$, and for $x > 1$, $x^2 > 1 \ge \cos x$ anyway. $f(0) = -1$, $f(1) = 0.46$. So exactly one on the right, and by symmetry one on the left: two.

**Example 7.** $2^x = x^2$. You can see 2 and 4. Are there more? For $x > 0$: take the logarithm: $x\ln2 = 2\ln x$, $\frac{\ln x}x = \frac{\ln2}2 = 0.3466 < \frac1e$: exactly two, by Example 5. For $x < 0$: $2^x$ rises and $x^2$ falls, so there's one: between $-1$ ($0.5 < 1$) and 0 ($1 > 0$). Altogether three.

## Rolle as a judge

**Example 8.** Show that $x^4 + 3x^2 - 8x + 1 = 0$ has at most two solutions. If there were three, $f'$ would have two zeros and $f''$ would have one. But $f'' = 12x^2 + 6 > 0$. So at most two. $f(0) = 1$, $f(1) = -3$, $f(2) = 13$: exactly two.

**Example 9.** $f(x) = e^x - ax^2 - bx - c$. However you choose $a$, $b$, $c$, it has at most three zeros: $f''' = e^x$ is never zero. So no parabola can meet the exponential curve more than three times.

A general law: **a polynomial of degree $n$ has at most $n$ zeros**, because after $n$ derivatives, there's only a constant left.

## Finding them

Once you know that there's one in $(1, 2)$, you can close in. Halving gives one more binary digit at each step. Newton's method is much faster: $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$.

**Example 10.** $x^3 + 2x - 5 = 0$ from $x_0 = 1.5$: $x_1 = 1.5 - \frac{1.375}{8.75} = 1.343$; $x_2 = 1.3283$; $x_3 = 1.32827$. After three steps, you've got five digits.

**Example 11.** In physics, this happens all the time. Where's the peak of the heat radiation of a star? You need $x$ with $5 - x = 5e^{-x}$. $f(x) = 5e^{-x} + x - 5$: $f(0) = 0$, one solution. $f' = 1 - 5e^{-x} = 0$ at $\ln5$: a minimum below zero, so there's exactly one more, between 4 and 5: 4.965. Out of this number comes the rule that tells us how hot the stars are.

## Your turn

**What does Bolzano give you, and what does the derivative give you?** Bolzano gives at least one zero, the derivative gives at most so many.

**$f'$ has two zeros. How many zeros can $f$ have at most?** Three.

**How do you count solutions if there's a parameter $k$?** Isolate $k = g(x)$, study $g$, and count how often a horizontal line at height $k$ cuts it.

**$f'' > 0$ everywhere. How many zeros can $f$ have?** At most two.

**Why must there be a zero of $f'$ between two zeros of $f$?** The function leaves the axis and comes back, so somewhere in between it has to turn around. That's Rolle's theorem.

## What to take away

Find the hills and valleys, write down their heights and what happens at the ends, and count the changes of sign. With a parameter, isolate it and slide a horizontal line.
