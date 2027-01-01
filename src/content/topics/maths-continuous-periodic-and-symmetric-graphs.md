---
title: "Continuous, Periodic and Symmetric Graphs"
level: 2
subject: maths
unit: "H"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Some graphs jump, some repeat forever, and some look the same in the mirror. Learn to spot these habits, and save half of the work."
---
A heartbeat on a hospital monitor, the tide at a harbor, a swing in the park: if you've seen a little piece of the curve, you know all of it, yesterday's and tomorrow's. Other curves have a break in them, like the price of a letter. One gram too much, and it jumps. And there are curves that you only have to draw halfway, because the other half's a mirror image. Every graph has its habits. If you know them, you can be lazy.

## Without lifting the pencil

A function is **continuous** if you can draw it without lifting the pencil. Your height, the temperature, the water in a bathtub: they can't get from 20 to 30 without passing through 25.

It's **discontinuous** where it jumps or has a hole.

![The price of parking as a staircase. Each step is a horizontal piece with an open dot at its left end and a filled dot at its right end. The prices are 2, 4, 6 and 8 dollars for up to 1, 2, 3 and 4 hours.](/figures/stepprice.svg)

**Example 1.** Parking costs \$2 for each hour that you've started. For 59 minutes, it's \$2, and at 60 minutes, it's still \$2. At 61 minutes, it's \$4. The graph is a staircase, with jumps at 1, 2, 3, … hours. At the jump, the filled dot shows which price counts.

**Example 2.** Some functions are glued together from pieces:

$$
f(x) = \begin{cases} x + 1 & \text{if } x < 2 \\ 5 - x & \text{if } x \geq 2 \end{cases}
$$

Is there a jump at $x = 2$? Coming from the left, $x + 1$ gets close to 3. On the right, it starts with $5 - 2 = 3$. They meet, so it's continuous. There's only a corner. With $7 - x$ on the right, it would start at 5 and jump.

**Example 3.** $g(x) = \frac{1}{x}$ has a break at $x = 0$. On the left, the curve dives down, and on the right, it comes back from high above. $x = 0$ isn't even in the domain.

## Over and over again

A function is **periodic** if it repeats after a fixed step $T$, the **period**: $f(x + T) = f(x)$.

**Example 4.** A Ferris wheel takes 6 minutes to go round. Your height after 2 minutes is the same as after 8, after 14 and after 20. What's the height after 75 minutes? Take away as many full turns as you can: $75 = 12 \cdot 6 + 3$. So it's the same as after 3 minutes, right at the top.

To find the period on a graph, measure from one peak to the **next** one. A mistake that happens often: from a peak to the next valley is only half a period.

**Example 5.** High tide's about every 12 hours and 25 minutes. If it's at 7:10 in the morning, the next ones are at 19:35 and at 8:00 the next day. That's why high tide's a little later every day, by 50 minutes.

## Mirrors

- **Even** functions: $f(-x) = f(x)$. The y-axis is a mirror. Example: $x^2$.
- **Odd** functions: $f(-x) = -f(x)$. Turn the graph half a turn about the origin, and it looks the same. Example: $x^3$.

To find out which, put in $-x$ and tidy up.

**Example 6.** $f(x) = x^4 - 3x^2$. $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2$. Exactly the same, so it's even.

**Example 7.** $g(x) = x^3 - 5x$. $g(-x) = -x^3 + 5x = -g(x)$. It's odd. And so you know for free: since $g(3) = 12$, $g(-3) = -12$.

**Example 8.** $h(x) = x^2 + x$. $h(-x) = x^2 - x$. That's neither $h(x)$ nor $-h(x)$. Most functions are neither. The names come from the powers: only even powers give an even function, and only odd ones give an odd function. A single number, like the 5 in $x^2 + 5$, counts as even, because it's $5x^0$.

Every odd function that has a value at 0 goes through the origin. From $f(-0) = -f(0)$ it follows that $f(0) = 0$.

## What's it good for?

If a function's periodic, you draw one period and copy it. If it's even or odd, you draw the right half and mirror it. And if it's continuous and it's negative here and positive there, then it has to be zero **somewhere in between**. That's how your calculator hunts for solutions that no formula can find.

**Example 9.** $f(x) = x^3 + x - 5$. $f(1) = -3$ and $f(2) = 5$. So there's a solution of $x^3 + x = 5$ between 1 and 2. $f(1.5) = -0.125$, still negative, so it's between 1.5 and 2. Cut it in half again and again, and you get as close as you like.

## Your turn

**What does continuous mean?** You can draw the graph without lifting the pencil. There are no jumps, holes or breaks.

**A light blinks every 4 seconds. What is it doing after 102 seconds?** The same as after 2 seconds, because 102 = 25 · 4 + 2.

**Is x⁴ + 7 even or odd?** Even. Only even powers, and the 7 counts as an even one, too.

**The function f is odd and f(4) = −9. What's f(−4)?** 9. The sign flips.

**How do you measure the period on a graph?** From one peak to the next peak, or between any two matching points next to each other.

## What to take away

Continuous: no lifting the pencil. Periodic: it repeats after T, so take away whole periods. Even: a mirror in the y-axis. Odd: half a turn about the origin. And a continuous graph that changes its sign must cross zero.
