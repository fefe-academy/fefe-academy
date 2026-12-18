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
cover: "A function is continuous when it has no jumps, no holes and no infinite spikes. And almost every function you will meet in the sciences is continuous."
---
And a function is **continuous** at a point if the limit there equals the value there:

$$
\lim_{x \to a} f(x) = f(a)
$$

And that one line is the whole definition, and it says that the graph has no gap and no jump at that point. And the formal definition, which requires that for every tolerance $\varepsilon$ there is a $\delta$ such that $|x - a| < \delta$ forces $|f(x) - f(a)| < \varepsilon$, was first given by Bolzano in 1817.

And the reason the subject matters is that continuity is what licenses most of the algebra you do without thinking. And a continuous function on a closed interval takes every value between its endpoints, and it has a maximum and a minimum there, and you can differentiate it everywhere in the interior.

## The three kinds of discontinuity

And when a function fails to be continuous at a point, it fails in one of a small number of recognizable ways, and knowing which one tells you what to do about it.

And a **removable discontinuity**, also called a hole, is where both one-sided limits exist and agree but the function value is different or undefined. And a **jump discontinuity** is where the one-sided limits exist but differ. And an **infinite discontinuity**, also called a vertical asymptote, is where one or both limits go to infinity.

### Worked calculation: classifying three discontinuities

And consider $f(x) = \frac{x^2 - 4}{x - 2}$. And at $x = 2$ the limit is 4 but the function is undefined, so this is a removable discontinuity, and it is repaired by defining $f(2) = 4$.

And consider $f(x) = \frac{1}{x}$ at $x = 0$. And the left-hand limit goes to $-\infty$ and the right-hand limit to $+\infty$, and neither is a finite number, so this is an infinite discontinuity.

And consider $f(x) = \frac{x}{|x|}$ at $x = 0$. And the left-hand limit is $-1$ and the right-hand limit is $+1$, so this is a jump discontinuity, and no value of $f(0)$ can repair it.

## Continuity on an interval

And a function is continuous **on an interval** if it is continuous at every point of that interval. And the interval matters, because the endpoints are where things usually go wrong. And the function $f(x) = \frac{1}{x - 3}$ is continuous on $(-\infty, 3)$ and on $(3, \infty)$ but not on any interval containing 3.

And the theorem that makes this useful is the **intermediate value theorem**, which says that a continuous function on $[a, b]$ takes every value between $f(a)$ and $f(b)$. And the consequence everybody uses is the following: if a continuous function has a sign change over an interval, then it has a zero somewhere in between.

### Worked calculation: bracketing a root

And you want to solve $x^3 - 2x - 5 = 0$ and there is no formula you want to type. And you evaluate at $x = 2$: $8 - 4 - 5 = -1$, which is negative. And at $x = 3$: $27 - 6 - 5 = 16$, which is positive. And the function is continuous everywhere, so a root lies between 2 and 3.

And you can narrow it further. And at $x = 2.1$: $9.26 - 4.2 - 5 = 0.06$, which is positive, so the root lies between 2 and 2.1. And this bisection is how most roots of awkward equations are found in practice.

And the value is about 2.09, and the cube of 2.09 is 9.13 and $2(2.09) + 5 = 9.18$, so the two sides agree to two decimal places.

## Which functions are continuous

And the rules are simple and they are worth knowing, because they let you check continuity without any limit arithmetic at all.

And a polynomial is continuous everywhere. And a rational function is continuous everywhere except where its denominator is zero. And the sine, cosine and exponential functions are continuous everywhere, and the logarithm is continuous wherever it is defined.

And sums, differences, products and quotients of continuous functions are continuous wherever they are defined, and compositions of continuous functions are continuous.

## The inverse function theorem

And there is one more consequence of continuity that shows up constantly, and it is the reason the exponential function has an inverse at all.

And a continuous function that is strictly increasing on an interval has a continuous inverse on the corresponding interval. And $e^x$ is continuous and strictly increasing, so it has an inverse, and that inverse is the natural logarithm.

### Worked calculation: finding the limit of a log

And you want $\lim_{x \to 0} \frac{\ln(1 + x)}{x}$. And the answer is 1, and the reason is that the logarithm near 1 has slope 1, because $\frac{d}{dx}\ln x = \frac{1}{x}$ and at $x = 1$ that is 1. And you can also get it from the definition of the logarithm: $\ln(1 + x)$ is the exponent $y$ for which $e^y = 1 + x$, and as $x$ is small so is $y$, and $e^y \approx 1 + y$, so $y \approx x$, and the ratio tends to 1.

## Continuity in the sciences

And in physics the differentiable functions are almost always continuous, and the theorem that connects the two is that a function is differentiable at a point only if it is continuous there. And a jump in a position function is a teleportation, and a jump in a velocity is an instantaneous change of speed, and neither happens to a real object.

And in electronics a continuous function of time is what a smooth signal looks like, and the **Nyquist criterion** says that a signal sampled at more than twice its highest frequency can be reconstructed exactly, and that is a statement about the smoothness of the original.

And in medicine a heart rate that jumps discontinuously means something has happened, and the normal signals are continuous functions of time.

And in electronics a capacitor in a circuit makes the current a continuous function of the voltage across it, and the whole of the analysis of alternating current circuits rests on the assumption that the signals do not jump.

And the intermediate value theorem has a physical reading too. And if a thermometer reading starts below 0 and ends above 0 with nothing discontinuous in between, then at some moment it read exactly 0, and you do not need to know when.

## Your turn

**Where is $f(x) = \frac{1}{x^2 - 4}$ discontinuous?** At $x = 2$ and $x = -2$, where the denominator is zero.

**Is $f(x) = x^2$ continuous everywhere?** Yes, because every polynomial is continuous everywhere.

**A continuous function has $f(1) = -4$ and $f(3) = 10$. Must it have a zero between 1 and 3?** Yes, by the intermediate value theorem, because it goes from negative to positive with no jump.

**What is the difference between a removable discontinuity and a jump?** A removable one has agreeing one-sided limits and can be fixed by defining the function at that point, and a jump has different one-sided limits and cannot.

**Why can a function be continuous but not differentiable?** The classic example is the absolute value at zero, where the graph has a corner, so the slope from the left is -1 and from the right is +1.

## What to take away

A function is continuous at a point when the limit there equals the value there, and that is the whole definition. And the ways it can fail are a hole, a jump and an infinite spike, and each is recognizable from the one-sided limits. And continuity on an interval buys you the intermediate value theorem, which is how you prove a root exists before you go looking for it.
