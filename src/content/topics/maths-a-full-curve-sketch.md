---
title: "A Full Curve Sketch"
level: 5
subject: maths
unit: "E"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One hard function, studied from beginning to end as on a blackboard: domain, crossings, asymptotes, slopes, curvature and the final drawing."
---
You already know every tool. Now use them together, on functions that mix exponentials, logarithms and fractions, and write the study so that somebody else could draw the graph from your notes. We will do one completely, and then see what changes in other families.

## The function

$$
f(x) = \frac{e^x}{x - 1}
$$

**Domain.** The denominator is zero at 1. $D = \mathbb{R}$ except 1.

**Crossings.** $f(0) = \frac{1}{-1} = -1$, so (0, −1). $f(x) = 0$ is impossible, since an exponential is never zero. There are no crossings with the x-axis.

**Sign.** The top is always positive, so the sign is that of $x - 1$: negative for $x < 1$ and positive for $x > 1$. With this you already know that there is nothing in two of the four quarters into which the line $x = 1$ and the x-axis divide the plane.

**Symmetry.** $f(-x) = \dfrac{e^{-x}}{-x - 1}$, neither $f(x)$ nor $-f(x)$. None.

## Where does it go at the ends?

**Vertical asymptote.** At $x = 1$: $\frac{e}{0}$. From the left $-\infty$, and from the right $+\infty$.

**On the right,** $\lim_{x \to \infty}\dfrac{e^x}{x - 1} = \lim_{x \to \infty}\dfrac{e^x}{1} = \infty$ by L'Hôpital's rule. Is there a slant asymptote? $m = \lim\dfrac{e^x}{x(x - 1)} = \infty$, so there is none.

**On the left,** the top goes to 0 and the bottom to $-\infty$. The limit is 0. This isn't an indeterminate form. The line $y = 0$ is a horizontal asymptote only on the left, and the curve approaches it from below.

## Where does it rise and fall?

$$
f'(x) = \frac{e^x(x - 1) - e^x}{(x - 1)^2} = \frac{e^x(x - 2)}{(x - 1)^2}
$$

The sign depends only on $x - 2$. It decreases on $(-\infty, 1)$ and on $(1, 2)$, and increases on $(2, \infty)$. There is a minimum at $(2, e^2) = (2, 7.39)$.

## How does it bend?

$$
f''(x) = \frac{e^x(x^2 - 4x + 5)}{(x - 1)^3}
$$

The discriminant of $x^2 - 4x + 5$ is $16 - 20 < 0$, so it is always positive. The sign is that of $(x - 1)^3$: concave down for $x < 1$ and up for $x > 1$. There are no inflection points.

## Do all the results agree?

Tell the story from left to right. The curve comes from the x-axis, slightly below it. It falls, passes through $(0, -1)$ bending downward, and plunges along the asymptote $x = 1$. On the other side it comes down from $+\infty$, reaches its lowest point at $(2, 7.39)$ and shoots up, always bending upward. No fact contradicts another, so you can draw it.

**Range.** From the drawing: $(-\infty, 0) \cup [e^2, \infty)$.

![The graph of e to the x over x minus 1: a branch below the axis that plunges at x equals 1, and a branch above with its minimum at (2, 7.39).](/figures/full-sketch.svg)

## What changes in other families?

### With a logarithm: $g(x) = x^2\ln x$

The domain is $(0, \infty)$. At $0^+$, the form $0 \times (-\infty)$ gives 0, so the graph starts at the origin, with an open circle. It crosses the axis at $x = 1$. $g'(x) = x(2\ln x + 1)$ is zero at $x = e^{-1/2} = 0.61$, a minimum of $-\frac{1}{2e} = -0.18$. $g''(x) = 2\ln x + 3$ changes sign at $e^{-3/2} = 0.22$.

Since $g'(0^+) = 0$, the curve leaves the origin horizontally. Details like this one make the difference between a sketch and a doodle.

### With a root: $h(x) = \sqrt{x^2 - 4}$

The domain has a gap in the middle, $(-\infty, -2] \cup [2, \infty)$. It is even. The slant asymptotes are $y = x$ on the right and $y = -x$ on the left. At $x = \pm 2$ the tangent is vertical, because $h'(x) = \dfrac{x}{\sqrt{x^2 - 4}}$ goes to infinity.

### With sines: $k(x) = x + 2\sin x$ on $[0, 2\pi]$

There are no asymptotes. The curve winds around the line $y = x$. $k'(x) = 1 + 2\cos x = 0$ at $\frac{2\pi}{3}$ and $\frac{4\pi}{3}$, a maximum and a minimum. The inflection points are at 0, $\pi$ and $2\pi$, where it crosses the line. For periodic parts, study one period and then repeat.

## Your turn

**What is the first thing you must find when you study a function?** Its domain. It tells you where the graph exists and gives the candidates for vertical asymptotes.

**Why is $\frac{0}{-\infty}$ not an indeterminate form?** A quantity that goes to zero, divided by one that grows without limit, always goes to zero. The two effects push in the same direction.

**What does the sign of the function add to a sketch?** It says which zones of the plane are empty, so it prevents you from drawing branches on the wrong side of the axis.

**How do you notice that something is wrong in your study?** When two results contradict each other, for example a minimum in an interval where the function goes only down.

**How do you find the range from the graph?** Project the curve onto the y-axis and write which heights are reached, paying attention to the extremes and the asymptotes.

## What to take away

Study the domain, the crossings and the sign, the symmetry, the asymptotes on each side, the first derivative and the second. Tell the story of the curve from left to right and check that nothing contradicts anything. Mark the asymptotes and the special points, and then draw. Logarithms, roots and exponentials change the details, but the order of the work is always the same.
