---
title: "Incomplete Quadratic Equations"
level: 2
subject: maths
unit: "F"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "When one part of a quadratic is missing, you don't need any big formula. Take a root, or take out an x, and never divide by something that could be zero."
---
A stone falls from a bridge. After $t$ seconds, it's fallen about $4.9t^2$ meters. The bridge is 44.1 m high. When does it hit the water? Now there's a **square** in the equation, and adding, subtracting and dividing won't make it go away. You'll need a root. And with a root, something new turns up that never happened before: suddenly there can be two answers.

## What's missing?

A **quadratic equation** can always be written as

$$
ax^2 + bx + c = 0 \qquad (a \ne 0)
$$

If $b$ or $c$ is zero, it's called **incomplete**. That makes it much easier. There's a big formula that solves all of them, but using it here would be like calling the fire department because of a birthday candle.

| Missing | Form | What to do |
| --- | --- | --- |
| the $x$ term | $ax^2 + c = 0$ | get $x^2$ alone, take the root |
| the constant | $ax^2 + bx = 0$ | take out $x$ |
| both | $ax^2 = 0$ | only $x = 0$ |

## No x term: take the root

**Example 1.** $3x^2 - 75 = 0$. So $x^2 = 25$, and $x = \pm 5$. Both of them work, since $(-5)^2$ is 25 as well.

**Example 2.** $2x^2 - 14 = 0$. So $x^2 = 7$, and $x = \pm\sqrt{7} \approx \pm 2.646$. Leave it as a root unless they ask for a decimal.

**Example 3.** $x^2 + 9 = 0$. So $x^2 = -9$. No real number has a negative square, so there's **no solution**.

**Example 4.** With parentheses: $(x - 4)^2 = 36$. Don't multiply it out! The thing in the parentheses must be 6 or $-6$:

$$
x - 4 = 6 \;\Rightarrow\; x = 10 \qquad\text{or}\qquad x - 4 = -6 \;\Rightarrow\; x = -2
$$

**The stone.** $4.9t^2 = 44.1$, so $t^2 = 9$ and $t = \pm 3$. Negative three seconds makes no sense here. So it's 3 s. Mathematics gives you every number that fits into the equation, and you have to throw out those that don't fit the story.

![Two parabolas on coordinate axes. The first, x squared minus 9, crosses the x axis at negative 3 and 3. The second, x squared minus 4x, crosses it at 0 and 4. The crossing points are marked as the solutions.](/figures/quadtwo.svg)

## No constant: take out the x

**Example 5.** $x^2 - 4x = 0$. Both terms have an $x$, so pull it out:

$$
x(x - 4) = 0
$$

A product is zero only if one of its factors is. So $x = 0$ or $x = 4$.

That's the **zero product rule**, and it's one of the most useful sentences in all of algebra. It only works with zero. If a product is 12, you know almost nothing about the factors.

**Example 6.** $5x^2 + 3x = 0$, so $x(5x + 3) = 0$. That gives $x = 0$ or $5x + 3 = 0$, which is $x = -\frac{3}{5}$.

## The mistake that swallows a solution

Somebody solves $x^2 = 4x$ like this: "Divide both sides by $x$. Then $x = 4$. Done!" It looks so elegant. But 0 is a solution as well: $0^2 = 4 \cdot 0$. Where did it go? Dividing by $x$ means dividing by zero, if $x$ happens to be zero, and that's not allowed. So:

> Never divide an equation by something with $x$ in it. Bring everything to one side, and factor.

## Tidy up first

Many equations don't show at first what they are.

**Example 7.** $(x + 3)(x - 3) = 2x^2 - 25$. Multiply out: $x^2 - 9 = 2x^2 - 25$. Collect: $16 = x^2$, so $x = \pm 4$.

**Example 8.** $\dfrac{x^2}{3} = \dfrac{x}{2}$. Times 6: $2x^2 = 3x$. So $x(2x - 3) = 0$, and $x = 0$ or $x = \frac{3}{2}$.

**Example 9.** The area of a square field is 2 hectares bigger than that of a rectangle that's 300 m long and as wide as the square. How long is the side? One hectare is 10,000 m², so $x^2 = 300x + 20{,}000$. That one's **not** incomplete. All three parts are there, and you'll have to wait for the next page. Look carefully before you choose your tool. And if the field had been exactly as big as the rectangle? Then $x^2 = 300x$, and $x = 300$, since a field with a side of 0 isn't of much use to a farmer.

## Which one do I have?

Before you start, bring everything to one side and tidy up. Then look at what's there, and choose:

- There's an $x^2$ and a number, but no $x$: get $x^2$ alone and take the root. You'll get two solutions, or none if the number has the wrong sign.
- There's an $x^2$ and an $x$, but no number: take out $x$. One of the solutions is always 0. People tend to forget that one because it looks like nothing, but zero is a number like any other.
- Everything's there: it's a complete quadratic, and you'll need the formula or a good eye.
- The $x^2$ has disappeared: it was only a linear equation in disguise.

## Your turn

**How many solutions does x² = 50 have?** Two: +√50 and −√50, so about 7.07 and −7.07.

**Solve x² + 6x = 0.** x(x + 6) = 0, so x = 0 or x = −6.

**Why doesn't x² + 1 = 0 have a real solution?** Because x² would have to be −1, and squares are never negative.

**What's wrong with dividing x² = 7x by x?** You lose the solution x = 0, because you'd be dividing by zero there.

**Solve (x + 1)² = 49.** x + 1 = 7 or x + 1 = −7, so x = 6 or x = −8.

## What to take away

If there's no x term, get x² alone and take both roots. If there's no constant, take out x, and use the zero product rule. Never divide by x. In a story, throw out the solutions that make no sense.
