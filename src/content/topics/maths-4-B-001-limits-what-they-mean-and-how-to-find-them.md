---
title: "Limits: What They Mean and How to Find Them"
level: 4
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A limit is what a function approaches when you get as close as you like without quite arriving. And it is the idea that makes calculus possible."
---
And there are questions you cannot answer by plugging numbers in. And what is the value of $\frac{x^2 - 4}{x - 2}$ at $x = 2$? And plugging in gives 0 over 0, which is not a number, and yet the function is perfectly well behaved everywhere else, and the limit of the expression as $x$ approaches 2 is 4.

And a **limit** is the value a function approaches as the input gets arbitrarily close to a point, without necessarily reaching it. And the notation is:

$$
\lim_{x \to a} f(x) = L
$$

And this is the single idea that calculus is built on, and it was formalized in the nineteenth century by Bolzano, Cauchy and Weierstrass, and it is worth understanding because it turns "infinitely close" into something you can actually reason with.

## The idea behind the definition

And the informal statement is that $f(x)$ gets closer and closer to $L$ as $x$ gets closer and closer to $a$. And to make that precise you use two tolerances. And for every positive number $\varepsilon$ you must be able to find a positive number $\delta$ such that whenever $x$ is within $\delta$ of $a$, the value $f(x)$ is within $\varepsilon$ of $L$.

And the point is that $\varepsilon$ is chosen by you, the challenger, and $\delta$ is chosen by the defender. And no matter how tight a tolerance you demand, a good function can meet it.

## Limits that are easy to compute

And most limits are found by simple algebra, and there are three techniques that cover the large majority of cases.

And the first is **direct substitution**, which works whenever the function is defined at the point. And the second is **factoring**, which is how you deal with a 0 over 0. And the third is **rationalizing**, which does the same job for square roots.

### Worked calculation: the limit that is not the value

And you want $\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$. And direct substitution gives $\frac{0}{0}$, which is not a number, so the function has a hole there. And you factor the numerator as $(x - 2)(x + 2)$, and for $x$ close to 2 but not equal to 2 you can cancel the factor:

$$
\lim_{x \to 2} \frac{(x - 2)(x + 2)}{x - 2} = \lim_{x \to 2} (x + 2) = 4
$$

And the cancellation is not valid at $x = 2$ itself, and that is exactly why the limit exists and the function value does not. And the value at $x = 2$ is a separate question, and the two can disagree.

### Worked calculation: rationalizing

And you want $\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$. And substituting gives 0 over 0 again. And you multiply the numerator and the denominator by the conjugate $\sqrt{x} + 2$, which makes the numerator a difference of two squares:

$$
\lim_{x \to 4} \frac{(\sqrt{x} - 2)(\sqrt{x} + 2)}{(x - 4)(\sqrt{x} + 2)} = \lim_{x \to 4} \frac{x - 4}{(x - 4)(\sqrt{x} + 2)} = \frac{1}{4}
$$

And the answer is $0.25$, and the sanity check is that the square root function has slope $\frac{1}{2\sqrt{x}} = \frac{1}{4}$ at $x = 4$, and a limit like this is that slope.

## One-sided limits

And you approach a point from two sides, and sometimes the two answers differ. And a limit exists only if the **left-hand limit** and the **right-hand limit** agree:

$$
\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L
$$

And when they do not agree, the function has a **jump** at that point, and the limit does not exist.

### Worked calculation: a jump

And $f(x) = \frac{|x|}{x}$ for $x \ne 0$. And approaching from the right, $x$ is positive and $|x| = x$, so the ratio is 1. And approaching from the left, $|x| = -x$, so the ratio is $-1$. And the one-sided limits differ, so the limit at zero does not exist, even though the function is perfectly well defined everywhere else.

## Limits at infinity

And sometimes you ask what happens as the input grows without bound. And $\lim_{x \to \infty} f(x) = L$ means that for large enough $x$ the function is as close to $L$ as you ask.

And for a rational function the limit at infinity is found by looking at the highest powers. And if the degree of the numerator equals the degree of the denominator the limit is the ratio of the leading coefficients, and if the numerator has lower degree the limit is 0, and if it has higher degree the function grows without bound.

And the vertical asymptotes of a rational function come from the same place. And they are the values of $x$ where the denominator is zero, because the function grows without limit as $x$ approaches them.

### Worked calculation: a limit at infinity

And $\lim_{x \to \infty} \frac{3x^2 + 5x}{x^2 - 2}$. And the degrees are equal, so the limit is the ratio of the leading coefficients, which is 3 over 1, so 3. And you can see it by dividing numerator and denominator by $x^2$ and letting $x$ grow: $\frac{3 + 5/x}{1 - 2/x} \to \frac{3}{1} = 3$.

## Limits and the graphs they explain

And the limit is the numerical version of a question you can already ask about a graph. And the limit of $f(x)$ as $x$ approaches $a$ is the height the graph is heading towards as it nears the vertical line $x = a$, whether or not it actually gets there.

And that reading makes the three kinds of discontinuity visible at a glance. And a hole is a graph with a puncture in it, and a jump is a graph with a step, and a vertical asymptote is a graph that runs away to infinity.

And there is one more graph feature the limit settles. And if $\lim_{x \to \infty} f(x) = L$ then the horizontal line $y = L$ is an **asymptote** of the graph, and that is how you recognize the horizontal asymptote of a rational function without any algebra.

## Limits and the sciences

And in physics the limit is how a derivative is made precise, and a derivative is how a velocity is defined without assuming constant acceleration. And in relativity the speed of light is a limiting speed, and the factor $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}$ blows up as $v$ approaches $c$.

And in chemistry the limit of the concentration as time goes to infinity tells you what a reaction tends towards, and for an exponential decay that limit is zero.

### Worked calculation: a limit in chemistry

And a first-order reaction obeys $[A] = [A]_0e^{-kt}$, and as $t$ grows the exponent goes to $-\infty$ and the exponential to 0, so $\lim_{t \to \infty} [A] = 0$, and the reaction goes as far as it can go.

## The limit laws

And the limits of sums, products, quotients and powers are the sums, products, quotients and powers of the limits, provided the limits exist. And there is one that surprises people: the limit of a sine or a cosine of $x$ as $x$ approaches 0 is the sine or cosine of 0, and the limit of $\frac{\sin x}{x}$ as $x$ approaches 0 is 1. And that last one is the doorway to all of trigonometry-based calculus.

## Your turn

**Find $\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$.** Factoring gives $(x + 3)$, which approaches 6.

**What is $\lim_{x \to 0} \frac{\sin x}{x}$?** It is 1, and this is the standard limit that the derivation of the sine and cosine derivatives rests on.

**Does $\lim_{x \to 0} \frac{x^2}{|x|}$ exist?** Yes, and it is 0, because from the right the expression is $x$ and from the left it is $-x$, and both approach 0.

**Why is the limit of $\frac{x^2 - 4}{x - 2}$ at 2 equal to 4 when the function is undefined there?** Because a limit describes the behavior nearby, not at the point, and the factor $x + 2$ takes the value 4 as $x$ approaches 2 from either side.

**What does $\lim_{x \to \infty} \frac{1}{x}$ equal?** It is 0, because the reciprocal of a very large number is very small.

## What to take away

A limit is the value a function approaches, and it is defined by demanding that any tolerance you set in the output can be met by some tolerance in the input. And most limits are found by substituting, factoring or rationalizing. And a limit exists only when the two one-sided limits agree, and a rational function's limit at infinity is read off from the leading terms.
