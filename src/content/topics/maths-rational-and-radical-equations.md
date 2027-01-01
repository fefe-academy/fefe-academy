---
title: "Rational and Radical Equations"
level: 4
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Equations with an unknown in the denominator or under a root, where solutions can appear out of nowhere. Learn to solve them and to catch the false ones."
---
At the airport, every suitcase goes through a scanner. Nearly all of them are fine, but nobody would say: "It's probably okay, let's leave the scanner out today." With equations like the ones on this page, it's the same. Some of the solutions that you calculate have been smuggled in on the way, and you can't tell by looking at them. Only the check can find them.

## Why do false solutions turn up?

Every step that you can't undo is dangerous:
- **Multiplying by an expression that could be zero.** From $1 = 2$, multiplied by $x$, you get $x = 2x$, and that has the solution 0.
- **Squaring.** From $-3 \ne 3$, you get $9 = 9$.

So first, write down what's **forbidden**, and at the end, **check in the original equation**.

## With fractions

**Example 1.** $\frac{x}{x - 2} + \frac 2x = \frac{4}{x(x - 2)}$. Forbidden: 0 and 2. Multiply by $x(x - 2)$: $x^2 + 2(x - 2) = 4$, $x^2 + 2x - 8 = 0$, $x = 2$ or $x = -4$. But 2 is forbidden! So only $-4$.

**Example 2.** $\frac{6}{x} - \frac{6}{x + 1} = 1$: $6(x + 1) - 6x = x(x + 1)$: $x^2 + x - 6 = 0$: $x = 2$ or $-3$. Neither is forbidden. Both are right.

**Example 3.** $\frac{x + 1}{x^2 - 4} - \frac{1}{x - 2} = \frac{2}{x + 2}$. Factor first: $x^2 - 4 = (x - 2)(x + 2)$. Common denominator: $x + 1 - (x + 2) = 2(x - 2)$: $-1 = 2x - 4$, $x = \frac 32$. Watch the minus in front of the fraction. It's for the whole numerator.

**Example 4.** Two pipes fill a pool. The bigger one alone needs 3 hours less than the smaller one. Together, they need 2 hours. $\frac 1x + \frac{1}{x - 3} = \frac 12$: $2(2x - 3) = x(x - 3)$: $x^2 - 7x + 6 = 0$: $x = 6$ or 1. With 1, the bigger one would need $-2$ hours. So 6 h and 3 h. Here, the false one isn't false for the equation, but for the pool.

## With roots

The recipe: **isolate the root, square, solve, check**.

**Example 5.** $\sqrt{2x + 3} = x$: $x^2 - 2x - 3 = 0$: $x = 3$ or $-1$. Check: $\sqrt 9 = 3$, yes. $\sqrt 1 = -1$? No. 

![The half parabola of the square root of 2x plus 3 and the line y equals x. They meet only at 3. The dashed lower half of the parabola meets the line at minus 1, where the false solution comes from.](/figures/falseroot.svg)

Where did the $-1$ come from? It solves $-\sqrt{2x + 3} = x$. By squaring, the two equations become the same one, and so you get the solutions of both.

**Example 6.** $\sqrt{x + 7} - x = 1$: first isolate: $\sqrt{x + 7} = x + 1$. Then $x + 7 = x^2 + 2x + 1$: $x^2 + x - 6 = 0$: 2 or $-3$. Check: $3 - 2 = 1$. Yes. $2 + 3 = 1$? No.

**Example 7.** Two roots: $\sqrt{3x + 1} - \sqrt{x - 1} = 2$. Put one on each side: $\sqrt{3x + 1} = 2 + \sqrt{x - 1}$. Square: $3x + 1 = 4 + 4\sqrt{x - 1} + x - 1$, so $2x - 2 = 4\sqrt{x - 1}$, $x - 1 = 2\sqrt{x - 1}$. Square again: $(x - 1)^2 = 4(x - 1)$: $x = 1$ or $x = 5$. Check: $2 - 0 = 2$ and $4 - 2 = 2$. Both are right.

On no account forget the middle term when you square a sum. $(2 + \sqrt{x - 1})^2$ isn't $4 + x - 1$.

**Example 8.** $\sqrt{x + 5} = -2$. You don't have to do anything here. A root's never negative: no solution. And $\sqrt{x - 4} + \sqrt{1 - x} = 3$? The first needs $x \ge 4$, and the second $x \le 1$. Nobody can do both.

**Example 9.** A cube root is harmless: $\sqrt[3]{x^2 - 1} = 2$: $x^2 = 9$, $x = \pm 3$. With odd powers, you can go back, so nothing's smuggled in.

## Substitution saves work

**Example 10.** $x - 5\sqrt x + 6 = 0$: $t = \sqrt x$: $t^2 - 5t + 6 = 0$: $t = 2$ or 3: $x = 4$ or 9. 

**Example 11.** $\sqrt{\frac{x + 3}{x}} + \sqrt{\frac{x}{x + 3}} = \frac 52$. $t + \frac 1t = \frac 52$: $2t^2 - 5t + 2 = 0$: $t = 2$ or $\frac 12$. $\frac{x + 3}{x} = 4$: $x = 1$. $\frac{x + 3}{x} = \frac 14$: $x = -4$. Check: $\sqrt{\frac{-1}{-4}} + \sqrt 4 = 2.5$. Right.

**Example 12.** A boat leaves a point 5 km off a straight coast and heads for a place 12 km down the coast. It can row at 4 km/h and walk at 6 km/h. Where should you land, $x$ km along the coast, so that it takes exactly $2\frac 34$ hours? $\frac{\sqrt{x^2 + 25}}{4} + \frac{12 - x}{6} = \frac{11}{4}$: $3\sqrt{x^2 + 25} = 2x + 9$: $9x^2 + 225 = 4x^2 + 36x + 81$: $5x^2 - 36x + 144 = 0$. The discriminant's negative: it can't be done so fast. With 3 hours: $3\sqrt{x^2 + 25} = 2x + 12$: $5x^2 - 48x + 81 = 0$: $x = 2.18$ or 7.42 km.

## Your turn

**What do you do before you multiply by a denominator?** Write down which values would make it zero. They're forbidden.

**Why do you have to check after squaring?** Because squaring makes $a = b$ and $a = -b$ into the same equation.

**Solve $\sqrt{x - 1} = 4$.** $x = 17$.

**Does $\sqrt{2x + 1} + 3 = 0$ have a solution?** No. A root would have to be $-3$.

**What's $(1 + \sqrt x)^2$?** $1 + 2\sqrt x + x$.

## What to take away

Write down the forbidden values, clear the fractions or isolate the root and square, and then check every solution in the original equation. The check isn't a luxury here, it's part of the solution.
