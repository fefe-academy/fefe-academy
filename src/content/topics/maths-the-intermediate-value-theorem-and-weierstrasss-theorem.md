---
title: "The Intermediate Value Theorem and Weierstrass's Theorem"
level: 5
subject: maths
unit: "C"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A continuous function can't skip a value, and on a closed interval it always has a highest and a lowest point. Learn to use both theorems and to check their conditions."
---
You leave a mountain hut at 8 in the morning, and at noon you're at the top. The next day, you go down the same path, also from 8 to noon. Is there a spot on the path where you were at exactly the same time on both days? You may have stopped for a sandwich, run a bit or gone back for your hat. It doesn't matter. There's always such a spot, and the proof doesn't need to know anything about how you walked.

## No value is skipped

**Bolzano:** if $f$ is continuous on $[a, b]$ and $f(a)$ and $f(b)$ have different signs, there's at least one $c$ in $(a, b)$ with $f(c) = 0$.

**Intermediate value theorem** (Darboux): if $f$ is continuous on $[a, b]$, it takes **every** value between $f(a)$ and $f(b)$.

The second one follows from the first. If you want the value $k$, apply Bolzano to $g(x) = f(x) - k$.

![A continuous curve from a low point to a high point. A horizontal line at any height between them has to cut the curve.](/figures/nojump.svg)

**Example 1.** Does $f(x) = x^3 + x$ take the value 5 in $[1, 2]$? $f(1) = 2$, $f(2) = 10$. It's a polynomial, so it's continuous, and 5 is in between: yes.

**Example 2.** The hut. Let $u(t)$ be your distance from the hut on the way up and $d(t)$ on the way down. Look at $h(t) = u(t) - d(t)$. At 8 o'clock, it's $0 - L < 0$, and at noon, it's $L - 0 > 0$. So somewhere in between, $h = 0$. And if you don't believe the mathematics: imagine that you're walking up and a friend is walking down on the same day. You have to meet.

**Example 3.** Is there a number that equals its own cosine? $f(x) = x - \cos x$: $f(0) = -1$, $f(1) = 0.46$. Continuous, different signs: yes, in $(0, 1)$. By halving: $f(0.5) = -0.38$, $f(0.75) = 0.018$, so it's between 0.5 and 0.75. It's 0.739.

## What the theorem doesn't say

- It doesn't say **how many**. At least one, and maybe five.
- It doesn't say **where**.
- If the signs are the same, it doesn't say anything. There may still be zeros.
- Without continuity, it's worthless.

**Example 4.** $f(x) = \frac1x$ on $[-1, 1]$: $f(-1) = -1$, $f(1) = 1$, but it's never zero. The function isn't continuous at 0. So write down the continuity **first**, and say why it's true.

**Example 5.** $f(x) = (x - 1)^2$ on $[0, 2]$: both ends are positive, and there's a zero anyway.

**Example 6.** Show that $\ln x = 3 - x$ has exactly one solution. $f(x) = \ln x + x - 3$ is continuous for $x > 0$. $f(2) = -0.31$, $f(3) = 1.10$: there's at least one in $(2, 3)$. And $f'(x) = \frac1x + 1 > 0$: it always rises, so there's at most one. At least one and at most one makes exactly one.

## The highest and the lowest point

**Weierstrass:** if $f$ is continuous on a **closed** interval $[a, b]$, it has an absolute maximum and an absolute minimum there.

That sounds obvious. Let's see what goes wrong if you leave something out.

| Function | Interval | What's missing | Result |
| --- | --- | --- | --- |
| $x$ | $(0, 1)$ | not closed | no maximum, no minimum |
| $\frac1x$ | $(0, 1]$ | not closed | not even bounded |
| $x - \lfloor x\rfloor$ | $[0, 1]$ | not continuous at 1 | no maximum |
| $x$ | $[0, \infty)$ | not bounded | no maximum |

![Three curves: one on a closed interval with marked highest and lowest points, one on an open interval whose top is an empty circle, and one shooting up to infinity at the edge.](/figures/openends.svg)

**Example 7.** Find the absolute extremes of $f(x) = x^3 - 3x^2 + 1$ on $[-1, 4]$. They exist, by Weierstrass. They can only be at points where $f' = 0$, where there's no derivative, or **at the ends**. $f' = 3x(x - 2)$: candidates 0 and 2, and the ends. $f(-1) = -3$, $f(0) = 1$, $f(2) = -3$, $f(4) = 17$. Maximum 17 at $x = 4$; minimum $-3$ at two places.

No second derivative, no table of signs. A list of candidates is enough, because the theorem has promised you that the winner's on it.

**Example 8.** $f(x) = |x^2 - 4x|$ on $[1, 5]$. Inside: $x^2 - 4x$ has its vertex at 2; the corner's at $x = 4$. $f(1) = 3$, $f(2) = 4$, $f(4) = 0$, $f(5) = 5$. Maximum 5, minimum 0. Don't forget the corners.

## Both together

If $f$ is continuous on $[a, b]$ with minimum $m$ and maximum $M$, then it takes **every** value from $m$ to $M$ and no other. So the image of a closed interval is a closed interval.

**Example 9.** What's the range of $f(x) = x + \frac4x$ on $[1, 5]$? $f' = 1 - \frac4{x^2} = 0$: $x = 2$. $f(1) = 5$, $f(2) = 4$, $f(5) = 5.8$. Range: $[4, 5.8]$.

**Example 10.** At every moment, there are two opposite points on the equator with exactly the same temperature. Let $T(\alpha)$ be the temperature at the angle $\alpha$, and $g(\alpha) = T(\alpha) - T(\alpha + 180^\circ)$. Then $g(0^\circ) = T(0^\circ) - T(180^\circ)$ and $g(180^\circ) = T(180^\circ) - T(0^\circ) = -g(0^\circ)$. Different signs, or both zero. So somewhere, $g = 0$. You've just proved something about the weather without looking out of the window.

**Example 11.** A table with four legs of equal length wobbles on uneven ground. Turn it slowly by up to a quarter turn, and at some angle it stands firmly. The argument's the same: the gap under one leg changes its sign, so it has to be zero in between. Try it in a café.

## Writing it properly

1. Define the function. Often, you have to move everything to one side.
2. Say that it's continuous, and why.
3. Calculate the values at the ends.
4. Name the theorem and state the conclusion.

Four sentences. Most of the points are in number 2, and that's the one people forget.

## Your turn

**What do you need for the intermediate value theorem?** A function that's continuous on a closed interval, and a value between those at the two ends.

**Does Bolzano's theorem tell you how many zeros there are?** No, only that there's at least one.

**Where can the absolute maximum on $[a, b]$ be?** Where the derivative is zero, where there's no derivative, or at one of the ends.

**Why does $f(x) = x$ have no maximum on $(0, 1)$?** The interval isn't closed. The values come as close to 1 as you like, but never reach it.

**How do you show that there's exactly one zero?** Bolzano gives you at least one, and a derivative that never changes its sign gives you at most one.

## What to take away

Continuous on a closed interval: no value between the ends is skipped, and there's always a highest and a lowest point. Say first why it's continuous.
