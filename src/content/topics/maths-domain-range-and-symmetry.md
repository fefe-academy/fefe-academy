---
title: "Domain, Range and Symmetry"
level: 3
subject: maths
unit: "H"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Before you draw a function, ask which inputs it accepts, which outputs it can give, and whether it looks the same in a mirror."
---
A taxi app calculates the price from the distance, and it will never be asked about $-3$ km. The function $f(x) = \sqrt{x - 2}$ breaks if you give it a 1. Every function has inputs that make sense and inputs that don't. Finding them comes before anything else, because it tells you where the graph exists.

## What is the domain, and how do you find it?

The **domain** is the set of all the inputs $x$ for which the function gives a real result. In the functions you know, only a few operations can go wrong:

- **A denominator can't be zero.**
- **An even root can't have a negative content.**
- **A logarithm needs a positive content.**

If there is none of that, as in a polynomial, the domain is all the real numbers, $\mathbb{R}$.

| Function | Condition | Domain |
| --- | --- | --- |
| $\dfrac{x + 1}{x^2 - 9}$ | $x^2 - 9 \neq 0$ | $\mathbb{R}$ except $-3$ and 3 |
| $\sqrt{2x - 10}$ | $2x - 10 \geq 0$ | $[5, \infty)$ |
| $\ln(4 - x)$ | $4 - x > 0$ | $(-\infty, 4)$ |
| $\sqrt[3]{x - 1}$ | none, a cube root always exists | $\mathbb{R}$ |

### What if there are several conditions at once?

All must hold, so take the intersection. For $f(x) = \dfrac{\sqrt{x + 4}}{x - 1}$ you need $x \geq -4$ and $x \neq 1$. The domain is $[-4, 1) \cup (1, \infty)$.

For $g(x) = \sqrt{x^2 - 5x + 4}$ you need $x^2 - 5x + 4 \geq 0$. The roots are 1 and 4 and the parabola opens upward, so the domain is $(-\infty, 1] \cup [4, \infty)$. Simplify only after you have found the domain. $\frac{x^2 - 4}{x - 2}$ becomes $x + 2$, but the original doesn't exist at 2.

A real situation can restrict the domain further. The area of a square is $A = s^2$, and there $s$ must be positive although the formula accepts any number.

## What is the range, and how do you find it?

The **range** is the set of all the outputs $y$ that the function really gives. On a graph, project the curve onto the y-axis. The domain is its shadow on the x-axis.

Without a graph, reason from the pieces:

- $x^2$ is never negative, so $f(x) = x^2 + 3$ has the range $[3, \infty)$.
- For a parabola, find its vertex. $f(x) = -x^2 + 4x + 1$ has it at $x = 2$, with $f(2) = 5$, and it opens downward. The range is $(-\infty, 5]$.
- $\sqrt{x - 2}$ starts at 0 and grows without limit: $[0, \infty)$.

### How can you be sure with a fraction?

Ask which values of $y$ can be reached. For $y = \dfrac{2x + 1}{x - 3}$, solve for $x$: $xy - 3y = 2x + 1$, so $x = \dfrac{3y + 1}{y - 2}$. There is an $x$ for every $y$ except 2. The range is all the reals except 2.

## What kinds of symmetry can a graph have?

**Even functions** satisfy $f(-x) = f(x)$. Opposite inputs give the same output, and the graph is its own mirror image across the y-axis. Examples: $x^2$, $x^4 - 3$, $|x|$, $\cos x$.

**Odd functions** satisfy $f(-x) = -f(x)$. Opposite inputs give opposite outputs. The graph doesn't change if you turn it half a turn around the origin. Examples: $x^3$, $\frac{1}{x}$, $\sin x$.

To test a function, replace $x$ with $-x$ and simplify. With $f(x) = x^3 - 5x$:

$$
f(-x) = (-x)^3 - 5(-x) = -x^3 + 5x = -f(x)
$$

It is odd. With $g(x) = x^2 + x$ you get $x^2 - x$, which is neither $g(x)$ nor $-g(x)$. Most functions have neither symmetry.

### What is symmetry good for?

It halves your work. If you know that a function is even, study it for positive $x$ and reflect it. It also catches errors: an odd function that exists at 0 must pass through the origin, since $f(0) = -f(0)$ is true only for zero.

## What is a periodic function?

A function is **periodic** if it repeats itself after a fixed distance $T$: $f(x + T) = f(x)$. The tides, a heartbeat on a monitor and the hours of daylight behave like that. If you know one period, you know the whole graph.

## Your turn

**What is the domain of $\frac{5}{x^2 + 1}$?** All the real numbers. The denominator is at least 1 for every $x$, so it is never zero.

**Why does $\sqrt{x}$ need $x \geq 0$ but $\sqrt[3]{x}$ doesn't?** No real number has a negative square, so the square root of a negative number doesn't exist. A cube can be negative, as in $(-2)^3 = -8$, so cube roots always exist.

**What is the range of $f(x) = -x^2$?** All the numbers up to zero, $(-\infty, 0]$. The square is never negative, and the sign in front turns it over.

**Is $f(x) = x^4 + 2x^2$ even or odd?** It is even. Replacing $x$ with $-x$ changes nothing, because both powers have even exponents.

**Can a graph be symmetric about the x-axis and be the graph of a function?** Only if it lies on the axis itself. Otherwise one input would have two outputs, one above and one below, and a function gives a single one.

## What to take away

The domain is the set of inputs that work: avoid zero denominators, negative numbers under even roots, and logarithms of anything that isn't positive. The range is the set of outputs you can really get. Test symmetry by replacing $x$ with $-x$. An even function mirrors across the y-axis and an odd one turns around the origin, so half of the graph gives you the rest.
