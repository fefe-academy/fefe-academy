---
title: "Sketching Polynomial and Rational Functions"
level: 4
subject: maths
unit: "I"
order: 11
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Domain, crossings, symmetry, asymptotes, slopes and curvature. Follow one checklist and any formula turns into a drawing you can trust."
---
A computer draws a graph in a millisecond, so why do it by hand? Because the screen shows you a window, and it may be the wrong one. Ask for $\dfrac{x^3}{x^2 - 100}$ between $-5$ and 5 and you'll see a harmless curve, with no trace of what happens at 10. The checklist in this lesson tells you where to look. The computer can then do the drawing.

## What is the checklist?

1. **Domain.**
2. **Crossings** with the axes: $x = 0$, and $f(x) = 0$. If it helps, the sign of $f$.
3. **Symmetry:** even, odd or none.
4. **Asymptotes.**
5. **First derivative:** where it increases and decreases, maxima and minima.
6. **Second derivative:** curvature and inflection points.
7. **Drawing,** starting with the asymptotes and the special points.

## What does the second derivative tell you?

The first derivative says whether you climb. The second says how the graph bends.

- $f'' > 0$: the graph is **concave up**, like a cup. The tangent lies below it.
- $f'' < 0$: it is **concave down**, like a cap. The tangent lies above it.

A point where the bending changes is an **inflection point**. There $f'' = 0$, if it exists, and it changes its sign. Think of a road seen from above. You are turning left, and at the inflection point the steering wheel is straight for an instant before you turn right.

Some books use the words "concave" and "convex" in the opposite way. "Up" and "down" leave no doubt.

## How do you draw a polynomial?

$$
f(x) = x^3 - 3x^2
$$

1. **Domain:** all real numbers.
2. **Crossings:** $x^2(x - 3) = 0$, so (0, 0), a double root, and (3, 0).
3. **Symmetry:** none.
4. **Asymptotes:** polynomials have none. At the ends it goes to $-\infty$ on the left and to $+\infty$ on the right.
5. $f'(x) = 3x^2 - 6x = 3x(x - 2)$. It increases up to 0, decreases from 0 to 2 and increases again. Maximum at (0, 0) and minimum at $(2, -4)$.
6. $f''(x) = 6x - 6$. Concave down for $x < 1$ and up for $x > 1$. Inflection point at $(1, -2)$.

At the double root, the graph touches the axis and turns back, and that is exactly where the maximum is. The inflection point lies halfway between the maximum and the minimum. This happens in every cubic, and it makes a good check.

## How do you draw a quotient?

$$
f(x) = \frac{x^2}{x^2 - 4}
$$

1. **Domain:** all except $-2$ and 2.
2. **Crossings:** only (0, 0). The sign is positive outside $[-2, 2]$ and negative inside, except at 0.
3. **Symmetry:** $f(-x) = f(x)$, so it is even. Half of the work is enough.
4. **Asymptotes:** $x = 2$, with $-\infty$ on its left and $+\infty$ on its right, and the mirror image at $x = -2$. Horizontal: $y = 1$. Since $f(x) - 1 = \dfrac{4}{x^2 - 4}$ is positive far away, the curve comes from above.
5. $f'(x) = \dfrac{2x(x^2 - 4) - 2x^3}{(x^2 - 4)^2} = \dfrac{-8x}{(x^2 - 4)^2}$. The sign depends only on $-8x$: it increases for negative $x$ and decreases for positive $x$. Maximum at (0, 0).
6. $f''(x) = \dfrac{8(3x^2 + 4)}{(x^2 - 4)^3}$. The top is always positive, so the sign is that of $x^2 - 4$: concave down between the asymptotes and up outside. There are no inflection points, because at $\pm 2$ the function doesn't exist.

![The graph of x squared over x squared minus 4: two branches above the line y equals 1, and a middle branch below the x-axis that touches it at the origin.](/figures/rational-graph.svg)

### How do you know that the pieces fit?

Each piece of information must agree with the others. If the function goes to $-\infty$ on the left of 2 and it is zero at 0, it must decrease between them, and the derivative confirms it. If two facts contradict each other, one of them is wrong. That internal check is worth more than any answer key.

## What do you do when a step is too hard?

Leave it and use the rest. For $f(x) = \dfrac{x^3}{x^2 - 3}$ the second derivative is long, but the function is odd, crosses only at 0, has vertical asymptotes at $\pm\sqrt{3}$ and the slant one $y = x$. Its derivative, $\dfrac{x^2(x^2 - 9)}{(x^2 - 3)^2}$, gives a minimum at (3, 4.5) and a maximum at $(-3, -4.5)$. At 0 the slope is zero without a change of sign, so the graph is flat there and keeps falling. With that, only one drawing is possible.

## Your turn

**What is an inflection point?** A point of the graph where the bending changes from up to down or from down to up. The second derivative changes its sign there.

**What does a double root look like on a graph?** The curve touches the x-axis and turns back without crossing it, and the tangent there is horizontal.

**Where should you begin when you draw a rational function?** With the asymptotes, because they divide the plane into zones. Then add the crossings and the maxima and minima, and join them.

**How does symmetry save work?** If the function is even or odd, you study it only for positive $x$ and obtain the other half with a mirror or half a turn.

**What does it mean if $f'' < 0$ on an interval?** The slope decreases there, so the graph bends like a cap and lies under its tangents.

## What to take away

Follow the list: domain, crossings, symmetry, asymptotes, first derivative and second derivative. The sign of $f'$ tells you where the graph goes up, and the sign of $f''$ how it bends. Draw the asymptotes and the special points first. All the results have to agree with each other, and a contradiction shows that there is a mistake somewhere.
