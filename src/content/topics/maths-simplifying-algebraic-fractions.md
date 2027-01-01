---
title: "Simplifying Algebraic Fractions"
level: 3
subject: maths
unit: "C"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Fractions with letters follow the same rules as fractions with numbers, but only factors may be crossed out. Learn to cancel safely and to say which values are forbidden."
---
Here's a proof that 2 equals 3. Take $\frac{x + 2}{x + 3}$, cross out the two $x$'s, and what's left is $\frac 23$. Put in $x = 0$: true. Put in $x = 1$: $\frac 34$. So $\frac 34$ is $\frac 23$? Somewhere in there, somebody crossed out something that wasn't theirs to cross out.

## Only factors can be canceled

A fraction's value doesn't change if you **divide** the top and the bottom by the same thing. So you can only cancel something that's a **factor** of the whole top and the whole bottom. In $x + 2$, the $x$ isn't a factor. It's just one part of a sum.

| | |
| --- | --- |
| $\frac{3x}{3y} = \frac xy$ | right, 3 is a factor |
| $\frac{x + 2}{x + 3} = \frac 23$ | wrong, $x$ is part of a sum |
| $\frac{x(x + 2)}{x(x + 3)} = \frac{x + 2}{x + 3}$ | right |
| $\frac{x^2 + 4}{x^2} = 4$ | wrong, it's $1 + \frac{4}{x^2}$ |

So there's a simple rule: **first factor, then cancel**.

**Example 1.** $\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x(x + 3)} = \frac{x - 3}{x}$. Check with $x = 1$: $\frac{-8}{4} = -2$ and $\frac{-2}{1} = -2$.

**Example 2.** $\frac{2x^2 - 8x + 8}{6x^2 - 24} = \frac{2(x - 2)^2}{6(x + 2)(x - 2)} = \frac{x - 2}{3(x + 2)}$.

**Example 3.** Two factors that only differ in their signs: $\frac{5 - x}{x^2 - 25} = \frac{-(x - 5)}{(x + 5)(x - 5)} = -\frac{1}{x + 5}$. Whenever you see $a - b$ on top and $b - a$ below, pull out a minus.

## Forbidden values

The denominator can't be zero. So before you cancel, say which numbers aren't allowed. Do it with the **original** fraction.

![The graph of x squared minus 4 divided by x minus 2. It is the straight line x plus 2 with a small empty circle at x equals 2, where a point is missing.](/figures/holeline.svg)

**Example 4.** $\frac{x^2 - 4}{x - 2} = x + 2$, except at $x = 2$. There, the left side doesn't exist, while the right side's 4. So the graph's a straight line with a tiny hole in it. The two expressions have the same value everywhere except at one single point.

**Example 5.** $\frac{x + 1}{x^3 - x^2 - 6x}$. Factor the bottom: $x(x - 3)(x + 2)$. Forbidden: 0, 3 and $-2$.

## Multiplying and dividing

Top times top, bottom times bottom. But don't multiply out! Factor everything, cancel, and only then write the product.

**Example 6.** $\frac{x^2 - 1}{x^2 + 4x + 4} \cdot \frac{x + 2}{x - 1} = \frac{(x + 1)(x - 1)(x + 2)}{(x + 2)^2(x - 1)} = \frac{x + 1}{x + 2}$.

**Example 7.** To divide, turn the second one over: $\frac{x^2 - 5x + 6}{x^2 - 4} : \frac{x - 3}{x + 5} = \frac{(x - 2)(x - 3)(x + 5)}{(x - 2)(x + 2)(x - 3)} = \frac{x + 5}{x + 2}$.

## Adding and subtracting

You need a common denominator. Factor the denominators first, so that it's as small as possible. It's the LCM.

**Example 8.** $\frac{3}{x - 1} + \frac{2}{x + 1} = \frac{3(x + 1) + 2(x - 1)}{(x - 1)(x + 1)} = \frac{5x + 1}{x^2 - 1}$.

**Example 9.** $\frac{x}{x^2 - 4} - \frac{1}{x^2 + 2x}$. Denominators: $(x + 2)(x - 2)$ and $x(x + 2)$. LCM: $x(x + 2)(x - 2)$.

$$
\frac{x \cdot x - 1 \cdot (x - 2)}{x(x + 2)(x - 2)} = \frac{x^2 - x + 2}{x(x^2 - 4)}
$$

Put a parenthesis around the whole top that you subtract. The $+2$ at the end comes from $-(-2)$, and that's the spot where nearly every mistake in this lesson happens.

**Example 10.** A whole number has the denominator 1: $x - \frac{x^2}{x + 1} = \frac{x(x + 1) - x^2}{x + 1} = \frac{x}{x + 1}$.

Should you multiply out the denominator at the end? Better not. In factored form, everybody sees the forbidden values, and if something more can be canceled, you'll notice it.

**Example 11.** What does a fraction like $\frac{x + 1}{x + 2}$ do when $x$ gets very large? For $x = 1000$, it's $\frac{1001}{1002}$, which is almost 1. And close to $-2$, it gets huge, because you're dividing by nearly nothing. So a forbidden value is often the most interesting place on the whole graph. That's one more reason to write it down before you cancel anything.

Here's the whole method in one breath. Factor every top and every bottom. Write down the forbidden values. Cancel. For a sum, find the LCM, and expand each fraction. Collect the top, factor it again, and look for one last thing to cancel. Then put in a number and check. It's always the same six steps, whatever the fraction looks like.

## Your turn

**Can you cancel the $x$ in $\frac{x + 5}{x}$?** No, it's only part of a sum. You could write $1 + \frac 5x$.

**Simplify $\frac{x^2 - 16}{x + 4}$.** $x - 4$, for $x \ne -4$.

**Which values are forbidden in $\frac{3}{x^2 - 5x}$?** 0 and 5, because $x^2 - 5x = x(x - 5)$.

**What's $\frac{a - b}{b - a}$?** $-1$. The top is the bottom with the opposite sign.

**What's the best common denominator for $\frac{1}{x^2 - 1}$ and $\frac{1}{x + 1}$?** $(x + 1)(x - 1)$, because the second denominator is already a factor of the first.

## What to take away

Factor first, then cancel, and only whole factors. Note the forbidden values before anything disappears, and use the LCM of the denominators to add.
