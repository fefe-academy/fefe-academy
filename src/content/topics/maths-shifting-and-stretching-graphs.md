---
title: "Shifting and Stretching Graphs"
level: 3
subject: maths
unit: "H"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Once you know one graph, you know a thousand. Learn what a number does outside the function and inside it, and why the inside always seems to work backward."
---
A sound program shows you a song as a long wavy line. Turn up the volume, and the waves get higher. Play it later, and the whole line moves to the right. Play it twice as fast, and it's squeezed together. It's still the same song. You only changed a number somewhere in a formula. So where does that number have to go?

## Outside: up and down

Start with a graph you know, $y = f(x)$.

| Change | What happens |
| --- | --- |
| $f(x) + k$ | moves up by $k$ |
| $f(x) - k$ | moves down by $k$ |
| $a \cdot f(x)$ | stretched vertically by the factor $a$ |
| $-f(x)$ | mirrored at the x-axis |

What's outside acts on the $y$, and it does just what you expect.

**Example 1.** $y = x^2 - 3$ is the parabola, 3 lower. $y = \frac 12 x^2$ is half as high everywhere, so it looks wider. $y = -x^2$ hangs upside down.

## Inside: left and right, but backward

| Change | What happens |
| --- | --- |
| $f(x - h)$ | moves to the **right** by $h$ |
| $f(x + h)$ | moves to the **left** by $h$ |
| $f(bx)$ | **squeezed** horizontally by the factor $b$ |
| $f(-x)$ | mirrored at the y-axis |

Why's everything turned around here? Take $f(x - 3)$. To get the value that the old graph had at 0, you now have to put in $x = 3$. So everything happens 3 later, further to the right. If a train's three minutes late, its timetable says $f(t - 3)$.

![Four small graphs of the same bump. It is moved up, moved to the right, stretched in height and squeezed in width. The original is drawn dashed each time.](/figures/shiftfour.svg)

**Example 2.** $y = (x - 4)^2$ has its vertex at 4. $y = \sqrt{x + 5}$ begins at $-5$. $y = |x + 1|$ has its corner at $-1$. Ask: **when is the inside zero?** There's the new starting point.

**Example 3.** $y = 2(x - 3)^2 + 1$. Step by step: 3 to the right, twice as high, 1 up. The vertex ends up at $(3, 1)$. So the vertex form of a parabola is nothing but a list of movements.

**Example 4.** $y = \frac{1}{x - 2} + 3$ is the hyperbola $\frac 1x$, 2 to the right and 3 up. Its asymptotes move along: $x = 2$ and $y = 3$.

## The order matters

**Example 5.** $2f(x) + 3$: first stretch, then move up. A point $(1, 4)$ goes to $(1, 11)$. If you first move up and then stretch, you get $2(f(x) + 3)$, and the point's at 14. Outside, do it in the same order as in a normal calculation: times before plus.

Inside, it's better to factor first. $f(2x - 6) = f(2(x - 3))$: squeezed to half, then moved by 3, and not by 6. Check with $2x - 6 = 0$: $x = 3$.

**Example 6.** What happens to single points? $f$ goes through $(6, 5)$. Where does $y = -f(2x) + 1$ go through? The inside has to be 6: $2x = 6$, $x = 3$. And $y = -5 + 1 = -4$. So the new point's $(3, -4)$. If you ever get lost, follow one point.

## Reading it backward

**Example 7.** A root graph begins at $(2, -1)$ and goes through $(6, 3)$. $y = a\sqrt{x - 2} - 1$: $3 = 2a - 1$, $a = 2$. So $y = 2\sqrt{x - 2} - 1$.

**Example 8.** A sine wave with a height of 3 that swings around $y = 5$ and has a period of 12 hours: $y = 3\sin\left(\frac{2\pi}{12}t\right) + 5$. Three numbers, three jobs: how high, how fast, and around what. That's the tide in a harbor, or the temperature over a day, or the length of the days over a year with other numbers.

## Mirrors and absolute values

**Example 9.** $|f(x)|$ flips everything that's below the axis up to the top. $y = |x^2 - 4|$: the bowl between $-2$ and 2 turns into a hill of height 4. The rest stays where it was.

![The parabola x squared minus 4 with its lower part dashed. In the graph of its absolute value, this part is folded up and makes a hill between minus 2 and 2.](/figures/foldup.svg)

And $f(|x|)$ does something else: it throws away the left half and puts a mirror image of the right half there.

**Example 10.** If $f(-x) = f(x)$, mirroring at the y-axis doesn't change anything. The function's **even**, like $x^2$ or $\cos x$. If $f(-x) = -f(x)$, a half turn around the origin doesn't change anything. It's **odd**, like $x^3$ or $\sin x$. So symmetry means: here's a movement that you can't see.

With a graph on a computer, try it out. Put in sliders for $a$, $b$, $h$ and $k$, and move one at a time. After two minutes, you'll never again wonder which way the minus goes.

And at the sound program? Louder is $2f(t)$, later is $f(t - 3)$, and twice as fast is $f(2t)$. Played backward, it's $f(-t)$.

## Your turn

**Where's the vertex of $y = (x + 2)^2 - 5$?** At $(-2, -5)$.

**What does $f(x - 7)$ do to the graph?** It moves it 7 to the right.

**What's the difference between $3f(x)$ and $f(3x)$?** The first is three times as high, and the second's three times as narrow.

**How do you find the starting point of $y = \sqrt{2x - 8}$?** The inside is zero at $x = 4$.

**What does $-f(x)$ do?** It mirrors the graph at the x-axis.

## What to take away

Outside changes act on y and do what they say. Inside changes act on x and seem to work backward. When in doubt, ask where the inside is zero, or follow one point.
