---
title: "The Quadratic and Its Parabola"
level: 3
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Replace the straight line with a curve and the algebra gets a little harder, but the picture gets much better. And the parabola is the shape that a thrown ball makes."
---
And a **quadratic function** is a function of the form $f(x) = ax^2 + bx + c$, where $a$ is not zero. And its graph is always a **parabola**, a single smooth curve shaped like a bowl or an upside-down bowl. And that shape is not decoration, because the parabola is exactly the path a projectile follows under gravity and exactly the shape of the light from a reflecting telescope.

And the quadratic is also where algebra and geometry meet properly. And the roots of the quadratic, the values of $x$ where the function is zero, are exactly the points where the parabola crosses the horizontal axis, and the discriminant tells you in advance how many of them there will be.

## The three forms of a quadratic

And the same quadratic can be written in three ways, and each form answers a different question. And the **standard form** $ax^2 + bx + c$ is what you get from expanding and is what the quadratic formula works with. And the **factored form** $a(x - r_1)(x - r_2)$ shows the roots directly, because a product is zero exactly when one of its factors is zero. And the **vertex form** $a(x - h)^2 + k$ shows the turning point directly, because the smallest or largest value of the whole function is the value of $k$.

And the **vertex** is the point where the parabola turns, and its coordinates are $h$ and $k$.

## The shape of the parabola

And the coefficient $a$ decides which way up the parabola opens and how wide it is. And if $a > 0$ the parabola opens upward and the vertex is a **minimum**, and if $a < 0$ it opens downward and the vertex is a **maximum**. And the larger the magnitude of $a$, the narrower the parabola.

And the axis of symmetry sits at $x = h$, and it passes straight through the vertex.

### Worked calculation: reading the vertex form

And the function is $f(x) = 2(x - 3)^2 + 5$. And the vertex form tells you immediately that the vertex is at $(3, 5)$, and since $a = 2 > 0$ the vertex is a minimum. And the axis of symmetry is $x = 3$. And the minimum value of the function is 5.

And to find where the curve crosses the axis you set the function to zero and solve, and here that means $2(x-3)^2 = -5$, which has no real solution, because a square is never negative. And that is worth pausing on: the parabola never reaches the axis, and it does not touch it either.

## Converting between the forms

And converting from the standard form to the vertex form is done by **completing the square**, and the name describes exactly what happens.

### Worked calculation: completing the square

And the function is $f(x) = x^2 + 6x + 5$. And the coefficient of $x$ is 6, so you take half of it, which is 3, and square it, which is 9, and you add and subtract that 9 so that the value of the function is unchanged:

$$
x^2 + 6x + 5 = (x^2 + 6x + 9) - 9 + 5 = (x + 3)^2 - 4
$$

And now the function is in vertex form with $h = -3$ and $k = -4$, so the vertex is at $(-3, -4)$ and the axis of symmetry is $x = -3$. And the minimum value is $-4$.

## The discriminant and the number of roots

And there is a way to know how many times the parabola crosses the axis without solving anything, and it is called the **discriminant**:

$$
\Delta = b^2 - 4ac
$$

And if $\Delta > 0$ the parabola crosses the axis at two distinct points, and if $\Delta = 0$ it touches the axis at exactly one point, the vertex, and if $\Delta < 0$ it never reaches the axis at all. And because $\Delta$ is the number under the square root in the quadratic formula, the three cases are simply the three things that can happen to a square root.

### Worked calculation: reading the discriminant

And the function is $f(x) = 2x^2 - 5x + 2$. And the discriminant is $(-5)^2 - 4 \times 2 \times 2 = 25 - 16 = 9$, which is positive, so the parabola crosses the axis twice. And the roots come from the quadratic formula:

$$
x = \frac{5 \pm \sqrt{9}}{4} = \frac{5 \pm 3}{4}
$$

And so the roots are $x = 2$ and $x = 0.5$, and you can check in the factored form $2(x - 2)(x - 0.5)$, which expands back to $2x^2 - 5x + 2$.

## Reading the graph from the standard form

And when you only have the standard form, the axis of symmetry and the vertex can still be recovered, and the axis is at $x = -\frac{b}{2a}$. And the reason is that the two roots, if there are two, sit symmetrically either side of it.

### Worked calculation: the axis and the vertex from the standard form

And the function is $f(x) = 3x^2 - 12x + 5$. And the axis of symmetry is at $x = -\frac{-12}{2 \times 3} = \frac{12}{6} = 2$. And the vertex is then found by putting $x = 2$ into the function: $f(2) = 3(4) - 12(2) + 5 = 12 - 24 + 5 = -7$. And so the vertex is at $(2, -7)$ and the curve opens upward, so $-7$ is the minimum value.

## The width of the parabola

And a parabola with $|a| = 1$ is the reference shape, and multiplying $a$ by 4 makes the curve four times narrower, squeezed horizontally toward the axis.

## The parabola in the world

And a ball thrown from a window follows a parabola, and the mathematics of the flight is a quadratic in time. And if you launch it from a height of 20 m with an upward velocity of 15 m/s, then the height in meters after $t$ seconds is:

$$
h(t) = 20 + 15t - 4.9t^2
$$

And the vertex form of that tells you the highest point: the vertex is at $t = \frac{-15}{2 \times (-4.9)} = 1.53$ s, and the height then is $20 + 15(1.53) - 4.9(1.53)^2 = 20 + 23.0 - 11.5 = 31.5$ m. And the ball is at its highest about a second and a half after the throw.

And a parabola also appears in the shape of a suspension cable, in a satellite dish, in a fountain, and in the arch of a bridge, and in each case the same symmetry is doing the work.

And the satellite dish is the clearest example. And a parabolic reflector is shaped so that every incoming parallel ray bounces off the curve and lands on the focus, and that is a property of the curve itself rather than of any particular dish, and it is why radio telescopes and headlights work at all.

And there is a practical reason the parabola matters beyond the drawing. And a quadratic is the simplest way to write down a quantity that has a best value somewhere in the middle, and so the shape turns up wherever something has a minimum or a maximum worth finding.

## Your turn

**What are the vertex and the axis of symmetry of $f(x) = -(x - 4)^2 + 10$?** The vertex is at $(4, 10)$ and the axis of symmetry is $x = 4$, and the vertex is a maximum because $a$ is negative.

**How many real roots does $3x^2 + 2x + 5 = 0$ have?** None, because the discriminant is $2^2 - 4 \times 3 \times 5 = 4 - 60 = -56$, which is negative.

**What is the minimum value of $f(x) = x^2 - 8x + 3$?** Completing the square gives $f(x) = (x - 4)^2 - 13$, so the minimum is $-13$, reached at $x = 4$.

**A ball is thrown and its height in meters is $h = -5t^2 + 20t$. When does it hit the ground?** Set the height to zero: $-5t^2 + 20t = 0$ gives $t(20 - 5t) = 0$, so the nonzero answer is $t = 4$ s.

**Why does the discriminant decide how many roots there are?** Because it is the number under the square root in the quadratic formula, and a square root is either positive, zero or not real.

## What to take away

A quadratic function is $ax^2 + bx + c$ and its graph is a parabola, and the three forms of the quadratic each answer a different question about it. And the vertex form gives the turning point, and the factored form gives the roots, and the discriminant gives the number of real roots before you solve anything. And the parabola is the shape of a projectile, and it is one of the few curves you meet that you can draw from its equation without seeing it.
