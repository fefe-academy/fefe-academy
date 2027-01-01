---
title: "Linear Functions: Slope and Starting Value"
level: 2
subject: maths
unit: "H"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "y = mx + b says it all: where you start and how fast you go. Learn to read the slope and the starting value from graphs, tables and stories."
---
You get into a taxi. Before it moves, the meter already shows \$3.50. Then it starts to tick, \$1.80 for each kilometer, steady as a clock. Two numbers, and you know the price of every trip in this town. A **linear function** is exactly that: something at the start, and then the same step over and over again.

## The two numbers

$$
y = mx + b
$$

- $b$ is the **y-intercept**, the starting value. It's what you've got at $x = 0$.
- $m$ is the **slope**: how much $y$ changes when $x$ grows by 1.

**Example 1.** The taxi: $y = 1.8x + 3.5$. For 10 km, that's $18 + 3.50 = \text{\textdollar}21.50$. And how far can you go with \$30? $1.8x = 26.5$, so about 14.7 km.

## Drawing it in ten seconds

You don't need a table. Start at $b$ on the y-axis, and then walk: one to the right, $m$ up.

![The line y equals two thirds x plus 1. It starts at height 1 on the y axis. From there, a triangle goes 3 to the right and 2 up to the next point, and another one the same way again.](/figures/slopewalk.svg)

**Example 2.** $y = \frac{2}{3}x + 1$. Start at 1. A slope of $\frac{2}{3}$ means 3 to the right and 2 up. So you land on $(3, 3)$, and then on $(6, 5)$. Draw the line.

**Example 3.** $y = -2x + 6$. Start at 6, and go one to the right and two **down**: $(1, 4)$, $(2, 2)$, $(3, 0)$.

What the slope tells you:

| $m$ | The line |
| --- | --- |
| positive | climbs |
| negative | falls |
| 0 | flat: $y = b$ |
| bigger, like 5 | steeper |
| between 0 and 1 | gentle |

And if $b = 0$, the line goes through the origin: $y = mx$. Then $x$ and $y$ are **proportional**. Twice as much $x$ gives twice as much $y$. With the taxi, that's not true: 20 km cost \$39.50, and that's less than twice \$21.50, since you only pay for getting in once.

## Measuring the slope

Take any two points on the line and divide:

$$
m = \frac{\text{up}}{\text{across}} = \frac{y_2 - y_1}{x_2 - x_1}
$$

**Example 4.** $(1, 2)$ and $(4, 11)$: $m = \frac{11 - 2}{4 - 1} = 3$. It doesn't matter which point you call the first, as long as you keep the same order on top and at the bottom: $\frac{2 - 11}{1 - 4} = 3$ as well.

**Example 5.** From a table: is it linear?

| $x$ | 0 | 2 | 5 | 9 |
| --- | --- | --- | --- | --- |
| $y$ | 7 | 11 | 17 | 25 |

Divide each step in $y$ by the step in $x$: $\frac{4}{2} = 2$, $\frac{6}{3} = 2$, $\frac{8}{4} = 2$. Always the same, so yes: $y = 2x + 7$. Watch out, the steps of $y$ alone, 4, 6, 8, aren't equal. That's because the steps of $x$ aren't, either.

## What they mean in a story

The slope always has a unit: $y$-units per $x$-unit. And it always means "for each".

**Example 6.** A bathtub with 180 liters is emptied at 12 liters per minute: $V = 180 - 12t$. The slope's $-12$ liters per minute. It's empty when $180 - 12t = 0$, after 15 minutes.

**Example 7.** To turn degrees Celsius into Fahrenheit, you use $F = 1.8C + 32$. The 32 is where water freezes. The 1.8 says that one step in Celsius is as big as 1.8 steps in Fahrenheit. At which temperature do both show the same? $C = 1.8C + 32$, $-0.8C = 32$, $C = -40$. At forty below, it's so cold that nobody argues about units any more.

**Example 8.** A plant is 6 cm high in week 2 and 15 cm in week 8. If it grows steadily, $m = \frac{9}{6} = 1.5$ cm per week. At the start, it was $6 - 2 \cdot 1.5 = 3$ cm. So $h = 1.5t + 3$. Will it still be right in ten years? That would be 783 cm, a house plant as high as a house. Every model has a domain in which it makes sense.

## Three mistakes to avoid

**Mixing up the two numbers.** In $y = 4 + 3x$, the slope isn't 4, even if the 4 comes first. The slope's always the one that's tied to the $x$. Order doesn't matter, and the letter does.

**Dividing the wrong way round.** The slope is up divided by across. If you get it upside down, a steep line turns into a gentle one. So do a quick check in your head: if the line climbs more than it moves to the right, the number has to be bigger than 1.

**Trusting the squares of the paper.** On many graphs, one square on the x-axis doesn't mean the same as one on the y-axis. If one square is 5 minutes across and 20 liters up, then a line that goes one square across and one square up has the slope 4 liters per minute, and not 1. Always read the numbers on the axes before you count squares. It's also an old trick in advertising: squeeze the axis, and a tiny step looks like a mountain.

## Your turn

**What does b mean in y = mx + b?** The value at x = 0, where the line cuts the y-axis.

**What's the slope of y = 5 − 3x?** −3, the number in front of x. The line falls.

**What's the slope between (2, 1) and (6, 9)?** 2. Eight up, four across.

**When is a linear function a proportional one?** When b = 0, so the line goes through the origin.

**A candle of 30 cm burns down 4 cm an hour. What's the function?** h = 30 − 4t, starting at 30 with the slope −4.

## What to take away

In y = mx + b, b is the start and m is the step for each x. Draw it from b with one slope triangle. Measure m as up divided by across between any two points. In a story, m means "for each", with a unit.
