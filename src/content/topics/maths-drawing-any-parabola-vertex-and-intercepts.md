---
title: "Drawing Any Parabola: Vertex and Intercepts"
level: 2
subject: maths
unit: "H"
order: 11
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "y = ax² + bx + c in four steps: which way it opens, the vertex, the intercepts and a mirror point. Then read what the drawing tells you."
---
You get $y = x^2 - 6x + 5$. You could make a table with twenty values, draw dots for half an hour, and find out at the end that the interesting part isn't on your paper. Or you could find four points that tell you everything. A portrait artist doesn't begin with the eyelashes, either.

## Where's the vertex?

$y = ax^2 + bx + c$ is always a parabola with the same shape as $ax^2$, just somewhere else. Its vertex is at

$$
x_V = -\frac{b}{2a}
$$

Put it in to find $y_V$.

Why? Look at $y = ax^2 + bx$ without the $c$. It's $x(ax + b)$, so it's zero at $0$ and at $-\frac{b}{a}$. And because of the symmetry, the vertex is exactly in the middle between them: $-\frac{b}{2a}$. The $c$ only moves the curve up and down, and it can't change that.

**Example 1.** $y = x^2 - 6x + 5$: $x_V = \frac{6}{2} = 3$, and $y_V = 9 - 18 + 5 = -4$. Vertex $(3, -4)$.

## Four steps to a drawing

![The parabola y equals x squared minus 6x plus 5 with its key points: the vertex at 3 and minus 4, the zeros at 1 and 5, the y intercept at 5, and its mirror point at x equals 6. A dashed axis of symmetry runs through x equals 3.](/figures/parabolasteps.svg)

1. **Direction:** $a = 1 > 0$, so it opens up.
2. **Vertex:** $(3, -4)$.
3. **Intercepts:** at $x = 0$, $y = c = 5$. And $y = 0$: $x^2 - 6x + 5 = (x - 1)(x - 5)$, so at 1 and 5.
4. **Mirror:** $(0, 5)$ is 3 to the left of the axis. So its twin is 3 to the right: $(6, 5)$.

Connect them with a smooth curve. That took a minute, and it's better than the table.

**Example 2.** $y = -x^2 + 2x + 8$. It opens down. $x_V = \frac{-2}{-2} = 1$, $y_V = 9$. Zeros: $x^2 - 2x - 8 = 0$, so $4$ and $-2$. Intercept $(0, 8)$, twin $(2, 8)$.

**Example 3.** $y = 2x^2 - 4x + 5$. $x_V = 1$, $y_V = 3$. Zeros? $\Delta = 16 - 40 < 0$: none. You could've known that without the formula: the vertex is above the axis, and the curve opens up. So it never comes down far enough. Here you need more points: $(0, 5)$, $(2, 5)$, $(3, 11)$, $(-1, 11)$.

So the **discriminant** has a picture: $\Delta > 0$ means that it cuts the x-axis twice, $\Delta = 0$ means that it touches it with the vertex, and $\Delta < 0$ means it doesn't reach it.

## Three coats for one parabola

| Form | You see |
| --- | --- |
| $y = ax^2 + bx + c$ | the y-intercept $c$ |
| $y = a(x - h)^2 + k$ | the vertex $(h, k)$ |
| $y = a(x - p)(x - q)$ | the zeros $p$ and $q$ |

**Example 4.** $x^2 - 6x + 5 = (x - 3)^2 - 4 = (x - 1)(x - 5)$. It's the same curve, and each form shows you another side of it. To get from the first to the second, complete the square: $x^2 - 6x + 9 - 9 + 5$.

**Example 5.** Find the parabola with the zeros $-1$ and $3$ that passes through $(0, 6)$. $y = a(x + 1)(x - 3)$, and $6 = -3a$, so $a = -2$: $y = -2x^2 + 4x + 6$.

**Example 6.** The parabola through $(0, 1)$, $(1, 0)$ and $(2, 3)$. From the first point, $c = 1$. Then $a + b = -1$ and $4a + 2b = 2$. So $2a = 4$, $a = 2$, $b = -3$: $y = 2x^2 - 3x + 1$. Three points fix a parabola, the way two fix a line.

## A line and a parabola

**Example 7.** Where do $y = x^2 - 2x - 3$ and $y = x + 1$ meet? Set them equal: $x^2 - 3x - 4 = 0$, so $x = 4$ and $x = -1$. The points are $(4, 5)$ and $(-1, 0)$. Don't forget to work out $y$, and take the line for it, because it's easier.

A line can cut a parabola twice, touch it once, or miss it. That depends on the discriminant again.

## Reading the drawing

Once the curve's on paper, you can answer a lot of questions just by looking at it. For $y = x^2 - 6x + 5$:

- The **domain** is everything. The **range** is $[-4, \infty)$, because the vertex is the lowest point.
- It **falls** until $x = 3$, and from then on it **rises**.
- It's **negative** between the zeros, on $(1, 5)$, and positive outside.

The last one's useful, because it solves an inequality. For which $x$ is $x^2 - 6x + 5 < 0$? For all those where the curve's below the axis: $1 < x < 5$. You've solved it without any rules about signs, only with a picture. Test one: at $x = 2$, $4 - 12 + 5 = -3$. It's really negative.

## Two usual traps

In $x_V = -\frac{b}{2a}$, take $b$ **with its sign**. For $y = x^2 - 6x + 5$, $b$ is $-6$, so $x_V = -\frac{-6}{2} = 3$. And if the curve opens down, $a$ is negative, and it goes into the formula with its sign as well. If you aren't sure, check with the zeros: the vertex has to be exactly between them. If it isn't, one of your signs has run away.

The second trap's on the paper. Near the vertex, a parabola is round. If you join your four points with a ruler, you get a roof, and not a parabola. Put in one or two more points close to the vertex: here at $x = 2$ and $x = 4$, both at height $-3$.

## Your turn

**Where's the vertex of y = ax² + bx + c?** At x = −b/(2a). Put it into the formula to get y.

**What's the vertex of y = x² + 4x?** (−2, −4).

**How do you see the y-intercept?** It's c, the number without an x.

**A parabola opens down, and its vertex is at (2, −1). How many zeros does it have?** None. Its highest point's already below the x-axis.

**A parabola has the zeros 2 and 8. Where's its axis?** At x = 5, exactly in the middle.

## What to take away

Direction from a, vertex at −b/(2a), y-intercept c and its mirror twin, zeros from the equation. The discriminant says how often it cuts the x-axis. Three points fix a parabola.
