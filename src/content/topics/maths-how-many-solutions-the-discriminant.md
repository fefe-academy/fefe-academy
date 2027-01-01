---
title: "How Many Solutions? The Discriminant"
level: 2
subject: maths
unit: "F"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One small number under the root decides whether a quadratic has two solutions, one or none. Work it out first and you'll know what to expect."
---
Before you climb a mountain, you look at the weather forecast. It doesn't climb for you, but it tells you whether it's worth putting your boots on. Quadratic equations have a forecast, too. It's a little piece of the big formula, it takes ten seconds, and it tells you whether you'll find two solutions, one, or none at all.

## The part under the root

The equation $ax^2 + bx + c = 0$ has the solutions

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

Everything in there is harmless: adding, multiplying, dividing by $2a$. Only the root can cause trouble. So look at what's under it. It's got a name, the **discriminant**:

$$
\Delta = b^2 - 4ac
$$

- $\Delta > 0$: the root's a positive number, and the $\pm$ gives you **two** different solutions.
- $\Delta = 0$: plus zero and minus zero are the same, so there's **one** solution, $x = -\frac{b}{2a}$. It's called a **double** solution.
- $\Delta < 0$: there's no root of a negative number, so there's **no** real solution.

**Example 1.** $x^2 - 6x + 5 = 0$: $\Delta = 36 - 20 = 16$. Two solutions, $\frac{6 \pm 4}{2}$, so 5 and 1.

**Example 2.** $x^2 - 6x + 9 = 0$: $\Delta = 36 - 36 = 0$. One solution, 3. No wonder: it's $(x - 3)^2 = 0$.

**Example 3.** $x^2 - 6x + 13 = 0$: $\Delta = 36 - 52 = -16$. None.

## What you'd see in a picture

![Three parabolas with the same shape and different heights. The lowest crosses the x axis twice, at 1 and 5. The middle one touches it at 3. The highest floats above it and never meets it. They are labeled with discriminants 16, 0 and negative 16.](/figures/threeparabolas.svg)

The three equations differ only in the last number, so the three curves are the same parabola, pushed up a little each time. The solutions are the points where it meets the $x$-axis. Push it up slowly, and the two points come closer to each other, melt into one, and then they're gone.

## What kind of numbers?

The discriminant tells you even more. If $a$, $b$ and $c$ are whole numbers and $\Delta$ is a **perfect square**, the solutions are fractions or whole numbers. Then the quadratic can be factored nicely. If $\Delta$ is positive but not a square, the solutions have a root in them.

**Example 4.** $2x^2 - 5x - 3 = 0$: $\Delta = 25 + 24 = 49 = 7^2$. So $x = \frac{5 \pm 7}{4}$: 3 and $-\frac{1}{2}$.

**Example 5.** $x^2 - 4x + 1 = 0$: $\Delta = 12$. So $x = \frac{4 \pm \sqrt{12}}{2} = 2 \pm \sqrt{3}$.

| $\Delta$ | Solutions | Graph |
| --- | --- | --- |
| positive square (16, 49…) | two, rational | cuts the axis twice |
| positive, no square | two, with a root | cuts the axis twice |
| 0 | one, double | touches the axis |
| negative | none | misses the axis |

**A shortcut.** If $a$ and $c$ have **different** signs, $-4ac$ is positive, and so is $\Delta$. So there are always two solutions, and you don't need to calculate anything. $3x^2 + 100x - 7 = 0$ has two, for sure.

## Turning the question around

The most interesting problems give you an equation with a hole in it, and ask for the number that makes it behave in a certain way.

**Example 6.** For which $k$ does $x^2 + kx + 16 = 0$ have exactly one solution?

$$
\Delta = k^2 - 64 = 0 \quad\Rightarrow\quad k = \pm 8
$$

Those are $(x + 4)^2$ and $(x - 4)^2$. For $k$ between $-8$ and 8 there's no solution, and outside of that there are two.

**Example 7.** For which $m$ does $2x^2 - 4x + m = 0$ have two solutions? $\Delta = 16 - 8m > 0$, so $m < 2$.

## Is it possible at all?

**Example 8.** You've got 20 m of fence for a rectangular pen. Can you enclose 24 m²? And 30 m²? If one side is $x$, the other one's $10 - x$. So $x(10 - x) = 24$, which is $x^2 - 10x + 24 = 0$ with $\Delta = 100 - 96 = 4$. It works: 4 m by 6 m. For 30 m², $\Delta = 100 - 120 = -20$. It's **impossible**, and nobody has to try. The most you can get is when $\Delta = 0$: $100 - 4A = 0$, so $A = 25$ m², a square.

See how much that little number has just told us? It's found the best possible pen without anybody drawing one.

## Your turn

**What's the discriminant of x² + 3x + 5 = 0?** 9 − 20 = −11. It's negative, so there's no real solution.

**What does a discriminant of 0 look like in the graph?** The parabola just touches the x-axis with its turning point.

**How many solutions does 4x² − x − 9 = 0 have?** Two. The signs of a and c are different, so the discriminant must be positive.

**For which c does x² − 10x + c = 0 have one solution?** c = 25, because 100 − 4c has to be zero.

**What does it mean if the discriminant is 81?** Two solutions, and they're rational, because 81 is a perfect square.

## What to take away

The discriminant is b² − 4ac. Positive means two solutions, zero means one, negative means none. A perfect square gives rational solutions. Use it backward to find out what a missing coefficient has to be, or whether something's possible at all.
