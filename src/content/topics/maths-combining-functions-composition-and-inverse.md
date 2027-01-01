---
title: "Combining Functions: Composition and Inverse"
level: 3
subject: maths
unit: "H"
order: 12
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Put one machine behind another, and you get a new function. Put it into reverse, and you get the inverse. Learn when that works, and what the two graphs have to do with each other."
---
At the airport, you change 200 dollars into euros, and the bank keeps 5 euros for itself. First times 0.9, then minus 5: that's 175 euros. Coming home, you've still got 175, and you'd like to know what that was in dollars. You have to undo everything. But in which order? You put on your socks first and then your shoes, and you can't take them off in the same order.

## One after the other

The **composition** $g \circ f$ means: first $f$, then $g$.

$$
(g \circ f)(x) = g(f(x))
$$

Read it from the inside out. The one next to the $x$ goes first.

![The number 3 goes into machine f, which doubles and adds 1. The 7 that comes out goes into machine g, which squares it. 49 comes out.](/figures/twomachines.svg)

**Example 1.** $f(x) = 2x + 1$, $g(x) = x^2$. $g(f(3)) = g(7) = 49$. And $f(g(3)) = f(9) = 19$. So the **order matters**.

As a formula: $g(f(x)) = (2x + 1)^2 = 4x^2 + 4x + 1$. And $f(g(x)) = 2x^2 + 1$. To write it, put the **whole** inner function wherever there's an $x$ in the outer one, with parentheses around it.

**Example 2.** $f(x) = \frac{1}{x}$, $g(x) = x - 4$. $f(g(x)) = \frac{1}{x - 4}$. Its domain's everything except 4. $g(f(x)) = \frac 1x - 4$ isn't allowed at 0. So think about the domain again, every time.

**Example 3.** You can also take functions apart. $h(x) = \sqrt{x^2 + 1}$: first "square and add 1", then "take the root". $h(x) = 2^{3x - 5}$: first $3x - 5$, then $2^{\dots}$. You'll need this all the time when you learn to differentiate. Ask yourself: what would I type into the calculator first, and what last?

## Into reverse

The **inverse** $f^{-1}$ undoes $f$. If $f(3) = 7$, then $f^{-1}(7) = 3$. And so

$$
f^{-1}(f(x)) = x
$$

The $-1$ isn't an exponent! $f^{-1}(x)$ isn't $\frac{1}{f(x)}$.

**How to find it:**
1. Write $y = f(x)$.
2. Solve for $x$.
3. Swap the names.

**Example 4.** The airport: $y = 0.9x - 5$. $x = \frac{y + 5}{0.9}$. So $f^{-1}(x) = \frac{x + 5}{0.9}$, and $f^{-1}(175) = 200$. Plus 5 first, then divide: the shoes first, then the socks.

**Example 5.** $y = \frac{2x + 1}{x - 3}$. $y(x - 3) = 2x + 1$, $xy - 2x = 3y + 1$, $x(y - 2) = 3y + 1$, so $x = \frac{3y + 1}{y - 2}$. $f^{-1}(x) = \frac{3x + 1}{x - 2}$. Test: $f(4) = 9$ and $f^{-1}(9) = \frac{28}{7} = 4$. Bring everything with $x$ to one side and factor out the $x$. That's the whole trick.

| Function | Inverse |
| --- | --- |
| $x + 3$ | $x - 3$ |
| $5x$ | $\frac x5$ |
| $x^3$ | $\sqrt[3]{x}$ |
| $2^x$ | $\log_2 x$ |
| $\frac 1x$ | $\frac 1x$ |

The last one undoes itself. Turn a fraction over twice, and it's the old one again.

## Mirror images

If $(3, 7)$ is on the graph of $f$, then $(7, 3)$ is on the graph of $f^{-1}$. Swapping the coordinates means mirroring at the line $y = x$.

![The curve x squared for positive x and the square root curve. They are mirror images in the dashed line y equals x, and the points 2 4 and 4 2 correspond to each other.](/figures/inversemirror.svg)

## When does it work?

**Example 6.** $f(x) = x^2$. Which number gives 9? 3 and $-3$. So the machine can't go backward, because it doesn't know which one to give you. A function only has an inverse if each $y$ comes from **just one** $x$. Use the **horizontal line test**: if some horizontal line meets the graph twice, there's no inverse.

The way out: use only a part. For $x \ge 0$, $x^2$ has the inverse $\sqrt x$. For the same reason, $\sin^{-1}$ on your calculator only gives angles from $-90°$ to 90°.

**Example 7.** Always increasing or always decreasing functions pass the test. $x^3 + x$ always increases, so it has an inverse, even though nobody can write down a nice formula for it. You can still say that $f^{-1}(10) = 2$, because $8 + 2 = 10$.

**Example 8.** Domain and range swap places. $f(x) = \sqrt{x - 2}$ has the domain $[2, +\infty)$ and the range $[0, +\infty)$. Its inverse: $x = y^2 + 2$, so $f^{-1}(x) = x^2 + 2$, but only for $x \ge 0$. If you forget that, you've got a whole parabola, and its left half doesn't belong to anything.

**Example 9.** A combination goes backward in the opposite order: $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$. Socks and shoes again. With $f(x) = 2x + 1$ and $g(x) = x^3$: first the cube root, then minus 1 and divided by 2: $\frac{\sqrt[3] x - 1}{2}$. Test with $x = 343$: $\frac{7 - 1}{2} = 3$.

## Your turn

**Which function works first in $f(g(x))$?** $g$, the one next to the $x$.

**$f(x) = x + 2$, $g(x) = 3x$. What's $g(f(1))$?** $g(3) = 9$.

**What's the inverse of $f(x) = 4x - 8$?** $\frac{x + 8}{4}$.

**Why does $x^2$ have no inverse on the whole line?** Because two different numbers have the same square.

**How are the graphs of $f$ and $f^{-1}$ related?** They're mirror images in the line $y = x$.

## What to take away

In g(f(x)), f goes first. The inverse undoes a function: solve for x and swap the names. It exists if every y comes from only one x, and its graph is mirrored at y = x.
