---
title: "Kinds of Discontinuity"
level: 4
subject: maths
unit: "H"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A missing point, a step, a wall: three ways in which a graph can break. Learn to recognize each one with limits and to say which can be repaired."
---
A road on a map. In one place, there's a tiny hole, just a pothole. Fill it with a shovel of asphalt, and it's as good as new. In another, the road suddenly continues a meter higher, as if somebody had built a step into it. There, a shovel won't help. And in a third, it goes straight down into an abyss. Three kinds of damage, and a road worker has to know which one it is before they load the truck. With functions, it's the same.

## Continuous: three things have to agree

$f$ is continuous at $a$ if
1. $f(a)$ exists,
2. $\lim_{x \to a}f(x)$ exists, so both one-sided limits are equal and finite,
3. and they're the same number.

If one of these fails, it's **discontinuous** there.

![Three graphs: one with a small hole, one with a step, and one that runs off to infinity at a vertical line.](/figures/breaktypes.svg)

| Kind | The limits | Can it be repaired? |
| --- | --- | --- |
| **removable** | the limit exists, but $f(a)$ is missing or different | yes, with one point |
| **jump** | both exist, but they're different | no |
| **infinite** | at least one is $\pm\infty$ | no |

## Removable

**Example 1.** $f(x) = \frac{x^2 - 9}{x - 3}$ at 3: $\frac 00$. Limit: $x + 3 \to 6$. So the graph's the line $y = x + 3$ with a hole at $(3, 6)$. Set $f(3) = 6$, and it's healed.

**Example 2.** $f(x) = \begin{cases} x^2 & x \ne 2 \\ 7 & x = 2 \end{cases}$: the limit's 4, and the value's 7. The point has slipped up. Also removable: change one value.

**Example 3.** $\frac{\sin x}{x}$ at 0 isn't defined, but the limit's 1. So with $f(0) = 1$, it's a continuous function without any break. Nobody would notice it in the picture.

## Jump

**Example 4.** $f(x) = \begin{cases} x + 1 & x < 2 \\ x^2 - 3 & x \ge 2 \end{cases}$: left 3, right 1. A jump of $-2$. 

**Example 5.** $f(x) = \frac{|x|}{x}$ at 0: on the left $-1$, on the right 1. Whenever there's an absolute value, look at both sides separately.

**Example 6.** In real life: the postage for a letter, a parking garage that charges by the started hour, a tax bracket. The price jumps, although the weight grows smoothly. Somewhere, a gram costs you 2 dollars.

## Infinite

**Example 7.** $f(x) = \frac{x + 1}{x - 2}$ at 2: $\frac 30$: left $-\infty$, right $+\infty$: a vertical asymptote. 

**Example 8.** $f(x) = \frac{x^2 - 3x}{x^2 - 9} = \frac{x(x - 3)}{(x - 3)(x + 3)}$. At 3: limit $\frac 36 = \frac 12$: removable. At $-3$: $\frac{18}{0}$: infinite. So not every zero of the denominator gives an asymptote. Only after you've canceled do you know.

**Example 9.** One side is enough: $e^{1/x}$ at 0: from the right $+\infty$, from the left 0. It's still an infinite discontinuity.

There are even wilder ones. $\sin\frac 1x$ swings faster and faster near 0, and has no limit at all, although it never leaves the strip between $-1$ and 1. 

![The graph of the sine of 1 over x near zero. It swings faster and faster, so that the waves become a solid block.](/figures/wildsine.svg)

## Parameters

**Example 10.** For which $a$ is $f(x) = \begin{cases} ax + 1 & x \le 1 \\ x^2 + a^2 - 2 & x > 1 \end{cases}$ continuous? $a + 1 = a^2 - 1$: $a^2 - a - 2 = 0$: $a = 2$ or $-1$.

**Example 11.** Two seams: $f(x) = \begin{cases} x + 3 & x < 0 \\ ax^2 + b & 0 \le x < 2 \\ 11 & x \ge 2 \end{cases}$. At 0: $b = 3$. At 2: $4a + 3 = 11$, $a = 2$.

**Example 12.** $f(x) = \begin{cases} \frac{\sqrt{x + 1} - 1}{x} & x \ne 0 \\ k & x = 0 \end{cases}$: the limit's $\frac 12$ (conjugate), so $k = \frac 12$.

## How to investigate a function

1. Find the suspicious points: where the denominator's zero, where a formula changes, where something isn't defined.
2. Everywhere else, sums, products, quotients and compositions of the usual functions are continuous.
3. At each suspicious point, calculate both one-sided limits and the value.
4. Say which kind it is.

**Example 13.** $f(x) = \frac{x - 1}{\ln x}$: domain $x > 0$, $x \ne 1$. At 1: $\frac 00$, and numerically: $x = 1.01$: 1.005. The limit's 1: removable. At 0: $\frac{-1}{-\infty} = 0$: the edge of the domain. There, you can only come from one side, so nobody speaks of a jump.

Why's all of this important? Because the great theorems that come next, the ones about zeros and about maximums, only hold for continuous functions. A function with a jump can go from $-1$ to 1 without ever being 0. And before you use such a theorem, you have to be able to say why there isn't a break.

## Your turn

**What are the three conditions for continuity at $a$?** $f(a)$ exists, the limit exists, and both are equal.

**What kind is it if the left limit is 2 and the right limit is 5?** A jump.

**Which kind can be repaired with a single value?** A removable one.

**$\frac{x^2 - 1}{x + 1}$ at $-1$: what kind is it?** Removable. The limit's $-2$.

**Does every zero of the denominator give a vertical asymptote?** No. If the factor cancels, there's only a hole.

## What to take away

Compare the limit from the left, the limit from the right, and the value. A limit without the right value: removable. Two different limits: a jump. Infinity: a vertical asymptote.
