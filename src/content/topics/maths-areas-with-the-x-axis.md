---
title: "Areas with the x-Axis"
level: 5
subject: maths
unit: "G"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Find the zeros, integrate piece by piece, and take the absolute value of each. Learn to set up areas cleanly and to check them with a rough drawing."
---
A farmer has a field between a road and a river. The river swings to one side of the road and then to the other, and on both sides the land's his. Now the tax office wants to know the area. If you simply calculate the integral along the road, the pieces on the left are subtracted from the ones on the right, and the farmer seems to own almost nothing. He'd be delighted. The tax office wouldn't.

## The recipe

Area between $y = f(x)$, the axis and the lines $x = a$, $x = b$:

1. Find the **zeros** of $f$ in $[a, b]$.
2. Integrate from one zero to the next.
3. Take the **absolute value** of each piece and add them up.

$$
A = \int_a^b|f(x)|\,dx
$$

A quick drawing isn't a luxury. It shows you how many pieces there are and roughly how large the result has to be.

**Example 1.** $f(x) = x^2 - 4x + 3$ from 0 to 3. Zeros: 1 and 3. $\int_0^1 = \left[\frac{x^3}3 - 2x^2 + 3x\right]_0^1 = \frac43$. $\int_1^3 = 0 - \frac43 = -\frac43$. Area: $\frac43 + \frac43 = \frac83$. The integral from 0 to 3 is 0.

![A straight road and a winding river that crosses it. The fields on both sides of the road between them are colored, with plus and minus signs.](/figures/riverroad.svg)

## When no limits are given

Then the curve has to close off the area itself, and the limits are the outermost zeros.

**Example 2.** The area between $y = x^3 - 4x$ and the axis. Zeros $-2, 0, 2$. The function's odd, so the two pieces are equal: $A = 2\left|\int_0^2(x^3 - 4x)\,dx\right| = 2|4 - 8| = 8$.

**Example 3.** $y = x^4 - 5x^2 + 4$: zeros $\pm1$, $\pm2$. Even. $\int_0^1 = \frac15 - \frac53 + 4 = \frac{38}{15}$. $\int_1^2 = \left(\frac{32}5 - \frac{40}3 + 8\right) - \frac{38}{15} = \frac{16}{15} - \frac{38}{15} = -\frac{22}{15}$. $A = 2\left(\frac{38}{15} + \frac{22}{15}\right) = 8$.

**Example 4.** For a parabola, there's a shortcut by Archimedes: the area of the segment is $\frac23$ of width times height. $y = 9 - x^2$: width 6, height 9: 36. Use it to check.

## Exponentials, logarithms, sines

**Example 5.** $y = \ln x$ from $\frac1e$ to $e$. Zero at 1. Antiderivative $x\ln x - x$. $\int_{1/e}^1 = -1 - \left(-\frac2e\right) = \frac2e - 1$. $\int_1^e = 0 + 1 = 1$. Area: $1 - \frac2e + 1 = 2 - \frac2e = 1.26$.

**Example 6.** $y = xe^{-x}$ from 0 to 2: $\left[-(x + 1)e^{-x}\right]_0^2 = 1 - 3e^{-2} = 0.594$. Everything's positive, so one piece is enough.

**Example 7.** $y = \sin x + \cos x$ from 0 to $\pi$. Zero: $\tan x = -1$: $x = \frac{3\pi}4$. $\left[\sin x - \cos x\right]$: from 0 to $\frac{3\pi}4$: $\sqrt2 + 1$; to $\pi$: $1 - \sqrt2$. Area: $\sqrt2 + 1 + \sqrt2 - 1 = 2\sqrt2 = 2.83$.

**Example 8.** $y = \dfrac{x - 1}{x + 1}$ from 0 to 3. Zero at 1, and the hole at $-1$ lies outside. $\int\left(1 - \frac2{x + 1}\right)dx = x - 2\ln(x + 1)$. Pieces: $1 - 2\ln2 = -0.386$; $(3 - 2\ln4) - (1 - 2\ln2) = 2 - 2\ln2 = 0.614$. Area: exactly 1!

## When there's more than one curve at the edge

**Example 9.** The area enclosed by $y = \sqrt x$, $y = 6 - x$ and the axis. They cross at $x = 4$. From 0 to 4, the root's on top; from 4 to 6, the line: $\frac{16}3 + 2 = \frac{22}3$.

**Lying on its side:** sometimes it's easier to integrate over $y$. Here: right edge $x = 6 - y$, left edge $x = y^2$, $y$ from 0 to 2: $\displaystyle\int_0^2(6 - y - y^2)\,dy = 12 - 2 - \frac83 = \frac{22}3$ ✓. Only one piece. Tilt your head, and the problem's half as long.

![The same area drawn twice: once cut into vertical strips with two kinds of tops, once into horizontal strips that all go from the same curve to the same line.](/figures/tiltedhead.svg)

## Finding a parameter

**Example 10.** For which $a > 0$ does $y = ax - x^2$ enclose an area of 36 with the axis? Zeros 0 and $a$: $\frac{a^3}2 - \frac{a^3}3 = \frac{a^3}6 = 36$: $a = 6$.

**Example 11.** Which vertical line $x = k$ cuts the area under $y = \frac1{x^2}$ between 1 and 4 in half? Whole area: $\frac34$. $1 - \frac1k = \frac38$: $k = 1.6$.

**Example 12.** An unbounded area with a finite size: $y = e^{-x}$ for $x \ge 0$. $\int_0^b = 1 - e^{-b} \to 1$. The strip has no end, and yet you could paint it with one pot of paint.

| Mistake | How to avoid it |
| --- | --- |
| zeros inside the interval forgotten | solve $f(x) = 0$ **first** |
| negative area in the answer | each piece in absolute value bars |
| one absolute value around everything | the bars go around each piece |
| integrating across a hole | look at the domain |
| no units | square meters, or "square units" |

In the end, compare with the drawing. Count the squares under the curve. If you see about three squares and have calculated 11, one of the two is lying, and it usually isn't the drawing.

## Your turn

**Why isn't the integral always the area?** Because the parts below the axis count as negative and cancel out part of the rest.

**No limits are given. Where do you get them?** From the outermost zeros, where the curve closes off the area.

**What's the area under a parabola arch with width 6 and height 4?** $\frac{2}{3} \cdot 6 \cdot 4 = 16$.

**When is it better to integrate over $y$?** When horizontal strips always go from the same left curve to the same right curve.

**You get $-5$ for one piece. What do you do?** It's below the axis, so you add 5 to the area.

## What to take away

Zeros first, then piece by piece, each one positive. Draw it roughly, and check if the size of the answer fits the picture.
