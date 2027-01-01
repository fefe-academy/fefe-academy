---
title: "Transforming Graphs: Shifts, Stretches and Absolute Values"
level: 4
subject: maths
unit: "G"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "You know ten graphs by heart, and with a few simple moves, they become ten thousand. Learn to shift, stretch, mirror and fold them."
---
On your phone, you take a photo and drag it to the right. You spread two fingers, and it gets larger. You tap on the mirror, and your hair's parted on the other side. It's still the same photo. With graphs, you can do exactly the same, and you don't need any fingers, only a number in the right place. The one strange thing is that inside the parenthesis, everything happens backward.

## Outside and inside

| Formula | What happens |
| --- | --- |
| $f(x) + k$ | up by $k$ |
| $f(x - h)$ | to the **right** by $h$ |
| $c \cdot f(x)$ | stretched vertically by $c$ |
| $f(cx)$ | **squeezed** horizontally by $c$ |
| $-f(x)$ | mirrored at the $x$-axis |
| $f(-x)$ | mirrored at the $y$-axis |

Outside means vertical, and it does what you expect. Inside means horizontal, and it does the opposite.

![The same curve four times: the original, shifted to the right, stretched upward and mirrored at the x-axis.](/figures/graphmoves.svg)

**Why backward?** In $f(x - 3)$, you have to put in an $x$ that's 3 larger to get the same value as before. So everything happens 3 later, further to the right. If your alarm clock's 10 minutes slow, you get up later, and not earlier.

**Example 1.** $y = (x + 2)^2 - 5$: the parabola $x^2$, 2 to the **left** and 5 down. Vertex $(-2, -5)$.

**Example 2.** $y = \sqrt{x - 1} + 3$: starts at $(1, 3)$. And $y = \frac{1}{x + 4} - 2$: asymptotes $x = -4$ and $y = -2$.

**Example 3.** $y = \sin(2x)$: two waves where there used to be one. Period $\frac{2\pi}{2} = \pi$. And $3\sin x$ goes three times as high. 

## The right order

With $y = a \cdot f(b(x - h)) + k$: first stretch and mirror, then shift.

**Example 4.** $y = -2(x - 3)^2 + 8$: stretch by 2, mirror, 3 to the right, 8 up. Vertex $(3, 8)$, open downward. Zeros: $(x - 3)^2 = 4$: 1 and 5.

**Example 5.** $y = \sin\left(2x - \frac\pi 3\right)$: it's **not** shifted by $\frac\pi 3$. First factor: $\sin\left(2\left(x - \frac\pi 6\right)\right)$: shifted by $\frac\pi 6$. That's the most popular mistake in this topic.

**Example 6.** The temperature on a summer's day: the lowest is 14 °C at 4 in the morning, and the highest 30 °C at 4 in the afternoon. Middle 22, amplitude 8, period 24: $T(t) = 22 + 8\sin\left(\frac{\pi}{12}(t - 10)\right)$. At noon: $22 + 8\sin 30° = 26$ °C.

## Absolute values fold

- $y = |f(x)|$: everything **below** the $x$-axis gets folded up.
- $y = f(|x|)$: the left half's thrown away and replaced by a mirror image of the right one.

![A parabola with a part below the axis. In the second picture, this part is folded up. In the third picture, the right half is mirrored to the left.](/figures/foldtwo.svg)

**Example 7.** $y = |x^2 - 4|$: between $-2$ and 2, the parabola's turned upward, with a peak of 4 at $x = 0$. At $\pm 2$, there are sharp corners. And $|x^2 - 4| = k$ has: for $k = 0$ two solutions, for $0 < k < 4$ four, for $k = 4$ three, and for $k > 4$ two. You can see that in the picture, without a single calculation.

**Example 8.** $f(x) = x^2 - 4x + 3$, and $y = f(|x|) = x^2 - 4|x| + 3$: a W with the low points $(\pm 2, -1)$ and the peak $(0, 3)$.

**Example 9.** $y = |x - 2| + |x + 1|$: to the right of 2: $2x - 1$. Between: 3. To the left of $-1$: $1 - 2x$. A bathtub with a flat bottom.

## Even and odd

- **even**: $f(-x) = f(x)$, symmetrical about the $y$-axis: $x^2$, $\cos x$, $|x|$
- **odd**: $f(-x) = -f(x)$, symmetrical about the origin: $x^3$, $\sin x$, $\frac 1x$

**Example 10.** $f(x) = \frac{x^3}{x^2 + 1}$: $f(-x) = \frac{-x^3}{x^2 + 1} = -f(x)$: odd. $g(x) = x^2 + x$: $g(-1) = 0$, $g(1) = 2$: neither of them. One single pair of numbers is enough to say no.

**Example 11.** What's a graph like $y = \frac{2x + 5}{x + 1}$? Divide: $2 + \frac{3}{x + 1}$. So it's $\frac 1x$, stretched by 3, one to the left and two up. All functions of this kind are only the hyperbola $\frac 1x$ in disguise.

**Example 12.** Look at a graph and find the formula: a curve like $\sqrt x$ that starts at $(4, 1)$, runs to the **left** and passes through $(0, 5)$. Mirrored at the $y$-axis and shifted: $y = a\sqrt{4 - x} + 1$: $5 = 2a + 1$: $a = 2$.

A way to check any transformation in ten seconds: take one point of the original, follow it, and put the result into the new formula. If it fits, then you've moved in the right direction.

## Your turn

**In which direction does $f(x + 3)$ move?** To the left by 3.

**What happens with $-f(x)$?** The graph's mirrored at the $x$-axis.

**What's the period of $\cos 4x$?** $\frac\pi 2$.

**How do you get $|f(x)|$ from the graph of $f$?** Fold everything below the $x$-axis upward.

**Is $f(x) = x^3 + 1$ odd?** No. $f(1) = 2$, but $f(-1) = 0$.

## What to take away

Outside the function: vertical, and as you'd expect. Inside: horizontal, and backward. First stretch and mirror, then shift, and factor out the number in front of x before you read off the shift.
