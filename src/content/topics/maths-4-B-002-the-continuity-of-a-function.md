---
title: "The Continuity of a Function"
level: 4
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A function is continuous when it has no jumps, no holes and no infinite spikes. Almost every function you will meet in the sciences is continuous."
---
When is a function continuous at a point? A function is **continuous** at a point if the limit there equals the value there:

$$\lim_{x \to a} f(x) = f(a)$$

That one line is the whole definition, and it says that the graph has no gap and no jump at that point. The formal definition, which requires that for every tolerance $\varepsilon$ there is a $\delta$ such that $|x - a| < \delta$ forces $|f(x) - f(a)| < \varepsilon$, was first given by Bolzano in 1817.

$$
\lim_{x \to a} f(x) = f(a)
$$

That one line is the whole definition, and it says that the graph has no gap and no jump at that point. The formal definition, which requires that for every tolerance $\varepsilon$ there is a $\delta$ such that $|x - a| < \delta$ forces $|f(x) - f(a)| < \varepsilon$, was first given by Bolzano in 1817.

The reason the subject matters is that continuity is what licenses most of the algebra you do without thinking. A continuous function on a closed interval takes every value between its endpoints, and it has a maximum and a minimum there, and you can differentiate it everywhere in the interior.

## What are the three kinds of discontinuity?

When a function fails to be continuous at a point, it fails in one of a small number of recognizable ways, and knowing which one tells you what to do about it.

A **removable discontinuity**, also called a hole, is where both one-sided limits exist and agree but the function value is different or undefined. A **jump discontinuity** is where the one-sided limits exist but differ. An **infinite discontinuity**, also called a vertical asymptote, is where one or both limits go to infinity.

### How do you classify three discontinuities?

Consider $f(x) = \frac{x^2 - 4}{x - 2}$. At $x = 2$ the limit is 4 but the function is undefined, so this is a removable discontinuity, and it is repaired by defining $f(2) = 4$.

Consider $f(x) = \frac{1}{x}$ at $x = 0$. The left-hand limit goes to $-\infty$ and the right-hand limit to $+\infty$, and neither is a finite number, so this is an infinite discontinuity.

Consider $f(x) = \frac{x}{|x|}$ at $x = 0$. The left-hand limit is $-1$ and the right-hand limit is $+1$, so this is a jump discontinuity, and no value of $f(0)$ can repair it.

## What does continuity on an interval mean?

A function is continuous **on an interval** if it is continuous at every point of that interval. The interval matters, because the endpoints are where things usually go wrong. The function $f(x) = \frac{1}{x - 3}$ is continuous on $(-\infty, 3)$ and on $(3, \infty)$ but not on any interval containing 3.

The theorem that makes this useful is the **intermediate value theorem**, which says that a continuous function on $[a, b]$ takes every value between $f(a)$ and $f(b)$. The consequence everybody uses is the following: if a continuous function has a sign change over an interval, then it has a zero somewhere in between.

### How do you bracket a root?

You want to solve $x^3 - 2x - 5 = 0$ and there is no formula you want to type. You evaluate at $x = 2$: $8 - 4 - 5 = -1$, which is negative. At $x = 3$: $27 - 6 - 5 = 16$, which is positive. The function is continuous everywhere, so a root lies between 2 and 3.

You can narrow it further. At $x = 2.1$: $9.26 - 4.2 - 5 = 0.06$, which is positive, so the root lies between 2 and 2.1. This bisection is how most roots of awkward equations are found in practice.

The value is about 2.09, and the cube of 2.09 is 9.13 and $2(2.09) + 5 = 9.18$, so the two sides agree to two decimal places.

## Which functions are continuous?

The rules are simple and they are worth knowing, because they let you check continuity without any limit arithmetic at all.

A polynomial is continuous everywhere. A rational function is continuous everywhere except where its denominator is zero. The sine, cosine and exponential functions are continuous everywhere, and the logarithm is continuous wherever it is defined.

Sums, differences, products and quotients of continuous functions are continuous wherever they are defined, and compositions of continuous functions are continuous.

## What does the inverse function theorem say?

There is one more consequence of continuity that shows up constantly, and it is the reason the exponential function has an inverse at all.

A continuous function that is strictly increasing on an interval has a continuous inverse on the corresponding interval. $e^x$ is continuous and strictly increasing, so it has an inverse, and that inverse is the natural logarithm.

### How do you find the limit of a log?

You want $\lim_{x \to 0} \frac{\ln(1 + x)}{x}$. The answer is 1, and the reason is that the logarithm near 1 has slope 1, because $\frac{d}{dx}\ln x = \frac{1}{x}$ and at $x = 1$ that is 1. You can also get it from the definition of the logarithm: $\ln(1 + x)$ is the exponent $y$ for which $e^y = 1 + x$, and as $x$ is small so is $y$, and $e^y \approx 1 + y$, so $y \approx x$, and the ratio tends to 1.

## Why does continuity matter in the sciences?

In physics the differentiable functions are almost always continuous, and the theorem that connects the two is that a function is differentiable at a point only if it is continuous there. A jump in a position function is a teleportation, and a jump in a velocity is an instantaneous change of speed, and neither happens to a real object.

In electronics a continuous function of time is what a smooth signal looks like, and the **Nyquist criterion** says that a signal sampled at more than twice its highest frequency can be reconstructed exactly, and that is a statement about the smoothness of the original.

In medicine a heart rate that jumps discontinuously means something has happened, and the normal signals are continuous functions of time.

In electronics a capacitor in a circuit makes the current a continuous function of the voltage across it, and the whole of the analysis of alternating current circuits rests on the assumption that the signals do not jump.

The intermediate value theorem has a physical reading too. If a thermometer reading starts below 0 and ends above 0 with nothing discontinuous in between, then at some moment it read exactly 0, and you do not need to know when.

## Your turn

**Where is $f(x) = \frac{1}{x^2 - 4}$ discontinuous?** At $x = 2$ and $x = -2$, where the denominator is zero.

**Is $f(x) = x^2$ continuous everywhere?** Yes, because every polynomial is continuous everywhere.

**A continuous function has $f(1) = -4$ and $f(3) = 10$. Must it have a zero between 1 and 3?** Yes, by the intermediate value theorem, because it goes from negative to positive with no jump.

**What is the difference between a removable discontinuity and a jump?** A removable one has agreeing one-sided limits and can be fixed by defining the function at that point, and a jump has different one-sided limits and cannot.

**Why can a function be continuous but not differentiable?** The classic example is the absolute value at zero, where the graph has a corner, so the slope from the left is -1 and from the right is +1.

## What to take away

A function is continuous at a point when the limit there equals the value there, and that is the whole definition. The ways it can fail are a hole, a jump and an infinite spike, and each is recognizable from the one-sided limits. Continuity on an interval buys you the intermediate value theorem, which is how you prove a root exists before you go looking for it.
