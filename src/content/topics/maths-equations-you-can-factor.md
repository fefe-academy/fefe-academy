---
title: "Equations You Can Factor"
level: 2
subject: maths
unit: "F"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Equations of degree three, four or more look hopeless until you take them apart. Zero on one side, factors on the other, and read off the solutions."
---
There's a formula for quadratic equations. There's one for cubic equations as well, and it fills half a page. In the sixteenth century, people in Italy fought over it in public, in front of a crowd, with a lot of money at stake. For fifth degree, there isn't any formula, and it's been proved that there never will be. So what do you do with $x^3 - 4x = 0$? You laugh, because it's already half solved.

## One rule does it all

$$
A \cdot B = 0 \quad \text{means} \quad A = 0 \;\text{ or }\; B = 0
$$

If you multiply any number of things and get zero, at least one of them was zero. So if you can write an equation as a **product that equals zero**, you can break it into small ones.

**Example 1.** $(x - 2)(3x + 1)(x^2 - 16) = 0$. There are three small equations: $x = 2$, $x = -\frac{1}{3}$, and $x = \pm 4$. That's degree four, and it took one line. Whatever you do, **don't multiply it out**. That would be like gluing a broken-up chocolate bar together again before you eat it.

**Example 2.** $x^3 - 4x = 0$. Take out $x$: $x(x^2 - 4) = 0$, so $x(x + 2)(x - 2) = 0$. The solutions are 0, 2 and $-2$.

![The graph of x cubed minus 4x. It crosses the x axis at negative 2, 0 and 2. The three crossing points are marked, and above the curve is the factored form x times x plus 2 times x minus 2.](/figures/cubicroots.svg)

## The recipe

1. Bring **everything** to one side, so that there's a zero on the other.
2. Factor: take out what's common, look for special products, or hunt for whole-number roots.
3. Set each factor equal to zero.

**Example 3.** $x^3 = 5x^2 - 6x$. First a zero: $x^3 - 5x^2 + 6x = 0$. Take out $x$: $x(x^2 - 5x + 6) = 0$. The quadratic has the solutions 2 and 3. So there are three: **0, 2, 3**. If you'd divided by $x$ at the beginning, the zero would have been lost.

**Example 4.** $x^3 + 2x^2 - 9x - 18 = 0$. There's nothing common to all four. But look at them in **pairs**:

$$
x^2(x + 2) - 9(x + 2) = 0 \quad\Rightarrow\quad (x + 2)(x^2 - 9) = 0
$$

So $x = -2$, $x = 3$, $x = -3$. That trick's called **grouping**, and it's worth a try whenever there are four terms.

**Example 5.** $x^3 - 3x^2 - 10x + 24 = 0$. Here grouping doesn't help, so hunt. The divisors of 24 are 1, 2, 3, 4, 6… Try 2 with synthetic division: $1, -1, -12, 0$. It works. What's left is $x^2 - x - 12 = 0$, and that gives 4 and $-3$. So the solutions are 2, 4 and $-3$.

## How many solutions can there be?

Each solution needs a factor of its own, and each factor costs at least one degree. So an equation of degree $n$ has **at most** $n$ solutions.

| Equation | Degree | Solutions |
| --- | --- | --- |
| $x^3 - 4x = 0$ | 3 | three: $-2, 0, 2$ |
| $x^3 - 3x^2 + 4 = 0$ | 3 | two: $-1$, and 2 twice |
| $x^3 + x = 0$ | 3 | one: 0 |
| $x^4 + 1 = 0$ | 4 | none |

In the third one, $x(x^2 + 1) = 0$, and $x^2 + 1$ is never zero. An equation of **odd** degree always has at least one real solution, because its graph has to get from far below to far above, and somewhere it must cross the axis.

## Only zero!

**Example 6.** Somebody solves $(x - 3)(x + 2) = 6$ like this: "$x - 3 = 6$ or $x + 2 = 6$, so $x = 9$ or $x = 4$." Test it: for $x = 9$, it's $6 \cdot 11 = 66$. That's nonsense. The rule is for zero and for nothing else. Do it properly: $x^2 - x - 6 = 6$, so $x^2 - x - 12 = 0$, and the solutions are 4 and $-3$. So one of their answers was right by accident, and that's the most dangerous kind of wrong.

## Hidden quadratics

**Example 7.** $x^4 - 13x^2 + 36 = 0$. There's only $x^4$ and $x^2$. Call $x^2$ something else, say $u$: $u^2 - 13u + 36 = 0$. That gives $u = 4$ or $u = 9$. But we want $x$. From $x^2 = 4$ comes $\pm 2$, and from $x^2 = 9$ comes $\pm 3$. Four solutions!

You could also say that it's $(x^2 - 4)(x^2 - 9) = 0$. It's the same idea in a different coat.

And what if none of the tools work? Then the solutions aren't whole numbers, and you'll need other methods. A graph shows you roughly where they are, and with a calculator you can close in on them step by step, as close as you like. That's what engineers do most of the time, since real life rarely gives you an equation that was made to be solved.

## Your turn

**Solve x(x − 9)(2x + 5) = 0.** 0, 9 and −2.5. Set each factor equal to zero.

**What has to be on one side before you can use the zero product rule?** A zero. With any other number, the rule doesn't work.

**Solve x³ = 25x.** 0, 5 and −5, from x(x² − 25) = 0.

**How many solutions can an equation of degree 4 have at most?** Four, because each solution uses up at least one factor.

**Why must x³ − x + 5 = 0 have at least one real solution?** Its degree is odd, so the graph goes from far below the axis to far above it, and has to cross.

## What to take away

Bring everything to one side, factor, and set each factor equal to zero. Take out x instead of dividing by it. Degree n means at most n solutions. The rule works only if the other side is zero.
