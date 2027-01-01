---
title: "Absolute Value and Distances on the Line"
level: 4
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two bars that measure distance. With that one picture, you can solve equations and inequalities with absolute values without getting lost in cases."
---
A machine cuts metal rods to 120 mm. The customer accepts them if they're off by no more than 0.2 mm. Nobody cares whether they're too long or too short, only **by how much**. So on the drawing, it says $|x - 120| \le 0.2$. Two thin bars, and the whole contract's in there.

## What the bars mean

$$
|x| = \begin{cases} x & \text{if } x \ge 0 \\ -x & \text{if } x < 0 \end{cases}
$$

The second line looks as if it gives something negative. It doesn't, because for $x = -5$, $-x$ is 5. So $|x|$ is the distance from $x$ to zero. And

$$
|a - b| = \text{the distance between } a \text{ and } b
$$

![A number line with the points 2 and 7. The distance between them is marked as 5, and under it, the points with distance 3 from 7 are marked at 4 and 10.](/figures/distline.svg)

**Example 1.** $|7 - 2| = |2 - 7| = 5$. $|x + 3| = |x - (-3)|$ is the distance from $x$ to $-3$. Always rewrite a plus like that.

| Rule | |
| --- | --- |
| $\lvert ab\rvert = \lvert a\rvert\lvert b\rvert$ | always |
| $\lvert a + b\rvert \le \lvert a\rvert + \lvert b\rvert$ | the **triangle inequality** |
| $\sqrt{a^2} = \lvert a\rvert$ | always |
| $\lvert a\rvert^2 = a^2$ | always |

**Example 2.** $|3 + (-8)| = 5$, but $|3| + |-8| = 11$. Going 3 forward and 8 back gets you less far away than going 11 in one direction. With equal signs, both are the same.

## Equations

**Example 3.** $|x - 4| = 3$. Which numbers are 3 away from 4? 1 and 7. Or with cases: $x - 4 = 3$ or $x - 4 = -3$.

**Example 4.** $|2x + 5| = 9$: $2x + 5 = \pm 9$: $x = 2$ or $x = -7$. And $|2x + 5| = -1$ has no solution. Look at the right side before you begin.

**Example 5.** $|x - 1| = |x - 7|$. Who's equally far from 1 and from 7? Only the middle, $x = 4$. In general, $|A| = |B|$ means $A = B$ or $A = -B$.

**Example 6.** $|x - 2| = 2x - 7$. Here, there's an $x$ on the right, so the distance doesn't help. Cases:
- $x - 2 = 2x - 7$: $x = 5$. Check: $3 = 3$. Yes.
- $x - 2 = -(2x - 7)$: $x = 3$. Check: $1 = -1$. No!

So only 5. If the right side isn't a fixed number, **always check**.

## Inequalities

![Two number lines. Distance from 3 less than 2 is the piece between 1 and 5, and distance greater than 2 is everything outside.](/figures/absband.svg)

$$
|x - a| < r \Leftrightarrow a - r < x < a + r \qquad |x - a| > r \Leftrightarrow x < a - r \text{ or } x > a + r
$$

**Example 7.** $|3x - 6| \le 12$: $-12 \le 3x - 6 \le 12$, $-6 \le 3x \le 18$, $[-2, 6]$. Closer: **one** piece. Farther away: **two** pieces.

**Example 8.** $|5 - 2x| > 1$: $5 - 2x > 1$ gives $x < 2$, and $5 - 2x < -1$ gives $x > 3$. So $(-\infty, 2) \cup (3, +\infty)$. Test with $x = 2.5$: $0 > 1$? No. Right.

**Example 9.** Backward: write the interval $[-3, 11]$ with an absolute value. The middle's 4, and the radius is 7: $|x - 4| \le 7$.

## Several bars at once

**Example 10.** $|x - 1| + |x - 5| = 10$. Between 1 and 5, the sum of the distances is always 4. To the right of 5: $(x - 1) + (x - 5) = 10$, $x = 8$. To the left of 1: $(1 - x) + (5 - x) = 10$, $x = -2$. So mark the points where something changes its sign, and look at every piece on its own.

![The graph of the sum of the distances to 1 and to 5. It falls, is flat at height 4 between 1 and 5, and then rises. The line y equals 10 meets it at minus 2 and at 8.](/figures/sumdist.svg)

**Example 11.** Where should you put a bus stop for houses at 1, 5 and 12 on a long street, so that everybody together has to walk as little as possible? $|x - 1| + |x - 5| + |x - 12|$ is the smallest at the **middle** house, $x = 5$, with 11. If you move one step to the right, two people have to walk further, and only one of them saves anything. So the best place is the median, and not the mean, 6.

**Example 12.** Errors: you measured a side as 5 cm with an error of less than 0.1, and the other as 8 cm with less than 0.2. For the sum, $|(x + y) - 13| \le |x - 5| + |y - 8| < 0.3$. So the triangle inequality says that errors never add up to more than their sum. You'll meet exactly this argument again when limits are proved.

## Two traps

**Example 13.** $|x| < x$ has no solution, and $|x| > x$ is true for every negative number. And $|x^2 - 4x| = 4x - x^2$ is true exactly where the inside is negative or zero, so for $0 \le x \le 4$. Here, you don't have to calculate anything. It's enough to read the definition carefully.

**Example 14.** $|x - 3| < 2$ **and** $|x| > 4$: the first gives $(1, 5)$, and the second $x < -4$ or $x > 4$. Together: $(4, 5)$. Draw both on the same line, one above the other, and look where both of them have ink.

A good habit: before you solve, ask yourself what the picture will look like. Will it be two points, one piece, or two pieces? If your result has another shape, then you've turned a sign around somewhere, and you've noticed it before anyone else did.

## Your turn

**What does $|x - 6|$ mean?** The distance from $x$ to 6.

**Solve $|x + 2| = 5$.** $x = 3$ or $x = -7$.

**Write $2 < x < 8$ with an absolute value.** $|x - 5| < 3$.

**Does $|x - 3| > -2$ have solutions?** Every number. A distance is always more than $-2$.

**Is $|a + b| = |a| + |b|$?** Only if $a$ and $b$ have the same sign. In general, it's less than or equal.

## What to take away

Read the bars as a distance. Less than r is one piece around the center, more than r is two pieces outside. With several bars, go piece by piece, and check if there's an unknown on the other side.
