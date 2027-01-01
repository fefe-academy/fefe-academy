---
title: "Tangent Lines to a Parabola and a Cubic"
level: 3
subject: maths
unit: "I"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "With the derivative, you can write the equation of the line that just touches a curve. It takes three steps, and the hard problems only change the order of them."
---
A motorcyclist leans into a curve, and in the middle of it, the tires suddenly slip. Where does the motorcycle go? It doesn't follow the curve any longer, and it doesn't fly outward, either. It goes straight on, in exactly the direction it was heading at that moment. It follows the tangent. So it's worth knowing where that line leads, before you choose the place where you put the hay bales.

## Three steps

The tangent at $x = a$ goes through the point $(a, f(a))$ and has the slope $f'(a)$:

$$
y = f(a) + f'(a)(x - a)
$$

1. The **point**: put $a$ into $f$.
2. The **slope**: put $a$ into $f'$.
3. The **line**: point-slope form.

**Example 1.** $f(x) = x^2 - 3x + 4$ at $x = 3$. Point: $f(3) = 4$. Slope: $f'(x) = 2x - 3$, $f'(3) = 3$. Line: $y = 4 + 3(x - 3) = 3x - 5$.

![The parabola x squared minus 3x plus 4 with the tangent line 3x minus 5, which touches it at the point 3 4.](/figures/tangentparab.svg)

**Check:** put the two equal. $x^2 - 3x + 4 = 3x - 5$, $x^2 - 6x + 9 = 0$, $(x - 3)^2 = 0$. A double root. So they really only touch. This works for every parabola.

**Example 2.** $f(x) = x^3 - 2x$ at $x = 1$. Point: $-1$. Slope: $3 - 2 = 1$. $y = x - 2$. Does the line meet the curve anywhere else? $x^3 - 3x + 2 = 0 = (x - 1)^2(x + 2)$. Yes, at $x = -2$! A tangent to a cubic may well cut it somewhere else. It only has to touch it **at the point**.

## When the slope is given

**Example 3.** Where does $f(x) = x^2 + 2x$ have a tangent parallel to $y = 6x - 1$? Parallel means the same slope: $2x + 2 = 6$, $x = 2$. Point $(2, 8)$. $y = 6x - 4$.

**Example 4.** Where are the tangents of $f(x) = x^3 - 12x + 1$ horizontal? $3x^2 - 12 = 0$, $x = \pm 2$. $y = -15$ and $y = 17$.

**Example 5.** The **normal** is perpendicular to the tangent at the same point. So its slope's $-\frac{1}{f'(a)}$. In Example 1: $-\frac 13$, $y = 4 - \frac 13(x - 3) = -\frac 13 x + 5$. A ball that hits a curved wall bounces back symmetrically to this line.

## When the point isn't on the curve

This is the harder kind, and it's worth reading twice. Now you don't know **where** the line touches. Call that place $t$.

**Example 6.** Find the tangents to $y = x^2$ through the point $P(1, -3)$. The tangent at $t$: $y = t^2 + 2t(x - t) = 2tx - t^2$. It has to go through $P$: $-3 = 2t - t^2$, so $t^2 - 2t - 3 = 0$, $t = 3$ or $t = -1$. Two tangents: $y = 6x - 9$ and $y = -2x - 1$. Check with $P$: $6 - 9 = -3$ and $-2 - 1 = -3$.

![The parabola y equals x squared and the point 1 minus 3 below it. Two lines go from the point to the curve and touch it at minus 1 and at 3.](/figures/twotangents.svg)

Don't put the 1 into the derivative! $P$ isn't on the curve, so $f'(1)$ has nothing to do with it. First ask yourself: **is the point on the curve?** Put it in and see.

| Given | Unknown | Start with |
| --- | --- | --- |
| the place $a$ | line | $f(a)$, $f'(a)$ |
| the slope $m$ | place | $f'(x) = m$ |
| a point outside | place $t$ | tangent at $t$, put in the point |

## Finding the function

**Example 7.** $y = x^2 + bx + c$ touches the line $y = 5x - 2$ at $x = 1$. Two facts: the same height, $1 + b + c = 3$. The same slope, $2 + b = 5$. So $b = 3$ and $c = -1$.

**Example 8.** Two rails should be joined without a bend. The first is the line $y = 0$, up to $x = 0$. The second one begins at $(4, 2)$ with the slope 1. Is a parabola $y = ax^2$ enough? $16a = 2$, so $a = \frac 18$. Slope at 4: $2 \cdot \frac 18 \cdot 4 = 1$. It fits! Usually, you wouldn't be so lucky, and you'd have to take a cubic.

**Example 9.** The tangent's the best straight line near the point. So you can calculate with it. $\sqrt x$ at 100: $y = 10 + \frac{1}{20}(x - 100)$. So $\sqrt{103} \approx 10.15$. The real value's 10.1489. Without a calculator, and in five seconds!

And the hay bales? Draw the curve of the road, take the place where the bend's the tightest, and lay the tangent there. Wherever that line leaves the track, that's where they belong.

**Example 10.** From inside the bowl of a parabola, there's no tangent at all. Try $P(0, 2)$ and $y = x^2$: $2 = -t^2$ has no solution. From a point on the curve, there's exactly one, and from outside, two. So the number of solutions for $t$ tells you where the point is.

## Your turn

**What two things do you need for a tangent?** The point $(a, f(a))$ and the slope $f'(a)$.

**What's the tangent to $y = x^2$ at $x = 2$?** $y = 4x - 4$.

**What's the slope of the normal if the tangent has slope 5?** $-\frac 15$.

**Can a tangent to a cubic cut the curve at another point?** Yes. It only has to touch it at the one point.

**A point isn't on the curve. What do you do first?** Call the touching place $t$, write the tangent there, and put the point into it.

## What to take away

Point, slope, line: y = f(a) + f'(a)(x − a). If the slope is given, solve f'(x) = m. If a point outside is given, let t be the place where it touches.
