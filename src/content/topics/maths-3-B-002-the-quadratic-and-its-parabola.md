---
title: "The Quadratic and Its Parabola"
level: 3
subject: maths
unit: "H"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Replace the straight line with a curve and the algebra gets a little harder, but the picture gets much better. The parabola is the path that a thrown ball follows."
---
What is a quadratic function, and what is its graph like? A **quadratic
function** has the form $f(x) = ax^2 + bx + c$, where $a$ is not zero.
Its graph is always a **parabola**, a single smooth curve shaped like a
bowl or an upside-down bowl. A ball in the air follows a parabola as
long as air resistance is too small to matter, and the mirror of a
reflecting telescope is curved like one.

The algebra and the picture fit together closely. The real **roots** of
the quadratic, the values of $x$ where the function is zero, are the
places where the parabola meets the horizontal axis. A number called the
discriminant tells you in advance how many of them there will be.

## What are the three forms of a quadratic?

The same quadratic can be written in three ways, and each form answers a
different question. The **standard form** $ax^2 + bx + c$ is what you
get when you expand, and it is the one that the quadratic formula works
with. The **factored form** $a(x - r_1)(x - r_2)$ exists when the
function has real roots, and it shows them directly, because a product
is zero exactly when one of its factors is zero. The **vertex form**
$a(x - h)^2 + k$ shows the turning point, because the smallest or
largest value of the function is $k$.

The **vertex** is the point where the parabola turns, and its
coordinates are $(h, k)$.

## What is the shape of the parabola?

The coefficient $a$ decides which way up the parabola opens and how wide it is. If $a > 0$ the parabola opens upward and the vertex is a **minimum**, and if $a < 0$ it opens downward and the vertex is a **maximum**. The larger the magnitude of $a$, the narrower the parabola.

The axis of symmetry is the vertical line $x = h$, and it passes
straight through the vertex.

### How do you read the vertex form?

The function is $f(x) = 2(x - 3)^2 + 5$. The vertex is at $(3, 5)$, and
because $a = 2$ is positive, the vertex is a minimum. The axis of
symmetry is $x = 3$, and the smallest value of the function is 5.

To find where the curve meets the horizontal axis, you set the function
to zero, and here that means $2(x-3)^2 = -5$. This has no real solution,
because a square is never negative. The picture agrees, because the
lowest point of the curve is 5 units above the axis and the curve opens
upward from there.

## How do you convert between the forms?

You convert the standard form into the vertex form by **completing the
square**, which means adding the number that turns part of the
expression into a perfect square.

### How do you complete the square?

The function is $f(x) = x^2 + 6x + 5$. The coefficient of $x$ is 6. Half
of it is 3, and 3 squared is 9, so you add 9 and subtract it again,
which leaves the value of the function unchanged:

$$
x^2 + 6x + 5 = (x^2 + 6x + 9) - 9 + 5 = (x + 3)^2 - 4
$$

Now the function is in vertex form with $h = -3$ and $k = -4$, so the vertex is at $(-3, -4)$ and the axis of symmetry is $x = -3$. The minimum value is $-4$.

## How does the discriminant show the number of roots?

You can find out how many times the parabola meets the horizontal axis
without solving anything. You calculate the **discriminant**:

$$
\Delta = b^2 - 4ac
$$

If $\Delta > 0$, the parabola crosses the axis at two points. If
$\Delta = 0$, it touches the axis at one point, the vertex. If
$\Delta < 0$, it never reaches the axis at all. The discriminant is the
number under the square root in the quadratic formula, which is why its
sign decides.

### How do you read the discriminant?

The function is $f(x) = 2x^2 - 5x + 2$. The discriminant is $(-5)^2 - 4 \times 2 \times 2 = 25 - 16 = 9$, which is positive, so the parabola crosses the axis twice. The roots come from the quadratic formula:

$$
x = \frac{5 \pm \sqrt{9}}{4} = \frac{5 \pm 3}{4}
$$

The roots are $x = 2$ and $x = 0.5$. You can check them with the
factored form $2(x - 2)(x - 0.5)$, which expands back to
$2x^2 - 5x + 2$.

## How do you read the graph from standard form?

When you only have the standard form, you can still find the axis of
symmetry, which is at $x = -\frac{b}{2a}$. If there are two roots, they
lie at equal distances on either side of it.

### How does standard form show the axis and vertex?

The function is $f(x) = 3x^2 - 12x + 5$. The axis of symmetry is at
$x = -\frac{-12}{2 \times 3} = \frac{12}{6} = 2$. You find the height of
the vertex by putting $x = 2$ into the function:
$f(2) = 3(4) - 12(2) + 5 = 12 - 24 + 5 = -7$. The vertex is at $(2, -7)$
and the curve opens upward, so $-7$ is the minimum value.

## What determines the width of the parabola?

A parabola with $|a| = 1$ is the reference shape. Multiplying $a$ by 4
makes every height four times as large, and the curve looks half as
wide, because it now reaches any given height in half the horizontal
distance. $x^2$ reaches 16 at $x = 4$, while $4x^2$ already gets there
at $x = 2$.

## Where does the parabola appear in the world?

A ball thrown from a window follows a parabola, and its height is a
quadratic function of time. If you throw it upward at 15 m/s from a
height of 20 m, then the height in meters after $t$ seconds is:

$$
h(t) = 20 + 15t - 4.9t^2
$$

The vertex tells you the highest point. It is at
$t = \frac{-15}{2 \times (-4.9)} = 1.53$ s, and the height then is
$20 + 15(1.53) - 4.9(1.53)^2 = 20 + 23.0 - 11.5 = 31.5$ m. The ball is
at its highest about a second and a half after the throw.

Parabolas also appear in the jets of a fountain and in the dish of a
satellite antenna. The main cables of a suspension bridge hang in a
curve very close to a parabola, because the road that hangs from them weighs
the same for every meter of its length.

The satellite dish shows what is special about the curve. Rays that
arrive parallel to the axis of the dish bounce off it and all pass
through a single point, the **focus**, where the receiver sits. Rays
that arrive at an angle to the axis do not meet there, which is why a
dish has to be aimed carefully. Every parabola has this property, and
radio telescopes and headlights use it too.

Parabolas matter for another reason. A quadratic is the simplest way to
describe a quantity that has a best value somewhere in the middle, so
the shape turns up wherever there is a minimum or a maximum to find.

## Your turn

**What are the vertex and the axis of symmetry of
$f(x) = -(x - 4)^2 + 10$?** The vertex is at $(4, 10)$ and the axis of
symmetry is $x = 4$. The vertex is a maximum, because $a$ is negative.

**How many real roots does $3x^2 + 2x + 5 = 0$ have?** None, because the discriminant is $2^2 - 4 \times 3 \times 5 = 4 - 60 = -56$, which is negative.

**What is the minimum value of $f(x) = x^2 - 8x + 3$?** Completing the square gives $f(x) = (x - 4)^2 - 13$, so the minimum is $-13$, reached at $x = 4$.

**A ball is thrown, and its height in meters after $t$ seconds is
$h = -5t^2 + 20t$. When does it hit the ground?** Setting the height to
zero gives $t(20 - 5t) = 0$. The answer $t = 0$ is the throw, so it
lands at $t = 4$ s.

**Why does the discriminant decide how many roots there are?** Because it is the number under the square root in the quadratic formula, and a square root is either positive, zero or not real.

## What to take away

The graph of a quadratic function $ax^2 + bx + c$ is a parabola, and
each of its three forms answers a different question. The vertex form
gives the turning point, the factored form gives the roots, and the
standard form gives the axis of symmetry at $x = -\frac{b}{2a}$. The
discriminant tells you how many real roots there are before you solve
anything.
