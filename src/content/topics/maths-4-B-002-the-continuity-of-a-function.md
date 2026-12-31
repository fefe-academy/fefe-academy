---
title: "The Continuity of a Function"
level: 4
subject: maths
unit: "D"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A function is continuous when its graph has no jumps, no holes and no infinite spikes. Most of the functions you will meet in the sciences are."
---
When is a function continuous at a point? A function is **continuous** at a point if the limit there equals the value there:

$$
\lim_{x \to a} f(x) = f(a)
$$

That one line is the whole definition. It says that the function has a
value at the point, that it has a limit there, and that the two are the
same, so the graph has no gap and no jump. Written with tolerances, it
says that for every $\varepsilon$ there is a $\delta$ such that
$|x - a| < \delta$ forces $|f(x) - f(a)| < \varepsilon$. Bolzano gave a
definition of this kind in 1817.

Continuity matters because much of the algebra you do without thinking
depends on it. A continuous function on a closed interval takes every
value between its values at the two ends, and it has a largest and a
smallest value there.

## What are the three kinds of discontinuity?

A function can fail to be continuous at a point in a few recognizable
ways, and knowing which one you have tells you what to do about it.

A **removable discontinuity**, also called a hole, is where the two
one-sided limits exist and agree, but the function has a different value
there or none at all. A **jump discontinuity** is where the one-sided
limits exist but differ. An **infinite discontinuity** is where at least
one of them goes to infinity, and the graph has a vertical asymptote.

### How do you classify three discontinuities?

Take $f(x) = \frac{x^2 - 4}{x - 2}$. At $x = 2$ the limit is 4 but the
function is undefined, so this is a removable discontinuity. You can
repair it by defining $f(2) = 4$.

Take $f(x) = \frac{1}{x}$ at $x = 0$. The left-hand limit is $-\infty$
and the right-hand limit is $+\infty$. Neither is a finite number, so
this is an infinite discontinuity.

Take $f(x) = \frac{x}{|x|}$ at $x = 0$. The left-hand limit is $-1$ and
the right-hand limit is $1$, so this is a jump discontinuity, and no
choice of $f(0)$ can repair it.

## What does continuity on an interval mean?

A function is continuous **on an interval** if it is continuous at every
point of that interval. The choice of interval matters. The function
$f(x) = \frac{1}{x - 3}$ is continuous on $(-\infty, 3)$ and on
$(3, \infty)$, but not on any interval that contains 3.

The **intermediate value theorem** makes this useful. It says that a
continuous function on $[a, b]$ takes every value between $f(a)$ and
$f(b)$. In particular, if a continuous function is negative at one end
of an interval and positive at the other, it must be zero somewhere in
between.

### How do you bracket a root?

You want to solve $x^3 - 2x - 5 = 0$, and you do not know a formula for
it. At $x = 2$ the left side is $8 - 4 - 5 = -1$, which is negative. At
$x = 3$ it is $27 - 6 - 5 = 16$, which is positive. The function is
continuous everywhere, so there is a root between 2 and 3.

You can narrow it down. At $x = 2.1$ the left side is
$9.26 - 4.2 - 5 = 0.06$, which is positive, so the root lies between 2
and 2.1. If you cut the interval in half each time, the method is called
**bisection**, and it is a simple and reliable way to find a root with a
computer.

The root is about 2.0946. There $x^3$ is 9.190 and $2x + 5$ is 9.189, so
the two sides agree to within about a thousandth.

## Which functions are continuous?

A few simple rules let you check continuity without calculating any
limits.

A polynomial is continuous everywhere. A rational function is continuous everywhere except where its denominator is zero. The sine, cosine and exponential functions are continuous everywhere, and the logarithm is continuous wherever it is defined.

Sums, differences, products and quotients of continuous functions are continuous wherever they are defined, and compositions of continuous functions are continuous.

## When is the inverse of a function continuous?

A function that always increases never takes the same value twice, so it
has an inverse. Continuity tells you something more about that inverse.

If a function is continuous and strictly increasing on an interval, its
inverse is continuous as well. The function $e^x$ is both, so its
inverse, the natural logarithm, is continuous wherever it is defined.

### How do you find the limit of a log?

You want $\lim_{x \to 0} \frac{\ln(1 + x)}{x}$, and the answer is 1. The
reason is in the definition of the logarithm. $\ln(1 + x)$ is the
exponent $y$ for which $e^y = 1 + x$. When $x$ is close to 0, so is $y$,
because the logarithm is continuous. For small $y$, $e^y$ is very close
to $1 + y$, so $y$ is very close to $x$ and their ratio approaches 1.

## Why does continuity matter in the sciences?

In physics, the position of an object has to be a continuous function of
time, because a jump in position would be a teleportation. Its velocity
has to be continuous too, because changing it in no time at all would
take an infinite force. The two are linked by a theorem: wherever a
function has a derivative, it is also continuous.

In electronics, a sound signal is a continuous function of time, and a
computer stores it as a series of separate samples. The **sampling
theorem** says that nothing is lost if the signal contains no
frequencies at or above half the sampling rate. In that case the
original can be rebuilt exactly from the samples.

A capacitor keeps the voltage across it continuous. The current through
it is proportional to how fast that voltage changes, so a jump in the
voltage would need an infinite current. The current itself can jump, for
example at the moment you close a switch.

The intermediate value theorem has a physical meaning as well. If the
temperature outside was below 0 at dawn and above 0 at noon, then at
some moment in between it was exactly 0, because temperature does not
jump.

## Your turn

**Where is $f(x) = \frac{1}{x^2 - 4}$ discontinuous?** At $x = 2$ and at
$x = -2$, because the denominator is zero there.

**Is $f(x) = x^2$ continuous everywhere?** It is, because it is a
polynomial and every polynomial is continuous everywhere.

**A continuous function has $f(1) = -4$ and $f(3) = 10$. Must it have a
zero between 1 and 3?** It must, by the intermediate value theorem,
because it goes from negative to positive without a jump.

**What is the difference between a removable discontinuity and a jump?**
At a removable one the two one-sided limits agree, so you can repair it
by defining the function there. At a jump they differ, and no value can
repair it.

**Why can a function be continuous but not differentiable?** Because its
graph can have a corner. The absolute value has one at zero, where the
slope is $-1$ on the left and $1$ on the right.

## What to take away

A function is continuous at a point when its limit there equals its
value there. The ways it can fail are a hole, a jump and an infinite
spike, and the one-sided limits tell you which one you have. Continuity
on an interval gives you the intermediate value theorem, which lets you
prove that a root exists before you go looking for it.
